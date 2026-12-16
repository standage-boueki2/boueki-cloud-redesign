/* 22.18 aiq（12/16）：AI の答えの前提（頼み）を「画面と同じいまの状態」と「質問の国」にそろえる
   R768（質問の国だけ）：22.17 aiq の前提の行は「香港（質問の国）」になっていたが、頼み（q と sys）には
       ほかの国の行がそのまま残っていた（規制の表〔S5〕・国ごとの税の表〔S32〕・確定事項〔S31・S33〕・商談記録・受注・タスク・バイヤー・運賃・宅配便の日数、
       22.17 aiq 自身の「登録の進出希望国：香港・アメリカ・シンガポール…」の行、前の会話の要約）。案件の国＝質問の国（香港）のときは
       22.17 の「別の国の案件は使わない」も出ない → AI がアメリカ・シンガポールの説明を足していた。
     直し：質問に国があり、比べる質問でないときだけ、21.42 の v42Clean（全部の層が足し終えた q と sys が通る所）で、
       質問の国にふれず、ほかの国だけにふれる行（と、その続きの字下げの行）を外す。進出希望国の並びは質問の国だけに。
       「答えに使う国」の1行を足す。AI の答え（llmAsk の r.txt）からも、ほかの国だけの行・見出しの節を外す（opt.cut）。
   N7（タスクの進捗は？）：土台 21.0 の __brain210 が「タスク|進捗」を全社の Ver1.0 の集計（v1Ask）で答えていた（AI を呼ばない）。
     直し：v1Ask を包み、自分のタスクの質問は「この商品のタスク・案件・いまここ・次の一手」で答える。全社の数は最後に参考の1行だけ。
   N8（足りない情報は？）：AI の頼みに7つのステップの状態が無く、見本は「充足度 100%」だけ → AI が「不足なし」。
     直し：bnAsk（21.x の土台の AI の前の早い答え）を包み、足りない情報の質問は画面の7つのステップの足りない項目（V118JNY.state().missing）
       ＋外装の寸法（22.01 hear の v101dims）で答える。AI への頼みにも【いまの状態】の節を足す（opt.st）。
   N9（現在地）：AI の頼みに7つのステップの現在地が無く、案件の「ステップ 1/7」と 21.92 の「いまの段階（10段階の n）」の欄があった。
     直し：頼みに【いまの状態】（いまここ STEP 0n）を足し、案件の「ステップ n/7」は「案件の手続き n/7」と言い換える。
       21.92 の v92aiRoadHtml の「いまの段階（10段階）」と3つの手順を、7つのステップのいまここ・次の一手・足りない項目に置き換える（押す先も）。
   R772（綿のズボンの 16.6% をジャケット・シャツに使えるか）：衣料の商品で、質問に別の品目が出たら、22.17 rule の品目ごとの表（V117RULE.APP）から
       その品目の率を頼みに足し（opt.hs）、答えの後ろにも表の率を出す（表に無いものは「要確認」）。
   R773 の頼みの側（rule の NOTE）：22.17 aiq の税の行は、運賃・保険が未入力の概算でも「課税価格＝CIF」と書いていた → 「課税価格＝FOB（運賃と保険は未入力…）」に（opt.cif）。
   C4（ほかの案件・会社の文言）：頼みの「同じアカウントの他の商品」（kbProducts）に、見本のほかの会社の商品が並んでいた → 今の会社の商品だけに。
   画面の正：jny の V118JNY.state()（tmp\qa118\jny\STATE.md）。無いとき（/L-aiq.html だけ）は RDX.jnyNow() から同じ形に作る。
   切り替え：V118AIQ.sw = false で 22.17 と同じ。V118AIQ.opt.<st|task|miss|road|only|cut|hs|c4|nowfix|pool|cif> = false で1つずつ。
   見張りのタイマー・常時の MutationObserver は使わない。#well は触らない（AI の答えの文だけ）。標準の確認の窓は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v118aiq) return;
  W.__v118aiq = 1;
  const V = (W.V118AIQ = {
    v: "22.18 aiq", sw: true,
    opt: { st: true, task: true, miss: true, road: true, only: true, cut: true, hs: true, c4: true, nowfix: true, pool: false, cif: true },
    err: null, errs: [],
    n: { ask: 0, stBlk: 0, only: 0, drop: 0, cut: 0, task: 0, miss: 0, road: 0, hs: 0, hsPost: 0, c4: 0, step: 0, nowfix: 0, tg: 0, cif: 0 },
    ms: { add: 0, clean: 0, cut: 0, post: 0, ans: 0, max: 0 }, // 包みの中で使った時間（ミリ秒の合計・1回の最大）
    last: null, ans: {}
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } try { if (typeof I18N !== "undefined" && I18N.lang) return I18N.lang; } catch (e) { /* 無い版 */ } return "ja"; } // eslint-disable-line no-undef
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const D0 = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const TEN0 = () => { try { return (typeof TEN !== "undefined" && TEN) ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const TENS0 = () => { try { return (typeof TENS !== "undefined" && Array.isArray(TENS)) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const pad = (n) => (+n < 10 ? "0" : "") + (+n || 0);
  V.M = M; V.E = E;

  /* ════════════ 1. 画面の正（7つのステップ） ════════════ */
  const SN = {
    1: ["商品", "Product", "商品", "Producto"], 2: ["展開国", "Target countries", "目标国家", "Países objetivo"], 3: ["規制", "Regulations", "法规", "Normativa"],
    4: ["商品紹介資料", "Sales deck", "产品介绍资料", "Presentación comercial"], 5: ["販路開拓", "Finding buyers", "开拓销路", "Búsqueda de compradores"],
    6: ["見積・契約", "Quote & contract", "报价・合同", "Cotización y contrato"], 7: ["書類・出荷・入金", "Documents, shipping & payment", "单证・出货・收款", "Documentos, envío y cobro"]
  };
  const SKEY = { 1: "item", 2: "cty", 3: "ops:reg", 4: "deck", 5: "db", 6: "dash:case", 7: "ops:doc" };
  const STJ = { done: "済み", gap: "抜け", now: "いまここ", todo: "この先" };
  const li = () => { const l = lang(); return l === "en" ? 1 : l === "zh" ? 2 : l === "es" ? 3 : 0; };
  function stepNm(no, nm) { const a = SN[no]; if (!a) return String(nm || ""); const i = li(); return i === 0 ? String(nm || a[0]) : a[i]; }
  const cutT = (t) => { const s = String(t || "").trim(); const m = s.match(/^(.*\S)\s*[（(〔][^（）()〔〕]*[）)〕]\s*$/); return m && m[1].length >= 4 ? m[1] : s; };
  const keyOf = (g) => (g && g.k ? (g.k === "case" ? "dash:case" : String(g.k)) : "");
  function stRdx() {
    const R0 = W.RDX;
    if (!R0) return null;
    let R = null;
    try { R = typeof R0.jnyNow === "function" ? R0.jnyNow() : R0._jny; } catch (e) { err("jnyNow", e); R = null; }
    if (!R || !Array.isArray(R.S) || R.S.length < 7) return null;
    const now = typeof R.now === "number" ? R.now : R.S.findIndex((x) => x && x.now);
    const T = TEN0() || {};
    const out = { item: T.item || "", co: T.co || "", cur: now + 1, curName: (R.S[now] && R.S[now].nm) || "", steps: [], missing: [], next: null, src: "rdx", ok: true };
    out.steps = R.S.map((x, i) => ({ no: x.no || i + 1, name: x.nm || "", pct: i < 4 ? (+x.pct || 0) : null, st: x.now ? "now" : (+x.pct || 0) >= 100 ? "done" : x.gap ? "gap" : "todo", who: "", left: (x.it || []).filter((y) => y && !y.ok).length }));
    R.S.forEach((x, i) => { if (!(x.gap || x.now)) return; (x.it || []).forEach((y) => { if (y && !y.ok) out.missing.push({ no: x.no || i + 1, label: cutT(y.t), full: String(y.t || ""), key: keyOf(y.go), who: "" }); }); });
    out.missing = out.missing.slice(0, 12);
    if (R.nextItem) { const i = R.S.indexOf(R.nextStep); out.next = { label: cutT(R.nextItem.t), full: String(R.nextItem.t || ""), key: keyOf(R.nextItem.go), no: i >= 0 ? i + 1 : out.cur, who: "", kind: "jny" }; }
    else if (out.missing[0]) out.next = Object.assign({ kind: "jny" }, out.missing[0]);
    return out;
  }
  function dimsMiss() {
    const T = TEN0();
    const f = G("v101dims");
    if (!T || !T.item || !f) return null;
    const d = f(T);
    if (!d || d.ok) return null;
    return { label: "外装（カートン）の寸法・重さ・入数", miss: (d.missing || []).slice(0, 5).map(String), no: 7, key: "item", who: "you" };
  }
  function st() {
    let s = null;
    try { const J = W.V118JNY; if (J && J.sw !== false && typeof J.state === "function") { s = J.state(); s = s && s.cur ? Object.assign({ src: "jny" }, s) : null; } } catch (e) { err("st.jny", e); s = null; }
    if (!s) { try { s = stRdx(); } catch (e) { err("st.rdx", e); s = null; } }
    if (!s) return null;
    try { s.dims = dimsMiss(); } catch (e) { err("dims", e); s.dims = null; }
    return s;
  }
  V.st = st;
  // 足りない項目（画面の順）＋外装の寸法
  function missList(S) {
    const L = [], seen = new Set();
    ((S && S.missing) || []).forEach((x) => { const k = x && x.label; if (!k || seen.has(k)) return; seen.add(k); L.push(x); });
    if (S && S.dims && !L.some((x) => /外装|カートン|寸法/.test(String(x.label)))) L.push(S.dims);
    return L;
  }
  V.missList = missList;
  const nameOf = (S, no) => { const x = ((S && S.steps) || []).find((y) => y.no === no); return x ? x.name : ""; };
  const whoTxt = (w) => (w === "stg" ? M("STANDAGE の番", "STANDAGE's turn", "STANDAGE 负责", "turno de STANDAGE") : w === "you" ? M("あなたの番", "your turn", "由您处理", "su turno") : "");
  function btn(key, label, cls) { return key ? `<button type="button" class="btn ${cls == null ? "g" : cls}" data-act="v92ai.go" data-arg="${E(key)}">${E(label)}</button>` : ""; }
  const SEP = () => M("・", ", ", "、", ", ");
  const DOT = () => M("・", ", ", "・", ", ");
  const PAR = (x) => M("（" + x + "）", " (" + x + ")", "（" + x + "）", " (" + x + ")");
  function nowP(S) {
    return `<p>${E(M("いまここ：", "You are here: ", "当前位置：", "Está aquí: "))}<b>${E("STEP " + pad(S.cur) + " " + stepNm(S.cur, S.curName))}</b>${E(M("（画面の7つのステップと同じ）", " (same as the 7 steps on screen)", "（与画面的7个步骤相同）", " (igual que los 7 pasos en pantalla)"))}</p>`;
  }
  function gapP(S) {
    const g = (S.steps || []).filter((x) => x.st === "gap");
    if (!g.length) return "";
    return `<p>${E(M("抜け（いまここより前で終わっていない）：", "Gaps (unfinished steps before this one): ", "遗漏（当前之前未完成的步骤）：", "Pendientes (pasos anteriores sin terminar): "))}${E(g.map((x) => "STEP " + pad(x.no) + " " + stepNm(x.no, x.name) + (x.left ? M("（あと ", " (", "（还剩 ", " (faltan ") + x.left + M("）", " left)", "）", ")") : "")).join(SEP()))}</p>`;
  }
  function nextP(S) {
    const n = S.next;
    if (!n || !n.label) return "";
    return `<p>${E(M("次の一手：", "Next step: ", "下一步：", "Siguiente paso: "))}<b>${E(n.label)}</b>${E(n.no ? PAR("STEP " + pad(n.no) + (n.who ? DOT() + whoTxt(n.who) : "")) : "")} ${btn(n.key || SKEY[n.no] || "", M("この画面を開く", "Open this screen", "打开此画面", "Abrir esta pantalla"), "")}</p>`;
  }

  /* ════════════ 2. 定型の質問の答え（AI を呼ばない・画面と同じ） ════════════ */
  function tasksOf() {
    const d = D0();
    const L = d && Array.isArray(d.tasks) ? d.tasks : [];
    const all = [];
    L.forEach((t) => { if (!t) return; all.push(t); (t.kids || []).forEach((k) => { if (k) all.push(k); }); });
    return all;
  }
  const isOpen = (t) => !/完了|中止/.test(String(t.st || ""));
  function todayS() { try { if (typeof TODAYS !== "undefined" && TODAYS) return String(TODAYS); } catch (e) { /* 次へ */ } return new Date().toISOString().slice(0, 10); } // eslint-disable-line no-undef
  function addDays(s, n) { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function caseOf() {
    const d = D0();
    const s = d && d.ship;
    if (!s || !s.no) return null;
    let stp = 0, n = 0, t = "";
    try {
      const ST = typeof shipSteps === "function" ? shipSteps() : null; // eslint-disable-line no-undef
      const k = typeof shipStep !== "undefined" ? +shipStep || 0 : 0; // eslint-disable-line no-undef
      if (ST && ST.length) { n = ST.length; stp = k + 1; t = ST[k] ? String(ST[k].t || "") : ""; }
    } catch (e) { /* 手続きなし */ }
    return { no: String(s.no), buyer: String(s.buyer || ""), cty: String(s.country || ""), qty: String(s.qty || "").replace(/（[^）]*）/g, ""), stp, n, t };
  }
  let POOL = "";
  function ansTask(pool) {
    const S = st();
    const T = TEN0() || {};
    const all = tasksOf();
    const td = todayS(), wk = addDays(td, 7);
    const open = all.filter(isOpen).sort((a, b) => String(a.e || "9999").localeCompare(String(b.e || "9999")));
    const late = open.filter((t) => t.e && String(t.e) < td);
    const soon = open.filter((t) => t.e && String(t.e) >= td && String(t.e) <= wk);
    const done = all.filter((t) => /完了/.test(String(t.st || ""))).length;
    let h = `<p><b>${E(F(M("「{i}」のタスクと進み", "Tasks and progress for “{i}”", "“{i}”的任务与进度", "Tareas y avance de «{i}»"), { i: T.item || "" }))}</b>${T.co ? E(PAR(T.co)) : ""}</p>`;
    if (S && S.cur) h += nowP(S) + gapP(S) + nextP(S);
    if (all.length) {
      h += `<p>${E(F(M("タスク：未完了 {o}件（期限切れ {l}件・7日以内 {w}件）／全 {n}件のうち完了 {d}件", "Tasks: {o} open ({l} overdue, {w} due within 7 days) / {d} of {n} done", "任务：未完成 {o} 件（逾期 {l} 件・7天内到期 {w} 件）／共 {n} 件中已完成 {d} 件", "Tareas: {o} abiertas ({l} vencidas, {w} vencen en 7 días) / {d} de {n} hechas"), { o: open.length, l: late.length, w: soon.length, n: all.length, d: done }))}</p>`;
      if (open.length) {
        h += `<ul class="v118aiq-tl">${open.slice(0, 6).map((t) => `<li>${E(String(t.n || ""))}${((x) => (x ? E(PAR(x)) : ""))([t.e ? M("期限 ", "due ", "期限 ", "vence ") + t.e : "", late.indexOf(t) >= 0 ? M("期限切れ", "overdue", "已逾期", "vencida") : "", String(t.st || "")].filter(Boolean).join(SEP()))}</li>`).join("")}</ul>`;
        if (open.length > 6) h += `<p>${E(F(M("ほか {n}件はタスクの画面にあります。", "{n} more are on the Tasks screen.", "其余 {n} 件在任务画面中。", "Otras {n} están en la pantalla de tareas."), { n: open.length - 6 }))} ${btn("task", M("タスクを開く", "Open tasks", "打开任务", "Abrir tareas"))}</p>`;
      }
    } else h += `<p>${E(M("この商品のタスクは、まだありません。", "There are no tasks for this product yet.", "此商品还没有任务。", "Este producto aún no tiene tareas."))}</p>`;
    const C = caseOf();
    if (C) h += `<p>${E(M("案件：", "Deal: ", "案件：", "Operación: "))}${E(C.no + " " + C.buyer + (C.cty ? PAR(C.cty) : "") + (C.qty ? " " + C.qty : "") + (C.stp ? M("／出荷の手続き ", " / shipping procedure ", "／出货手续 ", " / trámite de envío ") + C.stp + "/" + C.n + (C.t ? PAR(C.t) : "") : ""))}</p>`;
    if (on("pool") && pool) h += `<p>${E(pool)}</p>`;
    V.n.task++;
    return { a: h, c: M("根拠：画面の7つのステップと、この商品のタスク・案件（登録データ）", "Source: the 7 steps on screen and this product's tasks and deal (your data)", "依据：画面的7个步骤，以及此商品的任务・案件（登记数据）", "Fuente: los 7 pasos en pantalla y las tareas y la operación de este producto (sus datos)"), v118aiq: "task" };
  }
  function ansMiss() {
    const S = st();
    if (!S || !S.cur) return null;
    const T = TEN0() || {};
    const L = missList(S);
    let h = `<p><b>${E(F(M("「{i}」で足りない情報（画面の7つのステップと同じ）：{n}件", "Missing information for “{i}” (same as the 7 steps on screen): {n}", "“{i}”缺少的信息（与画面的7个步骤相同）：{n} 项", "Información que falta en «{i}» (igual que los 7 pasos en pantalla): {n}"), { i: T.item || "", n: L.length }))}</b></p>`;
    if (L.length) {
      h += `<ol class="v92ai-steps v118aiq-ml">${L.map((x, i) => `<li><b>${E(x.label)}</b><span>${E("STEP " + pad(x.no) + " " + stepNm(x.no, nameOf(S, x.no)) + (x.who ? DOT() + whoTxt(x.who) : "") + (x.miss && x.miss.length ? PAR(x.miss.join(SEP())) : ""))}</span>${btn(x.key || SKEY[x.no] || "", i === 0 ? M("この画面を開く", "Open this screen", "打开此画面", "Abrir esta pantalla") : M("開く", "Open", "打开", "Abrir"), i === 0 ? "" : "g")}</li>`).join("")}</ol>`;
    } else {
      h += `<p>${E(F(M("いまここ（STEP {s} {nm}）までに足りない項目はありません。", "Nothing is missing up to where you are (STEP {s} {nm}).", "到当前位置（STEP {s} {nm}）为止没有缺少的项目。", "No falta nada hasta donde está (STEP {s} {nm})."), { s: pad(S.cur), nm: stepNm(S.cur, S.curName) }))}</p>`;
    }
    h += nowP(S) + (L.length ? "" : nextP(S));
    V.n.miss++;
    return { a: h, c: M("根拠：画面の7つのステップ（いまここ・抜け）と商品の登録", "Source: the 7 steps on screen (current step and gaps) and your product data", "依据：画面的7个步骤（当前位置・遗漏）与商品登记", "Fuente: los 7 pasos en pantalla (paso actual y pendientes) y los datos del producto"), v118aiq: "miss" };
  }
  function ansNow() {
    const S = st();
    if (!S || !S.cur) return null;
    const L = missList(S).slice(0, 3);
    let h = nowP(S) + gapP(S) + nextP(S);
    if (L.length > 1) h += `<ol class="v92ai-steps v118aiq-ml">${L.map((x, i) => `<li><b>${E(x.label)}</b><span>${E("STEP " + pad(x.no) + " " + stepNm(x.no, nameOf(S, x.no)))}</span>${btn(x.key || SKEY[x.no] || "", i === 0 ? M("この画面を開く", "Open this screen", "打开此画面", "Abrir esta pantalla") : M("開く", "Open", "打开", "Abrir"), i === 0 ? "" : "g")}</li>`).join("")}</ol>`;
    return { a: h, c: M("根拠：画面の7つのステップ（いまここ・抜け・次の一手）", "Source: the 7 steps on screen (current step, gaps, next step)", "依据：画面的7个步骤（当前位置・遗漏・下一步）", "Fuente: los 7 pasos en pantalla (paso actual, pendientes, siguiente)"), v118aiq: "now" };
  }
  // 質問の文から、どの定型の答えか（当たらなければ ""）
  const RE_ALL = /全社|Ver ?1|ver1|本番|他社|ほかの会社|みんな|全体の傾向|傾向|統計|平均|議事録|商談記録|会議メモ|話題/i;
  const RE_TASK = /タスク|進捗|進み具合|どこまで進|task|progress|任务|进度|tarea|progreso/i;
  const RE_TASKX = /商談|バイヤー|出荷|書類/;
  const RE_MISS = /足りな|不足|埋め(る|て|た)|何が必要|充足|完成度|未登録|missing|lacking|缺少|不足的|falta/i;
  const RE_MISSX = /書類|証明|ラベル|認証|許可|規制|関税|運賃|送料|税|バイヤー|資金|予算|人手/;
  const RE_NOW = /いまどこ|今どこ|現在地|どのステップ|どの段階|いまの段階|今の段階|何から|なにから|where am i|which step|current step/i;
  function kindOf(q) {
    const s = String(q || "").slice(0, 200);
    if (!s || RE_ALL.test(s)) return "";
    let qc = [];
    try { qc = W.V117AIQ && typeof W.V117AIQ.qCtys === "function" ? W.V117AIQ.qCtys(s) : []; } catch (e) { qc = []; }
    if (RE_TASK.test(s) && !(RE_TASKX.test(s) && !/タスク/.test(s))) return "task";
    if (RE_MISS.test(s) && !RE_MISSX.test(s) && !qc.length) return "miss";
    if (RE_NOW.test(s) && !qc.length) return "now";
    return "";
  }
  V.kindOf = kindOf;
  V.ans = { task: () => ansTask(POOL), miss: ansMiss, now: ansNow, of: (q) => { const k = kindOf(q); return k === "task" ? ansTask(POOL) : k === "miss" ? ansMiss() : k === "now" ? ansNow() : null; } };

  // N7：21.0 の __brain210 が「タスク|進捗」で呼ぶ全社の答え（v1Ask）→ 自分のタスクの質問は自分の答え（全社の数は最後に参考の1行）
  function poolLine(r) {
    try {
      const t = String((r && r.a) || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const m = t.match(/タスク（スケジュール進捗）\s*[：:]\s*全\s*([\d,]+)件・完了率\s*([\d.]+)%/);
      if (m) return F(M("参考（全社・Ver1.0）：タスク 全 {n}件・完了率 {r}%", "Ref. (company-wide, Ver1.0): {n} tasks, {r}% done", "参考（全公司・Ver1.0）：任务 {n} 件・完成率 {r}%", "Ref. (toda la empresa, Ver1.0): {n} tareas, {r}% hechas"), { n: m[1], r: m[2] });
    } catch (e) { err("pool", e); }
    return "";
  }
  function wrapV1() {
    if (typeof W.v1Ask !== "function" || W.v1Ask.__v118aiq) return;
    const v0 = W.v1Ask;
    const g = function (q) {
      try {
        if (on("task") && kindOf(q) === "task") {
          // 全社の数は既定では出さない（opt.pool=true で最後に参考の1行）。土台の rd_case は 40字以上の p.nn を「説明」に畳むので、出すときは短い1行
          if (on("pool")) { let r0 = null; try { r0 = v0.apply(this, arguments); } catch (e) { r0 = null; } POOL = poolLine(r0); }
          return ansTask(POOL);
        }
      } catch (e) { err("v1", e); }
      return v0.apply(this, arguments);
    };
    g.__v118aiq = 1;
    try { v1Ask = g; } catch (e) { W.v1Ask = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v1Ask !== g) W.v1Ask = g;
  }
  // N8：21.x の AI の前の早い答え（bnAsk）→ 足りない情報の質問は画面と同じ足りない項目で
  function wrapBn() {
    if (typeof W.bnAsk !== "function" || W.bnAsk.__v118aiq) return;
    const b0 = W.bnAsk;
    const g = function (q) {
      try {
        let skip = false;
        try { skip = typeof V186 !== "undefined" && V186 && V186.skipBn; } catch (e) { skip = false; } // eslint-disable-line no-undef
        if (!skip && on("miss") && kindOf(q) === "miss") { const r = ansMiss(); if (r) return r; }
      } catch (e) { err("bn", e); }
      return b0.apply(this, arguments);
    };
    g.__v118aiq = 1;
    try { bnAsk = g; } catch (e) { W.bnAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.bnAsk !== g) W.bnAsk = g;
  }

  /* ════════════ 3. 国の見分け（行に出てくる国） ════════════ */
  let MD = null;
  const EN_SKIP = /^(US|USA|U\.S\.|UK|EU|UAE?)$/;
  function mdict() {
    if (MD) return MD;
    const out = [];
    let base = [];
    try { base = W.V117AIQ && typeof W.V117AIQ.dict === "function" ? W.V117AIQ.dict() : []; } catch (e) { base = []; }
    let pods = {};
    try { pods = typeof FWD_POD !== "undefined" && FWD_POD ? FWD_POD : {}; } catch (e) { pods = {}; } // eslint-disable-line no-undef
    base.forEach(([c, nms]) => {
      const s = new Set();
      nms.forEach((n) => { n = String(n || "").trim(); if (n.length >= 2 && !EN_SKIP.test(n)) s.add(n); });
      if (c === "UAE") { s.add("UAE"); s.add("アラブ首長国連邦"); }
      const p = pods[c]; if (p && String(p).length >= 2 && p !== c) s.add(String(p));
      const L = [...s].map((n) => (/^[A-Za-z .'-]+$/.test(n) ? { n, re: new RegExp("(^|[^A-Za-z])" + n.replace(/[.]/g, "\\.") + "(?![A-Za-z])") } : { n }));
      out.push([c, L]);
    });
    MD = out;
    return MD;
  }
  const RE_EU = /(^|[^A-Za-z])(EU|Europe)(?![A-Za-z])|欧州|ヨーロッパ|欧盟/;
  function hitJa(s, n) {
    if (n === "インド") return /インド(?!ネシア|洋)/.test(s);
    if (n === "タイ") return /タイ(?![ァ-ヶー])/.test(s) && !/タイプ|タイミング|タイトル|タイル/.test(s);
    if (n === "中国") return /中国(?!語|地方|銀行)/.test(s);
    if (n === "チリ") return /チリ(?![ァ-ヶー])/.test(s) && !/チリソース|チリパウダー/.test(s);
    if (n === "ドイツ") return s.indexOf("ドイツ") >= 0;
    return s.indexOf(n) >= 0;
  }
  function ctysIn(s) {
    const out = new Set();
    if (!s) return out;
    mdict().forEach(([c, L]) => { if (L.some((x) => (x.re ? x.re.test(s) : hitJa(s, x.n)))) out.add(c); });
    if (RE_EU.test(s)) out.add("EU");
    return out;
  }
  V.ctysIn = ctysIn;
  const RE_CMP = /比べ|比較|違い|ちがい|どちら|どっち|どの国|ほかの国|他の国|候補の国|国ごと|各国|複数の国|compare|versus|\bvs\b|which country|other countries|对比|比较|哪个国家|comparar|qué país/i;
  // 質問の国（比べる質問は外す）。EU はドイツ・EU の国を全部「質問の国」とみなす
  function askOf(q0) {
    if (!on("only") || !q0 || RE_CMP.test(q0)) return null;
    let qc = [];
    try { qc = W.V117AIQ && typeof W.V117AIQ.qCtys === "function" ? W.V117AIQ.qCtys(q0) : []; } catch (e) { qc = []; }
    if (!qc.length) return null;
    const ask = new Set();
    qc.forEach((x) => { ask.add(x.c); if (x.rep) ask.add(x.rep); });
    if (qc.some((x) => x.eu || x.c === "EU")) { ["EU", "ドイツ", "フランス", "イタリア", "スペイン", "オランダ", "ベルギー", "オーストリア", "ポーランド", "スウェーデン", "デンマーク", "フィンランド", "アイルランド", "ポルトガル", "ギリシャ", "チェコ", "ハンガリー"].forEach((c) => ask.add(c)); }
    return { qc: qc.map((x) => x.c), ask };
  }

  /* ════════════ 4. 頼みの文（q・sys）の絞り込み ════════════ */
  const HEAD = /^\s*(#{1,4}\s|===|【|<)/;
  const CONT = /^(\s{2,}|\t|　)\S/;
  function tgLine(line, A) {
    // 進出希望国の並び → 質問の国だけ（ほかの国の数を添える）
    return line.replace(/(進出希望国\s*[:：]\s*)([^／\n（(]+)/g, (m, h, list) => {
      const L = String(list).split(/[、・,，\s]+/).map((x) => x.trim()).filter(Boolean);
      const keep = L.filter((x) => A.ask.has(x) || [...ctysIn(x)].some((c) => A.ask.has(c)));
      const n = L.length - keep.length;
      if (!n || !keep.length) return m;
      V.n.tg++;
      return h + keep.join("・") + "（ほかに" + n + "か国。この質問では使わない）";
    });
  }
  function filt(s, A, rec) {
    const L = String(s).split("\n");
    const out = [];
    let skip = false;
    for (let i = 0; i < L.length; i++) {
      const line = L[i];
      if (skip && CONT.test(line)) { rec.drop++; continue; }
      skip = false;
      if (!line.trim() || HEAD.test(line)) { out.push(/進出希望国/.test(line) ? tgLine(line, A) : line); continue; }
      const cs = ctysIn(line);
      if (!cs.size) { out.push(line); continue; }
      let mine = false, other = false;
      cs.forEach((c) => { if (A.ask.has(c)) mine = true; else other = true; });
      if (mine || !other) { out.push(/進出希望国/.test(line) ? tgLine(line, A) : line); continue; }
      cs.forEach((c) => rec.other.add(c));
      rec.drop++;
      skip = true;
    }
    return out.join("\n");
  }
  V.filt = (s, q0) => { const A = askOf(q0); const rec = { drop: 0, other: new Set() }; return A ? filt(s, A, rec) : s; };
  // 案件の「ステップ n/7（…）」は7つのステップと紛れる → 頼みの中だけ「案件の手続き n/7」
  function stepWord(s) { return String(s).replace(/／ステップ (\d+)\/(\d+)（/g, (m, a, b) => { V.n.step++; return "／案件の手続き " + a + "/" + b + "（"; }); }
  // 22.17 aiq の税の行：運賃・保険が未入力（概算）なのに「課税価格＝CIF」→ 画面（22.18 rule R773）と同じ「FOB（運賃と保険は未入力）」に
  function cifWord(s) {
    if (!on("cif")) return s;
    return String(s).replace(/課税価格＝CIF（商品代＋運賃＋保険））(\s*→\s*1単位 [^\n]*?以上（運賃・保険を含めない概算）)/g, (m, t) => { V.n.cif++; return "課税価格＝FOB（運賃と保険は未入力。本来は CIF〔商品代＋運賃＋保険〕にかかるので、税はこれより高くなる））" + t; });
  }
  function stBlock(S) {
    const L = [];
    L.push("【いまの状態（画面の7つのステップと同じ。現在地・足りない項目・次の一手は、ここに書いたものだけを使う）】");
    L.push("・いまここ：STEP " + pad(S.cur) + " " + S.curName);
    L.push("・7つのステップ：" + (S.steps || []).map((x) => pad(x.no) + " " + x.name + (x.pct != null ? " " + x.pct + "%" : "") + "（" + (STJ[x.st] || x.st) + (x.left && x.st !== "done" ? "・残り" + x.left : "") + "）").join("／"));
    const g = (S.steps || []).filter((x) => x.st === "gap");
    L.push("・抜け（いまここより前で終わっていない）：" + (g.length ? g.map((x) => "STEP " + pad(x.no) + " " + x.name).join("・") : "なし"));
    const ms = missList(S);
    L.push("・足りない項目（" + ms.length + "件・画面の順）：" + (ms.length ? ms.map((x, i) => (i + 1) + ". " + x.label + "（STEP " + pad(x.no) + (x.who === "stg" ? "・STANDAGE の番" : "") + (x.miss && x.miss.length ? "・" + x.miss.join("・") : "") + "）").join(" ") : "なし"));
    if (S.next && S.next.label) L.push("・次の一手（今日の1手）：" + S.next.label + (S.next.no ? "（STEP " + pad(S.next.no) + "）" : ""));
    L.push("・現在地を書くときは「STEP " + pad(S.cur) + " " + S.curName + "」と書く。10段階の段階・案件の手続きの番号（1/7 など）・成長レベルを現在地として書かない。足りない項目が1つでもあれば「不足なし」「充足」「すべてそろっている」と書かない。");
    return L.join("\n");
  }
  V.stBlock = (S) => stBlock(S || st());

  /* ════════════ 5. R772：衣料の品目ごとの米国の関税 ════════════ */
  const GK = [["tee", /Tシャツ|Ｔシャツ|T-?shirt|ティーシャツ/i], ["polo", /ポロ|polo/i], ["jacket", /ジャケット|ブレザー|jacket|blazer/i], ["coat", /コート|ブルゾン|ジャンパー|\bcoat\b|anorak/i],
    ["shirt", /(?<![TＴ]|ポロ|T-)シャツ|ブラウス|(?<![Tt]-?|polo )shirt|blouse/i], ["sweater", /セーター|カーディガン|sweater|cardigan/i], ["dress", /ワンピース|ドレス|\bdress\b/i], ["trousers", /ズボン|パンツ|ジーンズ|スラックス|チノ|trousers|pants|jeans/i]];
  const KN = {
    trousers: ["ズボン（布帛）", "trousers (woven)", "长裤（梭织）", "pantalones (tejido plano)"], trousersK: ["ズボン（ニット）", "trousers (knit)", "长裤（针织）", "pantalones (punto)"],
    jacket: ["ジャケット（布帛）", "jacket (woven)", "夹克（梭织）", "chaqueta (tejido plano)"], coat: ["コート・ブルゾン（布帛）", "coat / anorak (woven)", "大衣・夹克衫（梭织）", "abrigo / anorak (tejido plano)"],
    shirt: ["シャツ・ブラウス（布帛）", "shirt / blouse (woven)", "衬衫（梭织）", "camisa / blusa (tejido plano)"], polo: ["ポロシャツ（ニット）", "polo shirt (knit)", "Polo衫（针织）", "polo (punto)"],
    tee: ["Tシャツ", "T-shirt", "T恤", "camiseta"], sweater: ["セーター・カーディガン", "sweater / cardigan", "毛衣・开衫", "suéter / cárdigan"], dress: ["ワンピース（女性用）", "dress (women's)", "连衣裙（女装）", "vestido (mujer)"]
  };
  const MRE = [["cotton", /綿|コットン|cotton|棉|algodón/i], ["synth", /ポリエステル|ナイロン|アクリル|化繊|化合繊|合成繊維|polyester|nylon|acrylic|synthetic|sintétic|化纤|涤纶|尼龙/i], ["wool", /ウール|羊毛|毛織|wool|lana|羊毛/i]];
  const MN = { cotton: ["綿", "cotton", "棉", "algodón"], synth: ["化合繊", "synthetic", "化纤", "sintético"], wool: ["毛", "wool", "毛", "lana"] };
  const GN = { m: ["男性用", "men's", "男装", "hombre"], f: ["女性用", "women's", "女装", "mujer"] };
  const RULE = () => { const a = W.V118RULE, b = W.V117RULE; return a && a.APP ? a : b && b.APP ? b : null; };
  function isApp() { const d = D0() || {}; return d.catKey === "apparel" || /アパレル|衣料|衣類|apparel/i.test(String(d.cat || "")); }
  function hsAsk(q0) {
    if (!on("hs") || !q0 || !isApp()) return null;
    const R = RULE();
    if (!R) return null;
    const s = String(q0).slice(0, 300);
    if (!/関税|税率|duty|tariff|arancel|关税|[%％]/i.test(s)) return null;
    let own = null;
    try { own = typeof R.appUS === "function" ? R.appUS(TEN0() || {}) : null; } catch (e) { err("appUS", e); own = null; }
    const ownK = own && own.k ? own.k : "";
    const ks = GK.filter(([, re]) => re.test(s)).map(([k]) => k);
    if (!ks.some((k) => k !== ownK && !(ownK === "trousersK" && k === "trousers"))) return null;
    // 素材：この商品の行はこの商品の素材。質問の品目は、その品目の前でいちばん近い素材の言葉（無ければこの商品の素材）
    let ownM = "";
    try { const K = typeof R.appKind === "function" ? R.appKind(TEN0() || {}) : null; ownM = K && K.m ? K.m : ""; } catch (e) { ownM = ""; }
    const matBefore = (pos) => {
      let best = "", bi = -1;
      MRE.forEach(([mm, re]) => { const g = new RegExp(re.source, "gi"); let x; while ((x = g.exec(s)) && x.index < pos) { if (x.index > bi) { bi = x.index; best = mm; } } });
      return best;
    };
    const kinds = ownK && ks.indexOf(ownK) < 0 ? [ownK].concat(ks) : ks;
    const rows = kinds.map((k) => {
      const re = (GK.find((g) => g[0] === k) || [])[1];
      const pos = re ? s.search(re) : -1;
      const m = k === ownK || (ownK === "trousersK" && k === "trousers") ? ownM : (pos >= 0 && matBefore(pos)) || ownM;
      const hit = Object.keys(R.APP).filter((h) => { const a = R.APP[h]; return a.k === k && a.m === m; }).map((h) => Object.assign({ h }, R.APP[h]));
      return { k, m, own: k === ownK, rows: hit };
    });
    return { rows, own, m: ownM };
  }
  V.hsAsk = hsAsk;
  const hsTxt = (h) => String(h).slice(0, 4) + "." + String(h).slice(4, 6);
  function hsBlock(H) {
    const L = ["【品目ごとの米国の通常の関税（アプリの表・HTSUS 2026年版 Rev.24・2026-12-14 確認。質問の品目だけ）】"];
    H.rows.forEach((x) => {
      const nm = (MN[x.m] ? MN[x.m][0] + "の" : "") + (KN[x.k] ? KN[x.k][0] : x.k);
      L.push("・" + nm + "：" + (x.rows.length ? x.rows.map((r) => hsTxt(r.h) + (r.g ? " " + GN[r.g][0] : "") + " " + r.r + "%").join("・") : "要確認（アプリの表に無い品目・素材）") + (x.own ? "（この商品の品目）" : ""));
    });
    L.push("・この商品の率（" + (H.own && H.own.ok && H.own.lo != null ? H.own.lo + "%" : "ズボンの率") + "）を、ジャケット・シャツなどほかの品目に使わない。品目ごとに上の率で答える。表に無い品目・素材・男女は「要確認」と書く（率を推測しない）。");
    return L.join("\n");
  }
  function hsHtml(H) {
    const i = li();
    const items = H.rows.map((x) => {
      const nm = (MN[x.m] ? MN[x.m][i] + (i === 0 ? "の" : " ") : "") + (KN[x.k] ? KN[x.k][i] : x.k);
      const v = x.rows.length ? x.rows.map((r) => hsTxt(r.h) + (r.g ? " " + GN[r.g][i] : "") + " " + r.r + "%").join(SEP()) : M("要確認（アプリの表に無い品目・素材）", "to be confirmed (not in the app's table)", "待确认（应用的表中没有此品目・材质）", "por confirmar (no está en la tabla)");
      return `<li><b>${E(nm)}</b>：${E(v)}${x.own ? E(M("（この商品）", " (this product)", "（此商品）", " (este producto)")) : ""}</li>`;
    }).join("");
    V.n.hsPost++;
    return `<div class="v118aiq-hs" data-v118aiq="hs" data-noterm="1"><p><b>${E(M("品目ごとの米国の通常の関税（アプリの表）", "US general duty by garment type (app table)", "按品目的美国一般关税（应用的表）", "Arancel general de EE. UU. por prenda (tabla de la app)"))}</b></p><ul>${items}</ul><p>${E(M("ズボンの率はジャケット・シャツに使えません（品目ごとに違う）。出どころ：HTSUS 2026 Rev.24（2026-12-14 確認）", "The trousers rate can't be used for jackets or shirts (each type differs). Source: HTSUS 2026 Rev.24 (checked 2026-12-14)", "长裤的税率不能用于夹克・衬衫（各品目不同）。出处：HTSUS 2026 Rev.24（2026-12-14 确认）", "La tasa del pantalón no vale para chaquetas ni camisas (cada prenda difiere). Fuente: HTSUS 2026 Rev.24 (2026-12-14)"))}</p></div>`;
  }

  /* ════════════ 6. 包む：llmAsk（相談の頼みに足す）・v42Clean（全部が足し終えた形を絞る） ════════════ */
  function innerO(o) { return !!(o.prov || o._noFo || o._retry2 || o._v56askcont || o._v96rt || o._v97rt || o._v100rt || o._v109 || o._v113 || o.bg); }
  function chatQ0() {
    const L = [W.V117AIQ && W.V117AIQ.chat, W.V116AIQ && W.V116AIQ.chat, W.V113AI && W.V113AI.chat];
    for (let i = 0; i < L.length; i++) { const c = L[i]; try { if (c && c.q0 && Date.now() - c.t0 < 300000) return String(c.q0); } catch (e) { /* 次へ */ } }
    try { const c = W.V92AI && W.V92AI.chat; if (c && c.q && Date.now() - c.at < 300000) return String(c.q); } catch (e) { /* 次へ */ }
    return "";
  }
  let CUR = null;
  function cutTxt(t, A, rec) {
    const L = String(t).split("\n");
    const out = [];
    let drop = 0; // 0：なし・1：この行の続き（字下げ・箇条）・2：見出しの節ごと
    for (let i = 0; i < L.length; i++) {
      const line = L[i];
      const head = /^\s*(#{1,4}\s|\*\*[^*]+\*\*\s*[:：]?\s*$|【[^】]+】\s*$)/.test(line) || (/[：:]\s*$/.test(line) && line.length <= 40 && !/^\s*[-*・•]/.test(line));
      const bul = /^\s*([-*・•]|\d+[.)．、])\s*/.test(line) || CONT.test(line);
      const askHit = () => [...ctysIn(line)].some((c) => A.ask.has(c));
      if (drop === 2 && !head && line.trim() && bul && !askHit()) { rec.cut++; continue; }
      if (drop === 1 && CONT.test(line)) { rec.cut++; continue; }
      if (!line.trim()) { drop = 0; out.push(line); continue; }
      drop = 0;
      const cs = ctysIn(line);
      let mine = false, other = false;
      cs.forEach((c) => { if (A.ask.has(c)) mine = true; else other = true; });
      if (other && !mine) { rec.cut++; cs.forEach((c) => rec.other.add(c)); drop = head ? 2 : 1; continue; }
      out.push(line);
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n");
  }
  V.cutTxt = (t, q0) => { const A = askOf(q0); const rec = { cut: 0, other: new Set() }; return A ? cutTxt(t, A, rec) : t; };
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v118aiq) {
    const la = W.llmAsk;
    const g = function (q, maxTok, opts) {
      const o = opts || {};
      const args = Array.prototype.slice.call(arguments);
      let C = null;
      const t0 = Date.now();
      try {
        if (on() && typeof q === "string") {
          const q0 = chatQ0();
          const chat = q0 && !innerO(o) && q.indexOf(q0.slice(0, 40)) >= 0;
          if (chat && q.indexOf("【いまの状態（画面の7つのステップと同じ") < 0) {
            V.n.ask++;
            const add = [];
            if (on("st")) { const S = st(); if (S && S.cur) { add.push(stBlock(S)); V.n.stBlk++; } }
            const A = askOf(q0);
            if (A) {
              const others = new Set();
              try { (W.V117AIQ && W.V117AIQ.premise ? (W.V117AIQ.premise(q0) || {}).targets || [] : []).forEach((c) => { if (!A.ask.has(c)) others.add(c); }); } catch (e) { /* 無し */ }
              add.push("【答えに使う国】この質問は「" + A.qc.join("・") + "」について。" + (others.size ? "ほかの国（" + [...others].join("・") + "）" : "ほかの国") + "の規制・関税・書類・運賃・バイヤー・事例は、この答えに書かない（比べてと聞かれていないため）。");
              V.n.only++;
            }
            const H = hsAsk(q0);
            if (H) { add.push(hsBlock(H)); V.n.hs++; }
            if (add.length) args[0] = q + "\n\n" + add.join("\n\n");
            C = { q0, A, H, t: Date.now(), k: q0.slice(0, 30), qLen0: q.length, qLen1: 0, sLen0: 0, sLen1: 0, drop: 0, cut: 0, other: [], sysNext: false };
            CUR = C;
            V.last = C;
          }
        }
      } catch (e) { err("ask", e); }
      if (C) { const d = Date.now() - t0; V.ms.add += d; if (d > V.ms.max) V.ms.max = d; }
      const p = la.apply(this, args);
      if (!C || !C.A || !on("cut") || !p || typeof p.then !== "function") return p;
      return p.then((r) => {
        try {
          if (r && typeof r.txt === "string" && r.txt) {
            const rec = { cut: 0, other: new Set() };
            const t2 = cutTxt(r.txt, C.A, rec);
            if (rec.cut && t2.replace(/\s/g, "").length >= 15) { r.txt = t2; C.cut += rec.cut; V.n.cut += rec.cut; C.cutOther = [...rec.other]; }
          }
        } catch (e) { err("cut", e); }
        return r;
      });
    };
    g.__v118aiq = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }
  const PN = () => (W.performance && performance.now ? performance.now() : Date.now());
  const tick = (k, t0) => { const d = PN() - t0; V.ms[k] += d; if (d > V.ms.max) V.ms.max = d; };
  function wrapClean() {
    if (typeof W.v42Clean !== "function" || W.v42Clean.__v118aiq) return;
    const c0 = W.v42Clean;
    const g = function (s) {
      let r = c0.apply(this, arguments);
      const t0 = PN();
      try {
        const C = CUR;
        if (!on() || !C || typeof r !== "string" || r.length < 30 || Date.now() - C.t > 300000) return r;
        if (C.sysNext) {
          C.sysNext = false;
          if (r.length > 500) {
            const n0 = r.length;
            if (on("st")) r = stepWord(r);
          r = cifWord(r);
            if (C.A) { const rec = { drop: 0, other: new Set() }; r = filt(r, C.A, rec); C.drop += rec.drop; V.n.drop += rec.drop; C.other = [...new Set(C.other.concat([...rec.other]))]; }
            C.sLen0 = n0; C.sLen1 = r.length;
          }
          return r;
        }
        if (r.indexOf(C.k) >= 0) {
          const n0 = r.length;
          if (on("st")) r = stepWord(r);
          r = cifWord(r);
          if (C.A) { const rec = { drop: 0, other: new Set() }; r = filt(r, C.A, rec); C.drop += rec.drop; V.n.drop += rec.drop; C.other = [...new Set(C.other.concat([...rec.other]))]; }
          C.qLen0 = n0; C.qLen1 = r.length;
          C.sysNext = true;
        }
      } catch (e) { err("clean", e); }
      tick("clean", t0);
      return r;
    };
    g.__v118aiq = 1;
    try { v42Clean = g; } catch (e) { W.v42Clean = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v42Clean !== g) W.v42Clean = g;
  }

  /* ════════════ 7. 答えの後：21.92 の「いまの段階（10段階）」の欄 → 7つのステップ・現在地の言い間違い・衣料の表 ════════════ */
  function roadFix(h) {
    const S = st();
    if (!S || !S.cur) return h;
    const T = TEN0() || {};
    const p = `<p>${E(T.item ? F(M("「{i}」のいまここ：", "Where “{i}” is now: ", "“{i}”的当前位置：", "Dónde está «{i}»: "), { i: String(T.item).slice(0, 40) }) : M("いまここ：", "You are here: ", "当前位置：", "Está aquí: "))}<b>${E("STEP " + pad(S.cur) + " " + stepNm(S.cur, S.curName))}</b>${E(M("（画面の7つのステップと同じ）", " (same as the 7 steps on screen)", "（与画面的7个步骤相同）", " (igual que los 7 pasos)"))}</p>` + gapP(S);
    const L = [];
    const seen = new Set();
    if (S.next && S.next.label) { L.push(S.next); seen.add(S.next.label); }
    missList(S).forEach((x) => { if (L.length < 3 && !seen.has(x.label)) { L.push(x); seen.add(x.label); } });
    if (!L.length) { const nx = (S.steps || []).find((x) => x.st === "todo"); if (nx) L.push({ no: nx.no, label: stepNm(nx.no, nx.name), key: SKEY[nx.no] }); }
    const ol = `<ol class="v92ai-steps">${L.map((x, i) => `<li><b>${E(x.label)}</b><span>${E("STEP " + pad(x.no) + " " + stepNm(x.no, nameOf(S, x.no)) + (x.who ? DOT() + whoTxt(x.who) : ""))}</span>${btn(x.key || SKEY[x.no] || "", i === 0 ? M("この画面を開く", "Open this screen", "打开此画面", "Abrir esta pantalla") : M("開く", "Open", "打开", "Abrir"), i === 0 ? "" : "g")}</li>`).join("")}</ol>`;
    let out = h.replace(/<p>[^<]*<b>[^<]*<\/b>[^<]*(?:10段階|of 10)[^<]*<\/p>/, () => p);
    if (out === h) return h;
    out = out.replace(/<ol class="v92ai-steps">[\s\S]*?<\/ol>/, () => ol).replace(/data-v92ai-road="(\d+)"/, 'data-v92ai-road="$1" data-v118aiq="road"');
    V.n.road++;
    return out;
  }
  V.roadFix = roadFix;
  function wrapRoad() {
    if (typeof W.v92aiRoadHtml !== "function" || W.v92aiRoadHtml.__v118aiq) return;
    const r0 = W.v92aiRoadHtml;
    const g = function () {
      const h = r0.apply(this, arguments);
      try { if (on("road") && typeof h === "string" && h) return roadFix(h); } catch (e) { err("road", e); }
      return h;
    };
    Object.keys(r0).forEach((k) => { if (/^__/.test(k)) g[k] = r0[k]; });
    g.__v118aiq = 1;
    try { v92aiRoadHtml = g; } catch (e) { W.v92aiRoadHtml = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v92aiRoadHtml !== g) W.v92aiRoadHtml = g;
  }
  // AI の文の「現在は STEP03」のような現在地の言い間違い（画面と違う番号）→ 画面の現在地
  function nowFix(a) {
    const S = st();
    if (!S || !S.cur) return a;
    return a.replace(/((?:現在地|現在|いま|今)(?:は|の段階は|のステップは|の位置は|、)?\s*(?:<b>)?\s*)STEP\s*0?(\d)(\s*(?:[（(][^）)<]{1,14}[）)]|商品紹介資料|書類・出荷・入金|見積・契約|販路開拓|展開国|規制|商品))?/g, (m, h, d) => {
      if (+d === S.cur || +d < 1 || +d > 7) return m;
      V.n.nowfix++;
      return h + "STEP " + pad(S.cur) + " " + S.curName;
    });
  }
  V.nowFix = nowFix;
  function post(x, ctx) {
    try {
      if (!on() || !x || typeof x !== "object" || typeof x.a !== "string" || x.v118aiq || x.a.indexOf('data-v118aiq="hs"') >= 0) return x;
      const q0 = String((ctx && ctx.q0) || "");
      if (on("nowfix") && /STEP\s*0?\d/.test(x.a)) x.a = nowFix(x.a);
      const H = hsAsk(q0);
      if (H) x.a += hsHtml(H);
    } catch (e) { err("post", e); }
    return x;
  }
  function wrapPost() {
    if (typeof W.v92aiPost !== "function" || W.v92aiPost.__v118aiq) return;
    const p0 = W.v92aiPost;
    const g = function (x, ctx) {
      const r = p0.apply(this, arguments);
      try { if (r && typeof r.then === "function") return r.then((y) => post(y, ctx)); return post(r, ctx); } catch (e) { err("post0", e); return r; }
    };
    Object.keys(p0).forEach((k) => { if (/^__/.test(k)) g[k] = p0[k]; });
    g.__v118aiq = 1;
    try { v92aiPost = g; } catch (e) { W.v92aiPost = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v92aiPost !== g) W.v92aiPost = g;
  }

  /* ════════════ 8. C4：頼みの「同じアカウントの他の商品」は今の会社の商品だけ ════════════ */
  const normCo = (s) => String(s || "").replace(/株式会社|有限会社|合同会社|\(株\)|（株）|Co\.,?\s*Ltd\.?|Inc\.?|[\s　・,，.]/gi, "").toLowerCase();
  function wrapProd() {
    if (typeof W.kbProducts !== "function" || W.kbProducts.__v118aiq) return;
    const k0 = W.kbProducts;
    const g = function () {
      const s = k0.apply(this, arguments);
      try {
        if (!on("c4") || typeof s !== "string" || !s) return s;
        const T = TEN0();
        const co = normCo(T && T.co);
        if (!co) return s;
        const oth = TENS0().filter((t) => t && t !== T && t.item && normCo(t.co) && normCo(t.co) !== co);
        if (!oth.length) return s;
        const L = s.split("\n");
        let n = 0, kept = 0, inHit = false;
        const out = L.filter((line) => {
          if (/^###\s/.test(line)) { inHit = true; return true; }
          if (inHit) return true; // 質問で名指しされた商品の詳細（利用者が聞いた商品）はそのまま
          if (!/^・/.test(line)) return true;
          if (oth.some((t) => line.indexOf(String(t.item)) >= 0 || (t.co && line.indexOf(String(t.co)) >= 0))) { n++; return false; }
          kept++;
          return true;
        });
        if (!n) return s;
        V.n.c4 += n;
        if (!kept && !inHit) return "";
        return out.join("\n").replace(/（(\d+)件・/, "（" + kept + "件・");
      } catch (e) { err("c4", e); return s; }
    };
    g.__v118aiq = 1;
    try { kbProducts = g; } catch (e) { W.kbProducts = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.kbProducts !== g) W.kbProducts = g;
  }

  /* ════════════ 9. 読み込み ════════════ */
  function later() {
    try { wrapV1(); } catch (e) { err("wrapV1", e); }
    try { wrapBn(); } catch (e) { err("wrapBn", e); }
    try { wrapClean(); } catch (e) { err("wrapClean", e); }
    try { wrapRoad(); } catch (e) { err("wrapRoad", e); }
    try { wrapPost(); } catch (e) { err("wrapPost", e); }
    try { wrapProd(); } catch (e) { err("wrapProd", e); }
  }
  V.later = later;
  // 包みは全部の層の後（いちばん外）：DOMContentLoaded の後の setTimeout 0（22.17 aiq の wrapBrain と同じ）
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(later, 0), { once: true });
  else setTimeout(later, 0);
})();
