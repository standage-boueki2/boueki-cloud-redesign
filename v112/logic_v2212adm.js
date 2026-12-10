/* 22.12 adm（12/9 第23回 UAT）：管理コンソールと AI の上限の警告
   M1  管理コンソールの左のメニューに「商品・業種」：①会社ごとの商品の一覧（CS 横断の取得で読む同期のデータ＝新しい通り道は作らない）
       ②業種（カテゴリー）の一覧（22.10 must の業種の型 18・見本の商品・各社の商品の数）。追加・編集は同期サーバーに置き場が無いので「次の版」と正直に書く。
       管理の検索（Ctrl+K）で「商品」「カテゴリー」「業種」が当たる。
   M2  AI タブの「全社版のアカウント 17／荷主のアカウント 24件」と一覧の 43行の関係を1行で（全社版は荷主の内数・物流会社・重なり）
   同期 ログイン直後の一覧の見出しの「41/41件」（同期前の控えの数）→ 同期が終わるまで「☁ 同期中」
   M3  AI 接続の欄に、警告の線（80%・95%・100%）と、線ごとに越えているアカウント・各行に「越えた線」・月次予算とユーザー別の警戒ラインの設定の有無
   N4  荷主の画面の AI の残り：上の帯（「10% を切りました」＝線の数）・AI 相談の数の箱（使った n%）・作る前の窓（全体の割合）を、
       全部「残り n%」・同じ数（22.07 V107AI.bud の remPct＝先に止まる方の残り）にそろえる。22.10 cty の No.709「残り 2% の警告を試す」もそのまま
   切り替え：V112ADM.sw = false で直す前。V112ADM.opt.{prod,cnt,sync,line,rem} = false でそれぞれ直す前
   データは書き換えない（読むだけ）。eval・new Function・インラインの onclick／style は使わない。繰り返しのタイマー・MutationObserver は作らない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V112ADM === false) return;
  if (W.__v112admL) return;
  W.__v112admL = 1;
  const V = (W.V112ADM = Object.assign(W.V112ADM || {}, { ver: "22.12-adm" }));
  if (V.sw !== false) V.sw = true;
  V.opt = Object.assign({ prod: true, cnt: true, sync: true, line: true, rem: true }, V.opt || {});
  V.err = V.err || "";
  V.n = V.n || { prod: 0, cap: 0, pal: 0, cnt: 0, sync: 0, line: 0, band: 0, pre: 0, box: 0 };
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 160); };
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;

  /* ───── 共通の部品 ───── */
  const lang = () => { try { const v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ((document.getElementById("lang") || {}).value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const F = (n) => (+n || 0).toLocaleString("en-US");
  const fmtN = (n) => { try { if (W.V107AI && typeof W.V107AI.fmtN === "function") return W.V107AI.fmtN(n); } catch (e) { /* 無視 */ } return F(n); };
  V.M = M; V.E = E; V.lang = lang;
  const isAdm = () => { try { return typeof SES !== "undefined" && !!SES && SES.t === "admin"; } catch (e) { return false; } }; // eslint-disable-line no-undef
  const master = () => { try { return typeof W.v84AdmMaster === "function" ? !!W.v84AdmMaster() : true; } catch (e) { return true; } };
  const accts = () => { try { return (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const syncSt = () => { try { return typeof W.v96admSt === "function" ? W.v96admSt() : ""; } catch (e) { return ""; } };
  function wrapG(name, mk) {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v112adm) return false;
      const g = mk(f);
      g.__v112adm = 1;
      try { Object.keys(f).forEach((k) => { if (!(k in g)) g[k] = f[k]; }); } catch (e) { /* 無視 */ }
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrapG = wrapG;
  const ymd = (t) => { try { const d = new Date(+t); if (!(+t > 0) || isNaN(d)) return "—"; return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate(); } catch (e) { return "—"; } };
  const hm = (t) => { try { const d = new Date(+t); return (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); } catch (e) { return ""; } };

  /* ════════════ M1 商品・業種 ════════════ */
  const ML = () => W.V110MUST_LOGIC || null;
  const sesKey = () => { try { return (typeof SES !== "undefined" && SES && (SES.at || SES.apw)) || null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.P = V.P || { ses: null, by: {}, at: 0, N: 0, busy: 0 };
  function typeOf(t) {
    try { const L = ML(); if (L && typeof L.type === "function") { const r = L.type(t); if (r && r.type) return { key: r.type, by: r.by || "" }; } } catch (e) { /* 無視 */ }
    return { key: "", by: "" };
  }
  function typeLabel(key) {
    try { const L = ML(); const T = L && typeof L.types === "function" ? L.types() : []; const x = T.find((y) => y.key === key); if (x) return x.label; } catch (e) { /* 無視 */ }
    return key ? key : M("未定", "Undecided", "未定", "Sin definir");
  }
  function prodRow(t) {
    const ty = typeOf(t);
    let pct = null;
    try { if (typeof scoreOf === "function") { const s = scoreOf(t); if (s && s.pct != null && isFinite(+s.pct)) pct = Math.max(0, Math.min(100, Math.round(+s.pct))); } } catch (e) { pct = null; } // eslint-disable-line no-undef
    return { item: String(t.item || t.file || "").slice(0, 80), co: String(t.co || "").slice(0, 60), cat: String(t.cat || "").slice(0, 40), hs: String(t.hs || "").slice(0, 12),
      type: ty.key, by: ty.by, born: +t._born || +t.at || 0, bornK: +t._born ? "born" : +t.at ? "at" : "", pct, smp: /^sample/.test(String(t.src || "")) };
  }
  function capture(r, tens) {
    const P = V.P, s = sesKey();
    if (P.ses !== s) { P.ses = s; P.by = {}; P.at = 0; }
    if (!r || !r.code) return;
    const L = (Array.isArray(tens) ? tens : []).filter((t) => t && typeof t === "object").map(prodRow);
    const a = r.a || {};
    P.by[r.code] = { code: String(r.code), co: String(r.co || a.co || ""), at: +r.at || 0, items: L };
    V.n.cap++;
  }
  wrapG("admInboxAgg", (o) => function (r, tens) {
    const x = o.apply(this, arguments);
    try { if (on("prod") && isAdm()) capture(r, tens); } catch (e) { err("cap", e); }
    return x;
  });
  wrapG("admInboxLoad", (o) => async function () {
    const P = V.P;
    try { if (P.ses !== sesKey()) { P.ses = sesKey(); P.by = {}; P.at = 0; } P.busy = 1; paintProd(); } catch (e) { err("ibStart", e); }
    try { return await o.apply(this, arguments); } finally {
      try { P.busy = 0; P.at = Date.now(); P.N = accts().filter((a) => a && a.role !== "fwd").length; paintProd(); } catch (e) { err("ibEnd", e); }
    }
  });
  /* 見本の商品（PRODUCTS 3・SAMPLES2 5〜6）の業種：写しで決める（元の見本の物は書き換えない） */
  let SMP = null;
  function samples() {
    if (SMP) return SMP;
    const out = [];
    try { if (typeof PRODUCTS !== "undefined" && PRODUCTS) Object.keys(PRODUCTS).forEach((k) => { const p = PRODUCTS[k]; if (p && p.item) out.push({ item: p.item, co: p.co || "", type: typeOf(Object.assign({}, p)).key }); }); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    try {
      if (typeof SAMPLES2 !== "undefined" && SAMPLES2) Object.keys(SAMPLES2).forEach((k) => { // eslint-disable-line no-undef
        const x = SAMPLES2[k]; if (!x || !x.item) return; // eslint-disable-line no-undef
        let t = null; try { t = typeof tenantFromSample2 === "function" ? tenantFromSample2(x) : Object.assign({}, x); } catch (e) { t = Object.assign({}, x); } // eslint-disable-line no-undef
        out.push({ item: x.item, co: x.co || "", type: typeOf(t).key });
      });
    } catch (e) { /* 無視 */ }
    SMP = out;
    return out;
  }
  V.samples = samples;
  function prodList() {
    const P = V.P;
    if (P.ses !== sesKey()) return null;
    return Object.keys(P.by).sort().map((k) => P.by[k]);
  }
  V.prodList = prodList;
  function prodHtml() {
    const P = V.P;
    const sOn = (() => { try { return typeof syncOn === "function" && syncOn(); } catch (e) { return false; } })(); // eslint-disable-line no-undef
    const L = prodList();
    const ib = (W.V96ADM && W.V96ADM.ib) || {};
    const busy = !!(P.busy || ib.busy);
    const nShip = accts().filter((a) => a && a.role !== "fwd").length;
    let st = "", body = "";
    const btn = (t) => `<button type="button" class="btn v112adm-b" data-v112adm="load" ${busy || !sOn ? "disabled" : ""}>${E(t)}</button>`;
    if (!sOn) st = M("クラウド同期が未設定のため、各社の商品は読めません。", "Cloud sync is not set up, so companies' products cannot be read.", "未设置云同步，无法读取各公司的商品。", "La sincronización no está configurada; no se pueden leer los productos.");
    else if (busy && !(L && L.length)) st = M("各社の同期のデータを読んでいます（CS 横断の取得と同じ）。終わるとここに出ます。", "Reading each company's synced data (same as the CS inbox). It appears here when done.", "正在读取各公司的同步数据（与跨账户客服相同），完成后显示在此。", "Leyendo los datos sincronizados de cada empresa (igual que la bandeja de CS).");
    else if (!L) st = M("まだ読んでいません。下のボタンで、各社の同期のデータから商品を読みます（CS 横断の取得と同じ）。", "Not read yet. Use the button below to read products from each company's synced data (same as the CS inbox).", "尚未读取。点击下方按钮，从各公司的同步数据读取商品（与跨账户客服相同）。", "Aún no se ha leído. Use el botón para leer los productos de los datos sincronizados (igual que la bandeja de CS).");
    if (L) {
      const items = [];
      L.forEach((c) => c.items.forEach((x) => items.push(Object.assign({ code: c.code, aco: c.co }, x))));
      const withP = L.filter((c) => c.items.length).length;
      const none = Math.max(0, (P.N || nShip) - L.length);
      st = M(`${withP}社・${items.length}商品（${hm(P.at)} に読みました）。同期のデータが無い・読めなかった行 ${none}件（物流会社は数えません）。`,
        `${withP} companies · ${items.length} products (read ${hm(P.at)}). ${none} rows had no synced data or could not be read (logistics companies not counted).`,
        `${withP} 家公司・${items.length} 个商品（${hm(P.at)} 读取）。无同步数据或无法读取的行 ${none} 个（不含物流公司）。`,
        `${withP} empresas · ${items.length} productos (leído ${hm(P.at)}). ${none} filas sin datos sincronizados o ilegibles (sin contar logística).`);
      if (busy) st = M("読み直しています…　", "Reading again… ", "正在重新读取… ", "Leyendo de nuevo… ") + st;
      /* 会社の欄は、その会社の最初の行にだけ書く（rowspan）＝同じ会社名を行ごとにくり返さない */
      const nOf = {}; items.forEach((x) => { nOf[x.code] = (nOf[x.code] || 0) + 1; });
      let prev = null;
      const rows = items.map((x) => {
        const first = x.code !== prev; prev = x.code;
        return `<tr data-v112code="${E(x.code)}">` + (first ? `<td${nOf[x.code] > 1 ? ` rowspan="${nOf[x.code]}"` : ""}><b>${E(x.aco || x.co || "—")}</b><br><span class="acode">${E(x.code)}</span></td>` : "") +
          `<td>${E(x.item || "—")}${x.smp ? ` <small class="v112adm-smp">${E(M("（見本）", "(sample)", "（示例）", "(ejemplo)"))}</small>` : ""}</td>` +
          `<td>${E(typeLabel(x.type))}${x.cat ? `<br><small>${E(M("お客様の分類：", "Customer's category: ", "客户的分类：", "Categoría del cliente: ") + x.cat)}</small>` : ""}</td>` +
          `<td class="num">${E(ymd(x.born))}${x.bornK === "at" ? `<br><small>${E(M("（保存日）", "(saved)", "（保存日）", "(guardado)"))}</small>` : ""}</td>` +
          `<td class="num">${x.pct == null ? "—" : E(x.pct + "%")}</td></tr>`;
      }).join("");
      body = `<div class="tw v112adm-tw"><table class="v112adm-pt"><thead><tr><th>${E(M("会社（コード）", "Company (code)", "公司（代码）", "Empresa (código)"))}</th><th>${E(M("商品", "Product", "商品", "Producto"))}</th><th>${E(M("業種", "Industry", "行业", "Industria"))}</th><th>${E(M("登録日", "Registered", "登记日", "Registro"))}</th><th>${E(M("進み（商品情報の充足度）", "Progress (product info complete)", "进度（商品信息完整度）", "Avance (datos completos)"))}</th></tr></thead>` +
        `<tbody>${rows || `<tr><td colspan="5">${E(M("商品の登録がある会社はありません。", "No company has registered products.", "没有登记了商品的公司。", "Ninguna empresa tiene productos registrados."))}</td></tr>`}</tbody></table></div>`;
    }
    /* 業種（カテゴリー）の一覧 */
    let T = [];
    try { const LG = ML(); T = LG && typeof LG.types === "function" ? LG.types() : []; } catch (e) { T = []; }
    const cnt = {};
    (L || []).forEach((c) => c.items.forEach((x) => { const k = x.type || "other"; cnt[k] = (cnt[k] || 0) + 1; }));
    const S = samples();
    const profNm = (k) => { const x = T.find((y) => y.key === k); return x ? x.label : k; };
    const trs = T.map((t) => {
      const sm = S.filter((s) => s.type === t.key).map((s) => s.item);
      return `<tr data-v112type="${E(t.key)}"><td><b>${E(t.label)}</b></td><td>${t.sub ? E(M("細かい型（物差しは「", "Sub-type (scale: “", "细分类型（标尺：“", "Subtipo (escala: «") + profNm(t.prof) + M("」）", "”)", "”）", "»)")) : E(M("物差し", "Scale", "标尺", "Escala"))}</td>` +
        `<td class="num">${L ? E(String(cnt[t.key] || 0)) : "—"}</td><td>${sm.length ? E(sm.join(M("／", " / ", "／", " / "))) : "—"}</td></tr>`;
    }).join("");
    const tHead = M(`業種（カテゴリー）の一覧：${T.length}種類・見本の商品 ${S.length}件`, `Industries (categories): ${T.length} types · ${S.length} sample products`, `行业（分类）一览：${T.length} 种・示例商品 ${S.length} 个`, `Industrias (categorías): ${T.length} tipos · ${S.length} productos de ejemplo`);
    const tTbl = T.length ? `<div class="tw v112adm-tw"><table class="v112adm-tt"><thead><tr><th>${E(M("業種", "Industry", "行业", "Industria"))}</th><th>${E(M("型", "Type", "类型", "Tipo"))}</th><th>${E(M("各社の商品", "Companies' products", "各公司的商品", "Productos"))}</th><th>${E(M("見本の商品", "Sample products", "示例商品", "Ejemplos"))}</th></tr></thead><tbody>${trs}</tbody></table></div>` : "";
    const next = M("業種の追加・編集は次の版です（同期サーバーに業種の表を置く所が要ります）。いまは商品名・HS コード・お客様が選んだ物差しから、業種を自動で決めています。",
      "Adding or editing industries comes in the next version (the sync server needs a place for the industry table). For now the industry is decided automatically from the product name, HS code and the scale the customer chose.",
      "行业的添加・编辑将在下一版提供（同步服务器需要存放行业表的位置）。目前根据商品名・HS 编码・客户选择的标尺自动判定行业。",
      "Añadir o editar industrias llega en la próxima versión (el servidor de sincronización necesita un lugar para la tabla). Por ahora se decide automáticamente por el nombre, el código HS y la escala elegida.");
    const nav = M("商品・業種", "Products & industries", "商品・行业", "Productos e industrias");
    return `<div class="c v112adm-prod" id="v112admProd" data-v84tab="daily" data-v84nav="${E(nav)}" data-noi18n="" data-zskeep="1">` +
      `<h3>📦 ${E(M("商品・業種（カテゴリー）", "Products & industries (categories)", "商品・行业（分类）", "Productos e industrias (categorías)"))}</h3>` +
      `<h4>${E(M("会社ごとの商品", "Products by company", "各公司的商品", "Productos por empresa"))}</h4>` +
      `<p class="v112adm-st" role="status">${E(st)}</p>${body}` +
      `<div class="v112adm-btns">${btn(L ? M("各社の商品を読み直す", "Read companies' products again", "重新读取各公司的商品", "Volver a leer los productos") : M("各社の商品を読む", "Read companies' products", "读取各公司的商品", "Leer los productos"))}</div>` +
      `<h4 id="v112admTypes">${E(tHead)}</h4>${tTbl}<p class="v112adm-next">${E(next)}</p></div>`;
  }
  V.prodHtml = prodHtml;
  function paintProd() {
    try {
      const w = document.getElementById("well");
      let c = document.getElementById("v112admProd");
      if (!on("prod") || !w || !isAdm() || !master() || !(typeof cur === "undefined" || cur === "adm")) { if (c) c.remove(); return false; } // eslint-disable-line no-undef
      const anchor = document.getElementById("accounts");
      if (!anchor || !w.contains(anchor)) { if (c) c.remove(); return false; }
      const h = prodHtml();
      if (c && V.sig === h && c.previousElementSibling === anchor) return false;   /* 同じ中身は描き直さない */
      const d = document.createElement("div"); d.innerHTML = h;
      const n = d.firstElementChild; V.sig = h;
      if (c) c.replaceWith(n); else anchor.after(n);
      V.n.prod++;
      try { if (typeof W.v84AdmNav === "function") W.v84AdmNav(); } catch (e) { /* 無視 */ }
      return true;
    } catch (e) { err("paintProd", e); return false; }
  }
  V.paintProd = paintProd;
  V.load = function () {
    try {
      const ib = (W.V96ADM && W.V96ADM.ib) || {};
      if (V.P.busy || ib.busy || typeof W.admInboxLoad !== "function") return false;
      W.admInboxLoad().catch((e) => err("load", e));
      return true;
    } catch (e) { err("load", e); return false; }
  };
  V.go = function (code) {
    try {
      if (typeof cur !== "undefined" && cur !== "adm") { cur = "adm"; if (typeof buildNav === "function") buildNav(); if (typeof render === "function") render(); } // eslint-disable-line no-undef, no-global-assign
    } catch (e) { err("go", e); }
    let tab0 = ""; try { tab0 = (typeof V84SUB !== "undefined" && V84SUB && V84SUB.adm && V84SUB.adm.cur) || ""; } catch (e) { tab0 = ""; } // eslint-disable-line no-undef
    /* タブを切り替えたときは、ほかの欄の描き直しで位置がずれることがある（AI タブ→毎日の作業）→ 押した後に2回だけ位置を確かめる（繰り返しの見張りではない） */
    const fix = () => { try { const el = document.getElementById("v112admProd"); if (!el) return; const t = el.getBoundingClientRect().top; if (t < 0 || t > innerHeight * 0.5) { V.n.fix = (V.n.fix || 0) + 1; scrollTo({ top: Math.max(0, t + scrollY - 72), behavior: "instant" }); } } catch (e) { /* 無視 */ } };
    setTimeout(() => {
      try {
        const k = "x-v112admProd";
        if (tab0 && tab0 !== "daily" && tab0 !== "all") { setTimeout(fix, 700); setTimeout(fix, 1500); }
        if (typeof W.v84AdmGo === "function" && document.querySelector('[data-v84sec="' + k + '"]')) W.v84AdmGo(k);
        else { const el = document.getElementById("v112admProd"); if (el) el.scrollIntoView({ block: "start" }); }
        if (code) { const tr = document.querySelector('#v112admProd tr[data-v112code="' + String(code).replace(/[^\w-]/g, "") + '"]'); if (tr) { tr.classList.add("v112adm-hit"); setTimeout(() => tr.classList.remove("v112adm-hit"), 1600); } }
      } catch (e) { err("go2", e); }
    }, 60);
  };
  /* 左のメニュー：21.84 v84AdmNav は、足した欄（data-v84nav）を印 data-v84sec が無いときだけ拾う＝2回目からはメニューから落ちる。
     作り直すたびに「商品・業種」の印を外してから呼ぶ（v84AdmGo は作り直しの後に付く印で移る） */
  wrapG("v84AdmNav", (o) => function () {
    try { const c = document.getElementById("v112admProd"); if (c && on("prod")) c.removeAttribute("data-v84sec"); } catch (e) { err("nav", e); }
    return o.apply(this, arguments);
  });
  /* 管理の検索（Ctrl+K）：「商品」「カテゴリー」「業種」で当たる */
  if (typeof uxPalItems === "function" && !uxPalItems.__v112adm) { // eslint-disable-line no-undef
    const o = uxPalItems; // eslint-disable-line no-undef
    const g = function (q) {
      const items = o.apply(this, arguments);
      try {
        if (!on("prod") || !isAdm() || !master() || !Array.isArray(items)) return items;
        const qq = String(q || "").trim().toLowerCase();
        const add = [{ g: M("画面", "Screens", "画面", "Pantallas"), t: M("商品・業種（カテゴリー）の一覧", "Products & industries (categories)", "商品・行业（分类）一览", "Productos e industrias (categorías)"), sub: M("管理コンソール・会社ごとの商品と業種", "Admin console · products by company and industries", "管理控制台・各公司的商品与行业", "Consola · productos por empresa e industrias"), ic: "📦", run: () => V.go() }];
        if (qq) {
          (prodList() || []).forEach((c) => c.items.forEach((x) => add.push({ g: M("商品", "Products", "商品", "Productos"), t: x.item || "—", sub: (c.co || c.code) + "・" + typeLabel(x.type), ic: "📦", run: () => V.go(c.code) })));
          let T = []; try { const LG = ML(); T = LG ? LG.types() : []; } catch (e) { T = []; }
          T.forEach((t) => add.push({ g: M("業種", "Industries", "行业", "Industrias"), t: t.label, sub: M("業種（カテゴリー）の一覧", "Industry (category) list", "行业（分类）一览", "Lista de industrias"), ic: "🏷", run: () => V.go() }));
        }
        const f = qq ? add.filter((i) => (i.t + " " + (i.sub || "") + " " + i.g).toLowerCase().includes(qq)) : add;
        if (!f.length) return items;
        V.n.pal++;
        /* 「画面」のまとまりの終わりに入れる（見出しが2回出ないように） */
        const scr = f.filter((i) => i === add[0]), rest = f.filter((i) => i !== add[0]);
        let k = -1; items.forEach((it, i) => { if (it && it.g === add[0].g) k = i; });
        const out = items.slice();
        out.splice(k + 1, 0, ...scr);
        let j = -1; out.forEach((it, i) => { if (it && it.g === add[0].g) j = i; });
        out.splice(j + 1, 0, ...rest);
        return out;
      } catch (e) { err("pal", e); return items; }
    };
    g.__v112adm = 1;
    try { uxPalItems = g; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign
    try { W.uxPalItems = g; } catch (e) { /* 無視 */ }
  }

  /* ════════════ M2 数の内訳 ════════════ */
  function counts() {
    const A = accts();
    const fwd = A.filter((a) => a && a.role === "fwd").length;
    const ship = A.filter((a) => a && a.role !== "fwd");
    const all = ship.filter((a) => a.aiMode === "all").length;
    const stg = ship.filter((a) => a.role === "stg").length;
    let real = null, ov = null;
    try { if (typeof W.V103admCount === "function") { const C = W.V103admCount(); if (C && C.rows === A.length) { real = C.accounts; ov = C.overlap; } } } catch (e) { /* 無視 */ }
    return { rows: A.length, fwd, ship: ship.length, all, solo: ship.length - all, stg, real, ov };
  }
  V.counts = counts;
  function cntTxt(where) {
    const C = counts();
    const shipNm = C.stg ? M(`荷主・社員 ${C.ship}行（うち社員 ${C.stg}）`, `${C.ship} shipper/staff rows (${C.stg} staff)`, `货主・员工 ${C.ship} 行（其中员工 ${C.stg}）`, `${C.ship} filas de cargadores/personal (${C.stg} personal)`)
      : M(`荷主 ${C.ship}行`, `${C.ship} shipper rows`, `货主 ${C.ship} 行`, `${C.ship} filas de cargadores`);
    const ov = C.real != null && C.ov ? M(`。${C.rows}行には同じアカウントの重なり ${C.ov}行も入っています（本物のアカウント ${C.real}件）`, `. The ${C.rows} rows include ${C.ov} overlapping rows of the same accounts (${C.real} real accounts)`, `。${C.rows} 行中含同一账户的重叠 ${C.ov} 行（真实账户 ${C.real} 个）`, `. Las ${C.rows} filas incluyen ${C.ov} superpuestas (${C.real} cuentas reales)`) : "";
    if (where === "pool") {
      return M(`数の内訳：全社版の ${C.all} は${C.stg ? "荷主・社員" : "荷主"} ${C.ship}行のうちの数です（個社版 ${C.solo}）。足し算はしません。一覧の ${C.rows}行＝${shipNm}＋物流会社 ${C.fwd}行${ov}。`,
        `Breakdown: the ${C.all} on the company-wide plan are part of the ${C.ship} shipper rows (${C.solo} single-company); do not add them. The list's ${C.rows} rows = ${shipNm} + ${C.fwd} logistics rows${ov}.`,
        `数量明细：全公司版的 ${C.all} 是货主 ${C.ship} 行中的数量（单公司版 ${C.solo}），不相加。一览的 ${C.rows} 行＝${shipNm}＋物流公司 ${C.fwd} 行${ov}。`,
        `Desglose: las ${C.all} del plan global son parte de las ${C.ship} filas de cargadores (${C.solo} individuales); no se suman. Las ${C.rows} filas = ${shipNm} + ${C.fwd} de logística${ov}.`);
    }
    return M(`数の内訳：${C.rows}行＝${shipNm}（全社版 ${C.all}・個社版 ${C.solo}）＋物流会社 ${C.fwd}行${ov}。`,
      `Breakdown: ${C.rows} rows = ${shipNm} (${C.all} company-wide · ${C.solo} single-company) + ${C.fwd} logistics rows${ov}.`,
      `数量明细：${C.rows} 行＝${shipNm}（全公司版 ${C.all}・单公司版 ${C.solo}）＋物流公司 ${C.fwd} 行${ov}。`,
      `Desglose: ${C.rows} filas = ${shipNm} (${C.all} globales · ${C.solo} individuales) + ${C.fwd} de logística${ov}.`);
  }
  V.cntTxt = cntTxt;
  wrapG("poolAdmHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (!on("cnt") || typeof h !== "string" || h.indexOf("v112admPoolCnt") >= 0) return h;
      const wait = syncSt() === "wait";
      const t = cntTxt("pool") + (wait ? M("（同期中：同期前の控えの数）", " (syncing: pre-sync copy)", "（同步中：同步前的副本数量）", " (sincronizando: copia previa)") : "");
      const p = `<p class="v112adm-cnt" id="v112admPoolCnt" data-noi18n="" data-zskeep="1">${E(t)}</p>`;
      const k = '<div id="poolout"';
      const i = h.indexOf(k);
      h = i > 0 ? h.slice(0, i) + p + h.slice(i) : h;
      V.n.cnt++;
    } catch (e) { err("pool", e); }
    return h;
  });
  function paintCnt() {
    try {
      const acc = document.getElementById("accounts");
      let p = document.getElementById("v112admCnt");
      if (!on("cnt") || !acc || !isAdm()) { if (p) p.remove(); return; }
      const t = cntTxt("list");
      if (!p || !acc.contains(p)) {
        if (p) p.remove();
        p = document.createElement("p"); p.id = "v112admCnt"; p.className = "v112adm-cnt"; p.setAttribute("data-noi18n", ""); p.setAttribute("data-zskeep", "1");
        const rw = acc.querySelector(".rw"); if (rw) rw.after(p); else acc.prepend(p);
      }
      /* 同期の待ちの間は、同期前の控えの数になるので出さない（終わったら出す）。読めなかったときは控えの数と書く */
      const st = syncSt();
      const t2 = st === "stale" ? t + M("（同期前の控えの数）", " (pre-sync copy)", "（同步前的副本数量）", " (copia previa)") : t;
      if (p.hidden !== (st === "wait")) p.hidden = st === "wait";
      if (p.textContent !== t2) p.textContent = t2;
    } catch (e) { err("cnt", e); }
  }
  V.paintCnt = paintCnt;

  /* ════════════ 同期中：一覧の見出しの「n/m件」（同期前の控えの数）を「☁ 同期中」に ════════════ */
  const RE_CNT = /\d+\s*\/\s*\d+\s*件?/;
  function h3Texts(h) {
    const out = [];
    try {
      const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest("#v90accBasis")) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      let n; while ((n = tw.nextNode())) out.push(n);
    } catch (e) { /* 無視 */ }
    return out;
  }
  const SYNC_LB = () => M("☁ 同期中", "☁ Syncing", "☁ 同步中", "☁ Sincronizando");
  const CP_LB = () => M("（同期前の控え）", " (pre-sync copy)", "（同步前的副本）", " (copia previa)");
  function syncHead() {
    try {
      const acc = document.getElementById("accounts");
      const h = acc && acc.querySelector("h3");
      if (!h) return;
      const st = on("sync") && isAdm() ? syncSt() : "";
      const L = h3Texts(h);
      /* 読めなかった・遅れているとき（22.01 v801f の 30秒の後）：数のすぐ後に「（同期前の控え）」 */
      let cp = h.querySelector(".v112adm-cp");
      if (st === "stale" && !cp && !h.getAttribute("data-v112sync")) {
        const n = L.find((x) => RE_CNT.test(x.nodeValue || ""));
        if (n) { cp = document.createElement("span"); cp.className = "v112adm-cp"; cp.setAttribute("data-noi18n", ""); cp.textContent = CP_LB(); n.parentNode.insertBefore(cp, n.nextSibling); }
      } else if (st !== "stale" && cp) cp.remove();
      if (st === "wait") {
        if (h.getAttribute("data-v112sync")) return;
        const n = L.find((x) => RE_CNT.test(x.nodeValue || ""));
        if (!n) return;
        const m = RE_CNT.exec(n.nodeValue);
        h.setAttribute("data-v112sync", m[0]);
        n.nodeValue = n.nodeValue.replace(RE_CNT, SYNC_LB());
        h.setAttribute("aria-busy", "true");
        V.n.sync++;
      } else if (h.getAttribute("data-v112sync")) {
        const was = h.getAttribute("data-v112sync");
        const lb = SYNC_LB();
        const n = L.find((x) => (x.nodeValue || "").indexOf(lb) >= 0);
        const rows = [...acc.querySelectorAll("tbody tr[data-st]")];
        const vis = rows.filter((r) => !r.hidden).length;
        if (n) n.nodeValue = n.nodeValue.replace(lb, vis + "/" + rows.length + (/件$/.test(was) ? "件" : ""));
        h.removeAttribute("data-v112sync"); h.removeAttribute("aria-busy");
        if (st === "stale" && n) { const c2 = document.createElement("span"); c2.className = "v112adm-cp"; c2.setAttribute("data-noi18n", ""); c2.textContent = CP_LB(); n.parentNode.insertBefore(c2, n.nextSibling); }
      }
    } catch (e) { err("sync", e); }
  }
  V.syncHead = syncHead;
  wrapG("v96admAccNote", (o) => function () {
    const r = o.apply(this, arguments);
    try { syncHead(); paintCnt(); } catch (e) { err("accNote", e); }
    return r;
  });

  /* ════════════ M3 AI の上限の警告の線 ════════════ */
  function budTxt() {
    let m = null, u = null;
    try { if (typeof CDB !== "undefined" && CDB && CDB.budget) { m = CDB.budget.month; u = CDB.budget.user; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    /* 「利用とコスト」をまだ開いていない（CDB を読む前）ときは、同じ端末の控えを読むだけ（書かない） */
    try { if ((typeof CDB === "undefined" || !CDB) && typeof CKEY !== "undefined") { const j = JSON.parse(localStorage.getItem(CKEY) || "null"); if (j && j.budget) { m = j.budget.month; u = j.budget.user; } } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    const y = (n) => "¥" + F(n);
    const none = M("未設定", "not set", "未设置", "sin definir");
    return M(`月次予算：${m ? y(m) : none}・ユーザー別の警戒ライン：${u ? y(u) + "／月" : none}（決める所：「利用とコスト」の「APIコスト分析」の「予算を直す」）`,
      `Monthly budget: ${m ? y(m) : none} · per-user alert line: ${u ? y(u) + "/month" : none} (set in “Usage & cost” → “API cost analysis” → edit budget)`,
      `月度预算：${m ? y(m) : none}・按用户的警戒线：${u ? y(u) + "／月" : none}（在“使用与成本”的“API 成本分析”中设置）`,
      `Presupuesto mensual: ${m ? y(m) : none} · línea de alerta por usuario: ${u ? y(u) + "/mes" : none} (se define en «Uso y coste» → «Análisis de costes»)`);
  }
  V.budTxt = budTxt;
  function lineHtml(N) {
    const p1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
    const L = [[1, "🟡 80%", M("上限に近い（お客様の AI 相談の画面に「上限に近づいています」）", "Near the limit (customers see “close to the daily limit”)", "接近上限（客户的 AI 咨询画面显示“接近上限”）", "Cerca del límite (el cliente ve «cerca del límite»)")],
      [2, "🟠 95%", M("まもなく止まる", "About to stop", "即将停止", "A punto de parar")],
      [3, "🔴 100%", M("止まる（0時まで内蔵エンジンで答えます）", "Stopped (built-in engine until midnight)", "停止（0 点前由内置引擎回答）", "Detenido (motor integrado hasta medianoche)")]];
    const tr = L.map(([lv, nm, mean]) => {
      const X = N.all.filter((x) => x.lv >= lv).sort((a, b) => b.pct - a.pct);
      const who = X.length ? X.slice(0, 6).map((x) => x.code + " " + p1(x.pct) + "%").join(M("・", ", ", "・", ", ")) + (X.length > 6 ? M(` ほか ${X.length - 6}件`, ` and ${X.length - 6} more`, ` 等 ${X.length - 6} 个`, ` y ${X.length - 6} más`) : "") : "";
      return `<tr data-lv="${lv}"><td class="v112adm-ln">${E(nm)}</td><td>${E(mean)}</td><td>${E(M(`${X.length}件`, String(X.length), `${X.length} 个`, String(X.length)))}${who ? `<br><small>${E(who)}</small>` : ""}</td></tr>`;
    }).join("");
    /* いちばん多いアカウントの % は、すぐ上の 22.04 の「上限に近いアカウント」の行がすでに言う（同じことを2回書かない） */
    return `<div class="v112adm-line" id="v112admLine" data-noi18n="" data-zskeep="1">` +
      `<p class="h">${E(M("AI の上限の警告の線（今日の使った割合・回数とトークンの高い方）", "AI limit warning lines (share used today · the higher of requests and tokens)", "AI 上限的警告线（今天的已用比例・取次数和令牌中较高者）", "Líneas de aviso del límite de IA (uso de hoy · el mayor entre solicitudes y tokens)"))}</p>` +
      `<div class="tw"><table class="v112adm-lt"><thead><tr><th>${E(M("線", "Line", "线", "Línea"))}</th><th>${E(M("意味", "Meaning", "含义", "Significado"))}</th><th>${E(M("越えているアカウント", "Accounts over it", "超过的账户", "Cuentas por encima"))}</th></tr></thead><tbody>${tr}</tbody></table></div>` +
      `<p class="m">${E(M("各アカウントの今の割合と越えた線は、下の表の「今日／上限」の列にあります。", "Each account's current share and the line it crossed are in the “Today / limit” column below.", "各账户当前的比例和越过的线在下表的“今天／上限”列。", "El uso actual y la línea de cada cuenta están en la columna «Hoy / límite»."))}</p>` +
      `<p class="b">${E(budTxt())}</p></div>`;
  }
  wrapG("v63aCardHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (!on("line") || typeof h !== "string" || h.indexOf("v112admLine") >= 0) return h;
      const A4 = W.V104ADM;
      if (!A4 || typeof A4.near !== "function") return h;
      const N = A4.near();
      if (!N || !N.R) return h;
      /* 各行に「越えた線」（80% 未満の行。80% 以上の行は 22.04 の印がある） */
      N.all.forEach((x) => {
        if (x.lv || !x.kid) return;
        const kid = String(x.kid).replace(/[^0-9a-zA-Z]/g, "");
        const s = `<small class="v112adm-lv0" data-noi18n="">${E(M("越えた線：なし", "Line crossed: none", "越过的线：无", "Línea superada: ninguna"))}</small>`;
        h = h.replace(new RegExp(`(<tr data-v63a="${kid}">[\\s\\S]*?<td style="white-space:nowrap">[\\s\\S]*?)(</td>)`), (m0, a, b) => a + "<br>" + s + b);
      });
      /* 各行の「今日のトークン …（残り 3,575,000・10.6%）」（22.00 No.557）は、% が使った割合なのに「残り」の直後で、残りの割合に読める。
         管理は「使った割合」で線（80%・95%）を引くので、「（使った 10.6%・残り 3,575,000）」に並べ替える（数は同じ） */
      h = h.replace(/(<small class="v100adm-tokrow"[^>]*>[^<]*?)（残り ([0-9,]+)・([0-9.]+)%）/g, (m0, a, l, p) => a + "（使った " + p + "%・残り " + l + "）")
        .replace(/(<small class="v100adm-tokrow"[^>]*>[^<]*?)\(([0-9,]+) left, ([0-9.]+)%\)/g, (m0, a, l, p) => a + "(" + p + "% used, " + l + " left)")
        .replace(/(<small class="v100adm-tokrow"[^>]*>[^<]*?)（剩余 ([0-9,]+)・([0-9.]+)%）/g, (m0, a, l, p) => a + "（已用 " + p + "%・剩余 " + l + "）")
        .replace(/(<small class="v100adm-tokrow"[^>]*>[^<]*?)\(quedan ([0-9,]+), ([0-9.]+)%\)/g, (m0, a, l, p) => a + "(usado " + p + "%, quedan " + l + ")");
      const box = lineHtml(N);
      const k = '<div class="tw" style="max-height:none;margin-top:8px">';
      const i = h.lastIndexOf(k);
      if (i > 0) h = h.slice(0, i) + box + h.slice(i);
      else { const j = h.indexOf('id="v104admNear"'); if (j < 0) return h; h = h.replace(/<\/div>\s*$/, box + "</div>"); }
      V.n.line++;
    } catch (e) { err("line", e); }
    return h;
  });

  /* ════════════ N4 荷主の画面の AI の残り：全部「残り n%」・同じ数 ════════════ */
  const A7 = () => W.V107AI || null;
  function bud(B) { try { const A = A7(); if (!A || typeof A.bud !== "function") return null; const b = A.bud(B); return b && b.known && b.remPct != null ? b : null; } catch (e) { return null; } }
  V.bud = bud;
  const rp = (used, cap) => Math.max(0, Math.min(100, 100 - Math.round(Math.max(0, +used || 0) / cap * 100)));   // 22.07 V107AI.bud の remPct と同じ数え方
  V.rp = rp;
  function remHead(b) {
    const l = M(`約${fmtN(b.left)}トークン`, `about ${fmtN(b.left)} tokens`, `约 ${fmtN(b.left)} 令牌`, `unos ${fmtN(b.left)} tokens`);
    const who = b.lim === "name" && b.name ? M(`・担当者名「${b.name.who}」の取り分のうち`, `, of the share for “${b.name.who}”`, `・负责人“${b.name.who}”的份额`, `, de la cuota de «${b.name.who}»`) : "";
    return M(`AI の今日の残り ${b.remPct}%（${l}${who}）`, `${b.remPct}% of today's AI is left (${l}${who})`, `今天的 AI 剩余 ${b.remPct}%（${l}${who}）`, `Queda ${b.remPct}% de la IA de hoy (${l}${who})`);
  }
  V.remHead = remHead;
  /* 上の帯（22.00 rd_v100ai の barHtml）：見出しの「残りが 10% を切りました」（線の数）・「約 15%」（全体と取り分の高い方）を、残り n%（先に止まる方）に */
  let bandQ = 0, bandBusy = 0;
  function fixBand() {
    if (bandBusy) return;
    bandBusy = 1;
    try {
      if (!on("rem")) return;
      const b = document.getElementById("v100aiBud");
      if (!b) return;
      const lv = b.classList.contains("v100ai-low") ? "low" : b.classList.contains("v100ai-warn") ? "warn" : "";
      if (!lv) return;
      const hb = b.querySelector(".v100ai-bb > b");
      if (!hb) return;
      const B = bud();
      if (!B) return;
      const t = (lv === "low" ? "⚠ " : "ℹ ") + remHead(B);
      if (hb.textContent !== t) { hb.textContent = t; V.n.band++; }
      if (b.getAttribute("data-v112rem") !== String(B.remPct)) b.setAttribute("data-v112rem", String(B.remPct));
    } catch (e) { err("band", e); } finally { bandBusy = 0; }
  }
  V.fixBand = fixBand;
  function bandSoon() { if (bandQ || bandBusy) return; bandQ = 1; Promise.resolve().then(() => { bandQ = 0; fixBand(); }); }
  /* 帯は 22.00 の閉じた関数が描く（4秒ごとの見回り・描き直しのあと）。描く前に必ず v100aiBudget を読むので、そのすぐ後（同じ処理の終わり）に見出しを直す */
  wrapG("v100aiBudget", (o) => function () {
    const r = o.apply(this, arguments);
    try { if (on("rem")) bandSoon(); } catch (e) { /* 無視 */ }
    return r;
  });
  function wrapPaint() {
    try {
      const VA = W.V100AI;
      if (VA && typeof VA.paintBar === "function" && !VA.paintBar.__v112adm) {
        const o = VA.paintBar;
        const g = function () { const r = o.apply(this, arguments); try { fixBand(); } catch (e) { /* 無視 */ } return r; };   // 見本の窓（22.07）はすぐに帯の中身を写すので、同じ処理の中で直す
        g.__v112adm = 1; VA.paintBar = g;
      }
    } catch (e) { err("wrapPaint", e); }
    wrapG("v100aiPaintAll", (o) => function () { const r = o.apply(this, arguments); try { fixBand(); } catch (e) { /* 無視 */ } return r; });
  }
  wrapPaint();
  /* 作る前の窓（22.00 v100aiPreAsk）：「今日の残りは約10万トークン（15%）」の % を、残り n%（先に止まる方）に */
  wrapG("v100aiPreAsk", (o) => function (k, P) {
    const pr = o.apply(this, arguments);
    try {
      if (on("rem") && P && !P.hit) {
        const L = document.querySelectorAll('[data-v100pre="' + k + '"]');
        const box = L[L.length - 1];
        const B = (P && P.B) || (typeof W.v100aiBudget === "function" ? W.v100aiBudget() : null);
        const b = B ? bud(B) : null;
        if (box && b && !box.getAttribute("data-v112rem")) {
          box.setAttribute("data-v112rem", String(b.remPct));
          const old = 100 - Math.round((+B.ratio || 0) * 100);
          const p = box.querySelector("p");
          if (p && old !== b.remPct) {
            const t = p.textContent || "";
            const u = t.replace(new RegExp("([（(])" + old + "%([）)])"), "$1" + b.remPct + "%$2");
            if (u !== t) { p.textContent = u; V.n.pre++; }
          }
        }
      }
    } catch (e) { err("pre", e); }
    return pr;
  });
  /* AI 相談の数の箱（21.90 v90goalQHtml＋21.97・22.07 の行）：使った n% を、残り n% に */
  function boxRem(h) {
    if (typeof h !== "string" || h.indexOf("data-v90q") < 0) return h;
    const G = typeof W.v96aiMeter === "function" ? W.v96aiMeter() : null;
    if (!G) return h;
    const d = document.createElement("div"); d.innerHTML = h;
    const box = d.querySelector("[data-v90q]");
    if (!box) return h;
    const TK = (n) => (typeof W.v96aiTok === "function" ? W.v96aiTok(n) : fmtN(n));
    const c = G.cnt, t = G.tok, nm = G.name || null;
    const set = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
    let ch = 0;
    const cp = c && c.cap > 0 ? rp(c.used, c.cap) : null, tp = t && t.cap > 0 ? rp(t.used, t.cap) : null, np = nm && nm.cap > 0 ? rp(nm.used, nm.cap) : null;
    if (cp != null) { const el = box.querySelector('[data-v96m="cnt"] .v96ai-mv small'); const cl = Math.max(0, c.cap - c.used); if (el) { set(el, M(`（残り ${F(cl)}回・${cp}%）`, ` (${F(cl)} left · ${cp}%)`, `（剩余 ${F(cl)} 次・${cp}%）`, ` (quedan ${F(cl)} · ${cp}%)`)); ch++; } }
    if (tp != null) {
      const el = box.querySelector('[data-v96m="tok"] .v96ai-mv small');
      if (el) {
        const io = t.tin != null && t.tout != null ? M(`・入力 ${TK(t.tin)}・出力 ${TK(t.tout)}`, `, in ${TK(t.tin)} · out ${TK(t.tout)}`, `・输入 ${TK(t.tin)}・输出 ${TK(t.tout)}`, `, entrada ${TK(t.tin)} · salida ${TK(t.tout)}`) : "";
        const tl = Math.max(0, t.cap - t.used);
        set(el, M(`（残り ${TK(tl)}・${tp}%${io}）`, ` (${TK(tl)} left · ${tp}%${io})`, `（剩余 ${TK(tl)}・${tp}%${io}）`, ` (quedan ${TK(tl)} · ${tp}%${io})`)); ch++;
      }
    }
    if (np != null) { const el = box.querySelector('[data-v107ai="name"] .v96ai-mv small'); if (el) { set(el, M(`（残り ${fmtN(nm.left)}・${np}%）`, ` (${fmtN(nm.left)} left · ${np}%)`, `（剩余 ${fmtN(nm.left)}・${np}%）`, ` (quedan ${fmtN(nm.left)} · ${np}%)`)); ch++; } }
    /* 近づいた知らせ（トークン・担当者名の取り分）の「（85%・あと 150万）」 */
    box.querySelectorAll(".v96ai-al").forEach((al) => {
      const b = al.querySelector("b"); if (!b || al.getAttribute("data-st") !== "near") return;
      if (al.getAttribute("data-v107ai") === "near" && np != null) { set(b, M(`担当者名「${nm.who}」の今日の取り分が上限に近づいています（残り ${np}%・${fmtN(nm.left)}）`, `Today's share for “${nm.who}” is close to its limit (${np}% left · ${fmtN(nm.left)})`, `负责人“${nm.who}”今天的份额接近上限（剩余 ${np}%・${fmtN(nm.left)}）`, `La cuota de hoy de «${nm.who}» se acerca al límite (queda ${np}% · ${fmtN(nm.left)})`)); ch++; }
      else if (G.near === "tok" && tp != null && /%/.test(b.textContent || "")) { set(b, M(`トークン使用量が1日の上限に近づいています（残り ${tp}%・${TK(Math.max(0, t.cap - t.used))}）`, `Token usage is close to the daily limit (${tp}% left · ${TK(Math.max(0, t.cap - t.used))})`, `令牌用量接近每日上限（剩余 ${tp}%・${TK(Math.max(0, t.cap - t.used))}）`, `El uso de tokens se acerca al límite diario (queda ${tp}% · ${TK(Math.max(0, t.cap - t.used))})`)); ch++; }
    });
    /* 「先に上限に届きそうなのは…（98% ＞ …）」：使った割合でなく、帯と同じ「先に止まる方」（22.07 V107AI.bud：取り分と全体の残りの量の少ない方）と残りで書く */
    const fs = box.querySelector(".v97ai-first");
    if (fs) {
      const tx = String(fs.textContent || "");
      const m = /^[\s\S]*?(同じくらいです。|about the same\.|差不多。|van parejos\.|）。|\)\.)\s*/.exec(tx);
      const rest = m ? tx.slice(m[0].length) : null;
      const BB = bud();
      const nameB = !!(BB && BB.lim === "name" && np != null);
      const bp = nameB ? np : tp;
      const tl = t && t.cap > 0 ? Math.max(0, t.cap - t.used) : null, cl = c && c.cap > 0 ? Math.max(0, c.cap - c.used) : null;
      const bNm = nameB ? M(`担当者名「${nm.who}」の取り分`, `the share for “${nm.who}”`, `负责人“${nm.who}”的份额`, `la cuota de «${nm.who}»`) : M("トークン使用量", "tokens", "令牌用量", "los tokens");
      const bLeft = nameB ? fmtN(nm.left) : tl != null ? TK(tl) : "—";
      const tokO = nameB && tp != null ? M(`全体のトークンの残り ${TK(tl)}・${tp}%`, `account tokens ${TK(tl)} · ${tp}% left`, `整体令牌剩余 ${TK(tl)}・${tp}%`, `tokens de la cuenta ${TK(tl)} · ${tp}%`) : "";
      const nmO = !nameB && np != null ? M(`担当者名「${nm.who}」の取り分の残り ${fmtN(nm.left)}・${np}%`, `share for “${nm.who}” ${fmtN(nm.left)} · ${np}% left`, `负责人“${nm.who}”的份额剩余 ${fmtN(nm.left)}・${np}%`, `cuota de «${nm.who}» ${fmtN(nm.left)} · ${np}%`) : "";
      const cntO = cp != null ? M(`回数の残り ${F(cl)}回・${cp}%`, `requests ${F(cl)} · ${cp}% left`, `次数剩余 ${F(cl)} 次・${cp}%`, `solicitudes ${F(cl)} · ${cp}%`) : "";
      const sep = M("・", ", ", "・", ", ");
      let s1 = "", kind = "";
      if (bp != null && cp != null && Math.abs(bp - cp) <= 1 && !nameB) {
        kind = "same";
        s1 = M(`回数とトークン使用量の残りは同じくらいです（回数の残り ${cp}%・トークンの残り ${tp}%）。`, `Requests and tokens have about the same left (requests ${cp}% · tokens ${tp}%). `, `次数与令牌用量的剩余差不多（次数剩余 ${cp}%・令牌剩余 ${tp}%）。`, `Solicitudes y tokens tienen un resto parecido (solicitudes ${cp}% · tokens ${tp}%). `);
      } else if (bp != null && (cp == null || bp <= cp || nameB && BB && BB.left <= 0)) {
        kind = nameB ? "name" : "tok";
        const o = [tokO, nmO, cntO].filter(Boolean).join(sep);
        s1 = M(`先に上限に届きそうなのは「${bNm}」です（残り ${bLeft}・${bp}%${o ? "。ほかの残り：" + o : ""}）。`, `${bNm} is likely to run out first (${bLeft} · ${bp}% left${o ? "; others: " + o : ""}). `, `可能先达到上限的是“${bNm}”（剩余 ${bLeft}・${bp}%${o ? "。其他剩余：" + o : ""}）。`, `Lo primero en agotarse será ${bNm} (quedan ${bLeft} · ${bp}%${o ? "; otros: " + o : ""}). `);
      } else if (cp != null) {
        kind = "cnt";
        const o = [bp != null ? (nameB ? M(`担当者名「${nm.who}」の取り分の残り ${fmtN(nm.left)}・${np}%`, `share for “${nm.who}” ${fmtN(nm.left)} · ${np}% left`, `负责人“${nm.who}”的份额剩余 ${fmtN(nm.left)}・${np}%`, `cuota de «${nm.who}» ${fmtN(nm.left)} · ${np}%`) : M(`トークンの残り ${TK(tl)}・${tp}%`, `tokens ${TK(tl)} · ${tp}% left`, `令牌剩余 ${TK(tl)}・${tp}%`, `tokens ${TK(tl)} · ${tp}%`)) : "", tokO, nmO].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(sep);
        s1 = M(`先に上限に届きそうなのは「回数」です（残り ${F(cl)}回・${cp}%${o ? "。ほかの残り：" + o : ""}）。`, `Requests are likely to run out first (${F(cl)} · ${cp}% left${o ? "; others: " + o : ""}). `, `可能先达到上限的是“次数”（剩余 ${F(cl)} 次・${cp}%${o ? "。其他剩余：" + o : ""}）。`, `Lo primero en agotarse serán las solicitudes (quedan ${F(cl)} · ${cp}%${o ? "; otros: " + o : ""}). `);
      }
      if (s1 && rest != null) {
        fs.textContent = "";
        const sp = document.createElement("span"); sp.setAttribute("data-v112adm", "first"); sp.textContent = s1; fs.appendChild(sp);
        fs.appendChild(document.createTextNode(rest));
        fs.setAttribute("data-v112first", kind);
        ch++;
      }
    }
    if (!ch) return h;
    box.setAttribute("data-v112rem", "1");
    V.n.box++;
    return d.innerHTML;
  }
  V.boxRem = boxRem;
  if (typeof W.v90goalQHtml === "function" && !W.v90goalQHtml.__v112adm) {
    const o = W.v90goalQHtml;
    const g = function () {
      const h = o.apply(this, arguments);
      try { if (on("rem")) return boxRem(h); } catch (e) { err("box", e); }
      return h;
    };
    g.__v112adm = 1;
    W.v90goalQHtml = g;
    try { v90goalQHtml = g; } catch (e) { /* 宣言の名前も */ } // eslint-disable-line no-global-assign
  }

  /* ════════════ 管理コンソールの描き直し（renderAdmin）の後 ════════════ */
  wrapG("renderAdmin", (o) => function () {
    const r = o.apply(this, arguments);
    try { if (isAdm()) { paintProd(); paintCnt(); syncHead(); } } catch (e) { err("renderAdmin", e); }
    return r;
  });
  V.logic = 1;
})();
