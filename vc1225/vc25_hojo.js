/* 22.37 */
(function () {
  "use strict";
  const W = window, V = W.VC25;
  if (!V || V.HJ) return;
  const { M } = V, U = (V.HJ = { at: "2026-12-25" }), safe = V.safe, SELL = ["food", "alcohol", "supp", "cosme", "fresh", "goods", "ind", "elec", "med"]; // その場で売る場面がある商材（工業・電気・医療は、商談会で受ける有償の試作や見本）
  const JST = 324e5, D0 = (s) => { const p = String(s).split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]) - JST; }; // 受付の日と時刻は日本時間（外国の端末で開いても変わらない）
  // from＝受付の始まり・to＝締切（h＝時）・old＝今の表の中で置き換える行・nx＝次の回が出ていない時の案内
  const L = (U.L = [
    { id: "vc_smartregi", from: "2027-01-15", to: "2027-03-31", h: 24, ap: SELL, max: 3500000, old: [], u: "https://it-shien.smrj.go.jp/news/40373",
      p: () => M("デジタル化・AI導入補助金2026 事務局", "Digital & AI Subsidy 2026 office", "数字化・AI引进补助金2026 事务局", "Oficina de la ayuda Digital & AI 2026"),
      t: () => M("レジの補助金（スマートレジ類型）", "Subsidy for registers (Smart Register type)", "收银系统补助金（智能收银类型）", "Ayuda para cajas (tipo caja inteligente)"),
      // 機能の数＝会計・受発注・決済（公募要領 2026-12-18）。350万円は、機能が2つ以上の時だけ
      un: () => M("補助額（1社・ソフトの機能が2つ以上の時）", "Amount per company (software with two or more functions)", "补助额（每家公司・软件有2项以上功能时）", "Importe por empresa (software con dos o más funciones)"),
      f: () => M("催事や店頭の会計・決済に使うソフトと端末が対象。2026年9月15日以降の契約が対象で、支払い・使い始めの後に申請します（1社1回）。ソフトは、会計・受発注・決済のうち機能が1つなら50万円まで、2つ以上なら350万円まで（50万円までの部分は3/4〔小規模な会社は4/5〕、超えた部分は2/3）。端末は1/2・20万円まで。", "Covers software and devices for checkout and payment. For contracts from 15 Sep 2026; apply after payment and first use (once per company). Software: up to JPY 500,000 with one function (accounting, ordering or payment), up to JPY 3.5 million with two or more; 3/4 up to JPY 500,000 (small firms 4/5), 2/3 above. Devices: 1/2, up to JPY 200,000.", "对象为展销会或门店结账、支付用的软件和终端。2026年9月15日以后的合同为对象，付款并开始使用后申请（每家公司1次）。软件：会计、订货、支付中只有1项功能时上限50万日元，2项以上上限350万日元（50万日元以内补助3/4，小规模公司4/5；超出部分2/3）。终端：补助1/2，上限20万日元。", "Cubre software y equipos de caja y cobro. Contratos desde el 15/9/2026; se solicita tras pagar y empezar a usar (una vez por empresa). Software: hasta 500.000 yenes con una función (contabilidad, pedidos o cobro) y hasta 3,5 millones con dos o más; 3/4 hasta 500.000 yenes (microempresas 4/5) y 2/3 por encima. Equipos: 1/2, hasta 200.000 yenes."),
      y: () => M("費用の2/3〜4/5・上限350万円（機能が1つのソフトは50万円）。端末は1/2・20万円まで", "2/3 to 4/5 of costs, up to JPY 3.5 million (JPY 500,000 for software with one function). Devices: 1/2, up to JPY 200,000", "费用的2/3～4/5，上限350万日元（仅1项功能的软件为50万日元）。终端1/2，上限20万日元", "De 2/3 a 4/5 de los gastos, hasta 3,5 millones de yenes (500.000 si el software tiene una función). Equipos: 1/2, hasta 200.000"),
      c: () => M("催事や店頭の会計・決済に使うソフトと端末", "Software and devices for checkout and payment", "展销会或门店结账、支付用的软件和终端", "Software y equipos para cobrar en ferias y tiendas"),
      w: () => M("契約（2026-09-15 以降）・支払い・使い始めの後に申請（1社1回）", "Apply after contract (from 2026-09-15), payment and first use (once per company)", "签约（2026-09-15 以后）、付款并开始使用后申请（每家公司1次）", "Solicite tras firmar (desde el 2026-09-15), pagar y empezar a usar (una vez por empresa)"),
      n: () => M("登録された支援事業者と IT ツールだけが対象。GビズIDの発行に約2週間かかります", "Only registered vendors and IT tools qualify. A gBizID takes about two weeks", "仅限已登记的支援企业和 IT 工具。GビズID 约需两周办理", "Solo proveedores y herramientas registrados. El gBizID tarda unas dos semanas") },
    { id: "vc_itnormal", from: "", to: "2027-01-07", h: 17, ap: [], min: 50000, max: 4500000, old: [], u: "https://it-shien.smrj.go.jp/schedule/",
      p: () => M("デジタル化・AI導入補助金2026 事務局", "Digital & AI Subsidy 2026 office", "数字化・AI引进补助金2026 事务局", "Oficina de la ayuda Digital & AI 2026"),
      t: () => M("デジタル化・AI導入補助金2026 通常枠", "Digital & AI Subsidy 2026, regular type", "数字化・AI引进补助金2026 普通类型", "Ayuda Digital & AI 2026, tipo general"),
      f: () => M("登録された IT ツールの購入費と、クラウドの利用料（最大2年分）が対象。補助率は1/2まで（条件により2/3）。買うのは、交付の決定の後です。", "Covers registered IT tools and cloud fees (up to two years). Rate: up to 1/2 (2/3 in some cases). Buy only after the grant decision.", "对象为已登记 IT 工具的购买费和云服务费（最长两年）。补助率最高1/2（视条件2/3）。须在补助决定后购买。", "Cubre herramientas registradas y cuotas en la nube (hasta dos años). Hasta 1/2 (2/3 según el caso). Compre solo tras la concesión."),
      y: () => M("費用の1/2まで（条件により2/3）・上限450万円", "Up to 1/2 of costs (2/3 in some cases), max. JPY 4.5 million", "最高为费用的1/2（视条件2/3），上限450万日元", "Hasta 1/2 de los gastos (2/3 según el caso), máx. 4,5 millones de yenes"),
      c: () => M("登録された IT ツールの購入費・クラウドの利用料（最大2年分）", "Registered IT tools and cloud fees (up to two years)", "已登记 IT 工具的购买费和云服务费（最长两年）", "Herramientas registradas y cuotas en la nube (hasta dos años)"),
      w: () => M("買うのは、交付の決定の後", "Buy only after the grant decision", "须在补助决定后购买", "Compre solo tras la concesión"),
      n: () => M("この次の締切は、決まりしだい公式のページに出ます", "Later deadlines will be posted on the official page", "之后的截止日期将在官方页面公布", "Los siguientes plazos se publicarán en la web oficial") },
    { id: "vc_jizoku", hj: 1, from: "", to: "2026-12-15", h: 17, ap: [], max: 2500000, old: ["subsidy_jizokuka_20"], u: "https://r6.jizokukahojokin.info/",
      p: () => M("小規模事業者持続化補助金 事務局（商工会議所地区）", "Small Business Sustainability Subsidy office", "小规模企业持续化补助金 事务局", "Oficina de la ayuda a microempresas"),
      t: () => M("小規模事業者持続化補助金", "Small Business Sustainability Subsidy", "小规模企业持续化补助金", "Ayuda de sostenibilidad para microempresas"),
      f: () => M("小規模な会社が、海外の展示会の出展料・通訳・翻訳・旅費などに使えます。第20回は、補助率2/3・上限50万円（特例で最大250万円）でした。", "Small firms can use it for overseas trade show fees, interpreting, translation and travel. Round 20: 2/3, up to JPY 500,000 (JPY 2.5 million with special cases).", "小规模公司可用于海外展会参展费、口译、翻译、差旅费等。第20次为补助率2/3、上限50万日元（特例最高250万日元）。", "Microempresas: ferias en el extranjero, interpretación, traducción y viajes. Ronda 20: 2/3, hasta 500.000 yenes (2,5 millones en casos especiales)."), n: () => "" },
    { id: "vc_shinmono", hj: 1, from: "2026-11-30", to: "2026-12-25", h: 15, ap: [], min: 7500000, max: 90000000, old: ["subsidy_shinmono_global"], u: "https://shinjigyou-monodukuri.smrj.go.jp/schedule/",
      p: () => M("新事業進出・ものづくり商業サービス補助金 事務局", "New Business & Manufacturing Subsidy office", "新事业拓展・制造补助金 事务局", "Oficina de la ayuda a nuevos negocios y fabricación"),
      t: () => M("新事業進出・ものづくり補助金（グローバル枠）", "New Business & Manufacturing Subsidy (global type)", "新事业拓展・制造补助金（全球类型）", "Ayuda a nuevos negocios y fabricación (global)"),
      f: () => M("輸出に向けて、国内の製造などの拠点を強くする時に使えます。第2回は、補助率2/3・下限750万円でした。", "For strengthening production sites in Japan for export. Round 2: 2/3, minimum JPY 7.5 million.", "可用于为出口而强化日本国内的生产等据点。第2次为补助率2/3、下限750万日元。", "Para reforzar centros de producción en Japón con vistas a exportar. Ronda 2: 2/3, mínimo 7,5 millones de yenes."), n: () => "" },
  ]);
  // 補助金の一覧の層（HJ25。商材・国・所在地に合う物を出す）がある時は、向こうに入っている物（hj: 1）と終わった物を、こちらでは出さない
  U.hj = (k) => safe(() => { const H = W.HJ25; return !!(H && H.on && H.on(k) && H.kb && H.kb.items.length); }, false);
  U.state = (r, t) => { t = t == null ? V.now() : +t; return r.from && t < D0(r.from) ? "pre" : t < D0(r.to) + r.h * 36e5 ? "open" : "end"; };
  const hr = (r) => (r.h < 24 ? " " + r.h + ":00" : "");
  U.when = (r, t) => { const s = U.state(r, t), a = r.from, z = r.to + hr(r);
    return s === "pre" ? M(`受付は ${a} から ${z} まで。`, `Open from ${a} to ${z}. `, `受理期间为 ${a} 至 ${z}。`, `Abierta del ${a} al ${z}. `)
      : s === "open" ? M(`受付中（${z} まで）。`, `Open now (until ${z}). `, `受理中（至 ${z}）。`, `Abierta (hasta el ${z}). `)
      : M(`${r.to} に受付が終わりました。次の回は、公式のページで確かめてください。`, `Closed on ${r.to}. Check the official page for the next round. `, `已于 ${r.to} 截止。下一次请在官方页面确认。`, `Cerrada el ${r.to}. Consulte la próxima en la web oficial. `); };
  U.row = (r, t) => ({ id: r.id, kind: "subsidy", topic: r.t(), fact: U.when(r, t) + r.f(), note: U.state(r, t) === "end" ? "" : r.n(), jpy_min: r.min || null, jpy_max: r.max || null, unit: r.un ? r.un() : M("補助額（1社）", "Amount per company", "补助额（每家公司）", "Importe por empresa"), applies: r.ap.length ? r.ap : ["all"], countries: [], tags: ["subsidy"], ph: 1, publisher: r.p(), url: r.u, status: "確認済み", checked: U.at, vc25: 1 });
  // 費用と支援の表：置き換える行を外して、今の事実に。ほかの公募も、締切を過ぎていたら言い方を直す
  U.merge = (X, key, t) => {
    X = Array.isArray(X) ? X : []; const newer = {}; X.forEach((x) => { if (x && x.kind === "subsidy" && String(x.checked || "") > U.at) newer[x.id] = 1; });
    const use = L.filter((r) => (!r.ap.length || r.ap.indexOf(key) >= 0) && !r.old.some((o) => newer[o]) && !newer[r.id]), off = {}; use.forEach((r) => { off[r.id] = 1; r.old.forEach((o) => { off[o] = 1; }); }); L.forEach((r) => { if (use.indexOf(r) < 0 && !newer[r.id] && r.ap.length) off[r.id] = 1; });
    const now = t == null ? V.now() : +t, keep = X.filter((x) => x && !off[x.id] && !(x.kind === "subsidy" && x.status === "要確認" && x.jpy_max == null)).map((x) => {
      if (x.kind !== "subsidy" || x.vc25) return x; const m = /(20\d\d)年(\d{1,2})月(\d{1,2})日(?:(\d{1,2})時)?\s*締切/.exec(String(x.fact || "")); if (!m || now < Date.UTC(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 24) - JST) return x;
      return Object.assign({}, x, { fact: String(x.fact).replace(/で?受付中/g, "で終了") + M("この回の受付は終わりました。次の回は、公式のページで確かめてください。", " This round is closed. Check the official page for the next one.", "本次已截止。下一次请在官方页面确认。", " Esta ronda está cerrada. Consulte la próxima en la web oficial.") }); });
    const O = { open: 0, pre: 1, end: 2 }, hj = U.hj("cost"); return keep.concat(use.filter((r) => !(hj && (r.hj || U.state(r, now) === "end"))).sort((a, b) => O[U.state(a, now)] - O[U.state(b, now)]).map((r) => U.row(r, now)));
  };
  V.wrap("v88Costs", (f0) => function (G, B) { safe(U.join); const X = f0.apply(this, arguments); try { return V.on("hojo") ? U.merge(X, B && B.key) : X; } catch (e) { V.err("hojo", e); return X; } });

  U.RE = /補助金|助成金|支援金|補助事業|スマートレジ|効果報告|G\s?ビズ|(?:IT|AI)\s?導入補助|持続化補助|ものづくり補助|(?<!栄養)補助(?!食品|的|具|輪|線|錠|剤|機|金)|补助(?!食品|剂)|补贴|助成|\bsubsid(?:y|ies|i[sz]\w*)\b|\b(?:public|government|govt|export|state|national)\s+grants?\b|\bgrant\s+(?:program|scheme|money|application)|subvenci|ayudas?\s+(?:p[úu]blic|(?:para|de)\s+(?:las?\s+)?(?:cajas?|TPV|IT)\b)/i; // 栄養補助食品・子会社（subsidiary）・独占権を与える（grant）は当てない
  /* ───── AI につながっていない時・断られた時の答え（登録した事実だけで答える） ───── */
  const E = V.esc, B = (s) => `<b>${E(s)}</b>`;
  const lst = (st, t) => L.filter((r) => U.state(r, t) === st && (!r.ap.length || r.ap.indexOf(safe(() => W.v88Prof(), "") || "food") >= 0 || st === "pre"));
  const SEP = () => M("、", ", ", "、", ", ");
  U.brief = (t) => { const o = lst("open", t), p = lst("pre", t), sh = (r) => r.t() + M("（", " (", "（", " (") + (U.state(r, t) === "pre" ? r.from + M(" から ", " to ", " 至 ", " a ") : "") + r.to + hr(r) + M(" まで）", ")", "）", ")");
    return (o.length ? M("いま受付中：", "Open now: ", "正在受理：", "Abiertas ahora: ") + o.map(sh).join(SEP()) : M("いま受付中の物は、確かめた中にはありません", "None of the ones we checked is open now", "在已确认的项目中，目前没有受理中的", "Ninguna de las comprobadas está abierta ahora")) + M("。", ". ", "。", ". ") + (p.length ? M("これから：", "Coming up: ", "即将开始：", "Próximas: ") + p.map(sh).join(SEP()) + M("。", ".", "。", ".") : ""); };
  const RJ = /レジ(?!ン|ャ|デ|リ|ュ|メ|スト)|会計(?!年度|士|期|事務)|\b(?:cash|smart)\s?registers?\b|\bregisters?\s+subsid|\bsubsid\w*\s+for\s+registers?\b|point[- ]of[- ]sale|\bcheckout\b|收银|\bcajas?\s+(?:registradoras?|inteligentes?)/i, RJ2 = /\bPOS\b|\bTPV\b/, RPT = /効果報告|効果の報告|G\s?ビズ|gBizID|效果报告|result\s+report|informes?\s+de\s+resultados/i;
  U.isReg = (q) => RJ.test(String(q || "")) || RJ2.test(String(q || ""));
  // 「工業の会社でも使える？」などの時だけ、レジの使い道を1行足す
  const USE = /工業|製造業|メーカー|部品|機械|素材|試作|図面|商談会|使い道|場面|B\s?to\s?B|industrial|manufactur|prototype|工业|制造|零件|试制|样机|prototipo|piezas/i;
  U.answer = (q, t) => {
    const re = U.isReg(q), more = re || RPT.test(String(q || "")), R = L.filter((r) => (re ? r.id === "vc_smartregi" : lst(U.state(r, t), t).indexOf(r) >= 0)); if (!R.length) return null; const O = { open: 0, pre: 1, end: 2 }; R.sort((a, b) => O[U.state(a, t)] - O[U.state(b, t)]);
    const li = R.map((r) => `<li>${B(r.t())}${M("：", ": ", "：", ": ")}${E(U.when(r, t) + r.f())}${U.state(r, t) !== "end" && r.n() ? E(M("（", " (", "（", " (") + r.n() + M("）", ")", "）", ")")) : ""} <a href="${E(r.u)}" target="_blank" rel="noopener noreferrer">${E(M("公式のページ", "Official page", "官方页面", "Web oficial"))}</a></li>`).join("");
    const us = re && USE.test(String(q || "")) ? `<li>${E(M("使える場面：展示会・催事・商談会・店頭で、その場で売る時の会計。工業の商材では、有償の試作や見本をその場で受ける時にも使えます。", "Where it helps: checkout when you sell on the spot at trade shows, events, business fairs or shops. For industrial goods, also when you take a paid prototype or sample order there.", "适用场合：在展会、展销会、商谈会或门店当场销售时的结账。工业品则可用于当场承接有偿试制或样品。", "Cuándo sirve: al cobrar ventas en ferias, eventos o tiendas. En productos industriales, también al aceptar allí un prototipo o muestra de pago."))}</li>` : "";
    const ex = more ? (U.state(L[0], t) === "end" ? "" : `<li>${E(M("レジの補助金で用意する物：GビズIDプライム、履歴事項全部証明書（3か月以内）、法人税の納税証明書、契約書・請求書・支払いの証拠、ソフトの名前と利用者が分かる画面。個人事業主は、登記と法人税の書類の代わりに、運転免許証か住民票（3か月以内）、所得税の納税証明書、確定申告書の控え。支払いは銀行振込かカードの1回払いだけ。", "For the register subsidy you need: gBizID Prime, company registry certificate (within 3 months), corporate tax certificate, contract, invoice and proof of payment, and screens showing the software name and user. Sole proprietors: driver's licence or residence certificate (within 3 months), income tax certificate and a copy of the tax return instead of the registry and corporate tax papers. Pay by bank transfer or one-time card payment only.", "收银系统补助金需准备：GビズID Prime、公司登记证明（3个月内）、法人税纳税证明、合同・账单・付款凭证、可看到软件名称和使用者的画面。个体经营者以驾照或住民票（3个月内）、所得税纳税证明、报税表副本代替登记和法人税文件。付款仅限银行转账或信用卡一次付清。", "Para la ayuda de cajas necesita: gBizID Prime, certificado registral (3 meses), certificado del impuesto de sociedades, contrato, factura y prueba de pago, y pantallas con el nombre del software y el usuario. Autónomos: permiso de conducir o certificado de residencia (3 meses), certificado del impuesto sobre la renta y copia de la declaración, en lugar de los papeles registrales y de sociedades. Pago solo por transferencia o tarjeta en un pago."))}</li><li>${E(M("レジの補助金の前提：事業場の最低賃金が、地域別最低賃金以上。今年度の通常枠やインボイス枠で、レジのツールを申請した会社（不採択を除く）と、大企業の子会社などは対象外。入れた物を途中でやめると、補助金を返すことがあります。", "Conditions: the lowest wage at your workplace is at or above the regional minimum wage. Not eligible: companies that have applied for a register tool under this year's regular or invoice type (unless rejected), and subsidiaries of large companies. If you stop using the tool early, you may have to repay the subsidy.", "前提：营业场所的最低工资不低于地区最低工资。本年度已在普通类型或发票类型中申请收银工具的公司（未获采纳者除外）以及大企业子公司等不适用。中途停用的话，可能需要退还补助金。", "Condiciones: el salario más bajo del centro no es inferior al mínimo regional. No aptas: empresas que ya han solicitado una caja en el tipo general o de factura este año (salvo denegación) y filiales de grandes empresas. Si deja de usar la herramienta antes de tiempo, puede tener que devolver la ayuda."))}</li>`) + `<li>${E(M("レジの補助金の、使った効果の報告：2027年8〜10月・2028年4〜6月・2029年4〜6月（変わることがあります）。", "Result reports for the register subsidy: Aug–Oct 2027, Apr–Jun 2028, Apr–Jun 2029 (may change).", "收银系统补助金的效果报告：2027年8～10月、2028年4～6月、2029年4～6月（可能变更）。", "Informes de resultados de la ayuda de cajas: ago–oct 2027, abr–jun 2028, abr–jun 2029 (puede cambiar)."))}</li>` : "";
    return { a: `<p>${B(M("結論：", "Answer: ", "结论：", "Conclusión: "))}${E(re ? U.when(L[0], t) : U.brief(t))}</p><ul>${us}${li}${ex}</ul><p>${E(M("対象になるかは、契約した日・前に補助金で入れた物があるか・登録された支援事業者と IT ツールかで変わります。STANDAGE の担当に確かめてください。", "Eligibility depends on the contract date, earlier subsidised purchases, and whether the vendor and tool are registered. Please check with your STANDAGE contact.", "能否适用取决于签约日期、以往是否用补助金购买过、以及支援企业和 IT 工具是否已登记。请向 STANDAGE 负责人确认。", "La elegibilidad depende de la fecha del contrato, de ayudas anteriores y de si el proveedor y la herramienta están registrados. Consulte a su contacto de STANDAGE."))}</p>`, c: M("根拠：公式のページ（", "Source: official pages (checked ", "依据：官方页面（", "Fuente: webs oficiales (") + U.at + M(" に確かめた事実）", ")", " 确认）", ")") };
  };
  // eslint-disable-next-line no-undef
  V.wrap("ansFallback", (f0) => function (q) { try { if (V.on("hojo") && U.RE.test(String(q || ""))) { const r = U.answer(q); if (r) return r; } } catch (e) { V.err("hojoAns", e); } return f0.apply(this, arguments); });

  /* ───── 補助金の質問の答えを、輸出の規制・書類の表で上書きしない ─────
     22.19 の層（V119AIQ）は、質問に「書類・認証・免許・許可」があると規制の質問と見て、AI の正しい答えを国の規制の表に入れ替えていた（AI が使えない時も、補助金の答えより先に規制の表が出た）。
     補助金の質問に答えている間だけ、その入れ替え（reg・fix・ketsu）と、「何から」の早い答え（start・v92coreSteps）を休ませる。AI が遅い時は brain の返事の後にも答えが届くので、内側（__v92aiBr）が終わるまで数える */
  const qOf = (q, o) => { const k = String((o && o.raw) || q || ""), c = safe(() => String(V92AI.chat.q || ""), "") || ""; return (c && (k === c || k.indexOf(c + "\n") === 0) ? c : k.split(/\n\s*【/)[0]).slice(0, 600); }; // eslint-disable-line no-undef
  U.fly = 0;
  U.rest = () => { const A = W.V119AIQ; if (!A || !A.opt || A.vc25hj) return; A.vc25hj = 1;
    ["reg", "fix", "ketsu", "start"].forEach((k) => { const d = Object.getOwnPropertyDescriptor(A.opt, k) || {}; let v0 = A.opt[k];
      Object.defineProperty(A.opt, k, { configurable: true, enumerable: true, get: () => (U.fly > 0 ? false : d.get ? d.get.call(A.opt) : v0), set: (x) => { if (U.fly > 0 && !x) return; if (d.set) d.set.call(A.opt, x); else v0 = x; } }); }); }; // 休んでいる間に読んだ「休み」をそのまま書き戻されても、元の設定は消さない
  // 登録した事実だけの答え：レジ・IT・効果の報告はこの層、ほかの補助金は一覧の層（HJ25）。規制や関税も一緒に聞かれた時は、規制の表の答えも後ろに付ける
  const MIX = /規制|関税|検疫|輸入許可|tariff|import dut|regulation|法规|关税|arancel|normativa/i;
  // 画面と違う言葉で聞かれたら、聞かれた言葉で答える（漢字だけの文は、画面の言葉のまま）
  const ql = (q) => (/[ぁ-んァ-ヶ]/.test(q) ? "" : /[补贴请费单证贸]/.test(q) ? "zh" : /[¿¡ñáéíóú]|subvenci|\bayudas?\b/i.test(q) ? "es" : /[一-龥]/.test(q) ? "" : /[A-Za-z]{3}/.test(q) ? "en" : "");
  const say = (s) => { const l = ql(s), v = V.lang; if (!l) return U.answer(s); try { V.lang = () => l; return U.answer(s); } finally { V.lang = v; } };
  U.local = (s) => { const H = W.HJ25, x = (!(U.isReg(s) || RPT.test(s)) && H && H.opt && H.opt.ai !== false && typeof H.answer === "function" && safe(() => H.answer(s))) || say(s), g = x && x.a && MIX.test(s) ? safe(() => { const n = U.fly; U.fly = 0; try { return W.V119AIQ.answer(s); } finally { U.fly = n; } }) : null; return x && x.a ? (g && g.a ? Object.assign({}, x, { a: x.a + g.a, c: x.c + "／" + g.c }) : x) : null; };
  const isOff = (q) => safe(() => (V92AI.offQ && V92AI.offQ.has(String(q))) || W.V119AIQ.aiDown(), false); // eslint-disable-line no-undef
  const hold = (f0, inner) => function (q, o) {
    const s = V.on("hojo") ? qOf(q, o) : ""; if (!s || !U.RE.test(s)) return f0.apply(this, arguments);
    if (inner === 1 && isOff(q)) { const x = safe(() => U.local(s)); if (x) return x; } // AI が使えない時・先に登録データで答える時は、「書類」「認証」の言葉で、ほかの答えに先を越されないように
    safe(U.rest); U.fly++; let r, end = 0; const done = () => { if (!end) { end = 1; U.fly--; } }, cs = W.v92coreSteps, no = () => null; if (cs) W.v92coreSteps = no;
    try { r = f0.apply(this, arguments); } catch (e) { done(); throw e; } finally { if (cs && W.v92coreSteps === no) W.v92coreSteps = cs; }
    if (r && typeof r.then === "function") { r.then(done, done); setTimeout(done, 240000); } else done(); return r;
  };
  V.wrap("brain", hold);
  // 補助金の答えの頭に、輸出の計算の前提（国・数量・単価・送料・関税）の1行を付けない（規制・関税・送料も一緒に聞かれた時は残す）
  const SHIPQ = /送料|運賃|輸送費|見積|freight|shipping|运费|flete/i;
  V.wrap("v92aiPost", (f0) => function (x, c) {
    const r = f0.apply(this, arguments), q = V.on("hojo") ? String((c && c.q0) || "").slice(0, 600) : ""; if (!q || !U.RE.test(q) || MIX.test(q) || SHIPQ.test(q)) return r;
    const cut = (y) => { if (y && typeof y.a === "string") y.a = y.a.replace(/<p class="v116aiq-pre[^>]*>[\s\S]*?<\/p>/, ""); return y; };
    return r && typeof r.then === "function" ? r.then(cut) : cut(r);
  });
  safe(() => { const A = W.V130ANS, w0 = A && A.want; if (typeof w0 !== "function" || w0.vc25hj) return; A.want = function (q) { return V.on("hojo") && U.RE.test(String(q || "")) && !MIX.test(String(q || "")) ? [] : w0.apply(this, arguments); }; A.want.vc25hj = 1; }); // 「補助金の書類は？」を「輸出の書類は？」と読んで、書類の表に作り直さない
  safe(() => { const f0 = __v92aiBr; if (typeof f0 !== "function" || f0.vc25hj) return; const g = hold(f0, 1); Object.keys(f0).forEach((k) => { g[k] = f0[k]; }); g.vc25hj = 1; __v92aiBr = g; }); // eslint-disable-line no-global-assign, no-undef

  /* ───── 「350万円」と「3,500,000円」を同じ金額と見る ─────
     数の出どころを照らす層（V117SRC）は、頼みの文の「350万円」を 350 と読むので、AI が「3,500,000円」と書くと、正しい金額に「出どころ不明です」と付いた。照らすための控えにだけ、桁を開いた書き方を足す（AI へ渡す文は増えない） */
  U.wide = (s) => String(s).replace(/(\d[\d,]*(?:\.\d+)?)\s?([万億])\s?(円|米ドル|ドル|ユーロ|元|本|個|袋|箱|枚|缶|瓶|台)/g, (m, n, a, u) => { const v = Math.round(parseFloat(n.replace(/,/g, "")) * (a === "億" ? 1e8 : 1e4)); return isFinite(v) ? m + "（" + v.toLocaleString("en-US") + u + "）" : m; });
  V.wrap("v42Clean", (f0) => function () { const r = f0.apply(this, arguments); try { const C = W.V117SRC && W.V117SRC.caps, c = C && C[C.length - 1]; if (V.on("hojo") && c && !c.vc25 && c.k === "v42" && typeof c.s === "string") { c.vc25 = 1; if (/[万億]/.test(c.s)) c.s = U.wide(c.s); } } catch (e) { V.err("hojoNum", e); } return r; });

  /* ───── 「使える補助金」の窓（HJ25）にも、レジと IT の補助金を並べる。見た目は向こうの部品のまま ───── */
  const own = (t) => L.filter((r) => !r.hj && U.state(r, t) !== "end" && (!r.ap.length || r.ap.indexOf(safe(() => W.v88Prof(), "") || "food") >= 0)).sort((a, b) => (U.state(a, t) === "open" ? 0 : 1) - (U.state(b, t) === "open" ? 0 : 1));
  const REG = () => M("レジ・IT の補助金", "Subsidies for registers and IT", "收银・IT 补助金", "Ayudas para cajas e IT");
  const card = (r, t) => { t = t == null ? V.now() : +t; const s = U.state(r, t), n = Math.max(0, Math.ceil((D0(r.to) + r.h * 36e5 - t) / 864e5) - 1), tg = s === "pre" ? ["pr", M("これから", "Coming up", "即将开始", "Próxima")] : n <= 14 ? ["sn", M(`あと${n}日`, `${n} days left`, `还剩 ${n} 天`, `Quedan ${n} días`)] : ["op", M("受付中", "Open", "受理中", "Abierta")];
    const row = (a, b) => `<dt>${E(a)}</dt><dd>${E(b)}</dd>`, fr = s === "pre" ? M(`${r.from} から受付（${r.to + hr(r)} まで）`, `Opens ${r.from} (until ${r.to + hr(r)})`, `${r.from} 起受理（至 ${r.to + hr(r)}）`, `Abre el ${r.from} (hasta el ${r.to + hr(r)})`) : M(`${r.to + hr(r)} まで受付`, `Open until ${r.to + hr(r)}`, `受理至 ${r.to + hr(r)}`, `Abierta hasta el ${r.to + hr(r)}`);
    return `<li class="hj25-c" data-id="${E(r.id)}"><div class="hj25-h"><span class="hj25-t ${tg[0]}">${E(tg[1])}</span><b>${E(r.t())}</b></div><dl>${row(M("受付", "Dates", "受理", "Plazo"), fr)}${row(M("補助", "Support", "补助", "Ayuda"), r.y())}${row(M("使える費用", "Covers", "可用费用", "Cubre"), r.c())}${row(M("対象", "For", "对象", "Para"), M("登録された支援事業者と IT ツールを使う会社", "Companies using registered vendors and IT tools", "使用已登记支援企业和 IT 工具的公司", "Empresas con proveedores y herramientas registrados"))}${row(M("申し込み", "Apply", "申请", "Solicitud"), r.w())}</dl><div class="hj25-a"><a class="hj25-go" href="${E(r.u)}" target="_blank" rel="noopener noreferrer">${E(M("公式の案内を開く", "Open official page", "打开官方说明", "Abrir web oficial"))}</a></div></li>`; };
  U.join = () => { const H = W.HJ25; if (!H || H.vc25 || typeof H.html !== "function" || typeof H.answer !== "function") return; H.vc25 = 1; const h0 = H.html, a0 = H.answer;
    H.html = function () { const s = h0.apply(this, arguments); try { const R = V.on("hojo") && s ? own() : [], f = '<p class="hj25-f">'; return R.length && s.indexOf(f) > 0 ? s.replace(f, () => `<p class="hj25-q vc25-hq"><b>${E(REG())}</b></p><ul class="hj25-u">${R.map((r) => card(r)).join("")}</ul>${f}`) : s; } catch (e) { V.err("hojoWin", e); return s; } };
    H.answer = function () { const r = a0.apply(this, arguments); try { const R = V.on("hojo") && r && r.a ? own() : []; if (R.length) r.a += `<p>${B(REG())}${M("：", ": ", "：", ": ")}${R.map((x) => `${E(x.t())}${M("（", " (", "（", " (")}${E(U.when(x).trim().replace(/[。.]$/, ""))}${M("）", ")", "）", ")")} <a href="${E(x.u)}" target="_blank" rel="noopener noreferrer">${E(M("公式のページ", "Official page", "官方页面", "Web oficial"))}</a>`).join(M("／", "; ", "／", "; "))}</p>`; } catch (e) { V.err("hojoAns2", e); } return r; };
  };
  // 向こうの層は、この層の後に読み込まれる。読み込みの途中でログインした時も効くように、始めの数回だけ試す（見張りは残さない）
  [0, 400, 1500, 5000].forEach((ms) => setTimeout(U.join, ms)); document.addEventListener("DOMContentLoaded", U.join);

  /* ───── AI の材料（補助金のことを聞かれた時だけ） ───── */
  const MARK = "国の補助金（公式のページで";
  const ja = (f) => { const l = V.lang; try { V.lang = () => "ja"; return f(); } finally { V.lang = l; } };
  U.ctx = (t) => ja(() => { const now = t == null ? V.now() : +t, hj = U.hj("ai"); return "今日は " + new Date(now + JST).toISOString().slice(0, 10) + "。\n" + L.filter((r) => !(hj && r.hj)).map((r) => { const x = U.row(r, now); return `- ${x.topic}：${x.fact}${x.note ? "（" + x.note + "）" : ""} 出どころ：${x.url}`; }).join("\n") +
    "\n- スマートレジ類型の用意する物：GビズIDプライム、履歴事項全部証明書（発行から3か月以内）、法人税の納税証明書、契約書・請求書・支払いの証拠、ソフトの名前と利用者が分かる画面。個人事業主は、運転免許証（期限内）・運転経歴証明書・住民票（発行から3か月以内）のどれか、所得税の納税証明書、確定申告書の控え（税務署が受け取ったと分かる物）。開業したばかりの時は書類が変わる。支払いは銀行振込かクレジットカードの1回払い\n- スマートレジ類型の前提：契約・発注は 2026-09-15 以降（支払い・使い始めまで 2027-03-31 までに終える。STANDAGE の案内の目安は3月中旬まで）。事業場内の最低賃金が、地域別最低賃金以上。今年度の通常枠やインボイス枠で、レジに当たるツールを申請した会社（不採択を除く）と、大企業の子会社などは対象外。入れたツールを解約・利用停止すると、辞退の手続きと補助金の返還が要ることがある\n- スマートレジ類型の効果の報告：2027年8〜10月・2028年4〜6月・2029年4〜6月（変わることがある）\n- 貿易クラウドのレジの使い道：国内・海外の展示会や催事、商談会、店頭で、その場で売る時の会計と記録。工業の商材では、図面をもらう商談会などで、有償の試作や見本をその場で受ける時の会計にも使える（金額はその場で入れられる）" + (hj ? "" : "\n- 農林水産省の輸出の補助金：募集中の物は公式の一覧 https://www.maff.go.jp/j/supply/hozyo/index.html で確かめる"); });
  const RULE = () => "\n【補助金の質問の答え方】\n" + (U.hj("ai") ? "・レジ・会計ソフト・IT ツール・効果の報告のことを聞かれたら、この節の物を先に答える（ほかの補助金は、聞かれた時だけ書く）。それ以外の補助金の質問は「このお客様に合う補助金」の節を先に使い、この節は足りない時だけ使う\n" : "") + "・日付・率・金額は、補助金の節にある物だけを、節の書き方のまま書く（「350万円」「3/4以内」を、ほかの単位や％に直さない）。節に無い補助金は「公式のページで確かめてください」と書き、数字を作らない\n・「対象になります」と言い切らない。対象かどうかは、契約した日・前に同じ補助金で入れた物があるか・登録された支援事業者と IT ツールかで変わると書き、確かめる点を並べる\n・貿易クラウドが対象のツールかを聞かれたら「STANDAGE の担当に確かめてください」と答える\n・レジの機能をどこまで使う必要があるかを聞かれたら、入れたソフトを交付の後も続けて使うことが条件なので、使う予定を添えて STANDAGE の担当に確かめるよう答える\n・受付が終わった回は、終わったと書く。最後の1文で、日程は変わることがあるので公式のページで確かめるよう伝える";
  // eslint-disable-next-line no-undef
  const qnow = () => safe(() => (typeof V49 !== "undefined" && V49.q) || "", "") || safe(() => V33ANS.q, "") || safe(() => W.V130ANS.askNow, "") || "";
  V.wrap("llmSysPrompt", (f0) => function () {
    const s = f0.apply(this, arguments);
    try {
      if (!V.on("hojo") || typeof s !== "string" || s.indexOf(MARK) >= 0 || !U.RE.test(qnow())) return s; let n = 0;
      safe(() => { if (V33ANS.chat) { n = (V33ANS.map || []).reduce((a, x) => Math.max(a, +x.n || 0), 0) + 1; V33ANS.map = (V33ANS.map || []).concat([{ n, h: M("国の補助金（公式のページ・", "Public subsidies (official pages, ", "国家补助金（官方页面・", "Ayudas públicas (webs oficiales, ") + U.at + M(" 確認）", ")", " 确认）", ")"), k: "guide", b: "✓ 公式のページ", ok: 1 }]); } }); // eslint-disable-line no-undef
      return s + "\n## " + (n ? "[S" + n + "] " : "") + MARK + " " + U.at + " に確認）\n" + U.ctx() + "\n" + RULE();
    } catch (e) { V.err("hojoSys", e); return s; }
  });
  safe(() => { ["en", "zh", "es"].forEach((l, i) => { (I18N.dict[l] = I18N.dict[l] || {})["✓ 公式のページ"] = ["✓ Official page", "✓ 官方页面", "✓ Web oficial"][i]; }); }); // eslint-disable-line no-undef
})();
