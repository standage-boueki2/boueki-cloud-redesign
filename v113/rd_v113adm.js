/* ═══ 22.13 adm 見せ方の層（logic_v2213adm.js・rd_v113adm.css のあとに読む）
   A1：「商品・業種」の業種の表の下に「業種を足す・直す」（22.12 の「次の版です」の1行は、この欄を出している間だけ外す）。保存先の1行。
   A2：AI の線のカード（#v112admLine）の予算の1行を、推奨の値を入れた欄＋［この値で設定する］に（押すまで保存しない）。
   A3：メール通知の「配信状況を取得」の答えを「実際に届く先」の表に（22.12 までの表の中身〔要対応・最終更新・最終送信〕は宛先の欄に入れる）。
       連携のタブを開いたとき、まだ読んでいなければ1回だけ読む（digest_status と ping・読むだけ）。
   描くのは、管理コンソールの描き直し（renderAdmin）の後・各社の商品を読み終えた後・押したときだけ。見張り（MutationObserver・繰り返しのタイマー）は作らない。
   インラインのハンドラ・style 属性は使わない。データから来た文字は textContent か E() で。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v113admRd) return;
  W.__v113admRd = 1;
  const V = W.V113ADM;
  if (!V || !V.__logic) return;
  const err = V._err, cnt = V._cnt, safe = V._safe, on = V.on, M = V.M, E = V.E;
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const setText = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const yen = (n) => "¥" + (+n || 0).toLocaleString("en-US");
  const H = document.documentElement;
  const tog = (c, v) => { if (H.classList.contains(c) !== !!v) H.classList.toggle(c, !!v); };

  /* ════════════ A2：予算の欄（文字列のうちに入れる＝描き直しのたびに同じ形） ════════════ */
  function budHtml() {
    const B = V.budRec();
    const set = !!(B.month || B.user);
    /* 22.12 の1行と同じ「月次予算：…・ユーザー別の警戒ライン：…」の形（未設定は「未設定」）に、推奨の値の案内を足す */
    const ja = (v, u) => (v ? yen(v) + (u ? "／月" : "") : "未設定");
    const en = (v, u) => (v ? yen(v) + (u ? "/month" : "") : "not set");
    const zh = (v, u) => (v ? yen(v) + (u ? "／月" : "") : "未设置");
    const es = (v, u) => (v ? yen(v) + (u ? "/mes" : "") : "sin definir");
    const st = set
      ? M(`月次予算：${ja(B.month)}・ユーザー別の警戒ライン：${ja(B.user, 1)}（設定済み）`, `Monthly budget: ${en(B.month)} · per-user alert line: ${en(B.user, 1)} (set)`, `月度预算：${zh(B.month)}・按用户的警戒线：${zh(B.user, 1)}（已设置）`, `Presupuesto mensual: ${es(B.month)} · alerta por usuario: ${es(B.user, 1)} (definido)`)
      : M("月次予算：未設定・ユーザー別の警戒ライン：未設定。推奨の値を入れてあります（押すまで保存しません）。", "Monthly budget: not set · per-user alert line: not set. Recommended values are filled in (nothing is saved until you press).", "月度预算：未设置・按用户的警戒线：未设置。已填入推荐值（按下之前不会保存）。", "Presupuesto mensual: sin definir · alerta por usuario: sin definir. Se proponen valores recomendados (no se guarda hasta pulsar).");
    const vm = B.month || B.recM, vu = B.user || B.recU;
    const why = M(`推奨：月次 ${yen(B.recM)}（今月の見込み ${yen(B.land)} の1.5倍・下限 ¥5,000）・ユーザー別 ${yen(B.recU)}（月次の2割）。越えると「APIコスト分析」の予算消化が 🟡80%・🔴100%、ユーザー別の行に ⚠。保存先：この管理の端末（ほかの端末には効きません）。`,
      `Recommended: monthly ${yen(B.recM)} (1.5× this month's forecast ${yen(B.land)}, min ¥5,000) · per user ${yen(B.recU)} (20% of monthly). Over it, “API cost analysis” shows 🟡80% / 🔴100% and ⚠ on the user row. Saved on this admin device only.`,
      `推荐：月度 ${yen(B.recM)}（本月预计 ${yen(B.land)} 的1.5倍・下限 ¥5,000）・按用户 ${yen(B.recU)}（月度的2成）。超过时“API 成本分析”显示 🟡80%・🔴100%，用户行显示 ⚠。保存位置：仅此管理设备。`,
      `Recomendado: mensual ${yen(B.recM)} (1,5× la previsión ${yen(B.land)}, mín. ¥5.000) · por usuario ${yen(B.recU)} (20 % del mensual). Al superarlo, «Análisis de costes» muestra 🟡80 % / 🔴100 % y ⚠ en la fila. Se guarda solo en este equipo.`);
    const bt = set ? M("この値に直す", "Update to these values", "改为此值", "Actualizar a estos valores") : M("この値で設定する", "Set these values", "按此值设置", "Definir estos valores");
    return `<div class="v113adm-bud" data-v113adm="bud" data-noi18n="">` +
      `<p class="v113adm-bh" role="status">${E(st)}</p>` +
      `<div class="v113adm-bf"><label class="v113adm-lb">${E(M("月次予算（円）", "Monthly budget (¥)", "月度预算（日元）", "Presupuesto mensual (¥)"))}<input class="sel n v113adm-in" id="v113budM" type="number" min="0" step="500" inputmode="numeric" value="${E(String(vm))}"></label>` +
      `<label class="v113adm-lb">${E(M("ユーザー別の警戒ライン（円／月）", "Per-user alert line (¥/month)", "按用户的警戒线（日元／月）", "Alerta por usuario (¥/mes)"))}<input class="sel n v113adm-in" id="v113budU" type="number" min="0" step="500" inputmode="numeric" value="${E(String(vu))}"></label>` +
      `<button type="button" class="btn v113adm-b" data-v113adm-go="bud">${E(bt)}</button></div>` +
      `<p class="v113adm-note">${E(why)}</p><p class="v113adm-msg" role="status" data-v113adm="budmsg"></p></div>`;
  }
  V.budHtml = budHtml;
  if (typeof W.v63aCardHtml === "function" && !W.v63aCardHtml.__v113adm) {
    const o = W.v63aCardHtml;
    const f = function () {
      const h = o.apply(this, arguments);
      if (!on("a2") || typeof h !== "string" || h.indexOf('id="v112admLine"') < 0) return h;
      try {
        const i = h.indexOf('id="v112admLine"');
        const j = h.indexOf('<p class="b">', i);
        if (j < 0) return h;
        const k = h.indexOf("</p>", j);
        if (k < 0) return h;
        cnt("a2html");
        return h.slice(0, j) + budHtml() + h.slice(k + 4);
      } catch (e) { err("a2", e); return h; }
    };
    f.__v113adm = 1;
    W.v63aCardHtml = f;
  }
  function budSave(b) {
    const box = b.closest('[data-v113adm="bud"]');
    if (!box) return;
    const m = parseInt(($("#v113budM", box) || {}).value, 10), u = parseInt(($("#v113budU", box) || {}).value, 10);
    const msg = $('[data-v113adm="budmsg"]', box);
    if (!(m > 0) && !(u > 0)) { setText(msg, M("金額を入れてください（0 より大きい数）", "Enter an amount (more than 0)", "请输入金额（大于 0 的数）", "Introduzca un importe (mayor que 0)")); return; }
    const ok = V.budSet(m > 0 ? m : null, u > 0 ? u : null);
    if (!ok) { setText(msg, M("保存できませんでした（この端末の保存が使えません）", "Could not save (this device's storage is unavailable)", "无法保存（此设备的存储不可用）", "No se pudo guardar (almacenamiento no disponible)")); return; }
    const t = document.createElement("div");
    t.innerHTML = budHtml();
    const n = t.firstElementChild;
    box.replaceWith(n);
    setText($('[data-v113adm="budmsg"]', n), M(`保存しました（${V.ymdhm(Date.now())}・この管理の端末）`, `Saved (${V.ymdhm(Date.now())}, this admin device)`, `已保存（${V.ymdhm(Date.now())}・此管理设备）`, `Guardado (${V.ymdhm(Date.now())}, este equipo)`));
    safe(() => { if (typeof toast === "function") toast(M("月次予算と警戒ラインを保存しました", "Saved the budget and alert line", "已保存月度预算和警戒线", "Presupuesto y alerta guardados")); }); // eslint-disable-line no-undef
  }

  /* ════════════ A3：実際に届く先 ════════════ */
  const okTxt = () => M("届く", "Delivered", "会送达", "Se entrega");
  const stopTxt = () => M("止まっている", "Stopped", "已停止", "Detenido");
  const unkTxt = () => M("確かめられません", "Cannot confirm", "无法确认", "No se puede confirmar");
  function digNode() {
    const R = V.digRows();
    if (!R) return null;
    const box = el("div", "v113adm-dig");
    box.setAttribute("data-v113adm", "dig"); box.setAttribute("data-noi18n", "");
    box.appendChild(el("h4", "v113adm-dh", M("実際に届く先", "Where notices actually go", "实际送达的对象", "Dónde llegan realmente los avisos")));
    if (!R.rows.length) {
      box.appendChild(el("p", "v113adm-ds", M("メール通知を登録したお客様はまだいません（宛先はお客様が各自の通知センターで登録します）。", "No customer has registered email notices yet (customers register addresses in their own notification center).", "还没有客户登记邮件通知（收件地址由客户在各自的通知中心登记）。", "Ningún cliente ha registrado avisos por correo (cada cliente los registra en su centro de avisos).")));
      return box;
    }
    box.appendChild(el("p", "v113adm-ds", M(`いま実際に届く宛先 ${R.ok}件・止まっている ${R.stop}件（宛先 ${R.rows.length}件のうち）。宛先はお客様が各自の通知センターで登録します。`, `${R.ok} addresses receive notices now · ${R.stop} stopped (of ${R.rows.length}). Customers register addresses in their own notification center.`, `目前实际送达 ${R.ok} 个・已停止 ${R.stop} 个（共 ${R.rows.length} 个收件地址）。收件地址由客户在各自的通知中心登记。`, `${R.ok} direcciones reciben avisos · ${R.stop} detenidas (de ${R.rows.length}). Cada cliente registra su dirección en su centro de avisos.`)));
    const tw = el("div", "tw v113adm-dtw");
    const tb = el("table", "v113adm-dt");
    const th = el("thead"), hr = el("tr");
    const HD = [M("誰に", "To whom", "发给谁", "A quién"), M("どの知らせ", "Which notice", "哪种通知", "Qué aviso"), M("いま", "Now", "现在", "Ahora"), M("理由・次の一手", "Reason · next step", "原因・下一步", "Motivo · siguiente paso")];
    HD.forEach((t) => hr.appendChild(el("th", "", t)));
    /* スマホで縦に並べたときの見出し（PC では CSS で出さない） */
    const lbl = (i) => el("span", "v113adm-lbl", HD[i] + M("：", ": ", "：", ": "));
    th.appendChild(hr); tb.appendChild(th);
    const body = el("tbody");
    R.rows.forEach((x) => {
      [["dg", M("毎朝8時の要対応のまとめ", "8:00 daily summary of to-dos", "每天8点的待办汇总", "Resumen diario de pendientes (8:00)")], ["mw", M("バイヤーの返信のお知らせ（15分ごと）", "Buyer reply notice (every 15 min)", "买家回复通知（每15分钟）", "Aviso de respuesta de comprador (cada 15 min)")]].forEach(([k, nm], i) => {
        const tr = el("tr", "v113adm-dr");
        const S = x[k];
        if (i === 0) {
          const td = el("td", "v113adm-who"); td.rowSpan = 2;
          td.appendChild(lbl(0));
          td.appendChild(el("b", "", x.co));
          if (x.code) td.appendChild(el("span", "v113adm-code", " " + x.code));
          td.appendChild(el("span", "v113adm-to", x.to || M("（宛先なし）", "(no address)", "（无收件地址）", "(sin dirección)")));
          td.appendChild(el("small", "v113adm-sm", M(`要対応 ${x.items}件・最終更新 ${V.ymdhm(x.at) || "—"}・最終送信 ${V.ymdhm(x.sent) || "未送信"}`, `${x.items} to-dos · updated ${V.ymdhm(x.at) || "—"} · last sent ${V.ymdhm(x.sent) || "never"}`, `待办 ${x.items} 件・最后更新 ${V.ymdhm(x.at) || "—"}・最后发送 ${V.ymdhm(x.sent) || "未发送"}`, `${x.items} pendientes · actualizado ${V.ymdhm(x.at) || "—"} · último envío ${V.ymdhm(x.sent) || "nunca"}`)));
          tr.appendChild(td);
        }
        const tn = el("td", ""); tn.appendChild(lbl(1)); tn.appendChild(document.createTextNode(nm)); tr.appendChild(tn);
        const st = el("td", "v113adm-st " + (S.ok ? "ok" : S.unk ? "unk" : "stop"));
        st.appendChild(lbl(2)); st.appendChild(document.createTextNode(S.ok ? okTxt() : S.unk ? unkTxt() : stopTxt()));
        tr.appendChild(st);
        const why = el("td", "v113adm-why");
        why.appendChild(lbl(3));
        if (S.ok) why.appendChild(document.createTextNode(k === "dg" ? M("要対応がある朝に送ります（20時間に1回まで）", "Sent on mornings with to-dos (at most once per 20 h)", "有待办的早上发送（20小时内最多1次）", "Se envía las mañanas con pendientes (máx. 1 cada 20 h)") : M("返信が届いたら送ります（1日20通まで）", "Sent when a reply arrives (up to 20 a day)", "收到回复时发送（每天最多20封）", "Se envía al llegar una respuesta (hasta 20 al día)")));
        else if (S.unk) why.appendChild(document.createTextNode(M("同期サーバーの答えに、15分ごとのジョブ・メール中継の状態がありません（同期サーバーの「確かめる」で見られます）", "The server's answer lacks the 15-min job / relay state (see “Check” of the sync server)", "同步服务器的回答中没有每15分钟任务・邮件中转的状态（可在同步服务器的“确认”中查看）", "La respuesta del servidor no incluye la tarea de 15 min ni el reenvío (véalo en «Comprobar» del servidor)")));
        else { why.appendChild(el("span", "", S.why)); why.appendChild(el("span", "v113adm-nx", M("次の一手：", "Next: ", "下一步：", "Siguiente: ") + S.next + (S.more ? M(`（ほかに ${S.more}つ）`, ` (+${S.more} more)`, `（另有 ${S.more} 个）`, ` (+${S.more} más)`) : ""))); }
        tr.appendChild(why);
        body.appendChild(tr);
      });
    });
    tb.appendChild(body); tw.appendChild(tb); box.appendChild(tw);
    return box;
  }
  function paintDig() {
    const out = document.getElementById("digOut");
    if (!out) return false;
    const old = $('[data-v113adm="dig"]', out);
    if (!on("a3") || !V.dig) { if (old) old.remove(); out.querySelectorAll(".v113adm-old").forEach((x) => x.classList.remove("v113adm-old")); return false; }
    const tbl = out.querySelector(".tw:not(.v113adm-dtw)");
    const nn = Array.from(out.querySelectorAll("p.nn")).find((p) => /メール通知を登録したお客様はまだいません|No customer/.test(p.textContent || ""));
    if (!tbl && !nn && !/配信ジョブ|delivery job/.test(out.textContent || "")) return false;
    const n = digNode();
    if (!n) return false;
    if (old) old.replaceWith(n); else if (tbl) tbl.before(n); else out.appendChild(n);
    if (tbl && !tbl.classList.contains("v113adm-old")) tbl.classList.add("v113adm-old");
    if (nn && !nn.classList.contains("v113adm-old")) nn.classList.add("v113adm-old");
    cnt("paintDig");
    return true;
  }
  V.paintDig = paintDig;
  V.onDig = () => paintDig();
  /* 連携のタブで、まだ読んでいなければ1回だけ読む（読むだけ） */
  function autoDig() {
    if (!on("a3") || !on("autoDig") || V.digAuto || V.dig) return;
    const c = document.getElementById("admdig"), b = document.getElementById("digStat");
    if (!c || !b || b.disabled || !c.getClientRects().length) return;
    V.digAuto = Date.now();
    cnt("autoDig");
    safe(() => { const pw = (typeof SES !== "undefined" && SES && SES.apw) || ""; if (typeof W.syncCall === "function") W.syncCall("ping", { pw }).catch(() => { }); }, null, "ping"); // eslint-disable-line no-undef
    b.click();
  }
  V.autoDig = autoDig;

  /* ════════════ A1：業種を足す・直す ════════════ */
  const ML = () => W.V110MUST_LOGIC || null;
  function catNode() {
    const T = safe(() => ML().types(), []) || [];
    const profs = T.filter((t) => !t.sub && !t.v113add);
    const C = V.catLoad();
    const box = el("div", "v113adm-cat");
    box.setAttribute("data-v113adm", "cat"); box.setAttribute("data-noi18n", "");
    box.appendChild(el("h4", "v113adm-ch", M("業種を足す・直す", "Add or edit industries", "添加・修改行业", "Añadir o editar industrias")));
    box.appendChild(el("p", "v113adm-where", M("保存先：この管理の端末（このブラウザ）だけ。この端末の管理コンソールの表に効き、お客様の画面・ほかの端末の業種の判定には効きません。",
      "Saved on this admin device (this browser) only. It applies to this console's tables, not to customers' screens or other devices.",
      "保存位置：仅此管理设备（此浏览器）。只对此设备的管理控制台的表生效，对客户的画面・其他设备的行业判定无效。",
      "Se guarda solo en este equipo (este navegador). Se aplica a las tablas de esta consola, no a las pantallas de clientes ni a otros equipos.")));
    const f = el("div", "v113adm-cf");
    const lab = (t, c) => { const l = el("label", "v113adm-lb", t); l.appendChild(c); return l; };
    const sk = el("select", "sel v113adm-in"); sk.id = "v113catK"; sk.setAttribute("data-v113adm-ch", "catK");
    sk.appendChild(new Option(M("（新しい業種を足す）", "(Add a new industry)", "（添加新行业）", "(Añadir una industria nueva)"), ""));
    T.forEach((t) => sk.appendChild(new Option((t.v113add ? "＋ " : t.v113ed ? "✎ " : "") + t.label, t.key)));
    f.appendChild(lab(M("直す業種", "Industry to edit", "要修改的行业", "Industria a editar"), sk));
    const il = el("input", "sel v113adm-in"); il.id = "v113catL"; il.maxLength = 40; il.setAttribute("autocomplete", "off");
    f.appendChild(lab(M("名前", "Name", "名称", "Nombre"), il));
    const sp = el("select", "sel v113adm-in"); sp.id = "v113catP";
    profs.forEach((t) => sp.appendChild(new Option(t.label, t.key)));
    if (profs.some((t) => t.key === "other")) sp.value = "other";
    f.appendChild(lab(M("物差し（足すときだけ）", "Scale (new only)", "标尺（仅添加时）", "Escala (solo nuevas)"), sp));
    const iw = el("input", "sel v113adm-in"); iw.id = "v113catW"; iw.setAttribute("autocomplete", "off");
    iw.placeholder = M("例：甘酒、麹", "e.g. amazake, koji", "例：甜酒、曲", "p. ej. amazake, koji");
    f.appendChild(lab(M("商品名に入る言葉（読点で区切る）", "Words in the product name (comma-separated)", "商品名中包含的词（用逗号分隔）", "Palabras del nombre (separadas por comas)"), iw));
    const ih = el("input", "sel v113adm-in"); ih.id = "v113catH"; ih.setAttribute("inputmode", "numeric"); ih.setAttribute("autocomplete", "off");
    ih.placeholder = M("例：2206", "e.g. 2206", "例：2206", "p. ej. 2206");
    f.appendChild(lab(M("HS コードの頭（足すときだけ・任意）", "HS code prefix (new only, optional)", "HS 编码开头（仅添加时・可选）", "Inicio del código HS (solo nuevas, opcional)"), ih));
    const bs = el("div", "v113adm-cbs");
    const b1 = el("button", "btn v113adm-b", M("保存", "Save", "保存", "Guardar")); b1.type = "button"; b1.setAttribute("data-v113adm-go", "catSave");
    const b2 = el("button", "btn g v113adm-b", M("この業種の足し・直しを消す", "Remove this addition/edit", "删除此行业的添加・修改", "Quitar esta adición/edición")); b2.type = "button"; b2.setAttribute("data-v113adm-go", "catDel"); b2.hidden = true;
    bs.appendChild(b1); bs.appendChild(b2); f.appendChild(bs);
    box.appendChild(f);
    const n = C.add.length + Object.keys(C.edit).length;
    const msg = el("p", "v113adm-msg", n ? M(`この端末の足し・直し：${C.add.length}件・${Object.keys(C.edit).length}件（${V.ymdhm(C.at)}）`, `On this device: ${C.add.length} added · ${Object.keys(C.edit).length} edited (${V.ymdhm(C.at)})`, `此设备：添加 ${C.add.length} 个・修改 ${Object.keys(C.edit).length} 个（${V.ymdhm(C.at)}）`, `En este equipo: ${C.add.length} añadidas · ${Object.keys(C.edit).length} editadas (${V.ymdhm(C.at)})`) : "");
    msg.setAttribute("role", "status"); msg.setAttribute("data-v113adm", "catmsg");
    box.appendChild(msg);
    return box;
  }
  function catFill(box) {
    const k = ($("#v113catK", box) || {}).value || "";
    const C = V.catLoad();
    const T = safe(() => ML().types(), []) || [];
    const t = T.find((x) => x.key === k);
    const a = C.add.find((x) => x.key === k), e = C.edit[k];
    const set = (id, v) => { const x = $(id, box); if (x && x.value !== v) x.value = v; };
    set("#v113catL", t ? (t.label || "") : "");
    set("#v113catW", a ? a.kw.join("、") : e && e.kw ? e.kw.join("、") : "");
    set("#v113catH", a ? (a.hs || []).join("、") : "");
    const sp = $("#v113catP", box); if (sp) { sp.disabled = !!(k && !a); if (a && sp.value !== a.prof) sp.value = a.prof; }
    const ih = $("#v113catH", box); if (ih) ih.disabled = !!(k && !a);
    const del = $('[data-v113adm-go="catDel"]', box); if (del) del.hidden = !(a || e);
  }
  function paintCat() {
    const prod = document.getElementById("v112admProd");
    tog("v113adm-a1", on("a1") && !!prod);
    if (!prod) return false;
    const old = $('[data-v113adm="cat"]', prod);
    if (!on("a1")) { if (old) old.remove(); return false; }
    if (old) return false;
    const next = $(".v112adm-next", prod);
    const n = catNode();
    if (next) next.after(n); else prod.appendChild(n);
    catFill(n);
    cnt("paintCat");
    return true;
  }
  V.paintCat = paintCat;
  function catSave(b) {
    const box = b.closest('[data-v113adm="cat"]'); if (!box) return;
    const v = (id) => String(($(id, box) || {}).value || "");
    const key = v("#v113catK");
    const r = V.catPut({ key, label: v("#v113catL"), prof: v("#v113catP"), kw: v("#v113catW"), hs: v("#v113catH") });
    const msg = $('[data-v113adm="catmsg"]', box);
    if (!r.ok) { setText(msg, r.why === "label" ? M("名前を入れてください", "Enter a name", "请输入名称", "Introduzca un nombre") : M("足すときは、商品名に入る言葉か HS コードの頭を入れてください", "To add, enter words in the product name or an HS prefix", "添加时，请输入商品名中包含的词或 HS 编码开头", "Para añadir, indique palabras del nombre o un inicio de HS")); return; }
    repaintProd(r.key, M("保存しました（この管理の端末）", "Saved (this admin device)", "已保存（此管理设备）", "Guardado (este equipo)"));
  }
  function catDel(b) {
    const box = b.closest('[data-v113adm="cat"]'); if (!box) return;
    const key = String(($("#v113catK", box) || {}).value || "");
    if (!key || !V.catDel(key)) return;
    repaintProd("", M("消しました（この管理の端末）", "Removed (this admin device)", "已删除（此管理设备）", "Eliminado (este equipo)"));
  }
  function repaintProd(key, msgTxt) {
    const prod = document.getElementById("v112admProd");
    safe(() => { if (W.V112ADM && typeof W.V112ADM.paintProd === "function") W.V112ADM.paintProd(); }, null, "paintProd");
    const p2 = document.getElementById("v112admProd");
    if (p2 && p2 === prod) { const o = $('[data-v113adm="cat"]', p2); if (o) o.remove(); }
    paintCat();
    const box = $('[data-v113adm="cat"]');
    if (!box) return;
    const sk = $("#v113catK", box);
    if (sk && key && Array.from(sk.options).some((o) => o.value === key)) sk.value = key;
    catFill(box);
    setText($('[data-v113adm="catmsg"]', box), msgTxt);
  }

  /* ── 押したとき・選んだとき ── */
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v113adm-go]");
    if (!b || !on()) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.getAttribute("data-v113adm-go");
    if (k === "bud") safe(() => budSave(b), null, "budSave");
    else if (k === "catSave") safe(() => catSave(b), null, "catSave");
    else if (k === "catDel") safe(() => catDel(b), null, "catDel");
    cnt("go:" + k);
  }, true);
  document.addEventListener("change", (e) => {
    const s = e.target && e.target.closest && e.target.closest("[data-v113adm-ch]");
    if (!s || !on()) return;
    if (s.getAttribute("data-v113adm-ch") === "catK") safe(() => catFill(s.closest('[data-v113adm="cat"]')), null, "catFill");
  }, true);

  /* ── 描き直しの後 ── */
  function after() {
    if (!V.isAdm()) { tog("v113adm-a1", false); return; }
    safe(paintCat, null, "cat");
    safe(paintDig, null, "dig");
    safe(autoDig, null, "autoDig");
  }
  V.after = after;
  if (typeof W.renderAdmin === "function" && !W.renderAdmin.__v113adm) {
    const o = W.renderAdmin;
    const f = function () { const r = o.apply(this, arguments); safe(after, null, "after"); return r; };
    f.__v113adm = 1;
    W.renderAdmin = f;
  }
  /* 各社の商品を読み終えたら（22.12 が「商品・業種」を描き直す）、足す・直すの欄を戻す */
  if (typeof W.admInboxLoad === "function" && !W.admInboxLoad.__v113adm) {
    const o = W.admInboxLoad;
    const f = function () {
      const p = o.apply(this, arguments);
      const fin = () => safe(paintCat, null, "cat2");
      if (p && typeof p.then === "function") p.then(fin, fin); else fin();
      return p;
    };
    f.__v113adm = 1;
    W.admInboxLoad = f;
  }
  /* 管理コンソールの中のタブの切り替え（v84AdmGo）の後も、連携のタブなら1回だけ読む */
  if (typeof W.v84AdmGo === "function" && !W.v84AdmGo.__v113adm) {
    const o = W.v84AdmGo;
    const f = function () { const r = o.apply(this, arguments); safe(autoDig, null, "autoDig2"); return r; };
    f.__v113adm = 1;
    W.v84AdmGo = f;
  }
})();
