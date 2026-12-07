/* 22.09 pro1（2026-12-03 大森さん「中級者・上級者にも受けるよう刷新」・比較レポートの推奨③④⑤）：一覧と詳細
   この logic は数えるだけ（画面は rd_v109pro1.css／rd_v109pro1.js）。今のアプリの関数・データは書き換えない。
   ・案件一覧（ホーム）の1件ごとの値：国・ステータスの順・次の行動の重さ・最終やりとり・動きなしの日数・期限切れ
     期限切れ＝「次の行動」の期限が過ぎた（商談・バイヤーの「次の行動：期限切れ」と同じ v33Sig）か、この相手につないだタスク
     （V103V1 の tasksFor の linked）の期限が過ぎて、まだ終わっていない案件
   ・表示中の会社だけで数えるか（v95 の「表示中の会社／すべての会社」と同じ数え方）
   切り替え：window.V109PRO1 = false（読み込む前）で層ごと外す。V109PRO1.sw = false で直す前の動き（rd が見る）。最後のエラーは V109PRO1.err */
(function () {
  "use strict";
  const W = window;
  if (W.V109PRO1 === false) return;
  if (W.V109PRO1 && W.V109PRO1.__logic) return;
  const V = (W.V109PRO1 = Object.assign({}, W.V109PRO1 && typeof W.V109PRO1 === "object" ? W.V109PRO1 : {}));
  V.__logic = 1; V.v = "22.09-pro1"; V.err = ""; V.n = V.n || {};
  // dwfull＝詳細パネルの全画面（標準）／cltool＝表／ボードと並び替え・絞り込み／kv2＝全画面のときの相手の情報を2列に／ctyTasks＝国のタスクも期限切れに数える（既定は数えない）
  V.opt = Object.assign({ dwfull: true, cltool: true, board: true, sort: true, chips: true, kv2: true, foot: true, ctyTasks: false }, V.opt || {});
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V._err = err; V._cnt = cnt;
  const DAY = 864e5;
  // ステータスの順（パイプラインの順。失注はいちばん後ろ）
  const ST = ["コンタクト中", "商談中", "サンプル出荷", "見積提示", "契約交渉", "取引中", "失注"];
  V.ST = ST;
  V.stIx = (ss) => { const s = String(ss || ""); const i = ST.findIndex((x) => s.indexOf(x) === 0); return i < 0 ? ST.length : i; };
  // 次の行動の重さ（返信が要る＞フォロー＞最初の連絡＞返事待ち＞失注）
  const NK = { reply: 0, follow: 1, start: 2, wait: 3, lost: 4 };
  V.nkIx = (k) => (k in NK ? NK[k] : 5);
  V.idleDays = (c) => (c && c.lastAt ? Math.max(0, Math.floor((Date.now() - c.lastAt) / DAY)) : null);
  const ymd = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const tdone = (t) => /完了|中止|done|cancel/i.test(String((t && t.st) || ""));
  // 期限切れ（理由つき）。1回の描き直しで1件1回だけ呼ぶ（rd が結果を覚えて使い回す）
  V.overdue = function (c) {
    try {
      if (!c || c.ss === "失注") return null;
      const key = (/^MY-/.test(String(c.id || "")) ? "my:" : "db:") + c.id;
      if (typeof W.v33Sig === "function") {
        const s = W.v33Sig({ key, name: c.name, lead: c.ss === "失注" ? "失注" : "" });
        if (s && s.k === "od") return { why: "na", t: String(s.what || ""), at: s.at || 0 };
      }
      const today = ymd();
      try {
        const L = W.V103V1 && W.V103V1.L && typeof W.V103V1.L.tasksFor === "function" ? W.V103V1.L.tasksFor(c.id, c.named ? c.name : "") : null;
        const hit = L && Array.isArray(L.linked) ? L.linked.map((o) => o && o.t).find((t) => t && t.e && String(t.e).slice(0, 10) < today && !tdone(t)) : null;
        if (hit) return { why: "task", t: String(hit.n || ""), at: Date.parse(String(hit.e).slice(0, 10) + "T00:00:00") || 0 };
      } catch (e) { err("tasksFor", e); }
      if (V.opt.ctyTasks && c.cty) {
        let T = []; try { T = (typeof D !== "undefined" && D && D.tasks) || []; } catch (e) { T = []; } // eslint-disable-line no-undef
        const hit = T.find((t) => t && t.n && String(t.n).indexOf(c.cty) >= 0 && t.e && String(t.e).slice(0, 10) < today && !tdone(t));
        if (hit) return { why: "cty", t: String(hit.n || ""), at: 0 };
      }
      return null;
    } catch (e) { err("overdue", e); return null; }
  };
  // いまの案件一覧の範囲の案件（v95：表示中の会社だけで数えているときは、その会社の案件だけ）
  const tensAll = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const curTen = () => { try { return W.RDX && W.RDX.G ? W.RDX.G("TEN") : (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const coOf = (t) => { try { return t ? (typeof W.tenCoOf === "function" ? W.tenCoOf(t) : String(t.co || "").trim()) : ""; } catch (e) { return ""; } };
  V.scopeCases = function (box) {
    let L = [];
    try { L = W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() || [] : []; } catch (e) { err("allCases", e); L = []; }
    try {
      if (box && box.classList && box.classList.contains("k-v95co")) {
        const T = tensAll(), t0 = curTen(), co0 = coOf(t0);
        if (co0) L = L.filter((c) => coOf(T[c.pi] || (c.pi < 0 ? t0 : null)) === co0);
      }
    } catch (e) { err("scope", e); }
    return L;
  };
  // 言葉（日・英・中・西）
  const TX = {
    table: ["表", "Table", "表格", "Tabla"],
    board: ["ボード", "Board", "看板", "Tablero"],
    view: ["表示の形", "View", "显示方式", "Vista"],
    od: ["期限切れ", "Overdue", "已逾期", "Vencido"],
    todo: ["要対応", "Action needed", "需处理", "Requiere acción"],
    idle: ["動きなし {n}日", "No activity {n}d", "{n}天无进展", "{n} d sin actividad"],
    cty: ["国", "Country", "国家", "País"],
    filt: ["絞り込み", "Filter", "筛选", "Filtrar"],
    of: ["{t}件中 {n}件", "{n} of {t}", "{t}件中 {n}件", "{n} de {t}"],
    cnt: ["{n}件", "{n}", "{n}件", "{n}"],
    all: ["（全 {t}件のうち）", " (of {t})", "（共 {t}件）", " (de {t})"],
    none: ["この条件の案件はありません", "No cases match", "没有符合条件的案件", "No hay casos con este filtro"],
    clear: ["絞り込みを外す", "Clear filters", "清除筛选", "Quitar filtros"],
    sortBy: ["{h}で並べ替え", "Sort by {h}", "按{h}排序", "Ordenar por {h}"],
    asc: ["昇順", "ascending", "升序", "ascendente"],
    desc: ["降順", "descending", "降序", "descendente"],
    sortOn: ["見出しで並べ替え中（{h}・{d}）", "Sorted by {h} ({d})", "按{h}排序中（{d}）", "Ordenado por {h} ({d})"],
    back: ["戻る", "Back", "返回", "Volver"],
    backT: ["閉じて前の画面に戻る（Esc）", "Close and go back (Esc)", "关闭并返回（Esc）", "Cerrar y volver (Esc)"],
    full: ["全画面", "Full screen", "全屏", "Pantalla completa"],
    side: ["横に開く", "Side panel", "侧边打开", "Panel lateral"],
    modeT: ["パネルの形を切り替える（横に開くと「拡大」と左端のふちのドラッグで幅を変えられます。次も同じ形で開きます）", "Switch the panel layout (in the side panel, use Expand or drag the left edge to change the width; remembered next time)", "切换面板显示方式（侧边打开时可用“放大”或拖动左侧边缘调整宽度；下次沿用）", "Cambiar el formato del panel (en el panel lateral, use Ampliar o arrastre el borde izquierdo para cambiar el ancho; se recuerda)"],
    empty: ["—", "—", "—", "—"],
    smp: ["見本", "Sample", "示例", "Muestra"],
    // AI に質問の窓の案内文（全画面・スマホのとき。「画面はこのまま、右側で完結します」「⛶で拡大・ふちのドラッグ」は全画面では事実と違うので、根拠の文だけ）
    ask: ["回答は{co}の登録データを根拠に返します。", "Answers are based on {co}'s registered data.", "回答以{co}的登记数据为依据。", "Las respuestas se basan en los datos registrados de {co}."],
    fwdAsk: ["レート表・見積依頼・履歴と、操作ガイド（使い方）を根拠に答えます。やり取りは「AI物流マンに相談」の画面と共通です。", "Answers are based on your rate table, quote requests, history and the user guide. The conversation is shared with the \"Ask AI Logistics\" screen.", "以费率表・报价请求・历史和操作指南为依据回答。对话与「咨询AI物流专员」页面共享。", "Responde según su tabla de tarifas, solicitudes de cotización, historial y la guía de uso. La conversación se comparte con la pantalla \"Consultar IA logística\"."],
    admAsk: ["台帳・利用状況・端末・AIエンジン設定とコスト・物流会社・通関統計の版を根拠に答えます。やり取りは管理コンソールのカードと共通です。", "Answers are based on the ledger, usage, devices, AI engine settings and costs, logistics companies and the customs statistics version. The conversation is shared with the admin console card.", "以台账・使用情况・终端・AI引擎设置与费用・物流公司・通关统计版本为依据回答。对话与管理控制台的卡片共享。", "Responde según el registro, el uso, los dispositivos, la configuración y el coste del motor de IA, las empresas de logística y la versión de las estadísticas aduaneras. La conversación se comparte con la tarjeta de la consola de administración."],
  };
  V.TX = TX;
  V.lang = function () { try { const s = document.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  V.t = function (k, o) { const r = TX[k]; let s = r ? r[V.lang()] || r[0] : k; if (o) Object.keys(o).forEach((x) => { s = s.split("{" + x + "}").join(String(o[x])); }); return s; };

  /* （12/7）AI に質問の窓の案内文の言い直しは、辞書のエンジン（日本語だけ）ではなく rd_v109pro1.js の introSync で4か国語にした。下の TX の ask・fwdAsk・admAsk */
})();
