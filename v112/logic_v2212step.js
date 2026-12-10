/* 22.12 step（第23回 UAT 属性B の提案13）：STEP の進みと PI の「あと X つで PDF にできます」の型を、ほかの入力の窓・欄へ広げる（数えの部分）
   ・入力の窓・欄ごとに「何が埋まると何ができるか（ゴール）」と「Must（アプリが押したときに止める条件＝必須）」を表（FORMS）に持つ
     Must の数え方はアプリの止め方と同じ（例：商談＝バイヤー名・国〔dealSave〕・失注なら断られた理由）。業種で変わる所（宿題の窓）は 22.10 must の
     V110MUST_LOGIC.items をそのまま使う＝現在地バーの ％・ジャーニーの丸・宿題の窓の数と食い違わない（No.714 の考え）
   ・PI・会社の基本情報・書類・受注・出荷の上の札は pi のもの（ここでは数えない）
   ・公開：window.V112STEP_LOGIC = { forms, find(), count(def, root), hw(dialog) }（見せ方は rd_v112step.js）
   ・切り替え：V112STEP.sw = false で直す前（札・光る印・大きなボタンを全部外す）。V112STEP.opt.<win|hw|inl|big|glow>
   データは書き換えない。eval・new Function は使わない。外から来た文字は textContent で出す。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V112STEP === false) return;
  if (W.__v112stepL) return;
  W.__v112stepL = 1;
  const V = (W.V112STEP = Object.assign(W.V112STEP || {}, { ver: "22.12-step" }));
  if (V.sw !== false) V.sw = true;
  // win＝窓（#dw）の札／hw＝宿題の窓（22.10 must）／inl＝画面の中の欄（物流レートの手入力・出荷の予定）／big＝そろったら大きなボタン／glow＝次の欄を光らせる
  V.opt = Object.assign({ win: true, hw: true, inl: true, big: true, glow: true, dots: 8 }, V.opt || {});
  V.err = V.err || "";
  V.n = V.n || {};
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 160); };
  V.cnt = cnt; V.errf = err;
  const lang = () => { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const L4 = (a) => { if (!Array.isArray(a)) return String(a || ""); const l = lang(); return l === "en" ? a[1] : l === "zh" ? (a[2] || a[1]) : l === "es" ? (a[3] || a[1]) : a[0]; };
  V.lang = lang; V.L4 = L4;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const byId = (id, r) => { const e = D.getElementById(id); return e && (!r || r.contains(e)) ? e : null; };
  const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
  const val = (e) => String((e && e.value) || "").trim();

  /* ───── 入力の窓・欄の表 ─────
     id：名前／root(): 窓・欄の根（無ければ null）／goal：埋まると何ができるか（「〇〇できます」）／f：Must の欄（id・名前・済みの決め方 ok）
     go：アプリの押すボタン（そろったら大きなボタンでこれを押す）／ext：社外へ送る＝大きなボタンは押さずに本当の送信ボタンへ移って光らせる
     inl：画面の中の欄（大きなボタンを足さず、今のボタンを大きくする）／at：札を置く所（この要素の後ろ） */
  const NM = {
    buyer: ["バイヤー名", "Buyer name", "买家名称", "Nombre del comprador"],
    cty: ["国", "Country", "国家", "País"],
    why: ["断られた理由", "Reason for losing", "被拒原因", "Motivo de la pérdida"],
    co: ["会社名", "Company name", "公司名称", "Nombre de la empresa"],
    biz: ["業種・業態", "Business type", "行业·业态", "Tipo de negocio"],
    task: ["タスク名", "Task name", "任务名称", "Nombre de la tarea"],
    end: ["終了日（開始日より後）", "End date (after the start)", "结束日（晚于开始日）", "Fecha de fin (después del inicio)"],
    title: ["タイトル", "Title", "标题", "Título"],
    from: ["貴社のメールアドレス", "Your email address", "贵司邮箱", "Su correo"],
    subj: ["件名", "Subject", "主题", "Asunto"],
    body: ["本文", "Message", "正文", "Mensaje"],
    docs: ["要る書類", "Documents needed", "所需文件", "Documentos"],
    date: ["日付", "Date", "日期", "Fecha"],
    head: ["見出し", "Heading", "标题", "Título"],
    name: ["商品名か会社名", "Product or company name", "商品名或公司名", "Producto o empresa"],
    want: ["知りたいこと", "What you want to know", "想了解的内容", "Qué quiere saber"],
    pol: ["仕出港", "Port of loading", "起运港", "Puerto de carga"],
    pod: ["仕向港", "Port of discharge", "目的港", "Puerto de destino"],
    price: ["運賃", "Freight", "运费", "Flete"],
    etd: ["出港日（ETD）", "Departure (ETD)", "离港日（ETD）", "Salida (ETD)"],
    eta: ["到着日（ETA）", "Arrival (ETA)", "到港日（ETA）", "Llegada (ETA)"],
    reg: ["対象（国・港）", "Area (country / port)", "对象（国家·港口）", "Zona (país / puerto)"],
    memo: ["内容", "Details", "内容", "Detalle"],
  };
  V.NM = NM;
  const dwRoot = (id) => { const e = D.getElementById(id); if (!e) return null; const r = e.closest("#dw, #pn, dialog") || null; return r && vis(e) ? r : null; };
  const f = (id, nm, ok) => ({ id, nm, ok });
  // 「知りたいこと：」のひな形の後ろが空か（規制の調査の依頼で、アプリが本文に入れるひな形）
  const wantOk = (e) => { const t = String((e && e.value) || ""); const m = t.match(/(知りたいこと|What I want to know)\s*[:：]([\s\S]*?)(希望の時期|Timing\s*:|$)/); return m ? !!m[2].trim() : !!t.trim(); };
  const FORMS = [
    // 記録した後（「✓ 記録しました」が出て、ボタンが「続けてもう1件記録する」になる）は札を出さない
    { id: "deal", root: () => dwRoot("dfSave"), saved: () => /記録しました|Recorded|已记录|Registrad/.test(String((D.getElementById("dfAI") || {}).textContent || "")), goal: ["商談を記録できます", "You can record the meeting", "可以记录商谈", "Puede registrar la reunión"], go: "dfSave",
      f: () => [f("dfB", NM.buyer), f("dfC", NM.cty), byId("dfSt") && byId("dfSt").value === "失注" ? f("dfWhy", NM.why) : null] },
    { id: "buyer", root: () => dwRoot("mbGo"), goal: ["バイヤーを登録できます", "You can register the buyer", "可以登记买家", "Puede registrar al comprador"], go: "mbGo",
      f: () => [f("mbCo", NM.co), f("mbCty", NM.cty), f("mbBiz", NM.biz)] },
    { id: "buyer2", root: () => dwRoot("b30esv"), goal: ["バイヤーを保存できます", "You can save the buyer", "可以保存买家", "Puede guardar al comprador"], go: "b30esv",
      f: () => [f("b30e_co", NM.co, (e) => !!val(e) || !!(e && (e.disabled || e.readOnly)))] },
    { id: "task", root: () => dwRoot("k30ngo"), goal: ["タスクを作れます", "You can create the task", "可以创建任务", "Puede crear la tarea"], go: "k30ngo",
      f: () => { const s = val(byId("k30ns")), e = val(byId("k30ne")); return [f("k30nn", NM.task), s && e && e < s ? f("k30ne", NM.end, () => false) : null]; } },
    { id: "thread", root: () => dwRoot("thNGo"), goal: ["スレッドを作れます", "You can start the thread", "可以新建话题", "Puede crear el hilo"], go: "thNGo",
      f: () => [f("thNT", NM.title)] },
    { id: "dm", root: () => dwRoot("dmSend"), goal: ["バイヤーに送れます", "You can send it to the buyer", "可以发送给买家", "Puede enviarlo al comprador"], go: "dmSend", ext: 1,
      f: () => [f("dmFrom", NM.from, (e) => /@/.test(val(e))), f("dmS", NM.subj), f("dmB", NM.body)] },
    { id: "docreq", root: () => dwRoot("d30rgo"), goal: ["書類の提出を頼めます", "You can request the documents", "可以请求提交文件", "Puede pedir los documentos"], go: "d30rgo",
      f: () => [{ id: "d30ri", nm: NM.docs, el: () => $("#d30ri input[type=checkbox]"), ok: () => !!$("#d30ri input:checked") }] },
    { id: "meet", root: () => dwRoot("mt30sv"), goal: ["会議を登録できます", "You can save the meeting", "可以登记会议", "Puede registrar la reunión"], go: "mt30sv",
      f: () => [f("mt30d", NM.date)] },
    { id: "str", root: () => dwRoot("stGo"), goal: ["強みを保存できます", "You can save the strength", "可以保存优势", "Puede guardar la fortaleza"], go: "stGo",
      f: () => [f("stT", NM.head)] },
    { id: "rename", root: () => dwRoot("prnGo"), goal: ["名前を直せます", "You can save the name", "可以修改名称", "Puede guardar el nombre"], go: "prnGo",
      f: () => [{ id: "prnItem", nm: NM.name, ok: () => !!(val(byId("prnItem")) || val(byId("prnCo"))) }] },
    { id: "ask", root: () => dwRoot("s30tgo"), goal: ["STANDAGE に頼めます", "You can send it to STANDAGE", "可以提交给 STANDAGE", "Puede enviarlo a STANDAGE"], go: "s30tgo",
      f: () => { const b = byId("s30tb"); const tmpl = b && /(知りたいこと|What I want to know)\s*[:：]/.test(b.value || ""); return [f("s30ts", NM.subj), tmpl ? f("s30tb", NM.want, wantOk) : null]; } },
    // 画面の中の欄（今のボタンが欄のすぐ横＝大きなボタンを足さず、そろったら今のボタンを大きくする）
    { id: "rate", inl: 1, root: () => { const b = byId("frAdd"); return b && vis(b) ? (b.closest(".c") || b.parentElement) : null; }, at: () => { const b = byId("frAdd"); return b ? b.parentElement : null; }, before: 1,
      goal: () => { const a = W.V90F && W.V90F.ansLeg; return a && a.id ? [a.id + " の見積を荷主に返せます", "You can send the quote for " + a.id, "可以向货主回复 " + a.id + " 的报价", "Puede enviar la cotización de " + a.id] : ["レートを登録できます", "You can add the rate", "可以登记运价", "Puede añadir la tarifa"]; }, go: "frAdd",
      f: () => [f("frPol", NM.pol), f("frPod", NM.pod), f("frPrice", NM.price, (e) => /\d/.test(val(e)))] },
    { id: "situ", inl: 1, root: () => { const e = byId("fsReg"); return e && vis(e) ? (e.closest(".c") || e.parentElement) : null; }, at: () => { const e = byId("fsReg"); return e ? e.closest(".rw, .g2, div") : null; }, before: 1,
      goal: ["情勢メモを登録できます", "You can save the note", "可以登记动态备忘", "Puede guardar la nota"], go: () => $$("button", (byId("fsReg") || D.body).closest(".c") || D.body).find((b) => /情勢メモを登録|Save note|登记/.test(b.textContent || "")) || null,
      f: () => [f("fsReg", NM.reg), f("fsT", NM.memo)] },
    { id: "plan", inl: 1, touchOnly: 1, root: () => { const s = byId("v107sEtd"); return s && vis(s) ? s.closest(".v107o-sec") : null; }, at: () => { const s = byId("v107sEtd"); const sec = s && s.closest(".v107o-sec"); return sec ? $("h4", sec) : null; },
      goal: ["出荷の予定を記録できます", "You can save the shipping dates", "可以记录出货日程", "Puede guardar las fechas"], go: () => { const s = byId("v107sEtd"); const sec = s && s.closest(".v107o-sec"); return sec ? $(".v107o-acts button", sec) : null; },
      f: () => [f("v107sEtd", NM.etd), f("v107sEta", NM.eta)] },
    // 出荷案件・物流の見積の依頼の前に足りないもの（22.06 v68 の窓「出荷案件を作るのに足りない項目」）：価格表・寸法・進出希望国の3つ（v68trNeed と同じ数え方）。
    // 窓の1行目「足りないのは〇〇です」と同じことを言うので、札が出ている間はその1行を隠す（置き換え）。入れるのは別の画面なので、次の一手は項目のボタンを光らせる
    { id: "need", root: () => { const b = $("#dw .v68trneedbox"); return b && vis(b) ? D.getElementById("dw") : null; }, at: () => $("#dw .v68trneedbox"), before: 1, total: 3, noBig: 1,
      goal: ["出荷案件と見積を作れます", "You can create the shipment case and quote", "可以创建出货案件和报价", "Puede crear el caso y la cotización"],
      // 項目のボタンは li の直下のもの（22.03 zs が li の中に隠れた ⓘ のボタンを先に足すので、1つ目の button を取らない）
      f: () => $$("#dw ul.v68trneed li").map((li, i) => { const b = $("b", li); const nm = String((b && b.textContent) || "").replace(/^\s*○\s*/, "").replace(/（[^）]*）|\([^)]*\)/g, "").trim(); return { id: "need" + i, nm, el: () => $(":scope > button", li) || $$("button", li).filter((x) => x.getClientRects().length).pop() || null, ok: () => false }; }) },
  ];
  V.FORMS = FORMS;

  // いま開いている（見えている）窓・欄。窓（#dw）は1つ・画面の中の欄は複数あり得る
  function find() {
    const out = [];
    FORMS.forEach((d) => {
      if (d.inl ? !V.opt.inl : !V.opt.win) return;
      try { const r = d.root(); if (r && vis(r) && !(d.saved && d.saved())) out.push({ d, r }); } catch (e) { err("find " + d.id, e); }
    });
    return out;
  }
  // 1つの窓・欄の Must を数える：{ m, n, left, rows:[{id,nm,el,ok}], next }
  function count(d, root) {
    const rows = [];
    (d.f() || []).forEach((x) => {
      if (!x) return;
      const el = x.el ? x.el() : byId(x.id, root);
      if (!el) return;
      const ok = x.ok ? !!x.ok(el) : (el.type === "checkbox" ? el.checked : !!val(el));
      rows.push({ id: x.id, nm: x.nm, label: L4(x.nm), el, ok });
    });
    const left = rows.filter((x) => !x.ok);
    const m = Math.max(rows.length, d.total || 0);
    return { m, n: m - left.length, left: left.length, rows, next: left[0] || null, goal: L4(typeof d.goal === "function" ? d.goal() : d.goal) };
  }

  /* ───── 宿題の窓（22.10 must の openStep・dialog.v110m-sdlg）─────
     数＝must が窓に入れた V110MUST_LOGIC.items（d.__must・d.__todo）＝現在地バーの ％・丸と同じ。窓で入れた（まだ保存していない）行は「入れた」に数える */
  const STNM = [null, ["商品", "Product", "商品", "Producto"], ["展開国", "Markets", "目标国家", "Mercados"], ["規制", "Regulations", "法规", "Normativa"], ["商品紹介資料", "Sales deck", "商品介绍资料", "Presentación"], ["販路開拓", "Find buyers", "开拓买家", "Buscar compradores"], ["見積・契約", "Quote & contract", "报价·合同", "Cotización y contrato"], ["書類・出荷・入金", "Docs, shipping & payment", "单据·出货·收款", "Documentos, envío y cobro"]];
  V.STNM = STNM;
  function hw(dlg) {
    if (!dlg) return null;
    const todo = Array.isArray(dlg.__todo) ? dlg.__todo : null; const must = Array.isArray(dlg.__must) ? dlg.__must : null;
    if (!todo || !must) return null;
    const h = $("#v110m-sh", dlg); const m0 = h && String(h.textContent || "").match(/(?:STEP|PASO)\s*0?(\d)/); const st = m0 ? +m0[1] : 0;
    const M = W.V110MUST || {}; const s1 = st === 1 && !(M.opt && M.opt.s1);
    const rows = todo.map((x) => {
      const row = $('.v110m-row[data-key="' + (W.CSS && CSS.escape ? CSS.escape(x.key) : x.key) + '"]', dlg);
      const inp = row ? $(".v110m-in", row) : null; const sgo = row ? $(".v110m-sgo", row) : null;
      const typed = !!(inp && val(inp));
      return { key: x.key, label: x.label, who: x.who, base: x.src === "base", row, inp, sgo, typed };
    });
    const pend = rows.filter((x) => !x.typed);
    const baseLeft = s1 ? pend.filter((x) => x.base).length : pend.length;
    const extLeft = s1 ? pend.filter((x) => !x.base).length : 0;
    const mine = pend.filter((x) => x.inp);
    const bm = must.filter((x) => x && x.src === "base").length;
    return { st, s1, m: must.length, bm, todo: todo.length, left: baseLeft, ext: extLeft, typed: rows.filter((x) => x.typed).length, stg: pend.filter((x) => x.who === "stg" && !x.inp).length, sgo: pend.filter((x) => x.sgo).length, rows, pend, next: mine[0] || null, nextSgo: pend.find((x) => x.sgo) || null };
  }
  // 現在地バーのそのステップの残り（宿題の窓の数と同じかの確かめに使う・試験用）
  function jnyLeft(st) { try { const R = W.RDX && W.RDX._jny; const s = R && R.S && R.S[st - 1]; return s ? (typeof s.left === "number" ? s.left : (s.it || []).filter((x) => !x.ok).length) : null; } catch (e) { return null; } }

  W.V112STEP_LOGIC = { ver: V.ver, forms: FORMS, find, count, hw, jnyLeft, STNM, NM };
})();
