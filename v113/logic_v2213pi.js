/* 22.13 pi（第24回 UAT の直し：PI の最初の画面・業種に合わない説明・警告・発行の前に直す手順）。見せ方は rd_v113pi.js。window.V113PI
   R2・P4：書類をつくるの黄の箱「送る前に確かめること（n件）」が業種で 1〜3件とばらばら（見本の行が2つの言い方・後払い・航空と FOB）。
       → 見本の PI（組み込みの見本の会社・見本の相手・見本の値で試す）は、黄の確認を「見本の PI です」の1件だけに（22.10 D12 の黄の確認＋SAMPLE の印は守る）。
         ほかの黄（後払い・港の食い違いなど＝本当の取引で直すこと）は「発行の前に直す手順」の行（lv blu・v113step）に移す。手順は 8業種とも同じ3つ
         （相手の会社名と住所／貴社の住所と振込先／支払条件）＋本当に食い違いがあるときだけ足す。見本でない PI は今までどおり（黄は黄のまま）。
   C9：①化粧品の「輸送は航空なのに、取引条件が FOB」＝案件の輸送が「LCL または 航空」（両方）を土台の v85docModeOf が「航空」と決めていた。
         輸送が船と航空の両方で、取引条件が船だけの条件（FOB・FAS・CFR・CIF）なら、書類の輸送は船（22.09 deal D1：FOB のまま・FCA は提案）。書類の表で利用者が選んだ輸送は先。
       ②家具の椅子に「米国 EPA（FIFRA）」＝22.01 buyer の自動の印（除菌・抗菌をうたう）が、強みの「パレットの消毒と表示（ISPM No.15）」の「消毒」に当たっていた。
         梱包材（木材こん包材・パレット・木箱・ダンネージ・くん蒸・熱処理・ISPM・IPPC）の文の中だけの「消毒」などは、商品のうたい文句として数えない。利用者が付けた印は先。
       ③見本の全部の商品の点検で見つけた分：猫の爪とぎベッド（段ボール・HS 4823.90）に「食品に触れる器具・容器」の印＝HS 4823 をまるごと食器扱いしていた
         → 4823.90（ほかの紙製品）だけは HS で印を付けない（品名に食器・コップなどがあれば今までどおり）。
       ④表示ラベルの説明「（原材料・アレルゲン・原産国・輸入者名・期限・栄養成分・取扱説明）」が滅菌ガーゼ（医療）にも出ていた → 食品でない商品は、その商品の表示の項目に（日本語の画面だけ）。
       ⑤化粧品の PI の支払条件「T/T 30 days after AWB date」（AWB＝航空の運送状）と FOB（船）：①で書類の輸送が船のときは B/L の日から（FCA に変えたら元の AWB に戻す）。
   切り替え：V113PI.sw = { steps, mode, amc, fc, label, cond, ord, qty }（false で直す前＝22.12 と同じ）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113PI && W.V113PI.__v113pi) return;
  const V = (W.V113PI = W.V113PI || {});
  V.__v113pi = 1;
  V.sw = Object.assign({ steps: true, mode: true, amc: true, fc: true, label: true, cond: true, ord: true, qty: true }, V.sw || {});
  V.opt = V.sw;
  V.err = [];
  const err = (k, e) => { try { V.err.push(k + ": " + String((e && e.message) || e)); if (V.err.length > 50) V.err.shift(); } catch (x) { /* 無視 */ } };
  V.e = err;
  V.c = {};
  const cnt = (k) => { V.c[k] = (V.c[k] || 0) + 1; };
  V.cnt = cnt;
  const P12 = W.V112PI, P10 = W.V110PI;
  const lang = () => { try { return P10 && P10.lang ? P10.lang() : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const ship = () => { try { return typeof D !== "undefined" && D && D.ship ? D.ship : null; } catch (e) { return null; } };
  /* eslint-enable no-undef */
  V.ten = ten; V.ship = ship;
  function mark(f, o) { f.__v113pi = 1; Object.keys(o || {}).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } }); return f; }
  V.mark = mark;
  function wrap(name, mk) { try { const o = W[name]; if (typeof o !== "function" || o.__v113pi) return false; W[name] = mark(mk(o), o); return true; } catch (e) { err("wrap " + name, e); return false; } }
  V.wrap = wrap;

  /* ══════════════ 見本の PI か ══════════════ */
  V.isSample = function () { try { return !!(P12 && P12.isSample ? P12.isSample() : (P10 && ((P10.smpOn && P10.smpOn()) || (P10.isSmpBuyer && P10.isSmpBuyer())))); } catch (e) { return false; } };
  V.isBuiltin = function () { try { return !!(P12 && P12.isBuiltin && P12.isBuiltin()); } catch (e) { return false; } };
  V.smpBuyer = function () { try { return !!(P10 && P10.isSmpBuyer && P10.isSmpBuyer()); } catch (e) { return false; } };
  V.smpFields = function () { try { return P10 && P10.smpFields ? P10.smpFields() : []; } catch (e) { return []; } };
  V.smpLabels = function () { try { return V.smpFields().map((k) => P10.label(k)).filter((v, i, a) => v && a.indexOf(v) === i); } catch (e) { return []; } };

  /* ══════════════ R2・P4：黄の確認を「見本の PI です」1件に・ほかは手順の行へ ══════════════ */
  // 見本であることを言う黄の行（22.10 pi・22.12 pi・土台の言い方）
  const SMP_RE = /見本の値（SAMPLE）のまま|相手の会社名が「見本」|宛先が見本|見本（実在しない相手）|still sample values \(SAMPLE\)|buyer is (?:a|still) (?:the )?“?sample|样本|valores de muestra|comprador (?:es|sigue)/i;
  V.SMP_RE = SMP_RE;
  // 「本当の取引で直すこと」の種類（手順の行の見出しに使う）
  const KIND = [
    ["pay", /支払条件|Payment|payment terms|付款|pago/i],
    ["term", /取引条件|航空|海上|仕出港|港|term|Transport|空运|aéreo/i],
    ["qty", /数量|単価|納期|quantity|price|数量|cantidad/i],
  ];
  const kindOf = (t) => { const s = String(t || ""); const k = KIND.find((x) => x[1].test(s)); return k ? k[0] : "other"; };
  V.smpParts = function () {
    const by = V.isBuiltin() || V.smpBuyer(); const co = V.smpLabels().length > 0;
    return { by, co };
  };
  V.smpItem = function () {
    const p = V.smpParts();
    const what = p.by && p.co ? M("相手・貴社の住所・振込先", "the buyer, your address and bank details", "对方、贵司地址和收款账户", "comprador, dirección y banco")
      : p.by ? M("相手（買い手）", "the buyer", "对方（买方）", "el comprador") : M("貴社の住所・振込先", "your address and bank details", "贵司地址和收款账户", "su dirección y banco");
    return {
      lv: "yel", v113pi: "smp",
      t: F(M("見本（練習用）の PI です：{w}が見本の値です。PDF には SAMPLE の印が付き、相手には渡せません",
        "This is a sample (practice) PI: {w} are sample values. The PDF is marked SAMPLE and cannot be given to the buyer",
        "这是样本（练习用）PI：{w}是样本值。PDF 带 SAMPLE 标记，不能交给对方",
        "Es un PI de muestra (práctica): {w} son valores de muestra. El PDF lleva SAMPLE y no se puede entregar"), { w: what }),
      how: M("本当の取引で出すときは「発行の前に直す手順」のとおりに入れ替えて、作り直します", "For a real deal, replace the values following “Steps before issuing” and make it again", "实际交易时，请按“发行前的修改步骤”替换后重新生成", "Para una operación real, sustituya los valores según «Pasos antes de emitir»"),
      go: () => { try { if (P10 && P10.guide) P10.guide(); } catch (e) { err("smpGo", e); } },
    };
  };
  wrap("v33CkQuote", (o) => function () {
    let Fl = o.apply(this, arguments);
    try {
      if (!V.sw.steps || !Array.isArray(Fl) || !V.isSample()) return Fl;
      const S = ship(); if (!S || S.poNo) return Fl;
      const out = []; let had = false;
      Fl.forEach((f) => {
        if (!f) return;
        if (f.lv === "yel" && SMP_RE.test(String(f.t || ""))) { had = true; return; }
        if (f.lv === "yel") { const g = Object.assign({}, f, { lv: "blu", lv0: "yel", v113step: kindOf(f.t) }); out.push(g); return; }
        out.push(f);
      });
      out.unshift(V.smpItem());
      if (!had) cnt("smpAdd");
      cnt("ck");
      const ord = { red: 0, yel: 1, blu: 2 };
      out.sort((a, b) => (a && ord[a.lv] != null ? ord[a.lv] : 3) - (b && ord[b.lv] != null ? ord[b.lv] : 3));
      return out;
    } catch (e) { err("ck", e); return Fl; }
  });

  // 発行の前に直す手順（見本の PI：8業種とも同じ3つ＋食い違いがあるときだけ足す／見本でない PI：黄の行を手順に）
  const payPlain = (p) => { try { return P12 && P12.payJa ? P12.payJa(p) : ""; } catch (e) { return ""; } };
  const late = (S) => { try { return fn("v54docLateOf") ? !!W.v54docLateOf(S) : /T\/T\s*\d+\s*日|days after/i.test(String((S && S.pay) || "")); } catch (e) { return false; } };
  // 22.12 の word の層が用語の意味を添えているか（V112WORD.sw・opt.gloss を切ると添えない）
  function glossOn() { try { const X = W.V112WORD; return !!(X && typeof X === "object" && X.sw !== false && !(X.opt && X.opt.gloss === false)); } catch (e) { return false; } }
  V.steps = function () {
    try {
      const S = ship(); if (!S) return null;
      let Fl = []; try { Fl = fn("v33CkQuote") ? (W.v33CkQuote() || []) : []; } catch (e) { Fl = []; }
      const smp = V.isSample() && !S.poNo;
      const st = [];
      if (smp) {
        const builtin = V.isBuiltin(); const sb = V.smpBuyer();
        const by = String(S.buyer || "").trim();
        const sl = V.smpLabels();
        st.push({ k: "corp", ok: !sl.length, title: M("貴社の住所（英語）と振込先", "Your address (English) and bank details", "贵司地址（英文）和收款账户", "Su dirección (inglés) y datos bancarios"),
          now: sl.length ? F(M("いま：見本の値（SAMPLE）＝{l}", "Now: sample values (SAMPLE) = {l}", "现在：样本值（SAMPLE）＝{l}", "Ahora: valores de muestra (SAMPLE) = {l}"), { l: sl.join("・") }) : M("入っています", "Entered", "已填写", "Introducido"),
          // SWIFT/BIC の意味は 22.12 の word の層が箱の中の最初の SWIFT/BIC に「（国際送金の銀行コード）」と添える（いまの行に無ければ直し方の行に）ので、ここで2回言わない
          // （22.12 の word の層を切ったときだけ意味の長い文に戻す）
          how: glossOn() ? M("通帳・銀行の案内のとおりに英語で入れます（SWIFT/BIC も銀行の案内に書いてあります）", "Enter them in English as in your bank documents (the SWIFT/BIC is in your bank's guide too)", "按存折・银行说明用英文填写（SWIFT/BIC 也在银行说明上）", "Introdúzcalos en inglés según los documentos del banco (el SWIFT/BIC también figura en ellos)")
            : M("通帳・銀行の案内のとおりに英語で入れます（SWIFT/BIC＝海外の送金で受け取る銀行を指すコード。銀行の案内に書いてあります）", "Enter them in English as in your bank documents (SWIFT/BIC = the code that identifies your bank for overseas transfers; it is in your bank's guide)", "按存折・银行说明用英文填写（SWIFT/BIC＝海外汇款时识别收款银行的代码，银行说明上有）", "Introdúzcalos en inglés según los documentos del banco (SWIFT/BIC = código que identifica su banco en transferencias internacionales)"),
          act: "real", btn: M("本当の値に入れ替える", "Replace with real values", "换成真实的值", "Cambiar por valores reales") });
        st.push({ k: "buyer", ok: !(builtin || sb), title: M("相手の会社名と住所（英語）", "Buyer's company name and address (English)", "对方公司名和地址（英文）", "Nombre y dirección del comprador (inglés)"),
          now: (builtin || sb) ? F(M("いま：練習用の架空の会社（{b}）", "Now: a fictitious practice company ({b})", "现在：练习用的虚构公司（{b}）", "Ahora: empresa ficticia de práctica ({b})"), { b: by || "—" }) : by,
          how: M("本当の相手の会社名と住所を英語で入れます", "Enter the real buyer's name and address in English", "用英文填写真实对方的公司名和地址", "Introduzca el nombre y la dirección reales en inglés"),
          act: "buyer", btn: M("相手を入れる", "Enter the buyer", "填写对方", "Introducir comprador") });
        const p = String(S.pay || "").trim(); const lt = late(S);
        st.push({ k: "pay", ok: !lt, title: M("支払条件（いつ代金を受け取るか）", "Payment terms (when you get paid)", "付款条件（何时收款）", "Condiciones de pago (cuándo cobra)"),
          now: (p ? p + (payPlain(p) ? "：" + payPlain(p) : "") : M("未定", "Not decided", "未定", "Sin decidir")),
          how: lt ? M("出荷のあとに受け取る後払いです。初めての相手には、前払い（T/T）か L/C（信用状）が安心です。相手と決めたら直します", "Payment after shipment. With a new buyer, payment in advance (T/T) or an L/C is safer. Change it once agreed", "这是出货后收款。首次交易建议预付（T/T）或信用证（L/C）。与对方商定后再修改", "Pago tras el envío. Con un comprador nuevo es más seguro el pago anticipado (T/T) o L/C")
            : M("このままでよい条件です（相手と決めた条件か確かめます）", "This is fine (check it matches what you agreed)", "此条件即可（请确认与对方约定一致）", "Está bien (compruebe que es lo acordado)"),
          act: lt ? "pay" : "", btn: lt ? M("支払条件を直す", "Change payment terms", "修改付款条件", "Cambiar condiciones") : "" });
      }
      // 本当に直すこと（黄・または見本のときに手順へ移した行）。支払条件の後払いは上の3つ目に入っているので重ねない
      Fl.forEach((f, i) => {
        if (!f) return;
        const yel = f.lv === "yel" && f.v113pi !== "smp";
        const moved = f.v113step;
        if (!yel && !moved) return;
        if (smp && /後払い|payment after shipment|出货后付款|después del envío/i.test(String(f.t || ""))) return;
        if (smp && SMP_RE.test(String(f.t || ""))) return;
        st.push({ k: "f" + i, ok: false, title: String(f.t || ""), now: "", how: String(f.how || ""), act: typeof f.go === "function" ? "go:" + i : "", btn: typeof f.go === "function" ? M("直す", "Fix", "修改", "Corregir") : "", go: f.go || null });
      });
      return { smp, st, n: st.filter((x) => !x.ok).length };
    } catch (e) { err("steps", e); return null; }
  };

  /* ══════════════ C9 ①：輸送が「船または航空」で、取引条件が船だけの条件なら、書類の輸送は船 ══════════════ */
  const SEA_ONLY = /^(FAS|FOB|CFR|CIF)$/;
  const BOTH = (m) => /航空|air/i.test(m) && /LCL|FCL|海上|船|sea|ocean|コンテナ|container/i.test(m);
  const codeOf = (t) => { const m = String(t || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CNF|CIF|CPT|CIP|DAP|DPU|DDP)\b/); return m ? (m[1] === "CNF" ? "CFR" : m[1]) : ""; };
  const fcaChosen = () => { try { const X = W.V109DEAL; return !!(X && typeof X.chosen === "function" && X.chosen()); } catch (e) { return false; } };
  V.modeFix = function (S) {
    try {
      if (!V.sw.mode || !S || S.poNo) return "";
      const m = String(S.mode || ""); if (!BOTH(m)) return "";
      if (fcaChosen()) return ""; // 利用者が「FCA に変える」を押した（22.09 deal）＝航空
      if (!SEA_ONLY.test(codeOf(S.term))) return "";
      return "sea";
    } catch (e) { err("modeFix", e); return ""; }
  };
  wrap("v85docModeOf", (o) => function (S) {
    try { const r = V.modeFix(S); if (r) { cnt("mode"); return r; } } catch (e) { err("modeOf", e); }
    return o.apply(this, arguments);
  });
  // 同じ商品の PI の支払条件「T/T 30 days after AWB date」（見本のデータ・AWB＝航空の運送状）：書類の輸送が船なら B/L の日から（FCA に変えたら元に戻す）
  function awbFix() {
    try {
      const S = ship(); if (!S || S.poNo || !S.docRows || !Array.isArray(S.docRows.ex)) return;
      const row = S.docRows.ex.find((r) => Array.isArray(r) && r[0] === "Payment"); if (!row) return;
      const sea = V.sw.mode && V.modeFix(S) === "sea";
      if (sea && /\bAWB\b/.test(String(row[1] || ""))) { if (S.v113awb == null) S.v113awb = row[1]; row[1] = String(row[1]).replace(/\bAWB\b/g, "B/L"); cnt("awb"); }
      else if (!sea && S.v113awb != null) { row[1] = S.v113awb; delete S.v113awb; }
    } catch (e) { err("awb", e); }
  }
  V.awbFix = awbFix;
  wrap("rDoc", (o) => function () { awbFix(); return o.apply(this, arguments); });

  /* ══════════════ C9 ③：HS 4823.90（ほかの紙製品）だけで「食品に触れる器具・容器」にしない（猫の爪とぎベッド＝段ボール） ══════════════ */
  wrap("v92regFc", (o) => function (p) {
    const r = o.apply(this, arguments);
    try {
      if (!V.sw.fc || !r || r.v !== "yes" || !p) return r;
      const hs = String(p.hs || "").replace(/[^\d]/g, "");
      if (!/^48239/.test(hs)) return r; // 4823.61・69（皿・トレー・コップ）・4823.70（パルプのモールド）はそのまま
      if (!/^HS 4823/.test(String(r.why || ""))) return r; // 品名（食器・コップ など）で付いた印はそのまま
      cnt("fc");
      return o.call(this, Object.assign({}, p, { hs: "" }));
    } catch (e) { err("fc", e); return r; }
  });

  /* ══════════════ C9 ④：表示ラベルの説明（原材料・アレルゲン・栄養成分）を、食品でない商品では、その商品の表示の項目に ══════════════ */
  const LBL0 = "（原材料・アレルゲン・原産国・輸入者名・期限・栄養成分・取扱説明）";
  const LBL = {
    cosme: "（製品名・全成分・内容量・原産国・輸入者名・使用期限・使い方と注意）",
    med: "（製品名・原産国・輸入者（登録の名義人）・ロット・使用期限・滅菌の表示・使い方と注意）",
    chem: "（製品名・成分・原産国・輸入者名・危険有害性の表示・取扱いの注意）",
    toy: "（製品名・対象年齢・原産国・輸入者名・注意書き・取扱説明）",
  };
  V.lblKind = function (hs, cat) {
    const h = String(hs || "").replace(/[^\d]/g, ""); const c = String(cat || "");
    if (/^(food|liquor|supp|agri|pet)$/.test(c) && !/^(9|3[3-9]|8)/.test(h)) return "";
    if (/^(0[1-9]|1\d|2[0-4])/.test(h)) return ""; // 食品・飲料
    if (/^(330[3-7]|3401)/.test(h) || c === "cosme") return "cosme";
    if (/^(30|9018|9019|9020|9021|9022|9402)/.test(h) || c === "medical") return "med";
    if (/^(950[345])/.test(h)) return "toy";
    if (/^(2[89]|3[2-8]|2710)/.test(h)) return "chem";
    return "";
  };
  const lblFix = (n, hs) => {
    if (!V.sw.label || typeof n !== "string" || n.indexOf(LBL0) < 0 || lang() !== "ja") return n;
    const t = ten() || {};
    let dh = ""; try { dh = (typeof D !== "undefined" && D && D.hs) || ""; } catch (e) { dh = ""; } // eslint-disable-line no-undef
    const kd = V.lblKind(hs || t.hs || dh, t.catKey); if (!kd) return n;
    cnt("label");
    return n.split(LBL0).join(LBL[kd]);
  };
  V.lblFix = lblFix;
  // 書類の判断の表（書類をつくるの札）
  wrap("v85docJudge", (o) => function () {
    const J = o.apply(this, arguments);
    try {
      if (!V.sw.label || !J || !J.rows || !J.rows.LABEL) return J;
      const Fc = J.F || {};
      (J.rows.LABEL.why || []).forEach((x) => { if (x && typeof x.n === "string") x.n = lblFix(x.n, Fc.hs); });
    } catch (e) { err("label", e); }
    return J;
  });
  // 規制を調べるの表（22.02 reg の tableHits は判断の表を通らず、決まりの文を v85docNoteFor で直接読む）
  wrap("v85docNoteFor", (o) => function (n) {
    const r = o.apply(this, arguments);
    try { return lblFix(r, ""); } catch (e) { err("labelNote", e); return r; }
  });

  /* ══════════════ C9 ②：梱包材の「消毒」で「除菌・抗菌をうたう」の印を付けない ══════════════ */
  const PACK = /木材こん包材|木材梱包材|こん包材|梱包材|梱包用|パレット|ダンネージ|木箱|くん蒸|燻蒸|熱処理|ISPM|IPPC|pallet|dunnage|crate|packing material|fumigat|heat[- ]?treat/i;
  V.PACK = PACK;
  function packFree(d) {
    const t = Object.assign({}, d || {});
    const cut = (s) => String(s == null ? "" : s).split(/[／\/、。,;；\n（）()]/).filter((x) => !PACK.test(x)).join(" ／ ");
    ["item", "itemEn", "cat", "desc"].forEach((k) => { if (t[k] != null) t[k] = cut(t[k]); });
    if (Array.isArray(t.strengths)) t.strengths = t.strengths.map((s) => (Array.isArray(s) ? s.map(cut) : cut(s)));
    if (Array.isArray(t.compRows)) t.compRows = t.compRows.map((r) => (Array.isArray(r) ? r.map(cut) : cut(r)));
    return t;
  }
  V.packFree = packFree;
  wrap("v85docFlagsAuto", (o) => function (d, hs) {
    const r = o.apply(this, arguments);
    try {
      if (!V.sw.amc || !r || !r.antimicrobial_claim) return r;
      const B = W.V101BUYER; if (!B || typeof B.amcWhy !== "function") return r;
      const src = d || ten() || {};
      if (!B.amcWhy(src, hs)) return r; // 22.01 の自動の印でない（ほかの理由）→ そのまま
      if (!B.amcWhy(packFree(src), hs)) { delete r.antimicrobial_claim; cnt("amcPack"); }
    } catch (e) { err("amc", e); }
    return r;
  });

  /* ══════════════ X3：梱包明細（PL）の入数・箱数（箱×入り数＝合計） ══════════════
     ①「外装40個入／パレット48ケース」（タンブラー）・「個装箱2脚入／パレット10箱（20脚）」（椅子）の入数を、22.01 out が
       同じ文の後ろの「パレット」を見て「パレットあたりの数」と取り違え、捨てていた（PL の Packing・Total cartons が（要入力））。
       → 「／」で切った1つの部分に「40個入」があり、その部分にパレットの語が無く、売る単位（個・脚）と同じなら、入数として戻す。
         寸法表に同じ入数の箱の行（「外装カートン(40入)」「個装箱（ノックダウン・2脚入）」）があれば、その寸法と重さを箱の寸法・重さに。
     ②ジーンズ「300本」の PL が「20 bottles / carton」（本＝瓶と訳していた）→ 瓶・ボトルでない商品は pcs。 */
  const NF = (s) => String(s == null ? "" : s).normalize("NFKC");
  const PU = "(?:個|本|袋|枚|箱|セット|缶|瓶|脚|台|着|足|組|冊|パック|pcs?|units?)";
  const unitOf = (s) => { const m = NF(s).match(/^\s*\d[\d,]*(?:\.\d+)?\s*([^\s（(0-9,]{1,4})/); return m ? m[1].replace(/（.*$/, "") : ""; };
  const perRe = (n) => new RegExp("(^|[^\\d.])" + n + "\\s*(" + PU + ")?\\s*入(?!荷)");
  function perSeg(d, n, qu) {
    const segs = NF(d && d.ctn).replace(/,/g, "").split(/[／/、;；]/);
    for (const s of segs) {
      const m = perRe(n).exec(s); if (!m) continue;
      if (/パレット|pallet/i.test(s)) continue;
      const u = m[2] || "";
      if (u && qu && u !== qu && !/^(pcs?|units?)$/i.test(u)) continue; // 「50枚入」で売る単位が箱＝1箱の中身（22.01 の決めのまま）
      return s;
    }
    return "";
  }
  function boxRow(d, n) {
    const rows = (d && Array.isArray(d.dimRows) ? d.dimRows : []).filter(Array.isArray);
    return rows.find((r) => perRe(n).test(NF(r[0]).replace(/,/g, "")) && !/パレット|pallet/i.test(NF(r[0]))) || null;
  }
  // 外装の入数の欄（ctn）から、パレットの部分を除いた最初の「N<単位>入」（「個装箱2脚入／パレット10箱（20脚）」→ 2）
  function ctnPerOf(d, qu) {
    const segs = NF(d && d.ctn).replace(/,/g, "").split(/[／/、;；]/);
    for (const s of segs) {
      if (/パレット|pallet/i.test(s)) continue;
      const m = new RegExp("(\\d+)\\s*(" + PU + ")?\\s*入(?!荷)").exec(s); if (!m) continue;
      const u = m[2] || "";
      if (u && qu && u !== qu && !/^(pcs?|units?)$/i.test(u)) continue;
      return +m[1] || 0;
    }
    return 0;
  }
  function restorePer(r, d, qu) {
    if (!V.sw.qty || !r || r.per > 0 || !d) return r;
    const q = qu || unitOf(d.moq);
    let n = 0;
    if (r.v101perWas > 0) { n = r.v101perWas; if (!perSeg(d, n, q)) return r; } // 22.01 out が捨てた入数を戻す
    else { n = ctnPerOf(d, q); if (!(n > 0) || !boxRow(d, n)) return r; } // 読めていなかった入数（その入数の箱の行が寸法表にあるときだけ）
    const o = Object.assign({}, r, { per: n, v113per: 1 });
    const row = boxRow(d, n);
    if (row) {
      const tx = NF(row.slice(1).join(" "));
      if (!o.dim && fn("v56shipDims")) { try { o.dim = W.v56shipDims(tx) || o.dim; } catch (e) { /* 無視 */ } }
      if (!(o.kg > 0) && fn("v68trKgOf")) { try { o.kg = W.v68trKgOf(tx, "") || o.kg; } catch (e) { /* 無視 */ } }
    }
    cnt("per");
    return o;
  }
  V.restorePer = restorePer;
  const prodD = () => { try { if (fn("v68trD")) return W.v68trD(); } catch (e) { /* 次へ */ } return null; };
  wrap("v68trPackInfo", (o) => function () {
    const r = o.apply(this, arguments);
    try { const S = ship(); return restorePer(r, prodD() || ten(), unitOf(S && S.qty)); } catch (e) { err("packInfo", e); return r; }
  });
  wrap("v56shipCtnInfo", (o) => function () {
    const r = o.apply(this, arguments);
    try { const X = W.V101OUT; const d = (X && X.ctxD) || prodD(); return restorePer(r, d, ""); } catch (e) { err("ctnInfo", e); return r; }
  });
  /* 商品を切り替えた直後（tenantToD の中）の v56shipPack：外側の 22.03 の包み（v73trDimPick）が前の商品の D の SKU 表を読み、
     日用品の貨物の文に前の商品（化粧品）の SKU「LM-RFS-030：」を付けていた（入数が読めると見えるようになった）。作っている商品の D で読ませる */
  wrap("v56shipPack", (o) => function () {
    const X = W.V101OUT; const nd = V.sw.qty && X && X.ctxD;
    let cur = null; try { cur = (typeof D !== "undefined") ? D : null; } catch (e) { cur = null; } // eslint-disable-line no-undef
    if (!nd || nd === cur) return o.apply(this, arguments);
    try { D = nd; } catch (e) { return o.apply(this, arguments); } // eslint-disable-line no-global-assign, no-undef
    cnt("packD");
    try { return o.apply(this, arguments); } finally { try { D = cur; } catch (e) { /* 戻せないときはそのまま */ } } // eslint-disable-line no-global-assign, no-undef
  });
  // 瓶・ボトルの商品（酒類・化粧品・食品・サプリ、または品名に瓶・ボトル）。「350ml」は容量でもある（タンブラー）ので見ない
  const BOTTLE = /瓶|ボトル|bottle/i;
  V.bottleLike = function (t) { t = t || ten() || {}; return /^(liquor|cosme|food|supp)$/.test(String(t.catKey || "")) || BOTTLE.test(NF((t.item || "") + " " + (t.itemEn || ""))); };
  wrap("v68trPlFill", (o) => function (S) {
    const r = o.apply(this, arguments);
    try {
      if (!V.sw.qty || !S || !S.docRows || !Array.isArray(S.docRows.plEx)) return r;
      // 入数を戻した箱（椅子の「個装箱（ノックダウン・2脚入）」）は、その箱の寸法が外装の寸法（22.01 out が「個装＝単品」と見て「—」に戻すので後から入れる）
      if (!S.poNo && !S.v92unitpl) {
        let I = null; try { I = fn("v68trPackInfo") ? W.v68trPackInfo() : null; } catch (e) { I = null; }
        const row = S.docRows.plEx.find((x) => Array.isArray(x) && x[0] === "Carton size");
        if (I && I.v113per && I.dim && I.dim.txt && row && /^\s*(?:[—\-–]|（要入力）)?\s*$/.test(String(row[1] == null ? "" : row[1]))) {
          // ほかの商品の PL と同じ書き方（440×360×300mm → 44×36×30 cm）
          const m = NF(I.dim.txt).match(/^\s*(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s*mm\s*$/i);
          row[1] = m ? [m[1], m[2], m[3]].map((x) => String(Math.round(+x) / 10)).join("×") + " cm" : I.dim.txt;
          cnt("plCtn");
        }
      }
      if (V.bottleLike()) return r;
      S.docRows.plEx.forEach((x) => { if (Array.isArray(x) && x[0] === "Packing" && / bottles? \/ carton/.test(String(x[1]))) { x[1] = String(x[1]).replace(/ bottles? \/ carton/, " pcs / carton"); cnt("plUnit"); } });
    } catch (e) { err("plUnit", e); }
    return r;
  });

  // 見積の英語の文面（22.01 deal の qTextRaw）の「- Quantity: 300 bottles」（ジーンズ）も同じ
  try {
    const X = W.V101DEAL;
    if (X && typeof X.unitEn === "function" && !X.unitEn.__v113pi) {
      const o = X.unitEn;
      X.unitEn = mark(function (u) {
        const r = o.apply(this, arguments);
        try { if (V.sw.qty && r === "bottles" && String(u || "").trim() === "本" && !V.bottleLike()) { cnt("qUnit"); return "pcs"; } } catch (e) { err("unitEn", e); }
        return r;
      }, o);
    }
  } catch (e) { err("wrap unitEn", e); }

  // 試験用：いまの PI の黄・赤・手順
  V.state = function () {
    try {
      let Fl = []; try { Fl = W.v33CkQuote() || []; } catch (e) { Fl = []; }
      const s = V.steps();
      return { red: Fl.filter((f) => f && f.lv === "red").map((f) => f.t), yel: Fl.filter((f) => f && f.lv === "yel").map((f) => f.t), steps: s ? s.st.map((x) => (x.ok ? "✓" : "・") + x.k) : [], smp: V.isSample(), builtin: V.isBuiltin() };
    } catch (e) { err("state", e); return null; }
  };
})();
