/* 22.07 cty（2026-12-01 第20回 UAT〔22.06.1・実機〕の直し）：販売先国の AI 国分析・規制。見せ方は rd_v107cty.js（window.V107CTY）
   土台・前の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v107cty）。最後のエラーは window.V107CTY.err。
   切り替え window.V107CTY.sw（false で直す前）・window.V107CTY.opt.<名前>（false でその直しだけ外す）
   No.692（未解消）デニムの AI 国分析で総評の行が「…」で切れ、全文を開いても出ない。イギリスの要約「関税?」と詳細「12%→0%」が食い違う
     原因：① 22.05（rd_v105prog の memoFull）は「規制を調べる」と「AIバイヤー開拓」だけに効き、販売先国（AI 国分析）の総評・理由・リスク・要点は畳まれたまま。
           ② 22.05 は根拠の文に data-zskeep（畳まない印）を付けたが、22.06 の zt（rd_v106zt の keep1＝D7）が data-zskeep の長い文を「1文目＋ⓘ」に畳み直す
              （＝18回の「先頭文だけ」に戻った）。
           ③ zs（22.03）と zt（22.06）が同じ文を別々に畳む。zt の ⓘ で開くと、見えるようになった文を zs が畳み直し（「…」）、
              用語の説明（関税？・EPA）で文が切れた所で切れる。開いても全文が出ない。「関税?」は用語の印「？」の直後で切れた要約で、数字の食い違いではない。
           ④ 表の「要点」は AI の理由を 110字で切っていた（今の版の vCty）。おすすめのカードの理由は 3行で切っていた（rd の -webkit-line-clamp）。
     直し：販売先国・規制を調べる・AIバイヤー開拓の画面では、根拠・総評・理由・リスク・要点・照らし合わせの文に data-zskeep を付け、zs・zt の畳みを外す（rd）。
           この3画面だけ zt の keep1 を外す（V106ztAPI.opt.keep1 をこの3画面で false に見せる）。要点・カードの理由は全文（rd）。
   AI 国分析の点数と推奨の逆転（P3：米国 51点が推奨・英国 77点が非推奨）
     原因：推奨（ctySel.top）を、AI の答え（top3）か、AI が無いときは進出希望国を先に選ぶ決まり（21.92 の v92 ruleTop）で決めていた。点数（総合点）と別に決めるため、
           点数の低い国が推奨・点数の高い国が推奨に入らない（AI の文は「推奨／非推奨の理由」を書く頼み方で「非推奨」と書く）ことが起きた（アパレル・デニムで出た）。
     直し：推奨は総合点の高い順の3か国（開拓しない国・輸入できない国は除き、その理由を同じ行に1行）。ctyStore を包んで ctySel.top をそろえる（V107CTY.scoreTop）。
           AI には、推奨の3か国（点の順）を伝えて、その3か国の理由・総評を書いてもらい、ほかの国に「非推奨」と書かない（ctyAnalyzeAI の頼みに足す）。
           AI が点の順と違う国を挙げた・前の分析の推奨と違うときは、その国の行に1行で出す（rd）。
   No.724 規制調査の品番の初期値：表示中の商品は TP-6204ZZ なのに、品番の選択欄は TP-6203ZZ
     原因：今の版の vOpsReg は、品番の選択欄（#rI）を opsRegI と同じ行だけ selected にする。opsRegI は最初は空で、商品を替えても前の値のまま → 1行目（6203）。
           送り先の国（#rC・opsRegC）も、商品を替えても前の商品の国のまま残る（同じ作り）。
     直し：vOpsReg を包み、商品が替わったら opsRegI を表示中の商品の品番の行に、opsRegC を確定した販売先国（無ければ進出希望国の先頭）に戻す。
   規制のまとめ表・国別レポート：画面に無かった（「🌐 社内規制DBの関連レポート」は standage.co.jp のログインが要る社内用で、お客様には開けない＝未公開）
     直し：今あるデータ（規制の表・関税〔V105PROG.duty の公的な税表〕・輸入時の税〔v56tariff〕・手続きの対応状況〔v54r〕・確かめの記録・AI 詳細調査・販売先国の分析）
           から、まとめ表（国×項目）と国別レポートを作る（V107CTY.regRows・regRow・report）。見せ方・印刷（PDF 保存）は rd。
   中古車のケニアの「税金合計が FOB の 2.01倍」
     確かめ：FOBとの比 ×2.01 は「関税込み概算（FOB＋税）÷FOB」で、税だけなら FOB の 1.01倍。計算の順（関税→物品税→VAT、IDF・RDL は課税価格に）は今の版どおり。
           KRA「Procedures for Motor Vehicle」（2026-12-01 確認）：輸入関税 25%・VAT 16%・IDF 3.5%・RDL 2%・ハイブリッド車の物品税 25%（外部充電できないもの）・8年未満。
           今の版の関税 35%（KRA の 2025年6月の発表）は KRA の手続きのページ（25%）と合わない → 「要確認」にして、25% のときの合計も1行で出す（V107CTY.taxLines）。
           物品税・VAT が何にかかるか（関税を含めるか）は法令の本文を確かめられず「一般的な計算・要確認」。 */
(function () {
  "use strict";
  const W = window;
  if (W.V107CTY && W.V107CTY.__logic) return;
  const pre = W.V107CTY;
  const V = (W.V107CTY = pre && typeof pre === "object" ? pre : {});
  V.__logic = 1;
  V.v = "22.07";
  if (pre === false) V.sw = false;
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  // opt：full（根拠・総評を全文）・top（推奨＝点の順）・sku（品番・国の初期値）・sum（まとめ表・国別レポート）・tax（税の内訳）・aiRule（AI への頼みに推奨の決まりを足す）
  V.opt = Object.assign({ full: true, top: true, sku: true, sum: true, tax: true, aiRule: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  V.lang = lang;
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M;
  const ten = () => { try { return (typeof TEN !== "undefined" && TEN) ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten; V.dd = dd;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const flat = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, "");
  V.flat = flat;

  /* ══════════════ 推奨＝総合点の上位3か国 ══════════════ */
  const tot = (r) => { const t = r && r.sc ? +r.sc.total : NaN; return isFinite(t) ? t : -1; };
  V.tot = tot;
  function banOf(c) { try { const f = fn("v83banHit"); const b = f ? f(c) : null; return b || null; } catch (e) { return null; } }
  // 輸入・登録できない国（中古車のハンドル位置・年式の決まりなど。今の版の v56tariffCond の「ng」）
  function blockOf(c) {
    try {
      const d = dd(); if (!d) return null;
      const catOf = fn("v56tariffCatOf"), cond = fn("v56tariffCond"), spec = fn("v56tariffCarSpec");
      if (!catOf || !cond || !spec || catOf(d) !== "car") return null;
      const reg = (d.regs || {})[c];
      const cd = (reg && reg.v56tariffCond) || cond(c, spec(d));
      if (cd && cd.lvl === "ng") return cd;
    } catch (e) { err("block", e); }
    return null;
  }
  V.banOf = banOf; V.blockOf = blockOf;
  // 点の順（総合点の高い順・同点は今の版の順位 r.rank → 表の順）
  function order(rec) {
    const idx = new Map(rec.map((r, i) => [r.c, i]));
    return rec.filter((r) => r && r.c).slice().sort((a, b) => (tot(b) - tot(a)) || ((a.rank || 99) - (b.rank || 99)) || (idx.get(a.c) - idx.get(b.c)));
  }
  V.order = order;
  V.scoreTop = function (s) {
    const rec = (s && Array.isArray(s.rec) ? s.rec : []).filter((r) => r && r.c);
    return order(rec).filter((r) => !banOf(r.c) && !blockOf(r.c)).slice(0, 3).map((r) => r.c);
  };
  // 推奨に入らない理由（点数は推奨の国より高いのに外したとき）
  V.outWhy = function (c) {
    const b = banOf(c); if (b) return M("開拓しない国（会社の方針）のため、推奨から外しています", "Excluded: on your company’s “do not pursue” list", "因属于公司方针“不开拓的国家”，未列入推荐", "Excluido: país que su empresa no trabaja");
    const k = blockOf(c); if (k) return M("この商品は、この国では登録・輸入できないため、推奨から外しています", "Excluded: this product cannot be registered/imported in this country", "该商品无法在该国登记/进口，未列入推荐", "Excluido: no se puede registrar/importar en este país");
    return "";
  };
  function fixTop(s) {
    if (!on("top") || !s || !Array.isArray(s.rec) || !s.rec.length) return;
    const st = V.scoreTop(s); if (!st.length) return;
    const cur = Array.isArray(s.top) ? s.top : [];
    if (cur.join("\u0001") === st.join("\u0001")) return;
    // 直す前の推奨を控える（AI の推奨・進出希望国の決まり）。表示で「AI の見立て」として1行に出す
    const by = s.ai ? "ai" : (s.v92rule ? "hope" : "score");
    if (!s.v107prev || s.v107prev.at !== (s.at || "") || s.v107prev.by !== by) s.v107prev = { top: cur.slice(0, 3), by, at: s.at || "" };
    s.top = st.slice();
    cnt("top");
  }
  V.fixTop = fixTop;
  function wrapStore() {
    const o = fn("ctyStore");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = function () { const s = o.apply(this, arguments); try { if (V.sw !== false) fixTop(s); } catch (e) { err("store", e); } return s; };
    g.__v107cty = 1;
    try { ctyStore = g; } catch (e) { W.ctyStore = g; } // eslint-disable-line no-global-assign
    return true;
  }
  V.wrapStore = wrapStore;

  /* ── AI への頼み：推奨の3か国（点の順）を伝え、その3か国の理由・総評を書いてもらう ── */
  let askTop = null;
  function ruleText(top) {
    return "\n=== 推奨の決まり（貿易クラウド・必ず守る） ===\n推奨の3か国は、総合点（score.total）の高い順の3か国「" + top.join("」「") + "」に決まっています（開拓しない国・輸入できない国は除いています）。\n" +
      "・top3 はこの3か国をこの順で返す。summary もこの3か国について書き、ほかの国を「推奨」と書かない。\n" +
      "・ほかの国の why には「推奨に入らない理由」（総合点が低い・データが無い・規制や関税の負担 など、上の事実から）を書く。「非推奨」という言葉は使わない。\n" +
      "・商品の特性から、点数の低い国にも可能性があるときは、その国の why の最後に1文で「（点数は低いが、〜の点で検討の余地あり）」と書く。";
  }
  function wrapAsk() {
    const o = fn("llmAsk");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = function (q) {
      try {
        if (askTop && askTop.length && on("aiRule") && typeof q === "string" && /の販売先国を、候補\d+か国から3か国に絞り込む/.test(q) && q.indexOf("=== 推奨の決まり（貿易クラウド") < 0) {
          const a = Array.prototype.slice.call(arguments); a[0] = q + ruleText(askTop); cnt("aiRule");
          return o.apply(this, a);
        }
      } catch (e) { err("ask", e); }
      return o.apply(this, arguments);
    };
    g.__v107cty = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign
    return true;
  }
  function wrapAI() {
    const o = fn("ctyAnalyzeAI");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = async function (rec) {
      let top = null;
      try { if (on("top") && on("aiRule") && Array.isArray(rec)) top = V.scoreTop({ rec }); } catch (e) { err("aiTop", e); }
      askTop = top;
      try {
        const r = await o.apply(this, arguments);
        try { if (r && top) { r.v107rule = top.slice(); r.v107ai = Array.isArray(r.top3) ? r.top3.slice() : []; } } catch (e) { err("aiMark", e); }
        return r;
      } finally { askTop = null; }
    };
    g.__v107cty = 1;
    try { ctyAnalyzeAI = g; } catch (e) { W.ctyAnalyzeAI = g; } // eslint-disable-line no-global-assign
    return true;
  }
  // 21.98 の「点数と推奨の決め方」：推奨は点の順（AI の判断ではない）と書く
  function wrapAiPart() {
    const X = W.V98CTY; if (!X || typeof X.aiPart !== "function") return false;
    if (X.aiPart.__v107cty) return true;
    const o = X.aiPart;
    const g = function (s) {
      const r = o.apply(this, arguments);
      try {
        if (r && on("top") && V.sw !== false) {
          const S = s || (fn("ctyStore") ? W.ctyStore() : null) || {};
          r.v107ai = r.by === "ai" && S.ai && Array.isArray(S.ai.top3) ? S.ai.top3.slice() : [];
          r.by = "local"; r.kept = null; r.top = (S.top || r.top || []).slice(0, 3);
        }
      } catch (e) { err("aiPart", e); }
      return r;
    };
    g.__v107cty = 1; X.aiPart = g;
    return true;
  }

  /* ══════════════ No.692 要約と詳細の関税の照らし合わせ（21.98）：「関税込みの価格が競合より35%高く」を関税率 35% と読まない ══════════════ */
  // 本物の AI（軸受・アメリカ）で、価格の差（35%）を関税率と読み「⚠ 要約 関税 35% ≠ 詳細 関税 12.5%」と出た（数字の食い違いでないのに警告）。
  // 関税の語のあとに、価格・値段・競合・高く／安く・差 などが数字より前にあるときは、関税率の言い方ではない＝照らし合わせから外す
  const PRICE_W = /(価格|値段|コスト|割高|割安|高く|安く|高い|安い|価格差|上回|下回|競合|総額|売値|仕入)/;
  function priceClaim(x) {
    try {
      const segs = String((x && x.src) || "").split(" … ").filter(Boolean);
      return segs.length > 0 && segs.every((sg) => { const pre = sg.replace(/\d+(?:\.\d+)?\s*%[\s\S]*$/, ""); return PRICE_W.test(pre); });
    } catch (e) { return false; }
  }
  V.priceClaim = priceClaim;
  function wrapAudit() {
    const X = W.V98CTY; if (!X || typeof X.auditAll !== "function") return false;
    if (X.auditAll.__v107cty) return true;
    const o = X.auditAll;
    const g = function () {
      const r = o.apply(this, arguments);
      try { if (V.sw !== false && on("full") && Array.isArray(r)) { const k = r.filter((x) => !(x && x.ok === false && priceClaim(x))); if (k.length !== r.length) cnt("auditPrice"); return k; } } catch (e) { err("audit", e); }
      return r;
    };
    g.__v107cty = 1; X.auditAll = g;
    const a0 = X.audit;
    const ga = function (s) { return g(s).filter((x) => x.ok === false); };
    ga.__v107cty = 1; X.audit = ga;
    try { if (W.V97CTY && W.V97CTY.audit === a0) W.V97CTY.audit = ga; else if (W.V97CTY && typeof W.V97CTY.audit === "function" && !W.V97CTY.audit.__v107cty) { const a1 = W.V97CTY.audit; const g1 = function () { const r = a1.apply(this, arguments); try { return Array.isArray(r) && V.sw !== false && on("full") ? r.filter((x) => !priceClaim(x)) : r; } catch (e) { return r; } }; g1.__v107cty = 1; W.V97CTY.audit = g1; } } catch (e) { err("audit97", e); }
    return true;
  }

  /* ══════════════ No.724 品番・国の選択欄の初期値を表示中の商品に ══════════════ */
  function skuOpts() {
    const d = dd(); if (!d || !Array.isArray(d.priceRows)) return [];
    return d.priceRows.map((r) => { const sub = String(r[1] || ""), add = sub && sub.charAt(0) !== "$" && sub !== "—"; return String(r[0]) + (add ? "（" + sub + "）" : ""); });
  }
  V.skuOpts = skuOpts;
  // 表示中の商品の品番の行（品番・品名に、行の品番が入っているもの。長い品番を先に）
  function skuWant() {
    const d = dd(), t = ten(); if (!d) return "";
    const opts = skuOpts(); if (!opts.length) return "";
    const keys = [d.sku, t && t.sku, d.item, t && t.item, d.itemEn].filter(Boolean).map((x) => String(x).toUpperCase());
    let best = "", bl = 0;
    (d.priceRows || []).forEach((r, i) => {
      const k = String(r[0] || "").trim().toUpperCase(); if (k.length < 3) return;
      if (keys.some((x) => x === k || x.indexOf(k) >= 0) && k.length > bl) { best = opts[i]; bl = k.length; }
    });
    return best;
  }
  V.skuWant = skuWant;
  function prodKey() { const d = dd(), t = ten(); let pid = ""; try { pid = typeof PID !== "undefined" ? String(PID) : ""; } catch (e) { pid = ""; } return pid + "|" + ((t && (t.uid || t.id)) || "") + "|" + ((d && (d.sku || d.item)) || ""); } // eslint-disable-line no-undef
  V.prodKey = prodKey;
  function chosenCty() { try { const s = fn("ctyChosen"); const c = s ? s() : []; return Array.isArray(c) ? c : []; } catch (e) { return []; } }
  V.chosenCty = chosenCty;
  let regKey = null;
  function fixRegSel() {
    if (!on("sku")) return;
    try {
      const k = prodKey();
      const opts = skuOpts(), want = skuWant();
      let I = ""; try { I = typeof opsRegI !== "undefined" ? opsRegI : ""; } catch (e) { I = ""; } // eslint-disable-line no-undef
      // 送り先の国（opsRegC）は、21.68 の vOpsReg の包み（V68REG：商品ごとに選んだ国を覚え、無ければ確定・進出希望国の先頭）がそろえるので触らない
      const pick = V.skuPick || (V.skuPick = {});
      if (k !== regKey) {
        regKey = k;
        const p = pick[k];
        if (p && opts.indexOf(p) >= 0) { if (I !== p) opsRegI = p; } // eslint-disable-line no-undef
        else if (want && I !== want) { opsRegI = want; cnt("sku"); } // eslint-disable-line no-undef
        else if (!want && I && opts.indexOf(I) < 0) opsRegI = ""; // eslint-disable-line no-undef
      } else if (want && (!I || opts.indexOf(I) < 0)) { opsRegI = want; cnt("sku"); } // eslint-disable-line no-undef
    } catch (e) { err("regSel", e); }
  }
  V.fixRegSel = fixRegSel;
  // 利用者が品番を選んだら、その商品の間は覚えておく（ほかの画面から戻っても同じ品番）
  try {
    document.addEventListener("change", (e) => {
      try { const t = e.target; if (t && t.id === "rI" && on("sku")) { (V.skuPick || (V.skuPick = {}))[prodKey()] = String(t.value || ""); } } catch (x) { err("skuPick", x); }
    }, true);
  } catch (e) { err("skuPickOn", e); }
  function wrapOpsReg() {
    const o = fn("vOpsReg");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = function () { try { if (V.sw !== false) fixRegSel(); } catch (e) { err("vOpsReg", e); } return o.apply(this, arguments); };
    g.__v107cty = 1;
    try { vOpsReg = g; } catch (e) { W.vOpsReg = g; } // eslint-disable-line no-global-assign
    return true;
  }

  // 同じ作り：AIバイヤー開拓の「国」（#v71obC・V71OB.f.cty）が商品をまたいで前の商品の国のまま → 22.07 buy の層が条件を商品ごとに持つ形で直す（ここでは触らない・/L-all で確かめた）

  /* ══════════════ No.692（STEP05）AIバイヤー開拓の「合う理由・根拠」を全文で控える ══════════════ */
  // 原因：v71obBuild が AI の答えを控えるとき、理由を 140字・根拠を 60字・注意を 80字で切っていた（「…」も無い）。22.05 は見せ方だけを直したので、控えの文が短いまま。
  // 直し：v71obJson の答え（会社ごとの全文）を覚え、v71obBuild が終わったら、同じ会社の行の理由・根拠・注意を全文（600字まで）に戻す。
  let obFull = null;
  function wrapObJson() {
    const o = fn("v71obJson");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = function () {
      const j = o.apply(this, arguments);
      try { if (on("full") && j && Array.isArray(j.leads)) { obFull = {}; j.leads.forEach((x) => { const n = String((x && x.name) || "").slice(0, 90); if (n) obFull[n] = { why: String(x.why || ""), basis: String(x.basis || ""), note: String(x.note || "") }; }); } } catch (e) { err("obJson", e); }
      return j;
    };
    g.__v107cty = 1;
    try { v71obJson = g; } catch (e) { W.v71obJson = g; } // eslint-disable-line no-global-assign
    return true;
  }
  function wrapObBuild() {
    const o = fn("v71obBuild");
    if (!o) return false;
    if (o.__v107cty) return true;
    const g = async function () {
      const t0 = Date.now(); obFull = null;
      const r = await o.apply(this, arguments);
      try {
        if (on("full") && obFull) {
          let n = 0;
          const all = []; try { (typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []).forEach((t) => all.push(t)); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
          const t1 = ten(); if (t1 && all.indexOf(t1) < 0) all.push(t1);
          all.forEach((t) => ((t && t.v71ob && Array.isArray(t.v71ob.runs)) ? t.v71ob.runs : []).forEach((run) => {
            if (!run || !(+run.at >= t0 - 1000) || !Array.isArray(run.leads)) return;
            run.leads.forEach((l) => {
              const F = l && obFull[String(l.name || "")]; if (!F) return;
              ["why", "basis", "note"].forEach((k) => { const full = F[k].slice(0, 600), cur = String(l[k] || ""); if (full.length > cur.length && full.indexOf(cur) === 0) { l[k] = full; n++; } });
            });
          }));
          if (n) { cnt("obFull"); V.n.obFullN = (V.n.obFullN || 0) + n; try { if (fn("saveTen")) W.saveTen(); if (fn("v71obPaint")) W.v71obPaint(); } catch (e) { /* 無視 */ } }
        }
      } catch (e) { err("obBuild", e); }
      obFull = null;
      return r;
    };
    g.__v107cty = 1;
    try { v71obBuild = g; } catch (e) { W.v71obBuild = g; } // eslint-disable-line no-global-assign
    return true;
  }

  /* ══════════════ 規制のまとめ表・国別レポートのデータ ══════════════ */
  const hs6 = (h) => String(h || "").replace(/\D/g, "").slice(0, 6);
  const hsF = (h) => { const x = hs6(h); return x.length >= 6 ? x.slice(0, 4) + "." + x.slice(4, 6) : (String(h || "") || "—"); };
  V.hsF = hsF;
  function regOf(c) {
    try { const f = fn("v5322RegOf"); const r = f ? f(c) : null; if (r) return r; } catch (e) { err("regOf", e); }
    const d = dd(); return d && d.regs ? d.regs[c] || null : null;
  }
  V.regOf = regOf;
  // 表に並べる国：確定した販売先国 → 進出希望国（規制の表の国）→ 規制の画面で選んでいる国
  V.regCountries = function () {
    const out = [];
    const add = (c) => { c = String(c || "").trim(); if (c && out.indexOf(c) < 0) out.push(c); };
    chosenCty().forEach(add);
    const d = dd(); Object.keys((d && d.regs) || {}).forEach(add);
    try { if (typeof opsRegC !== "undefined" && opsRegC && regOf(opsRegC)) add(opsRegC); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
    return out.slice(0, 12);
  };
  function textOf(html) { try { const doc = new DOMParser().parseFromString("<div>" + String(html || "") + "</div>", "text/html"); return (doc.body.textContent || "").replace(/\n{3,}/g, "\n\n").trim(); } catch (e) { return ""; } }
  V.regRow = function (c) {
    const d = dd() || {}, t = ten() || {};
    const r = regOf(c);
    const o = { c, hs: hsF(d.hs || t.hs), item: String(d.item || t.item || ""), known: !!r, chosen: chosenCty().indexOf(c) >= 0, duty: "", dutySrc: "", dutyUrl: "", dutyCode: "", dutyNote: "", dutyTpl: false, taxes: [], taxUnk: [], taxNotes: [], base: "", lead: "", req: [], docs: [], warn: "", ban: [], chk: null, ai: null, cty: null };
    try {
      const P = W.V105PROG;
      const x = P && typeof P.duty === "function" ? P.duty(c, d.hs || t.hs) : null;
      if (x && x.r) { o.duty = String(x.r); o.dutySrc = String(x.src || ""); o.dutyUrl = String(x.u || ""); o.dutyCode = String(x.code || ""); o.dutyNote = String(x.note || ""); }
      else if (r && r.duty) { o.duty = String(r.duty); o.dutyTpl = true; }
      if (!o.duty) o.duty = M("要確認", "To be confirmed", "需确认", "Por confirmar");
    } catch (e) { err("duty", e); }
    try {
      const taxOf = fn("v56tariffTaxOf"), catOf = fn("v56tariffCatOf"), spec = fn("v56tariffCarSpec");
      if (taxOf && r) {
        const cat = catOf ? catOf(d) : ""; const sp = cat === "car" && spec ? spec(d) : {};
        const T = taxOf(c, r, cat, sp);
        o.taxes = (T.items || []).map((it) => ({ k: it.k, nm: it.nm, rate: it.rate, on: it.on, ref: !!it.ref }));
        o.taxUnk = (T.unk || []).slice(); o.taxNotes = (T.notes || []).slice();
        o.base = T.base === "FOB" ? M("運賃・保険を含めない取引価格（FOB に近い）", "Transaction value without freight/insurance (≈FOB)") : (T.baseOk ? M("CIF（商品代＋運賃＋保険）", "CIF (goods + freight + insurance)") : M("CIF（要確認）", "CIF (to be confirmed)"));
        o.T = T;
      }
    } catch (e) { err("tax", e); }
    try { const f = fn("v54ctyLead"); o.lead = r ? String(f ? f(r.lead) : (r.lead || "")) : ""; } catch (e) { o.lead = r ? String(r.lead || "") : ""; }
    try {
      const st = fn("v54rStatus") ? W.v54rStatus(c) : null;
      if (st) { o.req = (st.req || []).map((x) => ({ nm: String(x), done: (st.done || []).indexOf(x) >= 0 })); o.docs = (st.docs || []).map(String); o.ban = ((st.ban && st.ban.ban) || []).map((b) => b.nm).concat(((st.ban && st.ban.check) || []).map((b) => b.nm + M("（要確認）", " (check)"))); }
      else if (r) o.docs = (r.docs || []).map(String);
    } catch (e) { err("status", e); }
    try { o.warn = r && r.warn ? String(r.warn) : ""; } catch (e) { /* 無視 */ }
    try { const S = t.v100reg && t.v100reg[c]; o.chk = S && S.tbl ? String(S.tbl) : null; } catch (e) { o.chk = null; }
    try { const R = t.regsAI && t.regsAI[c]; if (R && R.h) o.ai = { ts: String(R.ts || ""), txt: textOf(R.h).slice(0, 6000) }; } catch (e) { o.ai = null; }
    try {
      const s = fn("ctyStore") ? W.ctyStore() : null;
      const rr = s && Array.isArray(s.rec) ? s.rec.find((x) => x && x.c === c) : null;
      if (rr) { const top = (s.top || []); o.cty = { total: tot(rr), rank: order(s.rec).findIndex((x) => x.c === c) + 1, n: s.rec.length, top: top.indexOf(c) >= 0, why: String(rr.why || ""), risk: String(rr.risk || ""), next: String(rr.next || ""), at: String(s.at || "") }; }
    } catch (e) { err("cty", e); }
    return o;
  };
  V.regRows = function (list) { return (list || V.regCountries()).map((c) => { try { return V.regRow(c); } catch (e) { err("row", e); return { c, duty: "—", taxes: [], req: [], docs: [] }; } }); };

  /* ══════════════ 輸入時の税の内訳（1行ずつ・計算の順） ══════════════ */
  // 確かめた出どころ（2026-12-01）：KRA「Procedures for Motor Vehicle」（輸入関税 25%・VAT 16%・IDF 3.5%・RDL 2%・ハイブリッド車の物品税 25%・8年未満）
  V.KE_SRC = { ja: "KRA「Procedures for Motor Vehicle」（2026-12-01 確認）", en: "KRA “Procedures for Motor Vehicle” (checked 2026-12-01)", u: "https://www.kra.go.ke/individual/importing/learn-about-importation/procedures-for-motor-vehicle" };
  const onTxt = (on) => on === "cv" ? M("課税価格に", "on the customs value", "按完税价格", "sobre el valor en aduana") : on === "cvd" ? M("課税価格＋関税に", "on customs value + duty", "按完税价格＋关税", "sobre valor + arancel") : M("課税価格＋関税＋物品税に", "on customs value + duty + excise", "按完税价格＋关税＋消费税", "sobre valor + arancel + impuesto especial");
  V.onTxt = onTxt;
  // T：v56tariffTaxOf の結果・fob：FOB（1単位）・fi：運賃保険（null＝未入力）。返り値：{ lines:[{nm, rate, on, amt, note}], cv, tax, landed, xTax, xLand, alt }
  V.taxLines = function (T, fob, fi, c) {
    if (!T || !(fob > 0)) return null;
    const calc = fn("v56tariffCalc");
    const K = calc ? calc(T, fob, fi) : null;
    if (!K) return null;
    const ke = /^(ケニア|Kenya)$/i.test(String(c || T.c || ""));
    const lines = K.lines.map((l) => {
      let note = "";
      if (ke && l.k === "duty" && +l.rate === 35) note = M("要確認：KRA の手続きのページは 25%（今の版は KRA の 2025年6月の発表の 35%）", "To confirm: KRA’s procedures page says 25% (this app uses 35% from KRA’s June 2025 notice)");
      else if (ke && l.k === "exc") note = M("ハイブリッド車（外部充電なし）は 25%（KRA）。関税を含めた値にかけるかは要確認", "Hybrid (non plug-in) 25% (KRA); whether it applies on value + duty is to be confirmed");
      else if (l.ref) note = M("参考値・要確認", "reference value, to be confirmed");
      return { k: l.k, nm: l.nm, rate: l.rate, on: l.on, amt: l.amt, note };
    });
    const o = { lines, cv: K.cv, tax: K.tax, landed: K.landed, fi: K.fi, fiKnown: K.fiKnown, lower: K.lower, xTax: K.tax / fob, xLand: K.landed / fob, alt: null, ke };
    // ケニアで関税が 35% のとき：25% なら合計いくらかを1行で
    if (ke && lines.some((l) => l.k === "duty" && +l.rate === 35) && calc) {
      const T2 = Object.assign({}, T, { items: (T.items || []).map((it) => (it.k === "duty" ? Object.assign({}, it, { rate: 25 }) : it)) });
      const K2 = calc(T2, fob, fi);
      if (K2) o.alt = { duty: 25, tax: K2.tax, landed: K2.landed, xTax: K2.tax / fob, xLand: K2.landed / fob };
    }
    return o;
  };

  /* ══════════════ 包む（読み込みの順の都合で、まだ無い関数は少し待つ） ══════════════ */
  function wrapAll() {
    let ok = true;
    [wrapStore, wrapAsk, wrapAI, wrapOpsReg, wrapAiPart, wrapAudit, wrapObJson, wrapObBuild].forEach((f) => { try { if (!f()) ok = false; } catch (e) { err("wrap " + f.name, e); ok = false; } });
    return ok;
  }
  V.wrapAll = wrapAll;
  if (!wrapAll()) { let k = 0; const t = setInterval(() => { if (wrapAll() || ++k > 60) clearInterval(t); }, 250); }
})();
