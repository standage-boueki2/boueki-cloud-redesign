/* 22.19 aiq（12/17・第28回 UAT〔22.18.1〕の直し）：登録データの答えを「質問の国 × 分野 × 聞きたいこと」に合わせる
   AQ1（登録データの答えが質問に答えていない）：AI が使えない時（契約の上限・混み合い）の答えが、
       ①「初めて韓国へ…規制は？」「初めて米国に…品質表示とサイズは？」を、21.x の「何から始めれば」の早い答え（preAnswer）が拾って汎用の6手順
       ②「手続き・書類」に価格帯・関税・リードだけ（数量が入ると価格の答え）／「書類・COLA」に操作ガイドの契約書チェック（v49）
       ③「台湾向けの案件は？」に「その質問には答えられませんでした」（ansFallback）
       ④ 進出希望国に無い国（酒類のインド・アメリカ）は「まだ進出希望国に入っていない」（v51RegNo）か、ほかの国（シンガポールの SFA）の答え
     直し：聞きたいこと（規制・表示・ライセンス／書類・手続き／案件の進み／何から）と国（質問の国＞前提の国）を先に決め、
       答えは画面と同じ表から作る：規制の表（D.regs）→ 販売先国の調べ（STEP 02 の記録）→ アプリの規制のひな形（regsFor・22.17 rule が直した形）。
       関税は rule の1つの値（V119RULE／V117RULE.dutyOf）。質問に出た名前（COLA・FDA・BIS・ラベル・サイズ・賞味期限など）は、表にあれば「要ります」、
       無ければ「登録データの表にはありません（分かりません）」と1行で書き、行き先のボタン（その国の規制の画面・案件）を付ける。数は作らない。
     入れ所：①21.92 の登録データの答え（v92aiOffline が呼ぶ __v92aiBr）＝AI が断った時・AI が使えない時のサイドバー
            ②いちばん外の brain で「何から」の早い答えより先（同期の答え＝21.x と同じ形。aiw の控え・札は変わらない）
            ③いちばん外の brain の後：AI でない答えが「答えられませんでした」「〈国〉向けの案件はまだありません」（画面には案件あり）
              「まだ進出希望国に入っていない」「質問の国が出てこない規制の答え」のときだけ、上の答えに差し替える（札・注記は残す）
   R768（前提の混入）：上の③。国は質問の国だけ（インドを聞いたらインドだけ・シンガポールの行を出さない）。案件は画面と同じ RDX.allCases()。
   R789（何から始めれば）：6手順（v92coreSteps：STEP5・6 に ✅、STEP02 はいま）→ 画面の7つのステップ（jny の V119JNY.state()、無ければ V118JNY）と
       同じ「済み・抜け・いまここ・この先」で答える。済みの印は state の st が done のものだけ（いまより先で済みのものは「済み（先に進めた分）」）。
   N4（通関統計の国別の表に前提の国が無い）：kbStatsAsk を包み、質問の国（無ければ前提の国）の行を表の先頭に固定（上位8か国の外なら順位つきで足す）。
       相手国の数字が無いときは「〈国〉：上位8か国の外（数字なし）」の1行。
   D17（数量・単価が「—」）：全部「—」の列（数量・正味 t・$/kg）は表から外し、「数量・単価のデータなし（金額だけの統計です）」を先に1行。
   D89（答えの先頭に結論）：この層の答え・通関統計・足りない情報・タスクの進み・現在地は、先頭に「結論：」の1〜3行。AI への頼みにも「最初に結論」を足す。
   R788（足りない情報（AI）に、商談の記録に書いてある数量）：案件の画面（RD.page["dash:case"]）の「足りない情報（AI）」の札から、
       商談の記録（D.fb の数量・やりとりの本文）に初回・年間の数量があるものを外す（「初回の数量と希望の納期」は「希望の納期」に）。
   切り替え：V119AIQ.sw = false で 22.18.1 と同じ。V119AIQ.opt.<reg|start|fix|stat|dash|ketsu|sys|miss> = false で1つずつ。
   見張りのタイマー・常時の MutationObserver は使わない。#well は触らない（AI の答えの文と、案件の画面の札だけ）。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.__v119aiq) return;
  W.__v119aiq = 1;
  const V = (W.V119AIQ = {
    v: "22.19 aiq", sw: true,
    opt: { reg: true, start: true, fix: true, stat: true, dash: true, ketsu: true, sys: true, miss: true },
    err: null, errs: [],
    n: { pre: 0, start: 0, off: 0, fix: 0, reg: 0, cs: 0, none: 0, stat: 0, pin: 0, out: 0, dash: 0, ketsu: 0, sys: 0, miss: 0, missTag: 0 },
    ms: { max: 0, sum: 0 }, last: null
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } try { if (typeof I18N !== "undefined" && I18N.lang) return I18N.lang; } catch (e) { /* 無い版 */ } return "ja"; } // eslint-disable-line no-undef
  // 国名を画面の言葉で（英中西は土台の ctyL。データの照合には使わない）
  function CN(c) {
    const l = lang();
    c = String(c == null ? "" : c);
    if (l === "ja" || !c) return c;
    try { if (typeof ctyL === "function") { const r = ctyL(l === "zh" ? "zhCN" : l, c); if (r) return String(r); } } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return c;
  }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const D0 = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const TEN0 = () => { try { return (typeof TEN !== "undefined" && TEN) ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const pad = (n) => (+n < 10 ? "0" : "") + (+n || 0);
  const txt = (h) => String(h == null ? "" : h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
  const SEP = () => M("・", ", ", "、", ", ");
  V.M = M; V.E = E;
  function tick(t0) { const d = Date.now() - t0; V.ms.sum += d; if (d > V.ms.max) V.ms.max = d; }

  /* ════════════ 0. いまの状態（誰が使っているか・AI が使えるか） ════════════ */
  function skipUser() {
    try { if (typeof FWDON !== "undefined" && FWDON) return true; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    try { if (typeof SES !== "undefined" && SES && SES.t === "admin") return true; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return !TEN0() || !D0();
  }
  function aiDown() {
    try { const A = W.V118AIW; if (A && typeof A.qAll === "function" && A.qAll()) return true; } catch (e) { /* 次へ */ }
    try { const f = G("v92aiOnline"); if (f && !f()) return true; } catch (e) { /* 次へ */ }
    return false;
  }
  V.aiDown = aiDown;

  /* ════════════ 1. 国（質問の国 ＞ 前提の国） ════════════ */
  const AL = { "米国": "アメリカ", "アメリカ合衆国": "アメリカ", "合衆国": "アメリカ", "英国": "イギリス", "豪州": "オーストラリア", "ドバイ": "UAE", "アラブ首長国連邦": "UAE" };
  function normC(c) {
    c = String(c || "").trim();
    if (!c) return "";
    if (AL[c]) return AL[c];
    try { if (typeof ALIAS !== "undefined" && ALIAS && ALIAS[c] && !/^(欧州|EU)$/.test(c)) return String(ALIAS[c]); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return c;
  }
  V.normC = normC;
  function qCtys(q) {
    const s = String(q || "");
    let L = [];
    try { const A = W.V117AIQ; if (A && typeof A.qCtys === "function") L = (A.qCtys(s) || []).filter((x) => x && x.c && !x.eu).map((x) => String(x.c)); } catch (e) { err("qc", e); L = []; }
    if (!L.length) { try { const f = G("pickCountry"); const c = f ? f(s) : null; if (c) L = [String(c)]; } catch (e) { /* 無い版 */ } }
    // 同じ国の別名（米国＝アメリカなど）は1つに（規制の表の国名にそろえる）
    const out = [];
    L.forEach((c) => { const n = normC(c); if (n && out.indexOf(n) < 0) out.push(n); });
    return out.slice(0, 3);
  }
  V.qCtys = qCtys;
  // 前提の国：jny の前提（22.19）→ rule の前提（22.18）→ 進出希望国の1つ目
  function premCty() {
    try {
      const J = W.V119JNY;
      if (J && J.sw !== false) {
        const p = typeof J.premise === "function" ? J.premise() : (typeof J.state === "function" ? (J.state() || {}).premise : null);
        const c = p && (p.cty || p.c);
        if (c && /[^\x00-\x7F]/.test(String(c))) return normC(c);
      }
    } catch (e) { err("prem.jny", e); }
    try { const R = W.V118RULE; if (R && typeof R.dest === "function") { const d = R.dest(); if (d && d.name) return normC(d.name); } } catch (e) { err("prem.rule", e); }
    try { const d = D0(); if (d && Array.isArray(d.targets) && d.targets[0]) return normC(d.targets[0]); } catch (e) { /* 無い */ }
    return "";
  }
  V.premCty = premCty;
  const mentions = (t, c) => { try { const f = G("v92aiMentions"); if (f) return !!f(t, c); } catch (e) { /* 次へ */ } return String(t || "").indexOf(c) >= 0; };

  /* ════════════ 2. 聞きたいこと ════════════ */
  const RE_START = /何から(始|はじ|やれ|すれ|手を)|なにから(始|はじ)|(はじめて|初めて).{0,6}輸出|最初に(何|なに)|どこから(始|はじ)|where (do|should) i (start|begin)|how (do|should) i (start|begin)|get(ting)? started/i;
  // 強い言葉はそれだけで、弱い言葉（登録・表示・手続きなど）は質問に国があるときだけ
  const RE_REG = /規制|ライセンス|免許|許可|認証|法律|法規|検疫|禁止|輸入できる|BIS|FDA|TTB|COLA|SFA|MFDS|KFDA|NMPA|TFDA|HSA|MoCRA|CPSC|CPNP|ISPM|レイシー|Lacey|ハラル|halal|KEBS|ESMA|regulat|licen[cs]e|permit|certif|法规|许可|认证|licencia|regulaci|certific/i;
  const RE_REGW = /ルール|決まり|承認|登録|届出|表示|ラベル|表記|検査|成分|売れる|label|registration|标签|注册|etiqueta|registro/i;
  const RE_DOCS = /書類|通関|インボイス|原産地証明|documents?|paperwork|customs|单证|清关|documentos|aduana/i;
  const RE_DOCSW = /手続|必要なもの|何が(いる|要る|いり|必要)|証明書|procedure|文件|手续|trámite/i;
  const RE_HOWTO = /するには|やり方|方法|どうやって|どこで|どこから|使い方|画面|ボタン|メニュー|how (do|to|can) i|where (do|can|is)|如何|怎么|cómo|dónde/i;
  const RE_CASE = /案件|商談|バイヤー|取引先|お客|deal|buyer|案子|买家|商谈|comprador|negocia/i;
  const RE_CASEQ = /どう|状況|進み|進捗|どこまで|いま|今|一覧|何件|あります|ある\?|ある？|status|progress|how|情况|进展|estado/i;
  const RE_NOTMINE = /いくら|価格|単価|見積|金額|運賃|送料|統計|輸出額|MOQ|最小発注|強み|寸法|重量|使い方|画面|ボタン|price|quote|cost|freight|statistic|strength|dimension|价格|报价|运费|统计|precio|cotiz|flete|estadíst/i;
  // 国の機関・制度の名前から国を読む（質問に国が無いときだけ。前提の国より先）
  const AGC = [[/TTB|COLA|FDA|MoCRA|CPSC|レイシー|Lacey/i, "アメリカ"], [/\bBIS\b|FSSAI/i, "インド"], [/\bSFA\b|\bHSA\b/i, "シンガポール"], [/MFDS|KFDA/i, "韓国"], [/NMPA|GACC/i, "中国"], [/TFDA/i, "台湾"], [/KEBS/i, "ケニア"], [/ESMA/i, "UAE"]];
  function agCty(q) { const s = String(q || ""); const h = AGC.find((a) => a[0].test(s)); return h ? h[1] : ""; }
  V.agCty = agCty;
  const RE_REGW2 = /表示|ラベル|表記|届出|label|标签|etiqueta/i; // 国が無くても規制の質問と読む言葉（前提の国で答える）
  function kind(q) {
    const s = String(q || "").slice(0, 300);
    if (!s) return "";
    const c = qCtys(s);
    if (!c.length && agCty(s)) c.push(agCty(s));
    const reg = RE_REG.test(s) || (c.length > 0 && RE_REGW.test(s)) || (!RE_HOWTO.test(s) && RE_REGW2.test(s));
    const docs = RE_DOCS.test(s) || (c.length > 0 && RE_DOCSW.test(s));
    if (RE_CASE.test(s) && RE_CASEQ.test(s) && c.length && !reg && !docs) return "case";
    if (RE_NOTMINE.test(s) && !/規制|ライセンス|書類|手続|COLA|FDA|BIS|ラベル|表示/i.test(s)) return "";
    if (RE_HOWTO.test(s) && !c.length) return ""; // 画面の操作の質問（操作ガイドの答え）は触らない
    if (reg) return "reg";
    if (docs) return "docs";
    return "";
  }
  V.kind = kind;

  /* ════════════ 3. 表（規制の表 → 販売先国の調べ → ひな形） ════════════ */
  const BASIC = /^(インボイス|パッキングリスト|船荷証券|原産地証明書|商業送り状|B\/L|Invoice|Packing)/i;
  const NOTPL = /ひな形は、アプリにまだありません|規制のひな形.{0,6}(無|な)い/;
  function catKey() { const d = D0() || {}; return String(d.catKey || d.key || ""); }
  function catName() { const T = TEN0() || {}; const d = D0() || {}; return String(T.cat || d.cat || ""); }
  function dutyOf(c, row) {
    let x = null;
    try { const R = W.V119RULE; if (R && R.sw !== false && typeof R.dutyOf === "function") x = R.dutyOf(c); } catch (e) { err("duty119", e); x = null; }
    if (!x) { try { const R = W.V117RULE; if (R && typeof R.dutyOf === "function") x = R.dutyOf(c); } catch (e) { err("duty117", e); x = null; } }
    const r = x && (x.r || x.duty) ? String(x.r || x.duty) : String((row && row.duty) || "");
    return r || "要確認";
  }
  function rowOf(c) {
    const d = D0() || {};
    let r = null, from = "";
    try { r = d.regs && d.regs[c] ? d.regs[c] : null; if (r) from = "reg"; } catch (e) { r = null; }
    if (!r) {
      try { const T = TEN0() || {}; const S = T.ctySel || {}; const x = (Array.isArray(S.rec) ? S.rec : []).find((y) => y && y.c === c); if (x && x.facts && Array.isArray(x.facts.docs)) { r = x.facts; from = "cty"; } } catch (e) { r = null; }
    }
    if (!r) {
      try { const f = G("regsFor"); const o = f ? f(catKey(), [c]) : null; if (o && o[c]) { r = o[c]; from = "tpl"; } } catch (e) { err("regsFor", e); r = null; }
    }
    if (!r) return null;
    const docs = (Array.isArray(r.docs) ? r.docs : []).map(String).filter(Boolean);
    const warn = String(r.warn || "");
    return { c, from, docs, spec: docs.filter((x) => !BASIC.test(x)), basic: docs.filter((x) => BASIC.test(x)), warn: NOTPL.test(warn) ? "" : warn, noTpl: from === "tpl" && (NOTPL.test(warn) || !docs.filter((x) => !BASIC.test(x)).length), lead: String(r.lead || "").replace(/^\s*通関\s*/, ""), duty: dutyOf(c, r) };
  }
  V.rowOf = rowOf;
  const SRC = {
    reg: () => M("規制の表（このアプリ・「規制を調べる」の画面と同じ）", "Regulation table (this app, same as the Regulations screen)", "法规表（本应用・与“调查法规”画面相同）", "Tabla de normativa (esta app, igual que la pantalla de normativa)"),
    cty: () => M("販売先国の調べ（STEP 02 の記録）", "Target-country research (STEP 02 record)", "销售国调查（STEP 02 的记录）", "Estudio de país (registro del STEP 02)"),
    tpl: () => M("アプリの規制のひな形（{cat}）", "App regulation template ({cat})", "应用的法规模板（{cat}）", "Plantilla de normativa de la app ({cat})")
  };
  // 質問に出た名前（表にあるかを1行で答える）
  const TOK = [
    ["COLA", /COLA|ラベル承認/i, /COLA|ラベル承認/i],
    ["TTB", /TTB/i, /TTB/i],
    ["FDA", /FDA/i, /FDA/i],
    ["BIS", /\bBIS\b|BIS認証/i, /BIS/],
    ["SFA", /SFA/i, /SFA/],
    ["MFDS", /MFDS|KFDA/i, /MFDS|KFDA/],
    ["MoCRA", /MoCRA/i, /MoCRA/i],
    ["CPSC", /CPSC/i, /CPSC/],
    ["ISPM No.15", /ISPM|燻蒸|くん蒸|熱処理/i, /ISPM/i],
    ["レイシー法", /レイシー|Lacey/i, /レイシー|Lacey/i],
    ["ハラル", /ハラル|halal/i, /ハラル/i],
    ["ライセンス", /ライセンス|免許|licen[cs]e|许可证|licencia/i, /ライセンス|許可|licen[cs]e/i],
    ["ラベル・表示", /ラベル|表示|表記|label|标签|标示|etiquet/i, /ラベル|表示|label/i],
    ["サイズ表記", /サイズ|size|尺码|talla/i, /サイズ|size/i],
    ["賞味期限", /賞味期限|消費期限|shelf.?life|保质期|caducidad/i, /賞味|消費期限|shelf/i],
    ["成分", /成分|INCI|ingredient|配合/i, /成分|INCI/i],
    ["原産地証明書", /原産地/i, /原産地/]
  ];
  const TOKN = { "ライセンス": ["ライセンス", "License", "许可证", "Licencia"], "ラベル・表示": ["ラベル・表示", "Labeling", "标签・标示", "Etiquetado"], "サイズ表記": ["サイズ表記", "Size labeling", "尺码标示", "Indicación de talla"], "賞味期限": ["賞味期限", "Shelf life", "保质期", "Vida útil"], "成分": ["成分", "Ingredients", "成分", "Ingredientes"], "原産地証明書": ["原産地証明書", "Certificate of origin", "原产地证明", "Certificado de origen"], "レイシー法": ["レイシー法", "Lacey Act", "雷斯法案", "Ley Lacey"], "ハラル": ["ハラル", "Halal", "清真", "Halal"] };
  const tokNm = (k) => { const a = TOKN[k]; if (!a) return k; const l = lang(); return l === "en" ? a[1] : l === "zh" ? a[2] : l === "es" ? a[3] : a[0]; };
  function toks(q) { const s = String(q || ""); return TOK.filter((t) => t[1].test(s)).slice(0, 3); }

  /* ════════════ 4. ボタン（data-act・BCACT。インラインの処理は使わない） ════════════ */
  const btnGo = (key, label, cls) => (key ? `<button type="button" class="btn ${cls == null ? "g" : cls}" data-act="v92ai.go" data-arg="${E(key)}">${E(label)}</button>` : "");
  const btnReg = (c, first) => `<button type="button" class="btn${first ? "" : " g"}" data-act="v119aiq.reg" data-arg="${E(c)}">${E(F(M("「規制を調べる」で{c}を開く", "Open {c} in Regulations", "在“调查法规”中打开{c}", "Abrir {c} en Normativa"), { c: CN(c) }))}</button>`;
  const btnCase = (k, nm) => `<button type="button" class="btn g" data-act="v119aiq.case" data-arg="${E(k)}">${E(F(M("{n}を開く", "Open {n}", "打开{n}", "Abrir {n}"), { n: nm }))}</button>`;
  function regAct() {
    try {
      if (!W.BCACT || typeof W.BCACT.on !== "function") return false;
      W.BCACT.on("v119aiq.reg", (el) => {
        try {
          const c = String((el && el.dataset && el.dataset.arg) || "");
          // 21.68 の規制の画面は、国の並びが変わると進出希望国の先頭に戻す（V68REG）。force＝選んだ国のまま（v5322GoReg と同じ）
          try { if (c && typeof V68REG !== "undefined" && V68REG) V68REG.force = 1; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
          try { if (c) opsRegC = c; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
          if (W.RDX && typeof W.RDX.goKey === "function") W.RDX.goKey("ops:reg"); else if (typeof go === "function") go("ops"); // eslint-disable-line no-undef
        } catch (e) { err("act.reg", e); }
      }, { replace: true });
      W.BCACT.on("v119aiq.case", (el) => {
        try {
          const k = String((el && el.dataset && el.dataset.arg) || "");
          if (W.RDX && k) W.RDX.caseKey = k; // 刷新版の RD は window.RDX（index.html の RD は規制の表で別物）
          if (W.RDX && typeof W.RDX.goKey === "function") W.RDX.goKey(k ? "dash:case" : "dash");
        } catch (e) { err("act.case", e); }
      }, { replace: true });
      return true;
    } catch (e) { err("act", e); return false; }
  }
  regAct();
  if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", regAct);

  /* ════════════ 5. 答え（規制・書類／案件／何から） ════════════ */
  const ketsu = (lines) => `<div class="v119aiq-k" data-v119aiq="ketsu"><p><b>${E(M("結論", "Answer", "结论", "Conclusión"))}</b>${E(M("：", ": ", "：", ": "))}${lines[0]}</p>${lines.slice(1, 3).map((x) => `<p>${x}</p>`).join("")}</div>`;
  function ansRegOne(q, c, ks, multi) {
    const R = rowOf(c);
    const T = TEN0() || {};
    const cat = catName();
    if (!R) return { k: [F(E(M("登録データでは、{c}の規制が分かりません。", "Your data has no regulations for {c}.", "登记数据中没有{c}的法规。", "Sus datos no tienen la normativa de {c}.")), { c: `<b>${E(CN(c))}</b>` })], body: "", btn: btnReg(c, true), none: 1 };
    const K = [], all = R.docs.concat(R.warn ? [R.warn] : []);
    ks.forEach((t) => {
      if (t[0] === "賞味期限") {
        const d = D0() || {}; const sh = String(d.shelf || "");
        const inT = all.filter((x) => t[2].test(x));
        if (inT.length) K.push(F(E(M("{k}：表に「{d}」があります。", "{k}: the table lists “{d}”.", "{k}：表中有“{d}”。", "{k}: la tabla incluye «{d}».")), { k: `<b>${E(tokNm(t[0]))}</b>`, d: E(inT[0].slice(0, 60)) }));
        else K.push(F(E(M("{k}：{c}の表に賞味期限の決まりはありません（分かりません）。", "{k}: the {c} table has no shelf-life rule (unknown).", "{k}：{c}的表中没有保质期的规定（不清楚）。", "{k}: la tabla de {c} no tiene reglas de vida útil (se desconoce).")), { k: `<b>${E(tokNm(t[0]))}</b>`, c: E(CN(c)) }));
        if (sh && !/該当なし|資料参照/.test(sh)) K.push(F(E(M("この商品の賞味期限（商品情報）：{s}", "This product's shelf life (product info): {s}", "此商品的保质期（商品信息）：{s}", "Vida útil de este producto (ficha): {s}")), { s: `<b>${E(sh)}</b>` }));
        return;
      }
      const hit = R.docs.filter((x) => t[2].test(x));
      const hitW = !hit.length && R.warn && t[2].test(R.warn);
      if (hit.length) K.push(F(E(M("{k}：要ります（{c}の表の「{d}」）。", "{k}: required (the {c} table lists “{d}”).", "{k}：需要（{c}的表中有“{d}”）。", "{k}: obligatorio (la tabla de {c} incluye «{d}»).")), { k: `<b>${E(tokNm(t[0]))}</b>`, c: E(CN(c)), d: E(hit.slice(0, 2).join(SEP())) }));
      else if (hitW) K.push(F(E(M("{k}：{c}の表の注意に書いてあります（下の注意）。", "{k}: mentioned in the notes of the {c} table (below).", "{k}：写在{c}表的注意事项中（见下）。", "{k}: aparece en las notas de la tabla de {c} (abajo).")), { k: `<b>${E(tokNm(t[0]))}</b>`, c: E(CN(c)) }));
      else K.push(F(E(M("{k}：登録データの{c}の表にはありません（要るかは分かりません）。", "{k}: not in your {c} table (unknown whether required).", "{k}：登记数据的{c}表中没有（不清楚是否需要）。", "{k}: no figura en su tabla de {c} (se desconoce si se exige).")), { k: `<b>${E(tokNm(t[0]))}</b>`, c: E(CN(c)) }));
    });
    const askReg = ks.length && RE_REG.test(String(q || "")) && !RE_DOCS.test(String(q || ""));
    if (!K.length || askReg) {
      if (R.spec.length) K[askReg ? "unshift" : "push"](F(E(M("{c}へ{i}を出すときに要るもの：{d}", "What {c} requires for {i}: {d}", "向{c}出口{i}需要：{d}", "Lo que exige {c} para {i}: {d}")), { c: `<b>${E(CN(c))}</b>`, i: E(cat || T.item || ""), d: `<b>${E(R.spec.slice(0, 3).join(SEP()))}</b>` + (R.spec.length > 3 ? E(M(" ほか", " and more", " 等", " y más")) : "") }));
      else K.push(F(E(M("{c}向けは、基本の書類（{d}）だけが登録されています。登録・届出・認証が要るかは、登録データでは分かりません。", "For {c}, only basic documents ({d}) are registered. Your data doesn't say whether registration or certification is required.", "{c}只登记了基本单证（{d}）。登记数据中不清楚是否需要注册・备案・认证。", "Para {c} solo constan documentos básicos ({d}). Sus datos no indican si se requiere registro o certificación.")), { c: `<b>${E(CN(c))}</b>`, d: E(R.basic.join(SEP()) || "—") }));
    }
    if (ks.length && RE_DOCS.test(String(q || "")) && R.spec.length) K.push(F(E(M("要る書類：{d}（下の一覧 {n}点）", "Documents required: {d} ({n} in the list below)", "需要的单证：{d}（下方列表共 {n} 项）", "Documentos necesarios: {d} ({n} en la lista)")), { d: `<b>${E(R.spec.slice(0, 3).join(SEP()))}</b>`, n: R.docs.length }));
    if (!multi) K.push(F(E(M("関税 {d}・通関 {l}", "Duty {d} · customs clearance {l}", "关税 {d}・清关 {l}", "Arancel {d} · despacho {l}")), { d: `<b>${E(R.duty)}</b>`, l: E(R.lead || "—") }));
    // 結論は3行まで（あふれた行は本文の頭へ）
    let over = "";
    if (!multi && K.length > 3) { const rest = K.splice(2, K.length - 3); over = rest.map((x) => `<p>${x}</p>`).join(""); }
    let body = over + `<p><b>${E(F(M("{c}の書類と手続き", "Documents and procedures for {c}", "{c}的单证与手续", "Documentos y trámites para {c}"), { c: CN(c) }))}</b>（${E(F(SRC[R.from](), { cat }))}）</p>`;
    body += R.docs.length ? `<ul class="v119aiq-docs">${R.spec.concat(R.basic).map((x) => `<li>${E(x)}</li>`).join("")}</ul>` : "";
    if (multi) body += `<p>${E(F(M("関税 {d}・通関 {l}", "Duty {d} · customs clearance {l}", "关税 {d}・清关 {l}", "Arancel {d} · despacho {l}"), { d: R.duty, l: R.lead || "—" }))}</p>`;
    if (R.warn) body += `<p>${E(M("注意：", "Note: ", "注意：", "Nota: "))}${E(R.warn)}</p>`;
    if (R.noTpl || R.from === "tpl") body += `<p>${E(F(M("{c}の規制は、まだ調べていません（「規制を調べる」で調べると、この答えも同じ表から答えます）。", "{c} regulations haven't been researched yet (once you research them in Regulations, this answer will use the same table).", "尚未调查{c}的法规（在“调查法规”中调查后，此回答也会使用同一张表）。", "Aún no se ha investigado la normativa de {c} (al hacerlo en Normativa, esta respuesta usará la misma tabla)."), { c: CN(c) }))}</p>`;
    return { k: K, body, btn: btnReg(c, true), none: 0 };
  }
  function casesIn(c) {
    try {
      const T = TEN0();
      const L = W.RDX && typeof W.RDX.allCases === "function" ? W.RDX.allCases() : [];
      return (L || []).filter((x) => x && (!T || x.t === T) && (!c || x.cty === c));
    } catch (e) { err("cases", e); return []; }
  }
  V.casesIn = casesIn;
  const md = (ms) => { try { const d = new Date(+ms); return isNaN(d) ? "" : (d.getMonth() + 1) + "/" + d.getDate(); } catch (e) { return ""; } };
  // 22.19 case：ホームの案件の一覧は「選んでいる商品の案件」だけ（V119CASE.rel）。答えも画面と同じ範囲に（0件ならそのまま会社の範囲）
  function caseApi() { try { const C = W.V119CASE; return C && C.sw !== false ? C : null; } catch (e) { return null; } }
  function waitTxt(x) {
    try {
      const C = caseApi();
      const r = C && typeof C.waitOf === "function" ? C.waitOf(x) : null;
      if (!r) return "";
      if (r.kind === "reply") return +r.days > 0 ? F(M("🔵 あなたの番・{n}日待たせています", "Your turn · waiting {n} days", "轮到您・已让对方等 {n} 天", "Su turno · {n} días esperando"), { n: r.days }) : M("相手の返事が届いています", "A reply has arrived", "对方已回复", "Ha llegado una respuesta");
      if (r.kind === "follow") return F(M("{n}日 返事がありません", "No reply for {n} days", "{n} 天未回复", "{n} días sin respuesta"), { n: r.days });
    } catch (e) { err("wait", e); }
    return "";
  }
  function ansCase(q, c) {
    let L = casesIn(c), other = 0;
    try { const C = caseApi(); if (C && typeof C.rel === "function") { const Lp = L.filter((x) => { const r = C.rel(x); return !r || r.k !== "other"; }); if (Lp.length && Lp.length < L.length) { other = L.length - Lp.length; L = Lp; } } } catch (e) { err("rel", e); }
    const T = TEN0() || {};
    if (!L.length) {
      const n = casesIn("").length;
      return { a: ketsu([F(E(M("「{i}」の{c}向けの案件は、まだありません。", "There are no deals for {c} on “{i}” yet.", "“{i}”还没有面向{c}的案件。", "Aún no hay operaciones para {c} con «{i}».")), { i: E(T.item || ""), c: `<b>${E(CN(c))}</b>` }) + (n ? " " + E(F(M("ほかの国の案件は {n}件あります。", "There are {n} deals for other countries.", "其他国家的案件有 {n} 件。", "Hay {n} operaciones de otros países."), { n })) : "")]) + `<p>${btnGo("dash", M("案件の一覧を開く", "Open the deal list", "打开案件列表", "Abrir la lista de operaciones"), "")}</p>`, c: M("根拠：案件の一覧（登録データ）", "Source: deal list (your data)", "依据：案件列表（登记数据）", "Fuente: lista de operaciones (sus datos)") };
    }
    const S = L.slice().sort((a, b) => (+b.lastAt || 0) - (+a.lastAt || 0));
    const sts = {}; S.forEach((x) => { const s = String(x.st || ""); sts[s] = (sts[s] || 0) + 1; });
    const one = S.length === 1;
    const k1 = F(E(M("{c}向けの案件は {n}件です（{s}）。", one ? "There is {n} deal for {c} ({s})." : "There are {n} deals for {c} ({s}).", "面向{c}的案件有 {n} 件（{s}）。", one ? "Hay {n} operación para {c} ({s})." : "Hay {n} operaciones para {c} ({s}).")), { c: `<b>${E(CN(c))}</b>`, n: `<b>${S.length}</b>`, s: E(Object.keys(sts).map((s) => s + (sts[s] > 1 ? " " + sts[s] : "")).join(SEP())) });
    const top = S[0];
    const k2 = top && top.next && top.next.t ? F(E(M("次にやること（{n}）：{t}", "Next ({n}): {t}", "下一步（{n}）：{t}", "Siguiente ({n}): {t}")), { n: E(top.name), t: `<b>${E(top.next.t)}</b>` }) : "";
    let h = ketsu([k1].concat(k2 ? [k2] : []));
    h += `<ul class="v119aiq-cases">${S.slice(0, 4).map((x) => `<li><b>${E(x.name)}</b>：${E(x.st || "")}${x.why ? "。" + E(String(x.why).slice(0, 70)) + (String(x.why).length > 70 ? "…" : "") : ""}${x.lastAt ? E(F(M("（最後のやりとり {d}）", " (last message {d})", "（最后往来 {d}）", " (último mensaje {d})"), { d: md(x.lastAt) })) : ""}${waitTxt(x) ? " <b>" + E(waitTxt(x)) + "</b>" : ""} ${btnCase(x.key, M("この案件", "this deal", "此案件", "esta operación"))}</li>`).join("")}</ul>`;
    if (other) h += `<p>${E(F(M("ほかの商品の{c}向けの案件が {n}件あります（案件の一覧で商品を切り替えると見られます）。", "There are {n} more deals for {c} on other products (switch products in the deal list).", "其他商品还有 {n} 件面向{c}的案件（在案件列表中切换商品即可查看）。", "Hay {n} operaciones más para {c} de otros productos (cambie de producto en la lista)."), { c: CN(c), n: other }))}</p>`;
    if (S.length > 4) h += `<p>${E(F(M("ほか {n}件は案件の一覧にあります。", "{n} more are in the deal list.", "其余 {n} 件在案件列表中。", "Otras {n} están en la lista."), { n: S.length - 4 }))}</p>`;
    V.n.cs++;
    return { a: h, c: M("根拠：案件の一覧と商談の記録（登録データ・画面と同じ）", "Source: deal list and deal records (your data, same as the screen)", "依据：案件列表与商谈记录（登记数据・与画面相同）", "Fuente: lista y registros de operaciones (sus datos, igual que la pantalla)") };
  }
  function ansReg(q, cs) {
    const ks = toks(q);
    const multi = cs.length > 1;
    const parts = cs.map((c) => ansRegOne(q, c, ks, multi));
    const K = [];
    parts.forEach((p) => p.k.forEach((x) => K.push(x)));
    const lines = multi ? parts.map((p, i) => `<b>${E(CN(cs[i]))}</b>${E(M("：", ": ", "：", ": "))}` + p.k.join(" ")) : K;
    let h = ketsu(lines.slice(0, 3)) + (lines.length > 3 ? `<ul>${lines.slice(3).map((x) => `<li>${x}</li>`).join("")}</ul>` : "");
    h += parts.map((p) => p.body).join("");
    const cn = cs.map((c) => casesIn(c)).reduce((a, b) => a.concat(b), []);
    if (cn.length) h += `<p>${E(F(M("この国の案件：{l}", "Deals in this country: {l}", "该国的案件：{l}", "Operaciones en este país: {l}"), { l: cn.slice(0, 3).map((x) => x.name + "（" + (x.st || "") + "）").join(SEP()) }))}</p>`;
    h += `<p class="v119aiq-act">${parts.map((p, i) => btnReg(cs[i], i === 0)).join("")}</p>`;
    if (parts.every((p) => p.none)) V.n.none++;
    V.n.reg++;
    return { a: h, c: M("根拠：規制の表・販売先国の調べ・アプリの規制のひな形（登録データ・質問の国だけ）", "Source: regulation table, target-country research, app template (your data, asked country only)", "依据：法规表・销售国调查・应用的法规模板（登记数据・仅限所问国家）", "Fuente: tabla de normativa, estudio de país y plantilla de la app (sus datos, solo el país preguntado)") };
  }
  // 聞きたいことと国から、登録データの答え（作れなければ null）
  function answer(q, opt) {
    const t0 = Date.now();
    try {
      if (!on("reg") || skipUser()) return null;
      const k = (opt && opt.k) || kind(q);
      if (!k) return null;
      let cs = qCtys(q);
      if (!cs.length && agCty(q)) cs = [agCty(q)];
      if (!cs.length) { const p = premCty(); if (p) cs = [p]; }
      if (!cs.length) return null;
      const r = k === "case" ? ansCase(q, cs[0]) : ansReg(q, cs);
      if (r) { r.v119aiq = k; r.v119cty = cs.join("・"); V.last = { q: String(q).slice(0, 80), k, c: cs.join("・"), at: Date.now() }; }
      return r;
    } catch (e) { err("answer", e); return null; } finally { tick(t0); }
  }
  V.answer = answer;

  /* ── 何から始めれば：画面の7つのステップと同じ（jny の正） ── */
  function jst() {
    try { const J = W.V119JNY; if (J && J.sw !== false && typeof J.state === "function") { const s = J.state(); if (s && s.cur && Array.isArray(s.steps)) return s; } } catch (e) { err("jst119", e); }
    try { const A = W.V118AIQ; if (A && typeof A.st === "function") { const s = A.st(); if (s && s.cur) return s; } } catch (e) { err("jst118", e); }
    try { const J = W.V118JNY; if (J && typeof J.state === "function") { const s = J.state(); if (s && s.cur) return s; } } catch (e) { err("jst", e); }
    return null;
  }
  V.jst = jst;
  const SN = { 1: ["商品", "Product", "商品", "Producto"], 2: ["展開国", "Target countries", "目标国家", "Países objetivo"], 3: ["規制", "Regulations", "法规", "Normativa"], 4: ["商品紹介資料", "Sales deck", "产品介绍资料", "Presentación comercial"], 5: ["販路開拓", "Finding buyers", "开拓销路", "Búsqueda de compradores"], 6: ["見積・契約", "Quote & contract", "报价・合同", "Cotización y contrato"], 7: ["書類・出荷・入金", "Documents, shipping & payment", "单证・出货・收款", "Documentos, envío y cobro"] };
  const SKEY = { 1: "item", 2: "cty", 3: "ops:reg", 4: "deck", 5: "db", 6: "dash:case", 7: "ops:doc" };
  const stepNm = (no, nm) => { const a = SN[no]; if (!a) return String(nm || ""); const l = lang(); return l === "en" ? a[1] : l === "zh" ? a[2] : l === "es" ? a[3] : String(nm || a[0]); };
  function stWord(x, cur) {
    if (x.st === "now") return M("いまここ", "you are here", "当前位置", "está aquí");
    if (x.st === "done") return x.no > cur ? M("済み（先に進めた分）", "done (ahead of the current step)", "已完成（提前完成）", "hecho (adelantado)") : M("済み", "done", "已完成", "hecho");
    if (x.st === "gap") return M("抜け（終わっていない）", "gap (not finished)", "遗漏（未完成）", "pendiente (sin terminar)");
    return M("この先", "later", "之后", "más adelante");
  }
  function ansStart(q) {
    const S = jst();
    if (!S) return null;
    const cur = +S.cur || 1;
    const nx = S.next && S.next.label ? S.next : null;
    const k1 = F(E(M("いまは {s} です。", "You are at {s}.", "当前在 {s}。", "Está en {s}.")), { s: `<b>${E("STEP " + pad(cur) + " " + stepNm(cur, S.curName))}</b>` }) + (nx ? " " + F(E(M("次は「{n}」。", "Next: “{n}”.", "下一步：“{n}”。", "Siguiente: «{n}».")), { n: `<b>${E(nx.label)}</b>` }) : "");
    const gaps = (S.steps || []).filter((x) => x.st === "gap");
    const k2 = gaps.length ? F(E(M("抜け：{l}（いまより前で終わっていない）", "Gaps: {l} (earlier steps not finished)", "遗漏：{l}（之前未完成）", "Pendientes: {l} (pasos anteriores sin terminar)")), { l: E(gaps.map((x) => "STEP " + pad(x.no) + " " + stepNm(x.no, x.name)).join(SEP())) }) : "";
    let h = ketsu([k1].concat(k2 ? [k2] : []));
    // 22.19 jny の7行（済み・抜け・いまここ・この先・国の確定待ち）があればその言葉、無ければ state の st から
    let LN = null;
    try { const J = W.V119JNY; if (J && J.sw !== false && typeof J.lines === "function") { const l = J.lines(); if (Array.isArray(l) && l.length === (S.steps || []).length) LN = l; } } catch (e) { err("lines", e); LN = null; }
    h += `<ol class="v119aiq-road">${(S.steps || []).map((x, i) => {
      const ln = LN && LN[i] && LN[i].no === x.no ? LN[i] : null;
      const ja = lang() === "ja";
      let w = "", pc = "";
      if (ln && ja && ln.text && String(ln.text).indexOf("：") > 0) w = String(ln.text).split("：").slice(1).join("：");
      else {
        w = stWord(x, cur) + (ln && ln.wait === "cty" ? M("・国の確定待ち", " · waiting for the country", "・等待确定国家", " · pendiente del país") : "");
        const pv = ln ? ln.pct : x.pct;
        if (pv != null && (x.st === "gap" || x.st === "now")) pc = F(M("（{p}%）", " ({p}%)", "（{p}%）", " ({p}%)"), { p: pv });
      }
      return `<li class="is-${E(x.st || "todo")}"><b>${E("STEP " + pad(x.no) + " " + stepNm(x.no, x.name))}</b><span>${E(w + pc)}</span></li>`;
    }).join("")}</ol>`;
    const key = nx ? (nx.key || SKEY[nx.no] || "") : SKEY[cur];
    h += `<p class="v119aiq-act">${btnGo(key, M("次の一手の画面を開く", "Open the next step", "打开下一步的画面", "Abrir el siguiente paso"), "")}</p>`;
    const cs = qCtys(q);
    if (cs.length) h += `<p>${E(F(M("{c}の規制・書類は、登録データの表で答えられます（「{c}の規制は？」と聞く）。", "For {c} regulations and documents, ask “What are the regulations for {c}?”.", "{c}的法规・单证可以用登记数据的表回答（问“{c}的法规是？”）。", "Para normativa y documentos de {c}, pregunte «¿Qué normativa hay en {c}?»."), { c: CN(cs[0]) }))} ${btnReg(cs[0], false)}</p>`;
    V.n.start++;
    return { a: h, c: M("根拠：画面の7つのステップ（済み・抜け・いまここ・この先）と同じ", "Source: same as the 7 steps on screen (done, gaps, current, later)", "依据：与画面的7个步骤相同（已完成・遗漏・当前・之后）", "Fuente: igual que los 7 pasos en pantalla"), v119aiq: "start" };
  }
  V.ansStart = ansStart;

  /* ════════════ 6. 差し替え（札と注記は残す） ════════════ */
  // 残す：aiw の札・注記（上限・混み合い・［もう一度AIに聞く］）。外す：21.92 の「AI の答えに〈国〉が出てこなかった」の足し（この層の答えは質問の国を全部書く）・10段階の道筋
  const KEEP = ".v118aiw-tag, .v92ai-note, [data-v118aiw-note], .v118aiw-q, .v118aiw-quota";
  const DROP = ".v92ai-more, [data-v92ai-road], .v92ai-road";
  function swapA(old, neo) {
    try {
      const t = DOC.createElement("template");
      t.innerHTML = String(old || "");
      const out = [];
      let put = false;
      [...t.content.childNodes].forEach((nd) => {
        if (nd.nodeType === 1 && (nd.matches(KEEP) || (nd.querySelector(".v92ai-note") && !nd.matches(DROP) && txt(nd.outerHTML).length < 400))) { out.push(nd.outerHTML); return; }
        if (nd.nodeType === 1 && nd.matches(DROP)) return;
        if (nd.nodeType === 3 && !String(nd.textContent || "").trim()) return;
        if (!put) { out.push(neo); put = true; }
      });
      if (!put) out.push(neo);
      return out.join("");
    } catch (e) { err("swap", e); return neo; }
  }
  V.swapA = swapA;
  // 本文だけの文字（札・注記・21.92 の足し・道筋を除く）
  function mainTxt(a) {
    try {
      const t = DOC.createElement("template");
      t.innerHTML = String(a || "");
      t.content.querySelectorAll(KEEP + ", " + DROP).forEach((el) => el.remove());
      return txt(t.innerHTML);
    } catch (e) { return txt(a); }
  }
  const RE_BAD = /その質問には答えられませんでした|まだ進出希望国に入っていない|向けの案件はまだありません|該当する情報が見つかりませんでした/;
  const RE_ALTC = /登録データ|内蔵エンジン|上限のため|該当する情報が見つかりませんでした|操作ガイド|ガイドから|registered data|built-in/i;
  // 本物の AI の答えか（AI が使えない時・登録データの答え・注記の出どころが「登録データ」のときは違う）
  function realAI(x) {
    if (!x || x.v92off || aiDown()) return false;
    const c = String(x.c || "");
    try { if (typeof V92AI_FAILC !== "undefined" && V92AI_FAILC.test(c)) return false; } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    if (RE_ALTC.test(c)) return false;
    return x.v92how === "ai" || /AI/.test(c);
  }
  V.realAI = realAI;
  function needFix(x, raw, k, cs) {
    const a = mainTxt(x && x.a);
    const c = String((x && x.c) || "");
    if (!a) return true;
    if (RE_BAD.test(a) || RE_BAD.test(c)) return true;
    if (/根拠：はじめの設定（6つの手順）|six setup steps/.test(c) && k) return true; // 21.x の6手順が規制・書類・案件の質問を拾った
    if (/操作ガイド|ガイドから答え|operation guide/i.test(c + a.slice(-200)) && k) return true; // 操作ガイドの答え（契約書チェックなど）
    if ((k === "reg" || k === "docs") && cs.length && !cs.every((cc) => mentions(a, cc))) return true; // 質問の国が出てこない（ほかの国の答え）
    if ((k === "reg" || k === "docs") && !cs.length) { const pc = premCty(); if (pc && !mentions(a, pc)) return true; } // 国の無い規制の質問に、前提の国の話が無い（寸法の答えなど）
    if (k === "docs" && !/書類|インボイス|証明|document|单证|documento/i.test(a)) return true; // 書類を聞いたのに書類が出てこない（価格帯・関税・リードだけ）
    if (k === "case" && cs.length) { const L = casesIn(cs[0]); if (L.length && !L.some((y) => a.indexOf(String(y.name || "").replace(/^\[見本\]\s*/, "")) >= 0)) return true; } // 案件を聞いたのに案件の名前が出てこない
    return false;
  }
  V.needFix = needFix;
  // 内側の答え（AI が使えない時に、内側の層が自分で作った登録データの答え）を直す
  function fixInner(x, raw) {
    try {
      if (!on("fix") || !x || typeof x !== "object" || typeof x.a !== "string" || x.v119aiq || realAI(x)) return x;
      const k = kind(raw);
      if (!k) return x;
      let cs = qCtys(raw);
      if (!cs.length && agCty(raw)) cs = [agCty(raw)];
      if (!needFix(x, raw, k, cs)) return x;
      const y = answer(raw, { k });
      if (!y) return x;
      V.n.fix++;
      return Object.assign({}, x, { a: swapA(x.a, y.a), c: y.c, v119aiq: y.v119aiq, v119cty: y.v119cty, v119fix: 1, v92off: 1 });
    } catch (e) { err("fixInner", e); return x; }
  }
  V.fixInner = fixInner;

  /* ════════════ 7. 通関統計（N4・D17・結論） ════════════ */
  function statFix(r, q, opts) {
    if (!on("stat") || !r || typeof r.a !== "string" || r.a.indexOf("v119aiq-k") >= 0) return r;
    const t0 = Date.now();
    try {
      const s = String(q || "");
      const flow = /輸入/.test(s) && !/輸出/.test(s) ? "M" : "X";
      const ks = G("kbStats"), kp = G("kbStatsPartner"), kM = G("kbM"), kY = G("kbYr"), kN = G("kbNum");
      if (!ks || !kp || !kM || !kY || !kN) return r;
      const S = ks("", flow, s);
      if (!S || !S.hs || !S.latest) return r;
      const qc = qCtys(s);
      const pc = qc[0] || premCty();
      const P = pc ? kp(S, pc) : null;
      const rank = P ? S.partners.indexOf(P) + 1 : 0;
      const tpl = DOC.createElement("template");
      tpl.innerHTML = r.a;
      const root = tpl.content;
      const tabs = [...root.querySelectorAll("table")];
      const yoyT = (v) => (v == null ? "—" : (v >= 0 ? "+" : "") + (v * 100).toFixed(1) + "%");
      // 上位国の表（見出し「上位…」の次の表）
      const lbl = [...root.querySelectorAll("p.lbl")].find((p) => /上位|Top|前|Princip/i.test(p.textContent || ""));
      let topT = null;
      if (lbl) { let n = lbl.nextElementSibling; while (n && !topT) { topT = n.matches("table") ? n : n.querySelector("table"); n = n.nextElementSibling; } }
      if (on("stat") && pc) {
        if (topT && P) {
          const body = topT.tBodies[0] || topT;
          const rows = [...body.querySelectorAll("tr")].filter((tr) => !tr.closest("thead"));
          let tr = rows.find((x) => x.cells[1] && x.cells[1].textContent.trim() === String(P.name));
          if (!tr) {
            const head = topT.querySelector("thead tr");
            const n = head ? head.cells.length : 7;
            tr = DOC.createElement("tr");
            const vals = [String(rank), String(P.name), kM(P.value), (P.share * 100).toFixed(1) + "%", P.nw ? kN(P.nw / 1000) : "—", P.upkg ? "$" + P.upkg.toFixed(2) : "—", yoyT(P.yoy)].slice(0, n);
            vals.forEach((v, i) => { const td = DOC.createElement("td"); td.className = i === 1 ? "" : (i === 0 ? "n" : "num n"); td.textContent = v; tr.appendChild(td); });
            V.n.out++;
          }
          tr.classList.add("v119aiq-pin");
          if (tr.cells[1] && tr.cells[1].textContent.indexOf("（") < 0) tr.cells[1].textContent = tr.cells[1].textContent + M(rank > S.top.length ? "（前提の国・上位の外）" : "（前提の国）", rank > S.top.length ? " (your country, outside the top)" : " (your country)", rank > S.top.length ? "（前提国家・前列之外）" : "（前提国家）", rank > S.top.length ? " (su país, fuera del top)" : " (su país)");
          body.insertBefore(tr, rows[0] || null);
          V.n.pin++;
        } else {
          const p = DOC.createElement("p");
          p.className = "v119aiq-out";
          p.textContent = S.top.length ? F(M("{c}：上位{n}か国の外（数字なし）", "{c}: outside the top {n} (no figures)", "{c}：前{n}名之外（无数字）", "{c}: fuera de los {n} primeros (sin cifras)"), { c: CN(pc), n: S.top.length }) : F(M("{c}：相手国別のデータがありません（数字なし）", "{c}: no by-country data (no figures)", "{c}：没有按国家的数据（无数字）", "{c}: sin datos por país (sin cifras)"), { c: CN(pc) });
          if (lbl) lbl.parentNode.insertBefore(p, lbl); else root.insertBefore(p, root.firstChild); // 上位の表が無いときは先頭（結論の次）に
          V.n.out++;
        }
      }
      // D17：全部「—」の列を外す（数量・正味・$/kg）＋1行
      let gone = 0;
      if (on("dash")) {
        [...root.querySelectorAll("table")].forEach((tb) => {
          const head = tb.querySelector("thead tr");
          if (!head) return;
          const rows = [...tb.querySelectorAll("tr")].filter((tr) => tr !== head && !tr.closest("thead"));
          if (!rows.length) return;
          const idx = [];
          [...head.cells].forEach((th, i) => { const t = (th.textContent || "").trim(); if (!/^(数量|正味|\$\/kg|Qty|Quantity|Net|数量|净重|Cantidad|Neto)/i.test(t)) return; if (rows.every((tr) => !tr.cells[i] || /^[—\-–]?$/.test((tr.cells[i].textContent || "").trim()))) idx.push(i); });
          if (!idx.length) return;
          idx.sort((a, b) => b - a).forEach((i) => { if (head.cells[i]) head.deleteCell(i); rows.forEach((tr) => { if (tr.cells[i]) tr.deleteCell(i); }); });
          gone += idx.length;
        });
        if (gone) {
          const p = DOC.createElement("p");
          p.className = "v119aiq-nodata";
          const left = [...root.querySelectorAll("thead tr")].some((h) => [...h.cells].some((th) => /^(正味|\$\/kg|Net|净重|Neto)/i.test((th.textContent || "").trim())));
          p.textContent = left ? M("年ごとの数量・単価のデータはありません（国別の表の正味・単価はあります）", "No yearly quantity or unit-price data (the by-country table has them)", "没有按年的数量・单价数据（按国家的表中有）", "Sin cantidad ni precio unitario por año (la tabla por país sí los tiene)")
            : M("数量・単価のデータなし（この品目は金額だけの統計です）", "No quantity or unit-price data (this item has value figures only)", "没有数量・单价数据（此品目只有金额统计）", "Sin datos de cantidad ni precio unitario (solo valores)");
          root.insertBefore(p, root.firstChild);
          V.n.dash++;
        }
      }
      // 結論（1〜2行）
      let a2 = tpl.innerHTML;
      if (on("ketsu")) {
        const L = S.latest;
        const fl = flow === "M" ? M("輸入", "imports", "进口", "importaciones") : M("輸出", "exports", "出口", "exportaciones");
        const k1 = F(E(M("{y}の日本の{f}は {v}（前年比 {p}）。", "Japan's {f} in {y}: {v} ({p} YoY).", "{y}日本的{f}为 {v}（同比 {p}）。", "{f} de Japón en {y}: {v} ({p} interanual).")), { y: E(kY(L.y)), f: fl, v: `<b>${E(kM(L.value))}</b>`, p: E(yoyT(L.yoy)) });
        const k2 = pc && P ? F(E(M("{c}向けは {v}（{n}位・シェア {s}%）。", "To {c}: {v} (rank {n}, share {s}%).", "面向{c}：{v}（第{n}位・份额 {s}%）。", "A {c}: {v} (puesto {n}, cuota {s}%).")), { c: `<b>${E(CN(pc))}</b>`, v: `<b>${E(kM(P.value))}</b>`, n: rank, s: (P.share * 100).toFixed(1) }) : ""; // 数字が無い国は、表の所の1行（「上位8か国の外（数字なし）」）だけ
        a2 = ketsu([k1].concat(k2 ? [k2] : [])) + a2;
        V.n.ketsu++;
      }
      V.n.stat++;
      return Object.assign({}, r, { a: a2 });
    } catch (e) { err("stat", e); return r; } finally { tick(t0); }
  }
  V.statFix = statFix;
  if (typeof W.kbStatsAsk === "function" && !W.kbStatsAsk.__v119aiq) {
    const k0 = W.kbStatsAsk;
    const g = function (q, opts) {
      const r = k0.apply(this, arguments);
      try { if (on() && !skipUser()) return statFix(r, q, opts); } catch (e) { err("kbStatsAsk", e); }
      return r;
    };
    g.__v119aiq = 1; g.__orig = k0;
    try { kbStatsAsk = g; } catch (e) { W.kbStatsAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.kbStatsAsk !== g) W.kbStatsAsk = g;
  }

  /* ════════════ 8. 結論（足りない情報・タスク・現在地）＝22.18 aiq の定型の答えの頭に1〜2行 ════════════ */
  // 土台の規制・書類の答え（中身は合っている）にも、先頭に結論（質問の国1つのときだけ・同じ表から）
  function ketsuReg(x, raw) {
    try {
      if (realAI(x)) return x;
      const k = kind(raw);
      if (k !== "reg" && k !== "docs") return x;
      const cs = qCtys(raw); if (!cs.length && agCty(raw)) cs.push(agCty(raw));
      if (cs.length !== 1) return x;
      const c = cs[0];
      if (mainTxt(x.a).indexOf(c) < 0) return x;
      const R = rowOf(c);
      if (!R) return x;
      const T = TEN0() || {};
      const L = [];
      if (R.spec.length) L.push(F(E(M("{c}へ{i}を出すときに要るもの：{d}", "What {c} requires for {i}: {d}", "向{c}出口{i}需要：{d}", "Lo que exige {c} para {i}: {d}")), { c: `<b>${E(CN(c))}</b>`, i: E(catName() || T.item || ""), d: `<b>${E(R.spec.slice(0, 3).join(SEP()))}</b>` + (R.spec.length > 3 ? E(M(" ほか", " and more", " 等", " y más")) : "") }));
      else L.push(F(E(M("{c}向けは、基本の書類（{d}）だけが登録されています。登録・届出・認証が要るかは、登録データでは分かりません。", "For {c}, only basic documents ({d}) are registered. Your data doesn't say whether registration or certification is required.", "{c}只登记了基本单证（{d}）。登记数据中不清楚是否需要注册・备案・认证。", "Para {c} solo constan documentos básicos ({d}). Sus datos no indican si se requiere registro o certificación.")), { c: `<b>${E(CN(c))}</b>`, d: E(R.basic.join(SEP()) || "—") }));
      L.push(F(E(M("関税 {d}・通関 {l}", "Duty {d} · customs clearance {l}", "关税 {d}・清关 {l}", "Arancel {d} · despacho {l}")), { d: `<b>${E(R.duty)}</b>`, l: E(R.lead || "—") }));
      V.n.ketsu++;
      return Object.assign({}, x, { a: putTop(x.a, ketsu(L)) });
    } catch (e) { err("ketsuReg", e); return x; }
  }
  // 札（AI の上限など）と注記の後ろ、本文の前に入れる
  function putTop(a, k) {
    try {
      const t = DOC.createElement("template");
      t.innerHTML = a;
      const kids = [...t.content.childNodes];
      let i = 0;
      while (i < kids.length && (kids[i].nodeType !== 1 ? !String(kids[i].textContent || "").trim() : kids[i].matches(KEEP))) i++;
      const f = DOC.createElement("template");
      f.innerHTML = k;
      if (i < kids.length) t.content.insertBefore(f.content, kids[i]); else t.content.appendChild(f.content);
      return t.innerHTML;
    } catch (e) { err("putTop", e); return k + a; }
  }
  function ketsuFor(x, raw) {
    if (!on("ketsu") || !x || typeof x.a !== "string" || x.a.indexOf("v119aiq-k") >= 0) return x;
    try {
      const x2 = ketsuReg(x, raw);
      if (x2 !== x) return x2;
      const A = W.V118AIQ;
      const k = A && typeof A.kindOf === "function" ? A.kindOf(raw) : "";
      if (k !== "miss" && k !== "task" && k !== "now") return x;
      if (!/data-act="v92ai\.go"|v118aiq/.test(x.a)) return x; // 22.18 aiq の答えのときだけ
      const S = jst();
      if (!S) return x;
      const L = A && typeof A.missList === "function" ? A.missList(S) : (S.missing || []);
      let k1 = "";
      if (k === "miss") k1 = L.length ? F(E(M("足りないのは {n}件です。まず「{f}」（STEP {s}）から。", "{n} items are missing. Start with “{f}” (STEP {s}).", "缺少 {n} 项。先从“{f}”（STEP {s}）开始。", "Faltan {n} datos. Empiece por «{f}» (STEP {s}).")), { n: `<b>${L.length}</b>`, f: `<b>${E(L[0].label)}</b>`, s: pad(L[0].no) }) : E(M("いまここまでに足りない項目はありません。", "Nothing is missing up to the current step.", "到当前为止没有缺少的项目。", "No falta nada hasta el paso actual."));
      else k1 = F(E(M("いまは {s}。次は「{n}」。", "You are at {s}. Next: “{n}”.", "当前 {s}。下一步：“{n}”。", "Está en {s}. Siguiente: «{n}».")), { s: `<b>${E("STEP " + pad(S.cur) + " " + stepNm(S.cur, S.curName))}</b>`, n: E((S.next && S.next.label) || "—") });
      V.n.ketsu++;
      return Object.assign({}, x, { a: ketsu([k1]) + x.a });
    } catch (e) { err("ketsuFor", e); return x; }
  }

  /* ════════════ 9. 入れ所 ════════════ */
  // ① 21.92 の登録データの答え（AI が断った時）と、AI が使えない時のサイドバー（会話の欄でない呼び出し）
  function wrapOff() {
    try {
      if (typeof __v92aiBr !== "function" || __v92aiBr.__v119aiq) return typeof __v92aiBr === "function"; // eslint-disable-line no-undef
      const i0 = __v92aiBr; // eslint-disable-line no-undef
      const g = function (q, opts) {
        let raw = "";
        try {
          if (on("reg") && typeof q === "string") {
            const k = String(q);
            let off = false, chat = false, cq = "";
            try { off = !!(V92AI.offQ && V92AI.offQ.has(k)); cq = V92AI.chat && typeof V92AI.chat.q === "string" ? V92AI.chat.q : ""; chat = !!cq && (cq === String((opts && opts.raw) || "").trim() || k === cq || k.indexOf(cq + "\n") === 0); } catch (e) { off = false; } // eslint-disable-line no-undef
            if (off || (!chat && aiDown())) {
              const x = answer(k);
              if (x) { V.n.off++; return x; }
            }
            // 会話の欄の質問：内側の層が AI の断りを受けて自分で作った答えを、あとで確かめる
            raw = chat ? cq : (off ? k : "");
          }
        } catch (e) { err("off", e); }
        const r = i0.apply(this, arguments);
        if (!raw || !on("fix")) return r;
        try { if (r && typeof r.then === "function") return r.then((x) => fixInner(x, raw)); return fixInner(r, raw); } catch (e) { err("offThen", e); return r; }
      };
      g.__v119aiq = 1; g.__orig = i0;
      __v92aiBr = g; // eslint-disable-line no-undef
      return true;
    } catch (e) { err("wrapOff", e); return false; }
  }
  V.wrapOff = wrapOff;
  wrapOff();
  // ② ③ いちばん外の brain：「何から」の早い答えより先・後で差し替えと結論
  function pre(raw) {
    if (!on() || skipUser()) return null;
    const q = String(raw || "");
    if (q.length > 60 || !RE_START.test(q)) return null;
    const k = kind(q);
    if (k && on("reg")) { const x = answer(q, { k }); if (x) { V.n.pre++; return x; } }
    if (on("start")) return ansStart(q);
    return null;
  }
  function post(x, raw) {
    const t0 = Date.now();
    try {
      if (!on() || !x || typeof x !== "object" || typeof x.a !== "string" || skipUser()) return x;
      if (x.v119aiq) return x;
      if (on("fix") && !realAI(x)) {
        const y = fixInner(x, raw);
        if (y !== x) return y;
      }
      return ketsuFor(x, raw);
    } catch (e) { err("post", e); return x; } finally { tick(t0); }
  }
  V.post = post;
  if (typeof W.brain === "function" && !W.brain.__v119aiq) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const raw = String((opts && opts.raw) || q || "").trim();
      try { const x = pre(raw); if (x) return x; } catch (e) { err("pre", e); }
      const r = b0.apply(this, arguments);
      try {
        if (r && typeof r.then === "function") return r.then((x) => post(x, raw));
        return post(r, raw);
      } catch (e) { err("brain", e); return r; }
    };
    g.__v119aiq = 1; g.__orig = b0;
    try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== g) W.brain = g;
  }
  // AI への頼み：最初に結論（D89）
  const RULE = "\n\n【答えの形（22.19）】\n・最初の1〜3行は「結論：」で始め、質問への答えだけを書く（初めての人が3行で分かるように）。理由・手順・表はそのあと。\n・聞かれた国だけについて答える。登録データ（規制の表・案件の記録）に無いことは「分かりません」と書き、作らない。";
  if (typeof W.llmSysPrompt === "function" && !W.llmSysPrompt.__v119aiq) {
    const s0 = W.llmSysPrompt;
    const g = function () {
      const s = s0.apply(this, arguments);
      try { if (on("sys") && typeof s === "string" && s.indexOf("【答えの形（22.19）】") < 0) { V.n.sys++; return s + RULE; } } catch (e) { err("sys", e); }
      return s;
    };
    g.__v119aiq = 1; g.__orig = s0;
    try { llmSysPrompt = g; } catch (e) { W.llmSysPrompt = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmSysPrompt !== g) W.llmSysPrompt = g;
  }

  /* ════════════ 10. 案件の画面：足りない情報（AI）から、商談の記録に書いてある数量を外す（R788） ════════════ */
  const RE_QTY = /(初回|首批|首次|first order|initial|trial)[^。\n]{0,14}?(\d[\d,]*)\s*(本|瓶|個|pcs|units|bottles|脚|着|袋|kg|台|ケース|箱|枚|セット)/i;
  const RE_YEAR = /(年間|每年|一年|annual|per year|a year|yearly)[^。\n]{0,14}?(\d[\d,]*)\s*(本|瓶|個|pcs|units|bottles|脚|着|袋|kg|台|ケース|箱|枚|セット)|(\d[\d,]*)\s*(本|瓶|bottles|個|pcs|units)[^。\n]{0,6}(年間|per year|a year|annually)/i;
  function qtyKnown(c) {
    const out = { first: "", year: "" };
    try {
      const d = D0() || {};
      const F0 = (Array.isArray(d.fb) ? d.fb : []).filter((r) => r && String(r.b || "").trim() === String(c.name || "").trim());
      const T = F0.map((r) => [r.lot, r.note, r.spec, r.price].map((x) => String(x || "")).join(" ")).concat((c.msgs || []).map((m) => String((m && (m.subj || "")) || "") + " " + String((m && m.body) || ""))).join("\n");
      const a = T.match(RE_QTY); if (a) out.first = a[0];
      const b = T.match(RE_YEAR); if (b) out.year = b[0];
      if (!out.first) { const lot = F0.map((r) => String(r.lot || "")).find((s) => /\d/.test(s)); if (lot && /初回|first|首批/.test(lot)) out.first = lot; }
    } catch (e) { err("qtyKnown", e); }
    return out;
  }
  V.qtyKnown = qtyKnown;
  function missTags(w) {
    if (!on("miss") || !w || !w.querySelectorAll) return 0;
    let n = 0;
    try {
      const R = W.RDX;
      const c = R && R._case0;
      if (!c) return 0;
      const Q = qtyKnown(c);
      if (!Q.first && !Q.year) return 0;
      [...w.querySelectorAll(".k-tg")].filter((t) => /足りない情報（AI）|Missing information \(AI\)|缺少的信息/.test(t.textContent || "")).forEach((t) => {
        const box = t.nextElementSibling;
        if (!box) return;
        [...box.querySelectorAll(".k-tag")].forEach((s) => {
          const tx = (s.textContent || "").trim();
          if (!/数量|quantity|数量/i.test(tx)) return;
          const needY = /年間|annual/i.test(tx), needF = /初回|first|initial/i.test(tx) || !needY;
          const okF = !needF || !!Q.first, okY = !needY || !!Q.year;
          const rest = tx.replace(/初回と年間の想定数量|初回の数量と?|初回と年間の数量|年間の想定数量|想定数量|の数量/g, "").replace(/^[と・、\s]+|[と・、\s]+$/g, "");
          if (okF && okY) {
            if (rest && rest !== tx && rest.length >= 2) { s.textContent = rest; s.title = ""; } else s.remove();
            n++;
          } else if (okF && needY && !okY) { s.textContent = M("年間の想定数量", "Expected annual volume", "预计年用量", "Volumen anual previsto"); n++; }
        });
        if (!box.querySelector(".k-tag")) { box.remove(); t.remove(); }
      });
    } catch (e) { err("missTags", e); }
    if (n) V.n.missTag += n;
    return n;
  }
  V.missTags = missTags;
  function wrapCase() {
    try {
      const R = W.RDX;
      if (!R || !R.page || typeof R.page["dash:case"] !== "function") return false;
      const f = R.page["dash:case"];
      if (f.__v119aiq) return true;
      const g = function (w) {
        const r = f.apply(this, arguments);
        try { if (on("miss")) missTags(w); } catch (e) { err("case", e); }
        return r;
      };
      g.__v119aiq = 1; g.__orig = f;
      R.page["dash:case"] = g;
      return true;
    } catch (e) { err("wrapCase", e); return false; }
  }
  V.wrapCase = wrapCase;
  wrapCase();
  if (DOC.readyState === "loading") DOC.addEventListener("DOMContentLoaded", () => { try { wrapCase(); wrapOff(); } catch (e) { err("dcl", e); } });

  /* ════════════ 11. Nice to Have（sug の提案へ） ════════════ */
  try {
    const S = W.V116SUG;
    if (S && Array.isArray(S.EXTRA) && !S.EXTRA.some((x) => x && x.id === "aiq:reg-deep")) S.EXTRA.push({
      id: "aiq:reg-deep", ph: 3, scr: "ai",
      tip: "{国}の規制を AI で詳しく調べますか？",
      ask: "{国}へ{商品}を輸出するとき、登録データの規制の表に無い決まり（登録・届出・認証・表示・ライセンス）を、出どころの URL と確かめた日つきで教えて。",
      en: { tip: "Research {国} regulations in depth with AI?", ask: "List rules for exporting {商品} to {国} that are not in my regulation table (registration, certification, labeling, licenses), with source URLs and dates checked." },
      zh: { tip: "用 AI 详细调查{国}的法规吗？", ask: "请列出向{国}出口{商品}时，我的法规表中没有的规定（注册・备案・认证・标示・许可证），并附出处 URL 和确认日期。" },
      es: { tip: "¿Investigar a fondo la normativa de {国} con IA?", ask: "Indique las normas para exportar {商品} a {国} que no están en mi tabla (registro, certificación, etiquetado, licencias), con URL de la fuente y fecha." }
    });
  } catch (e) { err("sug", e); }
})();
