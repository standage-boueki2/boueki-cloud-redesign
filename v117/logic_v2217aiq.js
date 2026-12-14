/* ═══ 22.17 aiq（AI の答えの前提＝頼みを作る所）第26回 UAT：No.768・771・774・777・見積の混ざり ═══
   土台・前の層は書き換えず、前の関数を控えてから包む。最上位 window.V117AIQ。印 __v117aiq。
   ・No.768 質問に国があれば、その国で前提を作り直す（数量・単価は案件のまま／送料・関税・規制はその国）。
       原因：①土台の「【この案件の確定内容（回答の前提にすること）】」（shipModsCtx）が、質問の国に関係なく案件の国を前提と書く
             ②22.16 aiq の【数の前提】と答えの頭の「前提：」が、案件の国と案件の国の運賃で作られる
             ③国名の見分け（22.13 ai の V92AI_CTY）にタンザニアなどが無い ④shipDest が質問の後ろに足した案件の文から港を拾う・国名を港に読み替えない
       直し：質問の国（ほかの国の辞書も合わせて）を見分け、頼みの案件の見出しを「参考（別の国）」に書き換え、【この質問の前提】を足す。
             22.16 aiq の数の前提（V116AIQ.opt.num）は外し、答えの数の突き合わせ（V116AIQ.fixNums）はこの層の前提で呼ぶ。
             国が複数のときは国ごとに前提（3か国まで）。EU（欧州・ヨーロッパ）は関税が共通なので代表＝ドイツ（ハンブルク）で計算し、VAT は国ごとと書く。
   ・No.771 進出希望国：頼みの商品の節（ppContext）は D.targets を読むが、登録は TEN.targets と販売先国の確定（ctyChosen）にある → その2つを読む。
   ・No.774 試算の単価：benchRows（規制の課税価格の試算・頼みの「輸入時の税の概算」の元）が価格表のいちばん安い数を使う →
       案件があれば案件の単価、無ければ価格表の帯から数量（MOQ）に合う単価（いちばん外で包む）。
   ・No.777 港：前提の仕出港は登録の仕出港（D.pol・無ければ案件の条件）。登録レートがその港発で無いときは「〇〇港発（別の港・参考）」と書く。
       中古車は LCL（1m³）にしない（RoRo か 40ft コンテナ）。shipRateAsk の「概算例（LCL 1m³の場合）」も中古車では出さない。
   ・見積の混ざり：fwdqReq が今の案件の依頼が無いと FWDB.reqs[0]（ほかの会社・ほかの商品）を使う／fwdCaseReqs が案件番号だけで会社を見ない → 今の会社・今の商品に絞る。
   ・12/14 追加（まとめ役）：②頼みの「=== 社内・物流レートDB ===」の節（土台はレート表の先頭15行・「該当レーン」は仕向港の最初のレート＝別の港）を、
       登録の仕出港発を先頭に・別の港発は「参考：〇〇港発」の札つきに作り直す（opt.rblk）。③ログインの直後でレートが届く前（22.10 spd が 0.8秒しか待たない）に
       頼みを作るときは、前提のレーンが無いときだけ届く（fwdMerge）まで最大3秒待つ（opt.rwait・届いたらすぐ・タイマーは待つときの1本だけ）。
   ・12/14 追加（まとめ役・aiw の知らせ）：新しい端末の最初の質問で、21.66 の v66kbSearch が kb_stats（知識カードの数）を最大15秒待ってから kb_search する
       （ログインの直後は、21.66 の先読み〔syncStart の後 1.5秒〕と質問の時の読みが2本並んで出る）→ kb_stats は同時に1本だけ（出ている間は同じ答えを使う）・
       ログインの後、手が空いた時（requestIdleCallback）に先に読む・質問の時（force でない呼び出し）は最大2秒だけ待ち、届かなければ一次情報なしで頼みを作る（opt.kbw）。
       一次情報の選び方（22.17 src の V117SRC・kb_search）には触らない。
   切り替え：V117AIQ.sw = false で 22.16.2 と同じ（V116AIQ.opt.num を元に戻し、包みは素通し）。V117AIQ.opt.<qc|tg|up|pol|car|mix|dest|rblk|rwait|kbw> = false で1つずつ。
   見張りのタイマー・常時の MutationObserver は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v117aiq) return;
  W.__v117aiq = 1;
  let sw = true;
  const V = (W.V117AIQ = {
    v: "22.17 aiq",
    opt: { qc: true, tg: true, up: true, pol: true, car: true, mix: true, dest: true, rblk: true, rwait: true, kbw: true },
    err: null, errs: [],
    n: { ask: 0, askQc: 0, lbl: 0, dest: 0, tgt: 0, post: 0, pre: 0, bench: 0, mixReq: 0, mixCase: 0, carRate: 0, sd: 0, srAi: 0, srFix: 0, hd: 0, rblk: 0, hit: 0, wait: 0, waitHit: 0, waitOut: 0, merge: 0 },
    cur: null, last: null
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  const on = (k) => sw && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } try { if (typeof I18N !== "undefined" && I18N.lang) return I18N.lang; } catch (e) { /* 無い版 */ } return "ja"; } // eslint-disable-line no-undef
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  // CSP に unsafe-eval が無い（new Function・eval は使わない）＝トップレベルの const は下のように名前で直接読む
  const D0 = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const TEN0 = () => { try { return (typeof TEN !== "undefined" && TEN) ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const FWDB0 = () => { try { return (typeof FWDB !== "undefined" && FWDB) ? FWDB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const PODS = () => { try { return (typeof FWD_POD !== "undefined" && FWD_POD) ? FWD_POD : {}; } catch (e) { return {}; } }; // eslint-disable-line no-undef
  V.M = M; V.E = E;

  /* ════════════ 国の辞書（質問の国を見分ける） ════════════ */
  const EU_RE = /(^|[^A-Za-z])(EU|Europe)(?![A-Za-z])|欧州|ヨーロッパ|欧盟/;
  const EU_REP = "ドイツ";
  const EU_MEM = new Set(["ドイツ", "フランス", "イタリア", "スペイン", "オランダ", "ベルギー", "オーストリア", "ポーランド", "スウェーデン", "デンマーク", "フィンランド", "アイルランド", "ポルトガル", "ギリシャ", "チェコ", "ハンガリー", "ルーマニア"]);
  const EXTRA = [["タンザニア", ["タンザニア", "Tanzania"]], ["モンゴル", ["モンゴル", "Mongolia"]], ["エジプト", ["エジプト", "Egypt"]], ["南アフリカ", ["南アフリカ", "South Africa"]],
    ["ガーナ", ["ガーナ", "Ghana"]], ["エチオピア", ["エチオピア", "Ethiopia"]], ["モロッコ", ["モロッコ", "Morocco"]], ["ウガンダ", ["ウガンダ", "Uganda"]], ["ルワンダ", ["ルワンダ", "Rwanda"]],
    ["ロシア", ["ロシア", "Russia"]], ["カンボジア", ["カンボジア", "Cambodia"]], ["ミャンマー", ["ミャンマー", "Myanmar"]], ["ラオス", ["ラオス", "Laos"]], ["バングラデシュ", ["バングラデシュ", "Bangladesh"]],
    ["パキスタン", ["パキスタン", "Pakistan"]], ["スリランカ", ["スリランカ", "Sri Lanka"]], ["ネパール", ["ネパール", "Nepal"]], ["マカオ", ["マカオ", "Macau", "Macao"]], ["ブルネイ", ["ブルネイ", "Brunei"]],
    ["チリ", ["チリ", "Chile"]], ["ペルー", ["ペルー", "Peru"]], ["コロンビア", ["コロンビア", "Colombia"]], ["アルゼンチン", ["アルゼンチン", "Argentina"]], ["イスラエル", ["イスラエル", "Israel"]],
    ["クウェート", ["クウェート", "Kuwait"]], ["オマーン", ["オマーン", "Oman"]], ["バーレーン", ["バーレーン", "Bahrain"]], ["ヨルダン", ["ヨルダン", "Jordan"]], ["ベルギー", ["ベルギー", "Belgium"]],
    ["スイス", ["スイス", "Switzerland"]], ["スウェーデン", ["スウェーデン", "Sweden"]], ["ポーランド", ["ポーランド", "Poland"]], ["デンマーク", ["デンマーク", "Denmark"]], ["ノルウェー", ["ノルウェー", "Norway"]],
    ["フィンランド", ["フィンランド", "Finland"]], ["オーストリア", ["オーストリア", "Austria"]], ["アイルランド", ["アイルランド", "Ireland"]], ["ポルトガル", ["ポルトガル", "Portugal"]], ["ギリシャ", ["ギリシャ", "Greece"]],
    ["グアム", ["グアム", "Guam"]], ["ハワイ", ["ハワイ", "Hawaii"]]];
  let DICT = null;
  function dict() {
    if (DICT) return DICT;
    const m = new Map();
    const add = (c, nm) => { c = String(c || "").trim(); nm = String(nm || "").trim(); if (!c || !nm || c === "日本" || nm === "日本" || nm === "Japan") return; if (!m.has(c)) m.set(c, new Set([c])); m.get(c).add(nm); };
    try { if (typeof V92AI_CTY !== "undefined") V92AI_CTY.forEach(([c, nms]) => { if (c !== "EU") nms.forEach((n) => add(c, n)); }); } catch (e) { err("d1", e); } // eslint-disable-line no-undef
    try { if (typeof CTY_L !== "undefined") Object.keys(CTY_L).forEach((c) => { add(c, c); (CTY_L[c] || []).forEach((n, i) => { if (i <= 3 && !/^(UK|USA|EE\. UU\.|EAU)$/.test(n)) add(c, n); }); }); } catch (e) { err("d2", e); } // eslint-disable-line no-undef
    try { if (typeof V16_CTRY !== "undefined" && Array.isArray(V16_CTRY)) V16_CTRY.forEach((c) => add(c, c)); } catch (e) { err("d3", e); } // eslint-disable-line no-undef
    try { Object.keys(PODS()).forEach((c) => add(c, c)); } catch (e) { err("d4", e); }
    EXTRA.forEach(([c, nms]) => nms.forEach((n) => add(c, n)));
    add("アメリカ", "米国"); add("イギリス", "英国"); add("UAE", "アラブ首長国連邦"); add("UAE", "ドバイ"); add("サウジアラビア", "サウジ");
    DICT = [...m.entries()].map(([c, s]) => [c, [...s]]);
    return DICT;
  }
  function hit(s, nm) {
    if (/^[A-Za-z .]+$/.test(nm)) return new RegExp("(^|[^A-Za-z])" + nm.replace(/[.]/g, "\\.") + "(?![A-Za-z])").test(s);
    if (nm === "インド") return /インド(?!ネシア|洋)/.test(s);
    if (nm === "タイ") return /タイ(?![ァ-ヶー])/.test(s);
    if (nm === "中国") return /中国(?!語|地方)/.test(s);
    if (nm === "チリ") return /チリ(?![ァ-ヶー])/.test(s) && !/チリソース|チリパウダー/.test(s);
    if (nm === "ギリシャ" || nm === "ペルー") return s.indexOf(nm) >= 0;
    return s.indexOf(nm) >= 0;
  }
  function at(s, nm) { if (/^[A-Za-z .]+$/.test(nm)) { const m = s.match(new RegExp("(^|[^A-Za-z])" + nm.replace(/[.]/g, "\\.") + "(?![A-Za-z])")); return m ? m.index + m[1].length : -1; } return s.indexOf(nm); }
  // 質問の文（後ろに足した案件・レートの文は除く）
  function rawQ(q) { const s = String(q || ""); const k = s.search(/\n\n(【|===|##)/); return (k >= 0 ? s.slice(0, k) : s).slice(0, 600); }
  // 質問の国（出てきた順・3か国まで）。EU は { c:"EU", rep:"ドイツ" }
  function qCtys(q) {
    const s = rawQ(q);
    const out = [];
    try {
      dict().forEach(([c, nms]) => { let p = -1; nms.forEach((nm) => { if (hit(s, nm)) { const i = at(s, nm); if (i >= 0 && (p < 0 || i < p)) p = i; } }); if (p >= 0) out.push({ c, rep: c, i: p }); });
      const eu = s.match(EU_RE);
      if (eu && !out.some((x) => EU_MEM.has(x.c))) out.push({ c: "EU", rep: EU_REP, i: eu.index, eu: 1 });
      // 「日本から」「日本の」は除く（辞書に日本は入れていない）。都市名と国名の重なり（ドバイ＝UAE）は1つに
    } catch (e) { err("qc", e); }
    const seen = new Set();
    return out.sort((a, b) => a.i - b.i).filter((x) => (seen.has(x.c) ? false : (seen.add(x.c), true))).slice(0, 3);
  }
  V.qCtys = qCtys; V.rawQ = rawQ; V.dict = dict;

  /* ════════════ 数・お金 ════════════ */
  const num = (s) => { const m = String(s == null ? "" : s).replace(/[,，]/g, "").match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const symOf = (s) => (/US\$|USD|\$/.test(String(s)) ? "US$" : /¥|円|JPY/.test(String(s)) ? "¥" : /€|EUR/.test(String(s)) ? "€" : "US$");
  function money(sym, n) { if (n == null || !isFinite(n)) return "—"; return sym === "¥" ? "¥" + Math.round(n).toLocaleString("en-US") : sym + (+n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  const yen = (n) => "¥" + Math.round(n).toLocaleString("en-US");
  const UNITS = "本|個|袋|箱|ケース|台|脚|枚|缶|瓶|パック|カートン|セット|着|足|点|kg|pcs|units?|bottles?|pieces?|cases?|sets?|cars?";
  // 質問の数量（例「500本なら」）。年・日・%・金額は除く
  function qQty(q) {
    const s = rawQ(q);
    const re = new RegExp("(?<![A-Za-z0-9.$¥￥€,])(\\d{1,3}(?:,\\d{3})+|\\d+)\\s*(" + UNITS + ")(?![A-Za-z])", "gi");
    let m;
    while ((m = re.exec(s))) {
      const n = num(m[1]);
      if (n > 0 && n < 1e7) return { n, u: m[2] };
    }
    return null;
  }
  V.qQty = qQty;

  /* ════════════ 案件・登録 ════════════ */
  function deal() {
    const d = D0();
    const S = d && d.ship;
    if (!S || !S.unitPrice) return null;
    const m = String(S.qty || "").match(/(\d{1,3}(?:,\d{3})+|\d+)\s*([^\d\s（(・,、/／]{1,4})/);
    const pm = String(S.term || "").match(/(?:FOB|FCA|EXW|FAS|CIF|CFR|CPT|CIP|DAP|DDP)\s*([^\s／/]+)/);
    return { no: String(S.no || ""), cty: String(S.country || ""), n: m ? num(m[1]) : null, u: m ? m[2] : "", up: num(S.unitPrice), sym: symOf(S.unitPrice), upTxt: String(S.unitPrice || ""), term: String(S.term || ""), pol: String(S.pol || (pm ? pm[1] : "") || ""), fict: /想定|見本|\[見本\]/.test(String(S.qty || "") + String(S.buyer || "")) };
  }
  V.deal = deal;
  // 登録の仕出港（D.pol の最初の港。無ければ案件の条件の港）
  function polReg() {
    const d = D0() || {};
    const L = String(d.pol || "").split(/[／/、,・\s]+/).map((x) => x.trim()).filter(Boolean);
    const sea = L.find((x) => /港$/.test(x) && !/空港$/.test(x)) || L[0] || "";
    if (sea) return sea;
    const dl = deal();
    return (dl && dl.pol) || "";
  }
  V.polReg = polReg;
  function isCar() {
    const d = D0() || {};
    try { const f = G("v56tariffIsCar"); if (f) return !!f(d); } catch (e) { /* 次へ */ }
    return d.catKey === "car" || /中古車|乗用車|自動車|車両/.test(String(d.cat || ""));
  }
  V.isCar = isCar;
  // 進出希望国（会社の登録 TEN.targets・販売先国の確定・商品の targets）
  function targetsNow() {
    const out = [];
    const add = (c) => { c = String(c || "").trim(); if (c && out.indexOf(c) < 0) out.push(c); };
    try { const t = TEN0(); if (t && Array.isArray(t.targets)) t.targets.forEach(add); } catch (e) { err("tg1", e); }
    try { const f = G("ctyChosen"); if (f) (f() || []).forEach(add); } catch (e) { err("tg2", e); }
    try { const d = D0(); if (d && Array.isArray(d.targets)) d.targets.forEach(add); } catch (e) { err("tg3", e); }
    return out;
  }
  V.targetsNow = targetsNow;

  /* ════════════ 単価（案件 → 価格表の帯） ════════════ */
  const BAND = /([\d,]+)\s*[^\d〜~\-–]{0,3}\s*[〜~\-–]\s*([\d,]+)|[〜~]\s*([\d,]+)|([\d,]+)\s*[^\d\s〜~]{0,3}\s*(?:以上|[〜~]\s*$|[〜~](?![\d]))/;
  function band(label) {
    const s = String(label || "").trim();
    if (!s || /km|cc|年式|g$|mL$|ml$/i.test(s)) return null;
    const m = s.match(BAND);
    if (!m) return null;
    if (m[1] && m[2]) return { lo: num(m[1]), hi: num(m[2]) };
    if (m[3]) return { lo: 0, hi: num(m[3]) };
    if (m[4]) return { lo: num(m[4]), hi: Infinity };
    return null;
  }
  const MONEY1 = /^(US\$|USD\s?|\$|¥|￥|€)\s?[\d,]+(?:\.\d+)?$/;
  // この商品の行（価格表の列が数量の帯の形）
  function skuRow(d) {
    const rows = (d.priceRows || []).filter(Array.isArray);
    if (rows.length <= 1) return rows[0] || null;
    try { const f = G("v79pSkuIdx"); const S = f ? f(d) : null; if (S && Array.isArray(S.idx) && S.idx.length) return d.priceRows[S.idx[0]] || null; } catch (e) { err("sku", e); }
    const k = String(d.sku || "").split(" ")[0];
    return (k && rows.find((r) => String(r[0] || "").indexOf(k) >= 0)) || null;
  }
  // 数量 n に合う価格表の単価。{ up, sym, label } か null
  function tierUp(n) {
    const d = D0();
    if (!d || !n) return null;
    const cols = (d.priceCols || []).map(String), rows = (d.priceRows || []).filter(Array.isArray);
    try {
      // 形1：行が数量の帯（「〜499本」「500〜1,999本」「2,000本〜」）
      const rb = rows.map((r) => ({ r, b: band(r[0]) })).filter((x) => x.b);
      if (rb.length >= 2) {
        const pi = cols.findIndex((c, i) => i > 0 && /単価|価格|price/i.test(c));
        const cell = (r) => (pi > 0 && MONEY1.test(String(r[pi] || "").trim()) ? String(r[pi]).trim() : (r.slice(1).map((x) => String(x || "").trim()).find((x) => MONEY1.test(x)) || ""));
        const x = rb.find((y) => n >= y.b.lo && n <= y.b.hi) || (n < rb[0].b.lo ? rb[0] : null);
        if (x && cell(x.r)) return { up: num(cell(x.r)), sym: symOf(cell(x.r)), label: String(x.r[0]) };
      }
      // 形2：列が数量の帯（tierFor）
      const cb = cols.map((c, i) => (i > 0 && band(c) ? i : -1)).filter((i) => i > 0);
      const row = skuRow(d);
      if (cb.length >= 2 && row) {
        const tf = G("tierFor");
        const t = tf ? tf(row, cols, n) : null;
        if (t && MONEY1.test(String(t.v || "").trim())) return { up: num(t.v), sym: symOf(t.v), label: String(t.label || "") };
      }
    } catch (e) { err("tier", e); }
    return null;
  }
  V.tierUp = tierUp;
  // 前提の数量・単価。qn＝質問の数量（無ければ null）
  function basis(qn) {
    const d = D0() || {};
    const dl = deal();
    if (dl && dl.up > 0 && (!qn || (dl.n && qn.n === dl.n))) return { n: dl.n, u: dl.u || (qn && qn.u) || "", up: dl.up, sym: dl.sym, src: "deal", no: dl.no, fict: dl.fict };
    if (qn) { const t = tierUp(qn.n); if (t) return { n: qn.n, u: qn.u, up: t.up, sym: t.sym, src: "tier", label: t.label }; if (dl && dl.up > 0) return { n: qn.n, u: qn.u, up: dl.up, sym: dl.sym, src: "deal-up", no: dl.no }; return { n: qn.n, u: qn.u, up: null, sym: "", src: "q" }; }
    const mq = String(d.moq || "").match(/(\d{1,3}(?:,\d{3})+|\d+)\s*([^\d\s（(・,、/／]{0,4})/);
    if (mq) { const n = num(mq[1]); const t = tierUp(n); if (t) return { n, u: mq[2] || "", up: t.up, sym: t.sym, src: "moq", label: t.label }; }
    return null;
  }
  V.basis = basis;

  /* ════════════ 港・運賃（登録の仕出港・中古車） ════════════ */
  const DIM = /(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)/;
  function cbmOf(n) {
    // 外装（カートン）の容積×箱の数（22.16 aiq の carton と同じ読み方）。分からなければ null
    try {
      const d = D0() || {};
      const S = d.ship || {};
      const vol = (t) => { const m = String(t || "").match(DIM); return m ? (+m[1]) * (+m[2]) * (+m[3]) / 1e9 : null; };
      const cg = String(S.cargo || "");
      const cm = cg.match(/(\d+)\s*(カートン|箱|ケース)/);
      const dl = deal();
      if (cm && vol(cg) && (!n || !dl || n === dl.n)) return Math.round(+cm[1] * vol(cg) * 100) / 100;
      const cols = (d.dimCols || []).map(String), rows = (d.dimRows || []).filter(Array.isArray);
      const r2 = rows.find((r) => /外装|カートン|ケース/.test(String(r[0])) && r.some((x) => DIM.test(String(x))));
      if (r2) { const m3 = vol(r2.find((x) => DIM.test(String(x)))); const pm = String(r2[0]).match(/(\d+)\s*(本|個|袋|枚|入|台|点|足|着|セット|脚)/); if (m3 && pm && n) return Math.round(Math.ceil(n / +pm[1]) * m3 * 100) / 100; }
      const ci = cols.findIndex((c) => /外装/.test(c) && /W×D×H|寸法/i.test(c));
      if (ci >= 0 && n) { const k = String(d.sku || "").split(" ")[0]; const row = rows.find((r) => k && String(r[0]).indexOf(k) >= 0); const pi = cols.findIndex((c) => /内箱|入数|入り数/.test(c)); if (row) { const m3 = vol(row[ci]); const pm = pi >= 0 ? String(row[pi] || "").match(/(\d+)/) : null; if (m3 && pm) return Math.round(Math.ceil(n / +pm[1]) * m3 * 100) / 100; } }
    } catch (e) { err("cbm", e); }
    return null;
  }
  function podOf(rep) { const P = PODS(); return P[rep] || rep; }
  // 国 rep 向けの登録レート（登録の仕出港発を先に）。{ r, otherPol, none, car }
  function laneOf(rep, n) {
    const B = FWDB0();
    const pol = polReg();
    const car = on("car") && isCar();
    const out = { pol, pod: podOf(rep), car, r: null, otherPol: false, none: false };
    try {
      const valid = G("fwdRateValid") || (() => true);
      const R = ((B && B.rates) || []).filter((r) => r && valid(r) && !/COURIER/i.test(String(r.mode || "")));
      const podHit = (r) => { const p = String(r.pod || ""); return p === out.pod || p === rep || (p && (p.indexOf(out.pod) >= 0 || out.pod.indexOf(p) >= 0)); };
      let L = R.filter(podHit);
      if (car) L = L.filter((r) => /RO|RORO|FCL40|40/i.test(String(r.mode || ""))); // 中古車は LCL にしない
      else L = L.filter((r) => /LCL/i.test(String(r.mode || ""))).concat(L.filter((r) => !/LCL/i.test(String(r.mode || ""))));
      const same = on("pol") && pol ? L.filter((r) => String(r.pol || "") === pol) : [];
      const r = same[0] || L[0] || null;
      if (!r) { out.none = true; return out; }
      out.r = r;
      out.otherPol = !!(on("pol") && pol && String(r.pol || "") !== pol);
      const fq = G("fwdQuoteCalc");
      const cbm = car ? null : cbmOf(n);
      const q = fq ? fq(r, cbm || 1) : null;
      out.cbm = cbm; out.q = q;
    } catch (e) { err("lane", e); }
    return out;
  }
  V.laneOf = laneOf;

  /* ════════════ 関税・規制（rule の表＝土台の v56tariffTaxOf・regsFor を、rule の層ごと読む） ════════════ */
  function regOf(rep) {
    const d = D0() || {};
    try { if (d.regs && d.regs[rep]) return d.regs[rep]; } catch (e) { /* 次へ */ }
    try { const f = G("regsFor"); if (f) { const r = f(d.catKey || (G("catKeyOf") ? W.catKeyOf(d.cat) : ""), [rep]); if (r && r[rep]) return r[rep]; } } catch (e) { err("reg", e); }
    return null;
  }
  function dutyOf(rep, up, sym) {
    const d = D0() || {};
    const o = { rep, items: [], unk: [], base: "CIF", ng: false, cd: null, K: null, src: [] };
    try {
      const reg = regOf(rep);
      const catOf = G("v56tariffCatOf"), taxOf = G("v56tariffTaxOf"), calc = G("v56tariffCalc");
      const cat = catOf ? catOf(d) : "";
      const sp = cat === "car" && G("v56tariffCarSpec") ? W.v56tariffCarSpec(d) : {};
      if (cat === "car") { try { const cf = G("v56tariffCond"); o.cd = (reg && reg.v56tariffCond) || (cf ? cf(rep, sp) : null); o.ng = !!(o.cd && o.cd.lvl === "ng"); } catch (e) { err("cond", e); } }
      if (!taxOf) return o;
      const T = taxOf(rep, reg, cat, sp);
      o.base = T.base; o.items = (T.items || []).map((i) => ({ nm: i.nm, rate: i.rate, ref: !!i.ref })); o.unk = (T.unk || []).slice(); o.src = (T.src || []).slice();
      if (!o.ng && calc && up > 0) o.K = calc(T, up, null);
      o.docs = reg && Array.isArray(reg.docs) ? reg.docs.slice(0, 4) : [];
      o.warn = reg && reg.warn ? String(reg.warn).replace(/\s+/g, " ").slice(0, 160) : "";
      o.sym = sym;
    } catch (e) { err("duty", e); }
    return o;
  }
  V.dutyOf = dutyOf;

  /* ════════════ 前提（質問の国・数量・単価・港・運賃・関税） ════════════ */
  function premise(q) {
    const d = D0();
    if (!d) return null;
    const qc = on("qc") ? qCtys(q) : [];
    const dl = deal();
    const qn = qQty(q);
    const B = basis(qn);
    let list = qc.slice();
    let fromQ = true;
    if (!list.length) {
      fromQ = false;
      const c0 = (dl && dl.cty) || targetsNow()[0] || "";
      if (c0) list = [{ c: c0, rep: c0 }];
    }
    const per = list.map((x) => ({ c: x.c, rep: x.rep, eu: !!x.eu, lane: laneOf(x.rep, B && B.n), duty: dutyOf(x.rep, B && B.up, B && B.sym) }));
    const P = { q0: rawQ(q).slice(0, 200), qc: qc.map((x) => x.c), fromQ, dl, B, per, pol: polReg(), car: on("car") && isCar(), other: !!(fromQ && dl && dl.cty && !qc.some((x) => x.c === dl.cty || x.rep === dl.cty)), targets: targetsNow(), at: Date.now() };
    return P;
  }
  V.premise = premise;
  function rateTxt(L) {
    const r = L.r;
    if (!r) return "";
    return String(r.pol || "") + "→" + String(r.pod || "") + " " + String(r.mode || "") + " " + String(r.cur || "¥") + Number(r.price || 0).toLocaleString("en-US") + String(r.unit || "") + (r.tt ? "・約" + r.tt + "日" : "");
  }
  function dutyTxt(du) {
    if (!du) return "";
    if (du.ng) return "この国はこの商品を登録・輸入できない（" + (du.cd && du.cd.items ? du.cd.items.filter((i) => i.lvl === "ng").map((i) => String(i.txt || "")).join(" ").slice(0, 120) : "") + "）";
    const it = du.items.map((i) => i.nm + " " + i.rate + "%" + (i.ref ? "（参考値）" : "")).join("・");
    const unk = du.unk.length ? du.unk.join("・") + "：要確認" : "";
    const base = du.base === "FOB" ? "課税価格＝運賃・保険を含めない取引価格" : "課税価格＝CIF（商品代＋運賃＋保険）";
    const k = du.K ? "→ 1" + "単位 " + money(du.sym, du.K.cv) + " に税 " + money(du.sym, du.K.tax) + (du.K.lower ? "以上（運賃・保険を含めない概算）" : "") : "";
    return [it, unk].filter(Boolean).join("・") + "（" + base + "）" + (k ? " " + k : "");
  }
  // 頼みに足す数行（日本語：AI への指示）
  function preCtx(P) {
    const L = [];
    const B = P.B;
    L.push("【この質問の前提（アプリが登録データから作った。答えの国・数量・単価・送料・関税・規制は、この前提にそろえる）】");
    if (P.fromQ) {
      L.push("・質問の国：" + P.per.map((x) => (x.eu ? "EU（関税は EU 共通。代表としてドイツ〔ハンブルク港〕で計算。VAT は国ごとに違う）" : x.c)).join("・") + "。" +
        (P.other ? (P.dl.fict ? "見本の案件（" : "登録の案件（") + P.dl.no + "・" + P.dl.cty + "向け）は別の国なので、案件の国・送料・関税・規制・バイヤーはこの答えに使わない。" : ""));
    } else if (P.per.length) L.push("・国：" + P.per[0].c + (P.dl && P.dl.cty === P.per[0].c ? "（登録の案件 " + P.dl.no + " の国）" : "（進出希望国）") + "。");
    if (B && B.n) {
      const tot = B.up > 0 ? "＝" + money(B.sym, B.up * B.n) : "";
      L.push("・数量・単価：" + B.n.toLocaleString("en-US") + (B.u || "") + (B.up > 0 ? " × " + money(B.sym, B.up) + tot : "") + "（" +
        (B.src === "deal" ? (B.fict ? "見本の案件 " : "登録の案件 ") + B.no + " の数量・単価" + (P.other ? "。国が違っても数量・単価はこのまま" : "") : B.src === "tier" ? "質問の数量。単価は価格表の帯「" + B.label + "」" : B.src === "moq" ? "登録の MOQ。単価は価格表の帯「" + B.label + "」" : "質問の数量") +
        "）。価格表のいちばん安い帯・MOQ・取引の傾向の数を、この数量・単価の代わりに使わない。");
    }
    if (P.pol) L.push("・仕出港：" + P.pol + "（登録の仕出港）。ほかの港を仕出港として書かない。");
    P.per.forEach((x) => {
      const Ln = x.lane, nm = x.eu ? "EU（ドイツ・" + Ln.pod + "）" : Ln.pod && Ln.pod !== x.c ? x.c + "（" + Ln.pod + "）" : x.c;
      if (P.car) {
        L.push("・輸送（" + nm + "）：中古車は LCL（混載・1m³）では運べない。RoRo 船か 40ft コンテナ（2台積み）で考える。" +
          (Ln.r ? "登録レート：" + rateTxt(Ln) + (Ln.otherPol ? "（" + Ln.r.pol + "発＝登録の仕出港とは別の港・参考）" : "") + "。" : "RoRo・40ft コンテナの登録レートは無いので、運賃の金額は書かず「AI見積（出荷を進める）で確定」と書く。LCL の料金を当てはめない。"));
      } else if (Ln.r) {
        const q = Ln.q;
        const f = q && /LCL/i.test(String(Ln.r.mode || "")) ? "＝運賃 " + yen(q.freight) + "（" + (Ln.cbm ? "容積 " + Ln.cbm + "m³・" : "") + "最低1m³）＋THC " + yen(q.thc || 0) + "＋書類費 " + yen(q.doc || 0) + "＝合計 " + yen(q.total) : q ? "＝" + yen(q.total) : "";
        L.push("・海上運賃（" + nm + "）：" + (Ln.otherPol ? P.pol + "発の登録レートは無い。登録レートは " + rateTxt(Ln) + "（" + Ln.r.pol + "発＝別の港・参考）" + f + "。書くときは「（" + Ln.r.pol + "発・参考）」と添え、正式な運賃は AI見積で確定と書く。" : "登録レート " + rateTxt(Ln) + f + "。送料はこの1つで書く。"));
      } else {
        L.push("・海上運賃（" + nm + "）：" + (P.pol || "日本") + "発・" + Ln.pod + "向けの登録レートは無い。ほかの国の運賃を当てはめず「登録レートなし（AI見積で確定）」と書く。");
      }
      const dt = dutyTxt(x.duty);
      if (dt) L.push("・関税・輸入時の税（" + (x.eu ? "EU・ドイツで計算" : x.c) + "・アプリの表）：" + dt + "。表に無い税率は推測で書かず「要確認」と書く。");
      if (x.duty && (x.duty.docs || []).length) L.push("・規制の要点（" + (x.eu ? "EU" : x.c) + "）：必要書類 " + x.duty.docs.join("・") + (x.duty.warn ? "／注意 " + x.duty.warn.replace(/[。.]\s*$/, "") : "") + "。");
    });
    if (P.targets.length) L.push("・登録の進出希望国：" + P.targets.join("・") + "（「未登録」と書かない）。");
    L.push("・この前提とちがう数を書くときは、その数の前に「（別の計算）」と書き、合計には使わない。答えの最初に「前提：」の行は書かない（アプリが出す）。");
    return L.join("\n");
  }
  V.preCtx = preCtx;

  /* ════════════ 包む：ppContext（進出希望国） ════════════ */
  function tgFix(s) {
    if (!on("tg") || typeof s !== "string" || s.indexOf("進出希望国") < 0) return s;
    const tg = targetsNow();
    if (!tg.length) return s;
    let n = 0;
    const r = s.replace(/進出希望国(:|：)\s*(未登録|-|—|なし|未定)(?=[／\n]|$)/g, (m, c) => { n++; return "進出希望国" + c + " " + tg.join("、") + "（登録済み）"; });
    if (n) V.n.tgt++;
    return r;
  }
  V.tgFix = tgFix;
  if (typeof W.ppContext === "function" && !W.ppContext.__v117aiq) {
    const p0 = W.ppContext;
    const g = function () { const s = p0.apply(this, arguments); try { return tgFix(s); } catch (e) { err("ppc", e); return s; } };
    g.__v117aiq = 1;
    try { ppContext = g; } catch (e) { W.ppContext = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.ppContext !== g) W.ppContext = g;
  }

  /* ════════════ 包む：llmAsk（相談の頼み） ════════════ */
  function innerO(o) { return !!(o.prov || o._noFo || o._retry2 || o._v56askcont || o._v96rt || o._v97rt || o._v100rt || o._v109 || o._v113); }
  function chatQ0() {
    try { if (V.chat && Date.now() - V.chat.t0 < 300000) return V.chat.q0; } catch (e) { /* 次へ */ }
    try { const c = W.V116AIQ && W.V116AIQ.chat; if (c && Date.now() - c.t0 < 300000) return c.q0; } catch (e) { /* 次へ */ }
    try { const c = W.V113AI && W.V113AI.chat; if (c && Date.now() - c.t0 < 300000) return c.q0; } catch (e) { /* 次へ */ }
    try { const c = W.V92AI && W.V92AI.chat; if (c && c.q && Date.now() - c.at < 300000) return c.q; } catch (e) { /* 次へ */ }
    return "";
  }
  const LBL = /【(この案件の確定内容|見本の案件の内容|この案件の内容)[^】]*】/;
  /* 頼みの「=== 社内・物流レートDB ===」の節：土台はレート表の先頭15行（仕出港も仕向地も関係なし）をそのまま書く →
     登録の仕出港発・質問の仕向地のレーンを先頭に、別の港発の同じ仕向地のレーンは「参考：〇〇港発」の札を付けて後ろに（4行まで）。
     節が無い（聞いた時にレートが読めていなかった）ときは、前提にレーンがあれば節を足す。 */
  const RB_HEAD = "=== 社内・物流レートDB（物流会社ユーザーの登録レート） ===";
  function rbRow(r) { return String(r.pol || "") + "→" + String(r.pod || "") + " " + String(r.mode || "") + " " + String(r.cur || "¥") + Number(r.price || 0).toLocaleString("en-US") + String(r.unit || "") + (r.tt ? "・約" + r.tt + "日" : "") + (r.valid ? "（有効:" + r.valid + "）" : ""); }
  function rateRows(P) {
    const B = FWDB0();
    const valid = G("fwdRateValid") || (() => true);
    const R = ((B && B.rates) || []).filter((r) => { try { return r && valid(r); } catch (e) { return false; } });
    const mine = [], other = [], ref = [], seen = new Set();
    const key = (r) => [r.pol, r.pod, r.mode, r.price, r.unit, r.co || ""].join("|");
    const add = (arr, max) => (r) => { const k = key(r); if (seen.has(k) || arr.length >= max) return; seen.add(k); arr.push(r); };
    const sea = (r) => !/AIR|COURIER/i.test(String(r.mode || ""));
    P.per.forEach((x) => {
      const pod = x.lane.pod || "";
      const hit = (r) => { const p = String(r.pod || ""); return !!p && (p === pod || p === x.c || p === x.rep || (pod && (p.indexOf(pod) >= 0 || pod.indexOf(p) >= 0))); };
      let L = R.filter(hit);
      if (P.car) L = L.filter((r) => /RO|RORO|FCL40|40/i.test(String(r.mode || "")));
      const lcl = (r) => (/LCL/i.test(String(r.mode || "")) ? 0 : 1);
      L.sort((a, b) => lcl(a) - lcl(b));
      L.filter((r) => sea(r) && String(r.pol || "") === P.pol).forEach(add(mine, 8));
      L.filter((r) => !sea(r)).forEach(add(other, 3));                       // 航空・宅配便（出す所が港ではない）
      L.filter((r) => sea(r) && String(r.pol || "") !== P.pol).forEach(add(ref, 4)); // 別の港発＝参考
    });
    return { mine: mine.concat(other), ref, sea: mine.length };
  }
  function rateBlock(s, P) {
    try {
      if (!P || !P.pol || !P.per.length) return s;
      const { mine, ref, sea } = rateRows(P);
      if (!mine.length && !ref.length) return s;
      const pods = P.per.map((x) => x.lane.pod).filter(Boolean).join("・");
      const rows = ["（登録の仕出港〔" + P.pol + "〕発・" + pods + "向けを先に書いた。「参考：〇〇港発」の行は別の港発なので、仕出港・前提・送料の計算に使わない）"]
        .concat(mine.map(rbRow))
        .concat(sea ? [] : [P.pol + "発・" + pods + "向けの船の登録レートは無い（AI見積で確定）。"])
        .concat(ref.map((r) => "参考：" + String(r.pol || "") + "発　" + rbRow(r)));
      const i = s.indexOf(RB_HEAD);
      if (i >= 0) {
        const j = s.indexOf("\nLCLは別途", i);
        if (j < 0) return s;
        V.n.rblk++;
        return s.slice(0, i + RB_HEAD.length) + "\n" + rows.join("\n") + s.slice(j);
      }
      // 節が無い＝聞いた時にレートが読めていなかった（土台の shipRateCtx が空）→ 送料を聞いているときだけ足す
      const kw = (typeof SHIP_KW !== "undefined" && SHIP_KW) || /送料|運賃|物流費|輸送費/;
      if (!kw.test(P.q0 || "")) return s;
      V.n.rblk++;
      const thc = typeof FWD_THC !== "undefined" ? FWD_THC : 0, doc = typeof FWD_DOC !== "undefined" ? FWD_DOC : 0;
      return s + "\n\n" + RB_HEAD + "\n" + rows.join("\n") + (thc || doc ? "\nLCLは別途 THC ¥" + Number(thc).toLocaleString("en-US") + "＋書類費 ¥" + Number(doc).toLocaleString("en-US") + "。" : "");
    } catch (e) { err("rblk", e); return s; }
  }
  V.rateBlock = rateBlock;

  /* 物流レートの読み込み待ち：荷主の最初の画面は 22.10 spd が物流会社のレートを 0.8秒しか待たないので、
     ログインの直後に聞くと、レートが届く前に頼みを作ってしまう。届く前で、前提のレーンが無いときだけ、
     届く（fwdMerge が呼ばれる）まで最大3秒待つ。届いたらすぐ。待っても無ければ今のとおり「AI見積で確定」。
     タイマーは待つときに1本だけ（3秒）。見張りのタイマーは使わない。表示は足さない（aiw の待ちの表示はそのまま）。 */
  const RW = (V.rw = { merged: 0, gaveUp: false, last: null });
  let wakers = [];
  function ratesLoading() {
    try {
      if (!on("rwait") || RW.merged || RW.gaveUp) return false;
      if (typeof SYNC === "undefined" || !SYNC || !SYNC.on) return false; // eslint-disable-line no-undef
      if (SYNC.ver && SYNC.ver.fwd) return false; // eslint-disable-line no-undef
      return true;
    } catch (e) { return false; }
  }
  V.ratesLoading = ratesLoading;
  function waitRates() {
    return new Promise((res) => {
      const t0 = Date.now();
      let fin = false, tm = 0;
      const done = (why) => { if (fin) return; fin = true; clearTimeout(tm); RW.last = { why, ms: Date.now() - t0 }; if (why === "time") { RW.gaveUp = true; V.n.waitOut++; } else V.n.waitHit++; res(why); };
      wakers.push(() => done("merge"));
      tm = setTimeout(() => done("time"), 3000);
    });
  }
  function wrapMerge() {
    try {
      const f0 = W.fwdMerge;
      if (typeof f0 !== "function" || f0.__v117aiq) return;
      const f = function () {
        const out = f0.apply(this, arguments);
        try {
          RW.merged++; V.n.merge++;
          // 起こすのは次の小さな区切り（呼び出し元が FWDB = merged を入れた後）
          if (wakers.length) { const ws = wakers; wakers = []; Promise.resolve().then(() => ws.forEach((fn) => { try { fn(); } catch (e) { err("wake", e); } })); }
        } catch (e) { err("merge", e); }
        return out;
      };
      for (const k in f0) { try { f[k] = f0[k]; } catch (e) { /* 写すだけ */ } }
      f.__v117aiq = 1; f.__v117orig = f0;
      try { fwdMerge = f; } catch (e) { W.fwdMerge = f; } // eslint-disable-line no-global-assign, no-undef
      if (W.fwdMerge !== f) W.fwdMerge = f;
    } catch (e) { err("wrapMerge", e); }
  }
  V.wrapMerge = wrapMerge;

  function rewriteQ(q, P) {
    let s = q;
    if (P.other && LBL.test(s)) { s = s.replace(LBL, "【参考：" + (P.dl.fict ? "見本の案件" : "登録の案件") + "（" + P.dl.cty + "向け。この質問の国〔" + P.qc.join("・") + "〕とは別。数量・単価の参考にだけ使い、国・送料・関税・規制・バイヤーには当てはめない）】"); V.n.lbl++; }
    // 「質問の仕向地「ベトナム」のレーンは社内未登録」→ 国名を港に読み替えてレートがあれば、その行に
    s = s.replace(/質問の仕向地「([^」]+)」のレーンは社内未登録。[^\n]*/g, (m, c) => {
      const x = P.per.find((y) => y.c === c || y.rep === c || y.lane.pod === c);
      if (P.car) { V.n.dest++; return "質問の仕向地「" + c + "」向けの RoRo・40ft コンテナの登録レートは無い。上の LCL（混載）のレーンは中古車には使えないので、運賃の金額は書かず「AI見積で確定」と書く。"; }
      if (!x || !x.lane.r) return m;
      V.n.dest++;
      return "質問の仕向地「" + c + "」の該当レーン: " + rateTxt(x.lane) + (x.lane.otherPol ? "（" + x.lane.r.pol + "発＝登録の仕出港〔" + P.pol + "〕とは別の港・参考）" : "") + "。これを第一根拠に回答する。";
    });
    // 「質問の仕向地の該当レーン: 大阪港→ホーチミン…」＝土台は仕向港の最初のレートを書く（登録の仕出港を見ない）→ 前提のレーン（登録の仕出港が先）に
    if (on("rblk") && P.pol && !P.car) s = s.replace(/質問の仕向地の該当レーン: ([^→\n]+)→([^（\n]+)（[^\n]*これを第一根拠に回答する。/g, (m, a, b) => {
      const x = P.per.find((y) => y.lane.r && (String(b).indexOf(y.lane.pod) >= 0 || String(b).indexOf(y.c) >= 0));
      const same = String(a).trim() === String(x && x.lane.r ? x.lane.r.pol : "");
      if (!x || (same && !x.lane.otherPol)) return m;
      V.n.hit++;
      return "質問の仕向地の該当レーン: " + rateTxt(x.lane) + (x.lane.otherPol ? "（" + x.lane.r.pol + "発＝登録の仕出港〔" + P.pol + "〕とは別の港・参考。" + P.pol + "発は AI見積で確定）" : "（登録の仕出港〔" + P.pol + "〕発）。これを第一根拠に回答する") + "。" + (same ? "" : String(a).trim() + "発のレーンは別の港なので使わない。");
    });
    if (on("rblk")) s = rateBlock(s, P);
    // 「質問の仕向地の該当レーン」が質問の国と違う（案件の文から拾った）とき
    if (P.fromQ) s = s.replace(/質問の仕向地の該当レーン: ([^→\n]+)→([^（\n]+)（[^\n]*これを第一根拠に回答する。/g, (m, a, b) => {
      const ok = P.per.some((y) => String(b).indexOf(y.lane.pod) >= 0 || String(b).indexOf(y.c) >= 0);
      if (ok) return m;
      V.n.dest++;
      const x = P.per[0];
      return x && x.lane.r && !P.car ? "質問の仕向地の該当レーン: " + rateTxt(x.lane) + "。これを第一根拠に回答する。" : "質問の国（" + P.qc.join("・") + "）向けの登録レートは無い。上の近隣レーンは参考。";
    });
    return s;
  }
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v117aiq) {
    const la = W.llmAsk;
    const g = function (q, maxTok, opts) {
      const o = opts || {};
      const self = this;
      // レートが届く前で、前提のレーンが無いときだけ、最大3秒待ってから頼みを作る
      try {
        if (on("rwait") && typeof q === "string" && ratesLoading()) {
          const q0 = chatQ0();
          const chat = q0 && !innerO(o) && !o.bg && q.indexOf(q0.slice(0, 40)) >= 0 && q.indexOf("【この質問の前提（") < 0;
          if (chat) {
            const P0 = premise(q0);
            if (P0 && P0.per.length && P0.per.some((x) => !x.lane.r)) {
              V.n.wait++;
              const a0 = Array.prototype.slice.call(arguments);
              return waitRates().then(() => build.apply(self, a0));
            }
          }
        }
      } catch (e) { err("wait", e); }
      return build.apply(this, arguments);
    };
    const build = function (q, maxTok, opts) {
      const o = opts || {};
      const args = Array.prototype.slice.call(arguments);
      try {
        if (on() && typeof q === "string") {
          const q0 = chatQ0();
          const chat = q0 && !innerO(o) && !o.bg && q.indexOf(q0.slice(0, 40)) >= 0;
          if (chat && q.indexOf("【この質問の前提（") < 0) {
            V.n.ask++;
            const P = premise(q0);
            if (P) {
              let s = rewriteQ(q, P);
              s += "\n\n" + preCtx(P);
              args[0] = s;
              V.cur = P; V.last = { q0: P.q0, qc: P.qc, other: P.other, B: P.B, pol: P.pol, car: P.car, lanes: P.per.map((x) => ({ c: x.c, pod: x.lane.pod, r: x.lane.r ? rateTxt(x.lane) : "", otherPol: x.lane.otherPol })), at: P.at };
              if (P.fromQ) V.n.askQc++;
            }
          }
          if (chat && o && typeof o.sys === "string") { const s2 = tgFix(o.sys); if (s2 !== o.sys) args[2] = Object.assign({}, o, { sys: s2 }); }
          if (chat && typeof args[0] === "string") args[0] = tgFix(args[0]);
        }
      } catch (e) { err("ask", e); }
      return la.apply(this, args);
    };
    g.__v117aiq = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }

  /* ════════════ 答えの後処理：頭の「前提：」の1行と、数の突き合わせ（22.16 aiq の fixNums をこの前提で） ════════════ */
  function p116(P) {
    const x = P.per[0];
    const B = P.B || {};
    const o = { n: B.n || null, u: B.u || "", unit: B.u || "", up: B.up || null, sym: B.sym || "" };
    if (x && x.lane.r && x.lane.q && !P.car) o.ship = { mode: String(x.lane.r.mode || ""), rate: +x.lane.r.price || 0, freight: x.lane.q.freight, thc: x.lane.q.thc || 0, doc: x.lane.q.doc || 0, total: x.lane.q.total, cur: String(x.lane.r.cur || "¥") };
    return o;
  }
  function preLine(P, info) {
    const B = P.B || {};
    const a = [];
    const cs = P.per.map((x) => (x.eu ? "EU" : x.c));
    if (cs.length) a.push(cs.join("・") + (P.fromQ ? M("（質問の国）", " (country asked)", "（提问的国家）", " (país preguntado)") : ""));
    if (B.n) a.push(B.n.toLocaleString("en-US") + (B.u || "") + (B.up > 0 ? " × " + money(B.sym, B.up) : "") + (B.src === "deal" ? M("（案件）", " (deal)", "（案件）", " (operación)") : B.src === "tier" || B.src === "moq" ? M("（価格表 ", " (price table ", "（价格表 ", " (tabla ") + (B.label || "") + M("）", ")", "）", ")") : ""));
    P.per.slice(0, 3).forEach((x) => {
      const L = x.lane;
      const from = P.pol || (L.r && L.r.pol) || "";
      if (P.car) a.push(from + "→" + L.pod + M("：RoRo／40ft コンテナ（LCL ではない）", ": RoRo / 40ft container (not LCL)", "：滚装船／40尺集装箱（非拼箱）", ": RoRo / contenedor 40 pies (no LCL)") + (L.r ? " " + String(L.r.cur || "¥") + Number(L.r.price || 0).toLocaleString("en-US") + String(L.r.unit || "") : M(" 運賃は AI見積で確定", " freight via AI quote", " 运费以AI报价确定", " flete por cotización IA")));
      else if (L.r && L.q) a.push(L.otherPol ? from + "→" + L.pod + M("：登録レートなし（", ": no registered rate (", "：无登记运价（", ": sin tarifa (") + L.r.pol + M("発 ", " ", "出发 ", " ") + String(L.r.cur || "¥") + Number(L.r.price || 0).toLocaleString("en-US") + String(L.r.unit || "") + M(" が参考）", " as reference)", " 供参考）", " como referencia)") : from + "→" + L.pod + " " + String(L.r.mode || "") + " " + yen(L.q.freight));
      else a.push(from + "→" + L.pod + M("：登録レートなし（AI見積で確定）", ": no registered rate (AI quote)", "：无登记运价（以AI报价确定）", ": sin tarifa (cotización IA)"));
      const du = x.duty;
      if (du && du.ng) a.push((x.eu ? "EU" : x.c) + M("：登録・輸入できない", ": cannot be registered/imported", "：无法登记・进口", ": no se puede importar"));
      else if (du) { const d1 = du.items.find((i) => /関税/.test(i.nm)); a.push((x.eu ? "EU" : x.c) + M(" 関税 ", " duty ", " 关税 ", " arancel ") + (d1 ? d1.rate + "%" : M("要確認", "to be confirmed", "待确认", "por confirmar"))); }
    });
    const more = [];
    if (info && info.qtyFix && info.qtyFix.length) more.push(F(M("表の {a} を {b} に直しました", "table {a} changed to {b}", "表中 {a} 已改为 {b}", "tabla: {a} cambiado a {b}"), { a: [...new Set(info.qtyFix.map((x) => x[0]))].join("・"), b: (P.B && P.B.n) || info.qtyFix[0][1] }));
    if (info && ((info.shipTag || []).length || (info.qtyTag || []).length)) more.push(M("ちがう数に札", "other figures tagged", "不同数字已加注", "otras cifras marcadas"));
    V.n.pre++;
    return `<p class="v116aiq-pre v117aiq-pre" data-v116aiq="pre" data-v117aiq="pre" data-noi18n="1" data-noterm="1"><b>${E(M("前提：", "Premise: ", "前提：", "Premisa: "))}</b>${E(a.join(M("／", " / ", "／", " / ")))}${more.length ? `<span class="v116aiq-pm">${E(M("（", " (", "（", " ("))}${E(more.join(M("・", "; ", "・", "; ")))}${E(M("）", ")", "）", ")"))}</span>` : ""}</p>`;
  }
  V.preLine = preLine;
  function post(x, ctx, late) {
    try {
      if (!on("qc") || !x || typeof x !== "object" || typeof x.a !== "string" || x.a.indexOf('data-v117aiq="pre"') >= 0 || x.v113cty) return x;
      const c = String(x.c || "");
      let AIC = /登録データをもとに回答|社内データを注入済み|照会結果をもとに回答|照会結果を根拠に接続AIが推論|based on your registered data/, FC = /AIにつながらなかった|接続不可|The AI could not be reached|V92AI_OFF/;
      try { if (typeof V92AI_AIC !== "undefined") AIC = V92AI_AIC; if (typeof V92AI_FAILC !== "undefined") FC = V92AI_FAILC; } catch (e) { /* 既定 */ } // eslint-disable-line no-undef
      const ai = !x.v92off && !FC.test(c) && (late || AIC.test(c));
      if (!ai) return x;
      const q0 = String((ctx && ctx.q0) || "");
      const P = (V.cur && (!q0 || V.cur.q0 === rawQ(q0).slice(0, 200))) ? V.cur : premise(q0);
      if (!P) return x;
      V.n.post++;
      let a = x.a, info = null;
      const A = W.V116AIQ;
      if (A && typeof A.fixNums === "function" && A.opt) {
        const was = A.opt.num;
        try { A.opt.num = true; const r = A.fixNums(a, p116(P)); a = r.html; info = r.info; } finally { A.opt.num = was; }
      }
      // 22.16 aiq が足した前提の1行（opt.num を外したので普通は無い）を外して、この層の1行に
      a = a.replace(/<p class="v116aiq-pre"[^>]*data-v116aiq="pre"[^>]*>[\s\S]*?<\/p>/, "");
      if (on("tg")) { const tg = targetsNow(); if (tg.length) a = a.replace(/進出希望国(?:は|が)(?:まだ)?(?:未登録|登録されていません|登録がありません)(?:です)?[。.]?/g, () => { V.n.tgt++; return "進出希望国（登録済み）：" + tg.join("・") + "。"; }); }
      const hasNums = /\d/.test(String(a).replace(/<[^>]+>/g, ""));
      if (hasNums || P.fromQ) a = preLine(P, info) + a;
      x.a = a;
      V.lastPost = { q0: P.q0, qc: P.qc, info: info ? { qtyFix: info.qtyFix, qtyTag: info.qtyTag, shipTag: info.shipTag } : null };
      return x;
    } catch (e) { err("post", e); return x; }
  }
  V.post = post;
  if (typeof W.v92aiPost === "function" && !W.v92aiPost.__v117aiq) {
    const p0 = W.v92aiPost;
    const g = function (x, ctx) {
      const r = p0.apply(this, arguments);
      try {
        const late = !!(ctx && ctx.late);
        if (r && typeof r.then === "function") return r.then((y) => post(y, ctx, late));
        return post(r, ctx, late);
      } catch (e) { err("post0", e); return r; }
    };
    g.__v117aiq = 1;
    try { v92aiPost = g; } catch (e) { W.v92aiPost = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v92aiPost !== g) W.v92aiPost = g;
  }

  /* ════════════ 包む：shipDest（質問の文だけを読み、国名を港に読み替える） ════════════ */
  if (typeof W.shipDest === "function" && !W.shipDest.__v117aiq) {
    const s0 = W.shipDest;
    const g = function (q) {
      try {
        if (on("dest")) {
          const cs = qCtys(q);
          if (cs.length) {
            const rep = cs[0].rep, pod = podOf(rep);
            const f = G("fwdFindRate");
            V.n.sd++;
            if (f && f(pod)) return { pod, cty: rep };
            if (f && f(rep)) return { pod: rep, cty: rep };
            return { pod: pod, cty: rep };
          }
          const r0 = rawQ(q);
          if (r0 !== String(q || "")) return s0.call(this, r0);
        }
      } catch (e) { err("dest", e); }
      return s0.apply(this, arguments);
    };
    g.__v117aiq = 1;
    try { shipDest = g; } catch (e) { W.shipDest = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.shipDest !== g) W.shipDest = g;
  }
  // 登録レートの直接の答え（shipRateAsk）：①送料のほかに関税・費用なども聞いているとき（AI につながる時）は AI に回す（前提つき）
  // ②「概算例（LCL 1m³の場合）」を、案件の荷の容積・登録の仕出港で書き直す ③中古車は LCL にしない（RoRo・40ft コンテナ）
  const MORE = /関税|税金|輸入税|消費税|VAT|GST|規制|書類|費用|コスト|総額|合計|利益|価格|単価|tariff|duty|tax|cost|total/i;
  const DIRECT = /物流レートDB（物流会社ユーザーの登録レート）を直接照会/;
  if (typeof W.shipRateAsk === "function" && !W.shipRateAsk.__v117aiq) {
    const a0 = W.shipRateAsk;
    const carLine = () => `<br>${E(M("中古車は LCL（混載・1m³）では運べません。RoRo 船か 40ft コンテナ（2台積み）の運賃は、「出荷を進める」の AI見積で確定します。", "Used cars cannot go LCL (1 m³). RoRo or 40ft container (2 cars) freight is confirmed via the AI quote in “Proceed with shipment”.", "二手车无法拼箱（1m³）运输。滚装船或40尺集装箱（装2台）的运费，在“推进出货”的AI报价中确定。", "Los autos usados no van en LCL (1 m³). El flete RoRo o contenedor de 40 pies (2 autos) se confirma con la cotización IA."))}`;
    const RE1 = /<br>概算例（LCL 1m³の場合）：[^<]*<b>[^<]*<\/b>[^<]*/;
    const fix = (r, q) => {
      try {
        if (r && typeof r.a === "string" && /該当レーンなし/.test(String(r.c || "")) && on("car") && isCar() && r.a.indexOf("data-v117aiq-car") < 0) { r.a = r.a.replace(/(<p class="nn" style="margin-top:7px">)/, `<p class="nn" data-v117aiq-car="1">${E(M("中古車は LCL（混載）では運べません（RoRo 船か 40ft コンテナ）。", "Used cars do not go LCL (RoRo or 40ft container).", "二手车不能拼箱（滚装船或40尺集装箱）。", "Los autos usados no van en LCL (RoRo o contenedor de 40 pies)."))}</p>$1`); V.n.carRate++; return r; }
        if (!r || typeof r.a !== "string" || !DIRECT.test(String(r.c || "")) || !RE1.test(r.a)) return r;
        if (on("car") && isCar()) { r.a = r.a.replace(RE1, carLine()); V.n.carRate++; return r; }
        if (!on("pol")) return r;
        const d = W.shipDest(q), f = G("fwdFindRate"), qc = G("fwdQuoteCalc");
        const B = basis(qQty(q));
        const Ln = d ? laneOf(d.cty || d.pod, B && B.n) : null;
        const rt = Ln && Ln.r;
        if (!rt || !qc || /COURIER/i.test(String(rt.mode || ""))) return r;
        const cbm = Ln.cbm;
        const pol = polReg();
        const other = !!Ln.otherPol;
        const r0 = f ? f(d.pod) : null;
        if (!cbm && !other && rt === r0) return r;
        const k = qc(rt, cbm > 1 ? cbm : 1);
        const nu = B && B.n ? B.n.toLocaleString("en-US") + (B.u || "") : "";
        const head = cbm > 1 ? F(M("概算（{n}・約{c}m³）", "Estimate ({n}, approx. {c} m³)", "估算（{n}・约{c}m³）", "Estimación ({n}, aprox. {c} m³)"), { n: nu, c: cbm }) : cbm ? F(M("概算（{n}・約{c}m³＝最低1m³）", "Estimate ({n}, approx. {c} m³ = 1 m³ minimum)", "估算（{n}・约{c}m³＝最低1m³）", "Estimación ({n}, aprox. {c} m³ = mínimo 1 m³)"), { n: nu, c: cbm }) : M("概算例（LCL 1m³の場合）", "Example (LCL 1 m³)", "估算示例（拼箱1m³）", "Ejemplo (LCL 1 m³)");
        const rp = String(rt.cur || "¥") + Number(rt.price || 0).toLocaleString("en-US") + String(rt.unit || "");
        const tail = other ? F(M("（{a}発。{b}発は AI見積で確定）", " (from {a}; from {b}: confirm via AI quote)", "（{a}出发。{b}出发以AI报价确定）", " (desde {a}; desde {b}: cotización IA)"), { a: String(rt.pol), b: pol }) : F(M("（{a}発・{r}）", " (from {a}, {r})", "（{a}出发・{r}）", " (desde {a}, {r})"), { a: String(rt.pol), r: rp });
        const L2 = M("運賃", "Freight", "运费", "Flete"), L3 = M("書類", "Docs", "文件费", "Documentos"), L4 = M("合計", "Total", "合计", "Total"), L5 = M("約{d}日", "approx. {d} days", "约{d}天", "aprox. {d} días");
        r.a = r.a.replace(RE1, `<br>${E(head)}${E(M("：", ": ", "：", ": "))}${E(L2)} ${E(yen(k.freight))}＋THC ${E(yen(k.thc || 0))}＋${E(L3)} ${E(yen(k.doc || 0))}＝<b>${E(L4 + " " + yen(k.total))}</b>／${E(F(L5, { d: String(k.tt || rt.tt || "") }))}${E(tail)}`);
        V.n.srFix++;
      } catch (e) { err("srfix", e); }
      return r;
    };
    const g = function (q, online) {
      const r = a0.apply(this, arguments);
      const go = (x) => {
        try { if (x && online && on("dest") && DIRECT.test(String(x.c || "")) && MORE.test(rawQ(q))) { V.n.srAi++; return null; } } catch (e) { err("srai", e); }
        return fix(x, q);
      };
      if (r && typeof r.then === "function") return r.then(go);
      return go(r);
    };
    g.__v117aiq = 1;
    try { shipRateAsk = g; } catch (e) { W.shipRateAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.shipRateAsk !== g) W.shipRateAsk = g;
  }

  /* ════════════ 包む：見積の絞り込み（今の会社・今の商品） ════════════ */
  function coNow() { const t = TEN0(), d = D0(); return String((t && t.co) || (d && d.co) || ""); }
  function itemNow() { const d = D0(); return String((d && d.item) || ""); }
  function mineReq(r, S) {
    if (!r) return false;
    const co = coNow(), item = itemNow();
    if (r.co && co && r.co !== co) return false;
    if (S && S.no && r.caseNo) return r.caseNo === S.no;
    if (r.item && item && r.item !== item) return false;
    return true;
  }
  V.mineReq = mineReq;
  if (typeof W.fwdCaseReqs === "function" && !W.fwdCaseReqs.__v117aiq) {
    const c0 = W.fwdCaseReqs;
    const g = function (S) {
      const L = c0.apply(this, arguments);
      try {
        if (!on("mix") || !Array.isArray(L)) return L;
        const S2 = S || ((D0() && D0().ship) || null);
        const L2 = L.filter((r) => mineReq(r, S2));
        if (L2.length !== L.length) V.n.mixCase++;
        return L2;
      } catch (e) { err("case", e); return L; }
    };
    g.__v117aiq = 1;
    try { fwdCaseReqs = g; } catch (e) { W.fwdCaseReqs = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.fwdCaseReqs !== g) W.fwdCaseReqs = g;
  }
  if (typeof W.fwdqReq === "function" && !W.fwdqReq.__v117aiq) {
    const r0 = W.fwdqReq;
    const g = function (q) {
      const r = r0.apply(this, arguments);
      try {
        if (!on("mix") || !r) return r;
        // 番号（RQ-…）で聞いたときも、ほかの会社の依頼は使わない
        if (mineReq(r, (D0() && D0().ship) || null)) return r;
        V.n.mixReq++;
        const f = G("fwdCaseReqs");
        const L = f ? f((D0() && D0().ship) || null) : [];
        return (L && L[0]) || null;
      } catch (e) { err("req", e); return r; }
    };
    g.__v117aiq = 1;
    try { fwdqReq = g; } catch (e) { W.fwdqReq = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.fwdqReq !== g) W.fwdqReq = g;
  }

  /* ════════════ 包む：benchRows（規制の課税価格の試算・頼みの「輸入時の税の概算」）＝いちばん外 ════════════ */
  function benchBase() {
    const B = basis(null);
    if (!B || !(B.up > 0)) return null;
    return { base: money(B.sym, B.up), B };
  }
  V.benchBase = benchBase;
  function wrapBench() {
    try {
      if (typeof W.benchRows !== "function" || W.benchRows.__v117aiq) return;
      const b0 = W.benchRows;
      const g = function () {
        const rows = b0.apply(this, arguments);
        try {
          if (!on("up") || !Array.isArray(rows) || !rows.length) return rows;
          const bb = benchBase();
          if (!bb) return rows;
          const calc = G("v56tariffRowCalc"), fmt = G("v86fmtBenchRow");
          V.n.bench++;
          return rows.map((r) => {
            if (!r || !r.base || r.v68noExp) return r;
            if (num(r.base) === bb.B.up) return r;
            let r2 = Object.assign({}, r, { base: bb.base, v117base: bb.B.src, v117label: bb.B.label || bb.B.no || "" });
            if (r.v56tariffRow && calc) { r2 = Object.assign(calc(r2), { v117base: bb.B.src, v117label: bb.B.label || bb.B.no || "" }); }
            else { const dm = String(r.duty || "").match(/([\d.]+)\s*%/); r2.landed = dm ? money(bb.B.sym, bb.B.up * (1 + parseFloat(dm[1]) / 100)) : r.landed; }
            try { if (fmt) fmt(r2); } catch (e) { err("fmt", e); }
            return r2;
          });
        } catch (e) { err("bench", e); return rows; }
      };
      g.__v117aiq = 1;
      try { benchRows = g; } catch (e) { W.benchRows = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.benchRows !== g) W.benchRows = g;
    } catch (e) { err("wrapBench", e); }
  }
  V.wrapBench = wrapBench;

  // 表の見出し「卸単価（最安帯）」と型番の注記「…の最安帯です」を、使った単価に合わせる（文字は増やさない）
  const HD = [["卸単価（案件）", "Wholesale price (deal)", "批发单价（案件）", "Precio mayorista (operación)"], ["卸単価（MOQの帯）", "Wholesale price (MOQ tier)", "批发单价（MOQ档）", "Precio mayorista (tramo MOQ)"],
    ["輸出単価（案件）", "Export unit price (deal)", "出口单价（案件）", "Precio de exportación (operación)"], ["輸出単価（MOQの帯）", "Export unit price (MOQ tier)", "出口单价（MOQ档）", "Precio de exportación (tramo MOQ)"]];
  function i18nAdd() {
    try { if (typeof I18N === "undefined" || !I18N.dict) return; HD.forEach((r) => { ["en", "zh", "es"].forEach((l, i) => { if (I18N.dict[l] && !I18N.dict[l][r[0]]) I18N.dict[l][r[0]] = r[i + 1]; }); }); } catch (e) { err("i18n", e); } // eslint-disable-line no-undef
  }
  function hdFix(h) {
    if (!on("up") || typeof h !== "string" || h.indexOf("data-v117aiq-hd") >= 0) return h;
    const B = basis(null);
    if (!B || !(B.up > 0)) return h;
    const k = B.src === "deal" ? 0 : 1;
    const t = (i) => { const l = lang(); return l === "en" ? HD[i][1] : l === "zh" ? HD[i][2] : l === "es" ? HD[i][3] : HD[i][0]; };
    let n = 0;
    h = h.replace(/卸単価（最安帯）|Wholesale price \(lowest tier\)|批发单价（最低档）|Precio mayorista \(tramo más bajo\)/g, () => { n++; return t(k); })
      .replace(/輸出単価（最安帯）|Export unit price \(lowest tier\)|出口单价（最低档）|Precio de exportación \(tramo más bajo\)/g, () => { n++; return t(2 + k); });
    h = h.replace(/(<p class="nn" data-v79sku="[^"]*"[^>]*>)[^<]*(<\/p>)/, (m, a1, a2) => { n++; return a1 + E(B.src === "deal" ? F(M("単価は、案件 {no} の単価です。", "Unit price = deal {no}.", "单价为案件 {no} 的单价。", "Precio = operación {no}."), { no: B.no }) : F(M("単価は、価格表の「{b}」の帯です（MOQ）。", "Unit price = price-list tier “{b}” (MOQ).", "单价为价格表“{b}”档（MOQ）。", "Precio = tramo «{b}» (MOQ)."), { b: B.label || "" })) + a2; });
    if (n) { V.n.hd++; h = h.replace(/(<div id="benchout")/, '<i hidden data-v117aiq-hd="1"></i>$1'); }
    return h;
  }
  V.hdFix = hdFix;
  function wrapHd() {
    try {
      i18nAdd();
      if (typeof W.vItemBench !== "function" || W.vItemBench.__v117aiq) return;
      const v0 = W.vItemBench;
      const g = function () { const h = v0.apply(this, arguments); try { return hdFix(String(h)); } catch (e) { err("hd", e); return h; } };
      g.__v117aiq = 1;
      try { vItemBench = g; } catch (e) { W.vItemBench = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.vItemBench !== g) W.vItemBench = g;
    } catch (e) { err("wrapHd", e); }
  }
  V.wrapHd = wrapHd;

  /* ════════════ 包む：brain（質問を控える）＝全部の層の読み込みの後 ════════════ */
  function wrapBrain() {
    try {
      if (typeof W.brain !== "function" || W.brain.__v117aiq) return;
      const b0 = W.brain;
      const g = function (q, opts) {
        if (!on()) return b0.apply(this, arguments);
        const q0 = String((opts && opts.raw) || rawQ(q) || "").trim();
        const ch = q0 ? { q0, t0: Date.now() } : null;
        if (ch) { V.chat = ch; V.cur = null; }
        let r;
        try { r = b0.apply(this, arguments); } catch (e) { if (ch && V.chat === ch) V.chat = null; throw e; }
        if (r && typeof r.then === "function") return r.then((x) => { if (ch && V.chat === ch) V.chat = null; return x; }, (e) => { if (ch && V.chat === ch) V.chat = null; throw e; });
        if (ch && V.chat === ch) V.chat = null;
        return r;
      };
      g.__v117aiq = 1;
      try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.brain !== g) W.brain = g;
    } catch (e) { err("wrapBrain", e); }
  }
  V.wrapBrain = wrapBrain;

  /* ════════════ 12/14 kb_stats：同時に1本・ログインの後に先に読む・質問の時は最大2秒（opt.kbw） ════════════ */
  const KB_CAP = 2000;
  const KBS = (V.kbs = { net: 0, share: 0, pre: 0, wait: 0, hit: 0, out: 0, ok: 0, ms: null, waitMs: null, at: 0 });
  let kbP = null; // 今出ている kb_stats（1本だけ）
  let kb0 = null; // 21.66 の v66kbStats
  const KB0 = () => { try { return (typeof V66KB !== "undefined" && V66KB) ? V66KB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const kbFresh = () => { const K = KB0(); return !!(K && K.st && K.stAt && Date.now() - K.stAt < 6 * 3600 * 1000); };
  function kbFetch(self, args) {
    if (kbP) { KBS.share++; return kbP; }
    const t = Date.now();
    let r0;
    try { r0 = kb0.apply(self, args); } catch (e) { err("kbs", e); return Promise.resolve(null); }
    const p = Promise.resolve(r0).then((x) => { KBS.ms = Date.now() - t; KBS.at = Date.now(); if (x) KBS.ok++; return x; }, (e) => { err("kbs2", e); return null; });
    kbP = p;
    p.then(() => { if (kbP === p) kbP = null; });
    return p;
  }
  V.kbFetch = () => kbFetch(null, [false]);
  function wrapKbStats() {
    try {
      if (typeof W.v66kbStats !== "function" || W.v66kbStats.__v117aiq) return;
      kb0 = W.v66kbStats;
      const g = function (force) {
        if (!on("kbw")) return kb0.apply(this, arguments);
        if (!force && kbFresh()) return kb0.apply(this, arguments); // 6時間以内に読んだ分（通信なし）
        if (!kbP) KBS.net++;
        const p = kbFetch(this, arguments);
        if (force) return p; // 21.66 の先読み（ログインの後）は待ち切る
        // 質問の時（21.66 の v66kbSearch・22.17 src の包み）：最大2秒。届かなければ null（v66kbAll() が 0 のまま＝一次情報なしで頼みを作る。kb_stats は裏で続き、次の質問から使う）
        KBS.wait++;
        const t = Date.now();
        return new Promise((res) => {
          let done = 0;
          const tm = setTimeout(() => { if (done) return; done = 1; KBS.out++; KBS.waitMs = Date.now() - t; res(null); }, KB_CAP);
          p.then((x) => { if (done) return; done = 1; clearTimeout(tm); KBS.hit++; KBS.waitMs = Date.now() - t; res(x); });
        });
      };
      g.__v117aiq = 1;
      g.__v117orig = kb0;
      try { v66kbStats = g; } catch (e) { W.v66kbStats = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v66kbStats !== g) W.v66kbStats = g;
    } catch (e) { err("wrapKbStats", e); }
  }
  V.wrapKbStats = wrapKbStats;
  // ログインの後（同期の起動が終わったら）、手が空いた時に1回だけ先に読む（21.66 の 1.5秒後の先読みは、出ている分を使う＝2本にしない）
  function kbIdle() {
    if (!on("kbw") || !kb0 || kbP || kbFresh()) return;
    const go = () => { try { if (!on("kbw") || kbP || kbFresh()) return; KBS.pre++; KBS.net++; kbFetch(null, [false]); } catch (e) { err("kbIdle", e); } };
    try { if (typeof W.requestIdleCallback === "function") W.requestIdleCallback(go, { timeout: 1000 }); else setTimeout(go, 1000); } catch (e) { err("kbIdle2", e); }
  }
  V.kbIdle = kbIdle;
  function wrapSyncStart() {
    try {
      if (typeof W.syncStart !== "function" || W.syncStart.__v117aiq) return;
      const s0 = W.syncStart;
      const g = function () {
        const r = s0.apply(this, arguments);
        try { if (r && typeof r.then === "function") r.then((x) => { try { if (x && x.ok && !x.skip) kbIdle(); } catch (e) { err("ss2", e); } }, () => { /* 21.66 の側が扱う */ }); } catch (e) { err("ss", e); }
        return r;
      };
      g.__v117aiq = 1;
      try { syncStart = g; } catch (e) { W.syncStart = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.syncStart !== g) W.syncStart = g;
    } catch (e) { err("wrapSyncStart", e); }
  }
  V.wrapSyncStart = wrapSyncStart;

  /* ════════════ 切り替え ════════════ */
  const was = {};
  try { const A = W.V116AIQ; if (A && A.opt) was.num = A.opt.num; } catch (e) { err("was", e); }
  function apply() {
    try {
      const A = W.V116AIQ;
      if (A && A.opt) A.opt.num = (sw && V.opt.qc !== false) ? false : (was.num !== undefined ? was.num : true);
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  Object.defineProperty(V, "sw", { get: () => sw, set: (v) => { sw = !!v; apply(); try { if (typeof W.render === "function" && W.RDX) W.render(); } catch (e) { err("sw", e); } }, enumerable: true });
  apply();
  wrapMerge();
  wrapKbStats();
  wrapSyncStart();
  const later = () => setTimeout(() => { wrapBench(); wrapHd(); wrapBrain(); wrapMerge(); wrapKbStats(); wrapSyncStart(); apply(); }, 0);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later, { once: true });
  else later();
})();
