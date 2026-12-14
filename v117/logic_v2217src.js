/* 22.17 src（第26回 UAT・AI の答えの出どころの見せ方）：V117SRC
   No.778 AI の答えの「一次情報」一覧に無関係な品目（中古車の答えに化粧品・ペットシーツ・家具、アパレルの答えに文房具・雪駄・医療用スクラブ）
     原因：21.66（index.html V66KB）の v66kbSearch は、同期サーバーの kb_search に質問と登録の進出希望国を渡し、返った最大10枚の知識カードを
           そのまま AI の頼みと答えの一覧に使っていた。サーバーは関係するカードが少ないと、ほかの品目・ほかの国のカードで埋める
           （本物で8業種×4問を控えた＝tmp\qa117\src\logs\p_kb.json）。質問で国を聞いても（ベトナム・EU・タンザニア）、登録の進出希望国で探していた。
     直し：・kb_search に渡す国を「質問の国（無ければ登録の進出希望国と案件の国）」にする。
           ・返ったカードのうち「品目がこの商品の分野の言葉に合い、国が上の国か国の指定なし」のものだけを使う（AI の頼みにも、答えの一覧にも）。重なりは1枚に。
           ・答えの一覧は畳まない形にし、選び方を1行（「選び方：分野「中古車」で、国が「タンザニア」か国の指定なしの記録だけ」）。0件なら 0件と書く。
   数の点線と「社内データと出典に見つかりませんでした」が頻出
     原因：21.84（index.html v84cfAnsMark）は、根拠ありの数を ppContext()（商品の登録データ）＋質問＋答えの中の div・a の文字だけから取る。
           ①AI への頼みに入る物流会社の運賃・物流レートDB・案件の確定内容・税の概算の表・為替などは ppContext() に無い＝登録データの数でも点線
           ②登録データの数どうしの計算（足す・掛ける・割る・為替・税を順に掛ける・丸め）が全部「出どころ無し」（21.97 は価格表の段の計算だけ）
     直し：・AI に実際に渡した頼み（sys と q。q は 21.42 の v42Clean に渡る＝全部の層が足し終えた形）を控え、その中の数を「登録データ（どの画面か）」と認める。
             ほかの商品の節・決まりの節（書き方・例）・AI の前の提案の節は認めない。通貨・単位の種類も合わせる（丸い数は種類が合うときだけ）。
           ・答えの中に出ている数どうしの計算で出る数は「その計算」と認める（近くの数だけ・ずれは表示の桁の丸めまで）。
           ・本当に出どころの無い数だけ点線を残し、注記はやさしい1行に。
   切り替え：V117SRC.sw = false で 22.16.2 と同じ（包みを素通し）。V117SRC.opt.<num|calc|foot|kbPick|kbList> = false で1つずつ。
   見張りのタイマー・MutationObserver は使わない（AI の答えが出る時と、知識カードを探す時だけ動く）。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.__v117src) return;
  W.__v117src = 1;
  const V = (W.V117SRC = {
    v: "22.17 src", sw: true, err: null, errs: [],
    opt: { num: true, calc: true, foot: true, kbPick: true, kbList: true },
    n: { ans: 0, dotBefore: 0, dotAfter: 0, reg: 0, calc: 0, caps: 0, kbAsk: 0, kbRaw: 0, kbKept: 0, list: 0, list0: 0 },
    caps: [], log: [], kb: { last: null }, last: null
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const lang = () => { try { const l = String((typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"); return /^en/.test(l) ? "en" : /^zh/.test(l) ? "zh" : /^es/.test(l) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nk = (s) => { try { return String(s == null ? "" : s).normalize("NFKC"); } catch (e) { return String(s == null ? "" : s); } };
  const setG = (name, g) => { try { W[name] = g; } catch (e) { err("set " + name, e); } };

  /* ════════════ 1. 数の取り出し（通貨・単位の種類つき） ════════════ */
  const NUM_RE = /(US\$|USD\s?|HK\$|S\$|NT\$|A\$|C\$|\$|€|EUR\s?|¥|JPY\s?|RMB\s?|CNY\s?)?(\d[\d,]*(?:\.\d+)?)\s?(%|米ドル|ドル|円|元|ユーロ|kg|キロ|トン|m3|立方メートル|個|袋|箱|本|枚|缶|瓶|ケース|カートン|パレット|コンテナ|台|脚|着|足|セット|pcs|units?|cases?|cartons?|bags?|boxes|営業日|日|週間|か月|ヶ月|カ月)?/gi;
  const CUR = { "US$": "$", "USD": "$", "$": "$", "米ドル": "$", "ドル": "$", "¥": "¥", "JPY": "¥", "円": "¥", "€": "€", "EUR": "€", "ユーロ": "€", "HK$": "HKD", "S$": "SGD", "NT$": "TWD", "A$": "AUD", "C$": "CAD", "RMB": "CNY", "CNY": "CNY", "元": "CNY" };
  const QTYU = /^(個|袋|箱|本|枚|缶|瓶|ケース|カートン|パレット|コンテナ|台|脚|着|足|セット|pcs|units?|cases?|cartons?|bags?|boxes)$/i;
  function classOf(pre, unit) {
    const p = String(pre || "").replace(/\s+/g, "").toUpperCase();
    const u = String(unit || "");
    if (p) { const k = Object.keys(CUR).find((x) => x.toUpperCase() === p); if (k) return "cur:" + CUR[k]; }
    if (u) {
      if (CUR[u]) return "cur:" + CUR[u];
      if (u === "%") return "%";
      if (/^(kg|キロ)$/i.test(u)) return "kg";
      if (u === "トン") return "t";
      if (/^(m3|立方メートル)$/i.test(u)) return "m3";
      if (QTYU.test(u)) return "qty";
      if (/日|週間|月/.test(u)) return "day";
    }
    return "";
  }
  const prep = (s) => nk(s).replace(/m³|㎥/g, "m3");
  // 文の中の数。{ v, cls, tok, dec（小数の桁）, approx, at, end }
  function numsOf(text, pre) {
    const s = pre ? String(text) : prep(text);
    const out = [];
    NUM_RE.lastIndex = 0;
    let m;
    while ((m = NUM_RE.exec(s))) {
      if (!m[2]) { NUM_RE.lastIndex = m.index + 1; continue; }
      const v = parseFloat(m[2].replace(/,/g, ""));
      if (!isFinite(v)) continue;
      const before = s.slice(Math.max(0, m.index - 5), m.index);
      const d = (m[2].split(".")[1] || "").length;
      out.push({ v, cls: classOf(m[1], m[3]), tok: m[0].trim(), dec: d, approx: /約|およそ|概算|ほど|≒|≈|approx|about|~|〜$/i.test(before), at: m.index, end: m.index + m[0].length });
    }
    return out;
  }
  const key = (v) => String(Math.round(v * 1e6) / 1e6);
  // 日付・年月・案件番号・根拠の番号は数として読まない（同じ長さの空白に）
  const blank = (m) => " ".repeat(m.length);
  const unDate = (s) => String(s).replace(/\[\d+\](?:\[\d+\])*/g, blank).replace(/\d{4}[-/]\d{1,2}(?:[-/]\d{1,2})?(?!\d)/g, blank).replace(/\d{4}年\d{1,2}月(?:\d{1,2}日)?/g, blank).replace(/[A-Z]{1,5}(?:-[A-Z0-9]{1,6}){1,4}/g, blank);
  // 丸い数（種類が分からないときは出どころにしない）
  const roundish = (v) => (v % 1 === 0) && (v < 100 ? v % 5 === 0 : v % 50 === 0);
  V.numsOf = numsOf;

  /* ════════════ 2. AI に渡した頼み（sys・q）を控える（読むだけ・答えを作っている間だけ） ════════════ */
  const fly = new Set(); // 答えを作っている途中の brain の開始時刻
  function capPush(s, k) {
    try {
      const now = Date.now();
      V.caps = V.caps.filter((c) => now - c.t < 15 * 60000).slice(-9);
      V.caps.push({ t: now, k, s: String(s).slice(0, 160000) });
      V.n.caps++;
    } catch (e) { err("cap", e); }
  }
  try {
    if (typeof W.llmSysPrompt === "function" && !W.llmSysPrompt.__v117src) {
      const s0 = W.llmSysPrompt;
      const g = function () {
        const r = s0.apply(this, arguments);
        try { if (on("num") && fly.size && typeof r === "string") capPush(r, "sys"); } catch (e) { /* 控えだけ */ }
        return r;
      };
      g.__v117src = 1;
      setG("llmSysPrompt", g);
    }
    // 21.42 は、ほかの全部の層が q と sys を足し終えた形を v42Clean に通す＝ここで控える
    if (typeof W.v42Clean === "function" && !W.v42Clean.__v117src) {
      const c0 = W.v42Clean;
      const g = function () {
        const r = c0.apply(this, arguments);
        try { if (on("num") && fly.size && typeof r === "string" && r.length > 30) capPush(r, "v42"); } catch (e) { /* 控えだけ */ }
        return r;
      };
      g.__v117src = 1;
      setG("v42Clean", g);
    }
  } catch (e) { err("capWrap", e); }

  /* ════════════ 3. 頼みの文を節に分け、数ごとに「どの画面の登録データか」 ════════════ */
  const LAB = {
    prod: ["商品情報", "product info", "商品信息", "datos del producto"], price: ["価格表", "price list", "价格表", "lista de precios"],
    "case": ["案件", "case", "案件", "caso"], order: ["受注", "orders", "订单", "pedidos"], fwd: ["物流の見積・運賃", "freight rates", "物流运价", "tarifas de flete"],
    fx: ["為替", "exchange rate", "汇率", "tipo de cambio"], reg: ["規制・関税", "rules & duties", "法规・关税", "normas y aranceles"],
    fb: ["商談記録", "meeting records", "洽谈记录", "registros de reuniones"], buyer: ["バイヤー", "buyers", "买家", "compradores"],
    msg: ["やりとり", "messages", "沟通记录", "mensajes"], task: ["タスク", "tasks", "任务", "tareas"], doc: ["書類", "documents", "单证", "documentos"],
    upl: ["登録した資料", "uploaded files", "上传的资料", "archivos subidos"], data: ["登録データ", "your data", "登记数据", "sus datos"],
    kb: ["STANDAGE の現場の記録", "STANDAGE field records", "STANDAGE 现场记录", "registros de campo de STANDAGE"], web: ["Web の出典", "web sources", "网络出处", "fuentes web"],
    stats: ["通関統計", "customs statistics", "海关统计", "estadísticas aduaneras"], pool: ["全社の傾向", "company-wide trends", "全公司趋势", "tendencias generales"]
  };
  const REGDATA = ["case", "price", "prod", "fwd", "reg", "order", "fb", "buyer", "msg", "fx", "task", "doc", "upl", "data"];
  const labName = (k) => { const a = LAB[k] || LAB.data; return M(a[0], a[1], a[2], a[3]); };
  function secOf(h) {
    const full = String(h || "");
    const title = full.replace(/^[\s#=【]+/, "").replace(/^\[S\d+\]\s*/, "").replace(/^\[/, "").split(/[（(】\]]/)[0];
    if (/同じアカウントの他の商品|他の商品（/.test(full)) return "other";
    if (/書き方|使い方|言葉づかい|優先順位|厳守|根拠の番号|断定しない|育て方|判断できません|（v2\d\.\d+|（v21\.\d+|（22\.\d\d）/.test(full)) return "rule";
    if (/今日やること|30日計画|成長レベル|AIの提案|AI の提案/.test(title)) return "other";
    if (/STANDAGE 一次情報|現場の記録|知識カード/.test(title)) return "kb";
    if (/参考Web|Web情報|Web調査|検索結果/.test(title)) return "web";
    if (/通関統計|貿易統計|上位仕向国|推奨FOB/.test(title)) return "stats";
    if (/全社版|全社知識|全社の傾向|バイヤー台帳|支援案件|週次の進捗|会議メモ|^メッセージ$|スケジュール進捗/.test(title)) return "pool";
    if (/物流|運賃|レート|見積|COURIER|LCL|FCL|レーン|AI物流マン/.test(title)) return "fwd";
    if (/規制|関税|輸入の条件|税の概算|認証/.test(title)) return "reg";
    if (/価格表|価格の条件|販売価格|DDP/.test(title)) return "price";
    if (/バイヤー/.test(title)) return "buyer";
    if (/商談/.test(title)) return "fb";
    if (/やりとり|やり取り|直接メッセージ/.test(title)) return "msg";
    if (/進行中の出荷|出荷案件|案件|確定内容|前提/.test(title)) return "case";
    if (/受注|入金|請求/.test(title)) return "order";
    if (/タスク|進行/.test(title)) return "task";
    if (/書類|ドキュメント/.test(title)) return "doc";
    if (/取り込んだ|アップロード|資料|分析メモ|追加ヒアリング/.test(title)) return "upl";
    if (/寸法|重量|成分|素材|仕様|材質|車両|業種ごとの項目|属性|取引条件|基本情報|会社|商品|バリエーション|SKU|社内データ/.test(title)) return "prod";
    return "data";
  }
  V.secOf = secOf;
  // 頼みの文 → { map: key → Map(種類 → 節), fx: 通貨 → [1単位の円] }
  function srcMap(texts) {
    const map = new Map(), fx = {};
    texts.forEach(({ s, lab0 }) => {
      let cur = lab0 || "data";
      String(s || "").split("\n").forEach((line) => {
        const L = line.trim();
        if (!L) return;
        if (/^(#{1,4}\s|===\s|【)/.test(L)) cur = secOf(L);
        const P = prep(L);
        const isFx = /1\s?[A-Z]{3}\s?=\s?¥\s?\d/.test(P);
        if (isFx) P.replace(/1\s?([A-Z]{3})\s?=\s?¥\s?([\d.,]+)/g, (m0, c, v) => { const x = parseFloat(v.replace(/,/g, "")); if (isFinite(x) && x > 0) { (fx[c] = fx[c] || []); if (!fx[c].includes(x)) fx[c].push(x); } return m0; });
        if (cur === "rule" || cur === "other") return;
        // 案件・前提の節の中の「・海上運賃…」「・関税…」の行は、その画面の名前に（aiq の【この質問の前提】など）
        const lab = isFx ? "fx" : cur === "case" && /^・\s*(海上運賃|輸送|運賃|送料)/.test(L) ? "fwd" : cur === "case" && /^・\s*(関税|規制)/.test(L) ? "reg" : cur;
        numsOf(unDate(P), 1).forEach((x) => {
          const k = key(x.v);
          let m = map.get(k);
          if (!m) map.set(k, (m = new Map()));
          if (!m.has(x.cls)) m.set(x.cls, lab);
        });
      });
    });
    return { map, fx };
  }
  // 頼みの登録データの数を単位の種類ごとに（重さ・容積は全部、金額は商品・案件・価格表・物流の節だけ・種類ごとに60まで）
  function regVals(SM) {
    if (SM.rv) return SM.rv;
    const rv = {};
    SM.map.forEach((m, k) => m.forEach((lab, cls) => {
      if (!cls || cls === "%" || cls === "qty" || cls === "day" || +k === 1) return; // 「(1kg)」「1m³」のような単位の 1 は使わない
      if (isCur(cls) && !["prod", "case", "price", "fwd"].includes(lab)) return;
      const a = (rv[cls] = rv[cls] || []);
      if (a.length < 60) a.push({ v: +k, approx: false, dec: 0 });
    }));
    return (SM.rv = rv);
  }
  // 頼みの中にあるか（種類が合う／種類の分からない数は丸い数でないとき）
  function srcOf(SM, v, c) {
    const m = SM.map.get(key(v));
    if (!m) return "";
    if (c && m.has(c)) return m.get(c);
    // 種類の分からない数（表の中の数など）は、丸い数でなく、小数か 100 以上のときだけ
    if (m.has("") && !roundish(v) && (!c || v % 1 !== 0 || v >= 100)) return m.get("");
    if (!c && !roundish(v)) return m.values().next().value || "";
    return "";
  }
  V.srcMap = srcMap;
  V.srcOf = srcOf;

  /* ════════════ 4. 計算で出る数か（答えに出ている数どうし） ════════════ */
  const isCur = (c) => /^cur:/.test(c || "");
  const CC = { "cur:$": "USD", "cur:€": "EUR", "cur:HKD": "HKD", "cur:SGD": "SGD", "cur:TWD": "TWD", "cur:AUD": "AUD", "cur:CAD": "CAD", "cur:CNY": "CNY" };
  function fxRates(from, to, fx) {
    // from の 1 単位が to の何単位か（候補を全部）
    const y = (c) => (c === "cur:¥" ? [1] : fx[CC[c]] || []);
    const out = [];
    y(from).forEach((a) => y(to).forEach((b) => { if (a && b) out.push(a / b); }));
    return out;
  }
  function tolOf(t) {
    const a = Math.abs(t.v);
    const half = t.dec ? 0.5 * Math.pow(10, -t.dec) + 1e-9 : 0.51;
    let tol = Math.max(0.0005 * a, half);
    if (t.approx && !t.dec) {
      // 「約¥1,520,000」のような丸めた整数は、最後の0でない桁の半分まで（ただし1%まで）
      let u = 1, x = Math.round(a);
      while (x >= 10 && x % 10 === 0) { x /= 10; u *= 10; }
      tol = Math.max(tol, Math.min(0.5 * u, 0.01 * a));
    }
    return tol;
  }
  V.tolOf = tolOf;
  const TAXW = /税|VAT|GST|duty|tax|tariff|関税/i;
  // T：点線の数 [{v,cls,approx,dec,at,ctx}]／O：答えの中の点線でない数 [{v,cls,at}]。戻り：T ごとに how か ""
  // 「約8.2m³」のように丸めた数を掛けたときは、その丸めの幅まで（2%まで）
  const relOf = (o) => (o && o.approx && o.v ? Math.min(0.02, 0.5 * Math.pow(10, -(o.dec || 0)) / Math.abs(o.v)) : 0);
  // RV：頼みの登録データ（商品・案件・価格表・物流）の数（単位の種類ごと）＝「登録の数 × 答えの中の個数」を認める
  function derive(T, O, fx, RV) {
    const res = T.map(() => "");
    const pool = O.slice(0, 160).filter((o) => !(o.cls === "" && o.v >= 1990 && o.v <= 2040 && o.v % 1 === 0));
    const fxv = []; Object.keys(fx).forEach((c) => fx[c].forEach((x) => fxv.push(x)));
    for (let round = 0; round < 4; round++) {
      let added = 0;
      T.forEach((t, ti) => {
        if (res[ti] || !isFinite(t.v)) return;
        const tol = tolOf(t), tv = t.v, tc = t.cls || "";
        const near = (x) => isFinite(x) && Math.abs(x - tv) <= tol;
        const nearby = (o) => o.at == null || t.at == null || (o.at >= t.at - 900 && o.at <= t.at + 300);
        const P = pool.filter(nearby);
        const sameAll = pool.filter((o) => o.cls === tc);
        const same = P.filter((o) => o.cls === tc);
        let how = "";
        // 丸め・為替（答えのどこにあってもよい）
        if (sameAll.some((o) => o.v !== tv && near(o.v))) how = "丸め";
        // 同じ数が答えの別の所で出どころつき（または計算で出た）なら、それと同じ
        if (!how && sameAll.some((o) => o.v === tv)) how = "同じ数";
        const conv = [];
        if (isCur(tc)) pool.filter((o) => isCur(o.cls) && o.cls !== tc).forEach((o) => fxRates(o.cls, tc, fx).forEach((f) => conv.push({ v: o.v * f, at: o.at })));
        if (!how && conv.some((b) => near(b.v))) how = "為替";
        if (!how && V.opt.calc !== false) {
          const base = same.map((o) => ({ v: o.v, approx: o.approx, dec: o.dec })).concat(conv.filter(nearby).map((b) => ({ v: b.v })));
          if (!tc) P.filter((o) => !o.cls).forEach((o) => base.push({ v: o.v, approx: o.approx, dec: o.dec }));
          const nearR = (x, a, b) => near(x) || (isFinite(x) && Math.abs(x - tv) <= Math.abs(x) * (relOf(a) + relOf(b)));
          const mult = P.filter((o) => !isCur(o.cls) && o.v !== 0 && o.v !== 1 && o.cls !== tc).concat(fxv.map((x) => ({ v: x, cls: "" })));
          outer: for (const b of base) {
            for (const m of mult) {
              if (m.cls === "%") { if (near(b.v * m.v / 100)) { how = "％"; break outer; } continue; }
              if (nearR(b.v * m.v, b, m)) { how = "掛け算"; break outer; }
              if (m.v >= 2 && near(b.v / m.v)) { how = "割り算"; break outer; }
            }
          }
          if (!how && same.length >= 2 && tc) {
            const S = same.slice(-24);
            outer2: for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
              if (near(S[i].v + S[j].v)) { how = "足し算"; break outer2; }
              if (near(Math.abs(S[i].v - S[j].v))) { how = "引き算"; break outer2; }
              for (let k = j + 1; k < S.length; k++) if (near(S[i].v + S[j].v + S[k].v)) { how = "足し算"; break outer2; }
            }
          }
          // 足してから個数で割る（「商品代＋送料＋税を300本で割ると1本あたり」）
          if (!how && same.length >= 2 && tc) {
            const S = same.slice(-16);
            const Dv = P.filter((o) => (!o.cls || o.cls === "qty") && o.v >= 2 && o.v % 1 === 0 && o.v <= 1e6);
            const sums = [];
            for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { sums.push(S[i].v + S[j].v); for (let k = j + 1; k < S.length; k++) sums.push(S[i].v + S[j].v + S[k].v); }
            outer5: for (const sm of sums) for (const d of Dv) if (near(sm / d.v)) { how = "足して割る"; break outer5; }
          }
          // 登録データの数 × 答えの中の個数（「パレット1枚 約150kg × 6枚＝約900kg」）
          if (!how && tc && RV && RV[tc] && RV[tc].length) {
            const Cn = P.filter((o) => (!o.cls || o.cls === "qty") && o.v >= 2 && o.v % 1 === 0 && o.v <= 1e6);
            outer6: for (const r of RV[tc]) for (const c of Cn) if (nearR(r.v * c.v, r, c)) { how = "登録データの計算"; break outer6; }
          }
          if (!how && tc === "%") {
            const Q = P.filter((o) => o.cls && o.cls !== "%");
            outer3: for (const a of Q) for (const b of Q) { if (a !== b && a.cls === b.cls && b.v && near(a.v / b.v * 100)) { how = "割合"; break outer3; } }
          }
          if (!how && isCur(tc) && TAXW.test(t.ctx || "")) {
            // 税を順に掛ける（関税→物品税→VAT など。答えに出てくる ％ を出てくる順に・途中を飛ばしてよい・3つまで）
            const R = pool.filter((o) => o.cls === "%" && o.v > 0 && o.v < 100).slice(0, 6).map((o) => o.v / 100);
            const bases = sameAll.concat(conv);
            const subs = [];
            for (let i = 0; i < R.length; i++) { subs.push([R[i]]); for (let j = i + 1; j < R.length; j++) { subs.push([R[i], R[j]]); for (let k = j + 1; k < R.length; k++) subs.push([R[i], R[j], R[k]]); } }
            outer4: for (const b of bases) for (const sb of subs) {
              let c = b.v, sum = 0, last = 0;
              sb.forEach((p) => { last = c * p; c += last; sum += last; });
              // 税の合計・税込みの額・最後の税（VAT＝(本体＋関税＋物品税)×18% など）
              if (near(sum) || near(c) || near(last)) { how = "税の計算"; break outer4; }
            }
          }
        }
        if (how) { res[ti] = how; pool.push({ v: tv, cls: tc, at: t.at }); added++; }
      });
      if (!added) break;
    }
    return res;
  }
  V.derive = derive;

  /* ════════════ 5. 点線の見直し（21.84 v84cfAnsMark の外側を包む） ════════════ */
  const SKIPEL = /^(DETAILS|BUTTON|SCRIPT|STYLE|SELECT|TEXTAREA)$/;
  // 答えの文字を1本に（点線の位置も）。根拠の番号 [3]・日付・案件番号は空白にする（数として読まない）
  function flat(root) {
    let s = "";
    const spans = [];
    const walk = (n) => {
      for (let ch = n.firstChild; ch; ch = ch.nextSibling) {
        if (ch.nodeType === 3) { s += prep(ch.nodeValue); continue; }
        if (ch.nodeType !== 1 || SKIPEL.test(ch.tagName) || (ch.classList && (ch.classList.contains("v84cf-foot") || ch.classList.contains("v66kb")))) continue;
        const blk = /^(BR|P|LI|DIV|TR|TD|TH|H\d|UL|OL|TABLE)$/.test(ch.tagName);
        if (blk) s += "\n";
        const a = s.length;
        walk(ch);
        if (ch.classList && ch.classList.contains("v84cf-num")) spans.push({ el: ch, a, b: s.length });
        if (ch.tagName === "TD" || ch.tagName === "TH") s += " ";
      }
    };
    walk(root);
    return { s: unDate(s), spans };
  }
  function textsFor(q) {
    const first = String(q || "").split("\n").map((x) => x.trim()).filter(Boolean)[0] || "";
    const k = prep(first).replace(/\s+/g, "").slice(0, 24);
    const t0 = fly.size ? Math.min.apply(null, Array.from(fly)) - 1000 : Date.now() - 6 * 60000;
    const C = V.caps.filter((c) => c.t >= t0);
    const qs = C.filter((c) => c.k !== "sys" && k && prep(c.s.slice(0, 4000)).replace(/\s+/g, "").indexOf(k) >= 0);
    const sys = C.filter((c) => c.k === "sys" || (c.k === "v42" && /=== 社内データ ===|# 会社:|# 商品:/.test(c.s.slice(0, 4000)))).slice(-2);
    const T = [];
    qs.slice(-3).forEach((c) => T.push({ s: c.s.replace(first, ""), lab0: "case" }));
    sys.forEach((c) => T.push({ s: c.s, lab0: "data" }));
    return { T, first, nq: qs.length, ns: sys.length };
  }
  function footHtml(nAfter, labs, calc) {
    const ord = Array.from(labs.entries()).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    const sep = M("、", ", ", "、", ", ");
    // 見える文字を 22.16.2 の注記（62字）より増やさない：点線が残るときは登録データの画面を2つまで・ほかの出典は書かない
    // 「登録データ（登録データ、…）」にならないように：画面の分かる出どころがあれば、分からない出どころ（data）は書かない
    const rk = ord.filter((k) => REGDATA.includes(k));
    const reg = (rk.some((k) => k !== "data") ? rk.filter((k) => k !== "data") : []).slice(0, nAfter > 0 ? 2 : 3).map(labName);
    const regOnly = !reg.length && rk.length > 0;
    const oth = nAfter > 0 ? [] : ord.filter((k) => ["stats", "web", "kb", "pool"].includes(k) && labs.get(k) >= 2).slice(0, 2).map(labName);
    const parts = [];
    if (reg.length) parts.push(M("登録データ（", "your data (", "登记数据（", "sus datos (") + reg.join(sep) + M("）", ")", "）", ")"));
    else if (regOnly) parts.push(M("登録データ", "your data", "登记数据", "sus datos"));
    oth.forEach((x) => parts.push(x));
    let s = "";
    if (parts.length) s += M("数の出どころ：", "Where the numbers come from: ", "数字的出处：", "Origen de los números: ") + parts.join(sep) + (calc ? M("と、その計算。", " and calculations from them.", "及其计算。", " y cálculos con ellos.") : M("。", ".", "。", "."));
    if (nAfter > 0) s += (s ? " " : "") + M("点線の" + nAfter + "つは出どころ不明です。確かめてから使ってください。", "The " + nAfter + " dotted number(s) have no known source. Check before use.", "虚线的" + nAfter + "个数字出处不明，请核对后使用。", "Origen desconocido de " + nAfter + " número(s) punteado(s). Verifique antes de usar.");
    return s ? `<p class="v84cf-foot v117src-foot" data-noi18n="1" data-v84cf-num="${nAfter}">${E(s)}</p>` : "";
  }
  function review(r, q) {
    if (!r || typeof r !== "object" || typeof r.a !== "string" || r.a.indexOf("v84cf-num") < 0) return r;
    const tpl = Dc.createElement("template");
    tpl.innerHTML = r.a;
    const F = flat(tpl.content);
    const spans = F.spans;
    const nBefore = spans.length;
    if (!nBefore) return r;
    const X = textsFor(q);
    const SM = srcMap(X.T);
    const all = numsOf(F.s, 1);
    const inSpan = (x) => spans.findIndex((p) => x.at < p.b && x.end > p.a);
    // 点線の数（span の位置の数）と、点線でない数
    const tg = spans.map((p) => {
      const x = all.find((y) => y.at < p.b && y.end > p.a) || numsOf(p.el.textContent)[0] || { v: NaN, cls: "", dec: 0 };
      return { v: x.v, cls: x.cls, dec: x.dec || 0, approx: x.approx || /約|およそ|概算|≒|≈/.test(F.s.slice(Math.max(0, p.a - 5), p.a)), at: p.a, ctx: F.s.slice(Math.max(0, p.a - 40), p.a), tok: p.el.textContent };
    });
    const O = all.filter((x) => inSpan(x) < 0);
    const how = tg.map((t) => (isFinite(t.v) && srcOf(SM, t.v, t.cls) ? "登録データ" : ""));
    tg.forEach((t, i) => { if (how[i]) O.push({ v: t.v, cls: t.cls, at: t.at }); });
    const idx = tg.map((t, i) => i).filter((i) => !how[i]);
    const dv = derive(idx.map((i) => tg[i]), O, SM.fx, regVals(SM));
    idx.forEach((i, j) => { if (dv[j]) how[i] = dv[j]; });
    // 出どころの種類（答えに出ている数から・多い順）
    const labs = new Map();
    all.forEach((x) => { if (!x.cls && x.v < 10) return; const l = srcOf(SM, x.v, x.cls); if (l) labs.set(l, (labs.get(l) || 0) + 1); });
    let nAfter = 0, calc = 0, reg = 0;
    spans.forEach((p, i) => {
      if (how[i]) {
        if (how[i] === "登録データ") reg++; else calc++;
        p.el.replaceWith(Dc.createTextNode(p.el.textContent));
      } else { nAfter++; p.el.title = M("登録データにも出典にも見つからない数です", "Not found in your data or sources", "登记数据和出处中都找不到", "No está en sus datos ni en las fuentes"); }
    });
    tpl.content.normalize();
    tpl.content.querySelectorAll("p.v84cf-foot").forEach((p) => p.remove());
    const rec = { at: Date.now(), q: X.first.slice(0, 60), before: nBefore, after: nAfter, reg, calc, nq: X.nq, ns: X.ns, labs: Array.from(labs.entries()), how: tg.map((t, i) => t.tok + "=" + (how[i] || "×")) };
    V.last = rec; V.log.push(rec); if (V.log.length > 30) V.log.shift();
    V.n.ans++; V.n.dotBefore += nBefore; V.n.dotAfter += nAfter; V.n.reg += reg; V.n.calc += calc;
    let h = tpl.innerHTML;
    if (on("foot")) h += footHtml(nAfter, labs, calc);
    else if (nAfter) h += `<p class="v84cf-foot" data-v84cf-num="${nAfter}">${E(typeof v84cfT === "function" ? v84cfT("点線の数字は、社内データと出典に見つかりませんでした（AI の計算や推定の可能性があります）。見積に使う前に確かめてください。") : "")}</p>`; // eslint-disable-line no-undef
    return Object.assign({}, r, { a: h });
  }
  V.review = review;
  try {
    if (typeof W.v84cfAnsMark === "function" && !W.v84cfAnsMark.__v117src) {
      const m0 = W.v84cfAnsMark;
      const g = function (o, q) {
        const r = m0.apply(this, arguments);
        if (!on("num")) return r;
        try { return review(r, q); } catch (e) { err("review", e); return r; }
      };
      g.__v117src = 1;
      setG("v84cfAnsMark", g);
    }
  } catch (e) { err("markWrap", e); }

  /* ════════════ 6. STANDAGE の現場の記録（知識カード）：この商品の分野・質問の国に合うものだけ ════════════ */
  // 分野ごとの言葉（カードの s〔品目〕に当てる）。no＝含んでいたら外す言葉
  const IND = [
    { k: "sake", re: /酒|焼酎|泡盛|ウイスキー|ワイン|ビール|リキュール|吟醸|sake|whisk|wine/i, nm: ["酒類", "alcoholic drinks", "酒类", "bebidas alcohólicas"], s: /酒|吟醸|焼酎|泡盛|ウイスキー|ワイン|ビール|リキュール|スピリッツ|蒸留/ },
    { k: "car", re: /中古車|自動車|車両|乗用車|トラック|vehicle|\bcars?\b/i, nm: ["中古車", "used cars", "二手车", "autos usados"], s: /中古車|自動車|車両|乗用車|トラック|バス|SUV|二輪|バイク/ },
    { k: "cosme", re: /化粧|コスメ|スキンケア|美容液|セラム|cosme|skin ?care|serum/i, nm: ["化粧品", "cosmetics", "化妆品", "cosméticos"], s: /化粧品|コスメ|スキンケア|美容液|セラム|化粧水|ヘアケア|ボディケア|香水|フレグランス/, no: /容器|原料|資材/ },
    { k: "apparel", re: /アパレル|衣料|衣類|洋服|デニム|ジーンズ|シャツ|ニット|ウェア|apparel|denim|jeans/i, nm: ["衣料", "apparel", "服装", "ropa"], s: /アパレル|衣料|衣類|洋服|デニム|ジーンズ|シャツ|パンツ|ズボン|ニット|ウェア|和装|ファッション|ジャケット|コート/, no: /雑貨|資材|小物|生地|作業|スクラブ|医療|ユニフォーム|空調服|レザー|皮革/ },
    { k: "furn", re: /家具|チェア|椅子|スツール|テーブル|ソファ|furniture|chair|stool/i, nm: ["家具", "furniture", "家具", "muebles"], s: /家具|椅子|チェア|スツール|テーブル|ソファ|インテリア|ベッド|デスク|収納|棚/ },
    { k: "parts", re: /工業|部品|軸受|ベアリング|金型|bearing/i, nm: ["工業部品", "industrial parts", "工业零部件", "piezas industriales"], s: /部品|軸受|ベアリング|工業|金型|継手|バルブ|モーター|機械|工作機|設備|装置/ },
    { k: "med", re: /ガーゼ|救急|ファーストエイド|絆創膏|包帯|衛生用品|医療/i, nm: ["医療・衛生用品", "medical & hygiene goods", "医疗卫生用品", "productos médicos e higiénicos"], s: /医療|衛生|救急|ガーゼ|絆創膏|包帯|ファーストエイド|消毒/ },
    { k: "kitchen", re: /タンブラー|ボトル|水筒|キッチン|調理|保温|tumbler|bottle/i, nm: ["キッチン用品", "kitchenware", "厨房用品", "artículos de cocina"], s: /タンブラー|ボトル|水筒|キッチン|調理|保温|食器|マグ/ },
    { k: "food", re: /食品|抹茶|茶|菓子|調味料|飲料|食材|サプリ|food|tea|matcha/i, nm: ["食品", "food", "食品", "alimentos"], s: /食品|食材|茶|菓子|調味料|飲料|粉|サプリ|農産|水産|麺|米|スイーツ|大福|ケーキ|クーヘン|チョコ|ジャム|醤油|味噌/, no: /酒|吟醸|焼酎|ウイスキー|ワイン|ビール|陶器|食器|容器|機械|製造機|設備|肥料/ },
    { k: "gen", re: /日用品|生活用品|雑貨|日用雑貨/i, nm: ["日用品", "household goods", "日用品", "artículos del hogar"], s: /日用品|生活用品|生活雑貨|雑貨|家庭用品/ }
  ];
  function prodInd() {
    try {
      const d = (typeof D !== "undefined" && D) ? D : null; // eslint-disable-line no-undef
      if (!d) return null;
      const cat = nk(d.cat || ""), it = nk(d.item || "").replace(/ウォールナット|walnut/gi, "");
      // 品名の言葉を先に（「日用品」でも、ガーゼとタンブラーでは関係する記録がちがう）
      return IND.find((r) => r.k !== "gen" && r.k !== "food" && r.re.test(it)) || IND.find((r) => r.re.test(cat)) || IND.find((r) => r.re.test(it)) || null;
    } catch (e) { err("ind", e); return null; }
  }
  V.prodInd = prodInd;
  const EU = ["ドイツ", "フランス", "イタリア", "スペイン", "オランダ", "ベルギー", "オーストリア", "ポーランド", "スウェーデン", "デンマーク", "フィンランド", "アイルランド", "ポルトガル", "ギリシャ", "チェコ", "ハンガリー", "ルーマニア", "ブルガリア", "クロアチア", "スロバキア", "スロベニア", "エストニア", "ラトビア", "リトアニア", "ルクセンブルク", "マルタ", "キプロス"];
  const MID = ["UAE", "サウジアラビア", "カタール", "クウェート", "オマーン", "バーレーン"];
  const ASEAN = ["シンガポール", "タイ", "ベトナム", "マレーシア", "インドネシア", "フィリピン", "カンボジア", "ミャンマー", "ラオス", "ブルネイ"];
  const BASE_CTY = ["アメリカ", "カナダ", "メキシコ", "ブラジル", "イギリス", "スイス", "ノルウェー", "トルコ", "インド", "中国", "香港", "台湾", "韓国", "マカオ", "オーストラリア", "ニュージーランド", "ケニア", "タンザニア", "ナイジェリア", "エジプト", "南アフリカ", "ウガンダ", "ガーナ", "モンゴル", "ロシア", "チリ", "ペルー", "アルゼンチン", "コロンビア", "イスラエル", "パキスタン", "バングラデシュ", "スリランカ", "ネパール"].concat(EU, MID, ASEAN);
  const cN = (s) => { s = String(s || "").trim(); try { if (typeof ctyNorm === "function") return ctyNorm(s); } catch (e) { /* 無い版 */ } try { if (typeof cnorm === "function") return cnorm(s); } catch (e) { /* 無い版 */ } return s; }; // eslint-disable-line no-undef
  function qCtys(q) {
    const s = nk(q);
    const out = [];
    const add = (c) => { c = cN(c); if (c && !out.includes(c)) out.push(c); };
    if (/EU|欧州|ヨーロッパ/.test(s)) EU.forEach(add);
    if (/中東|湾岸/.test(s)) MID.forEach(add);
    if (/ASEAN|東南アジア/.test(s)) ASEAN.forEach(add);
    let names = BASE_CTY.slice();
    try { if (typeof ctyAll === "function") names = names.concat(Array.from(ctyAll() || [])); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    const alias = { "米国": "アメリカ", "アメリカ合衆国": "アメリカ", "英国": "イギリス", "ドバイ": "UAE", "アラブ首長国連邦": "UAE", "豪州": "オーストラリア", "ホーチミン": "ベトナム", "ハノイ": "ベトナム", "ダルエスサラーム": "タンザニア", "モンバサ": "ケニア" };
    Object.keys(alias).forEach((a) => { if (s.indexOf(a) >= 0) add(alias[a]); });
    Array.from(new Set(names)).filter((n) => n && String(n).length >= 2 && n !== "日本").forEach((n) => { if (s.indexOf(n) >= 0) add(n); });
    return out;
  }
  V.qCtys = qCtys;
  function regCtys() {
    const out = [];
    const add = (c) => { c = cN(c); if (c && !out.includes(c)) out.push(c); };
    try { (typeof v66kbTargets === "function" ? v66kbTargets() : []).forEach(add); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    try { const d = (typeof D !== "undefined" && D) ? D : null; if (d && d.ship && d.ship.country) add(d.ship.country); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return out;
  }
  V.regCtys = regCtys;
  // カードを選ぶ：品目が分野の言葉に合い、国が許す国か「国の指定なし」。重なりは1枚
  function pickCards(items, ctys, ind) {
    const seen = new Set();
    const keep = [], drop = [];
    (Array.isArray(items) ? items : []).forEach((c) => {
      if (!c) return;
      const s = nk(c.s || ""), cn = cN(c.cn || "");
      const x = nk(c.x || "").replace(/\s+/g, "").slice(0, 80);
      if (x && seen.has(x)) return;
      seen.add(x);
      const fit = !ind || (ind.s.test(s) && !(ind.no && ind.no.test(s)));
      const cOk = !ctys.length || !cn || ctys.includes(cn);
      (fit && cOk ? keep : drop).push(c);
    });
    keep.sort((a, b) => (a.cn ? 0 : 1) - (b.cn ? 0 : 1));
    return { keep, drop };
  }
  V.pickCards = pickCards;
  function why(ind, ctys) {
    const sep = M("・", ", ", "・", ", ");
    const cs = ctys.length > 3 ? ctys.slice(0, 3).join(sep) + M("など", " etc.", "等", " etc.") : ctys.join(sep);
    const nm = ind ? M(ind.nm[0], ind.nm[1], ind.nm[2], ind.nm[3]) : "";
    if (nm && cs) return M(`分野「${nm}」で、国が「${cs}」か国の指定なしの記録だけ`, `only ${nm} records for ${cs} or with no country`, `仅限“${nm}”领域、国家为“${cs}”或未指定国家的记录`, `solo registros de ${nm} para ${cs} o sin país`);
    if (nm) return M(`分野「${nm}」の記録だけ`, `only ${nm} records`, `仅限“${nm}”领域的记录`, `solo registros de ${nm}`);
    if (cs) return M(`国が「${cs}」か国の指定なしの記録だけ`, `only records for ${cs} or with no country`, `仅限国家为“${cs}”或未指定国家的记录`, `solo registros de ${cs} o sin país`);
    return "";
  }
  V.why = why;
  // 21.66 の v66kbSearch と同じ流れ（個社版・古いサーバーは何もしない）＋国の渡し方と選び方
  try {
    if (typeof W.v66kbSearch === "function" && !W.v66kbSearch.__v117src) {
      const k0 = W.v66kbSearch;
      const g = async function (q, cty) {
        if (!on("kbPick")) return k0.apply(this, arguments);
        /* eslint-disable no-undef */
        try {
          if (!v66kbCust() || V66KB.old) return null;
          if (V66KB.on !== 1 && !V66KB.stAt) await v66kbStats(false);
          if (!v66kbAll()) return null;
        } catch (e) { err("kbGuard", e); return k0.apply(this, arguments); }
        const given = Array.isArray(cty) && cty.filter(Boolean).length ? cty.filter(Boolean).map(cN) : null;
        const qc = given ? [] : qCtys(q);
        const ctys = given || (qc.length ? qc : regCtys());
        const ind = prodInd();
        try {
          const p = syncCall("kb_search", { kid: SYNC.kid, dev: (typeof syncDev === "function") ? syncDev() : {}, q: String(q || "").slice(0, 600), cty: ctys.slice(0, 8), cat: v66kbCat(), n: 10 }, { timeout: 9000 });
          const r = await Promise.race([p, new Promise((res) => setTimeout(() => res(null), 9500))]);
          if (r && r.ok && Array.isArray(r.items)) {
            if (r.stats && V66KB.st) Object.assign(V66KB.st, { cards: r.stats.cards || V66KB.st.cards });
            const P = pickCards(r.items, ctys, ind);
            const items = P.keep.slice(0, 8);
            V.n.kbAsk++; V.n.kbRaw += r.items.length; V.n.kbKept += items.length;
            V.kb.last = { at: Date.now(), q: String(q || "").slice(0, 60), raw: r.items.length, kept: items.length, ind: ind ? ind.k : "", ctys: ctys.slice(0, 8), qCty: qc.length ? 1 : 0, why: why(ind, ctys), drop: P.drop.slice(0, 10).map((c) => [c.cn, c.g, c.s].join("｜")) };
            return { q: String(q || ""), items, asof: r.asof || "", at: Date.now(), v117: { raw: r.items.length, why: V.kb.last.why } };
          }
          if (r && r.reason === "off") V66KB.on = 0;
          if (r && r.error && /unknown op/i.test(String(r.error))) V66KB.old = 1;
        } catch (e) {
          if (/unknown op/i.test(String(e && e.message || e))) V66KB.old = 1;
        }
        /* eslint-enable no-undef */
        return null;
      };
      g.__v117src = 1;
      setG("v66kbSearch", g);
    }
  } catch (e) { err("kbWrap", e); }

  // 答えの一覧：畳まない形・選び方を1行・0件なら 0件（AI の答えの中だけ。ほかの画面の一覧は 21.66 のまま）
  let inFmt = 0;
  function listHtml(S, n) {
    const L = (S && Array.isArray(S.items) ? S.items : []).slice(0, n || 8);
    // 選び方は、その一覧を選んだ時のもの（無ければ今の商品と国で作り直す。前の商品の選び方は使わない）
    const w = (S && S.v117 && S.v117.why) || why(prodInd(), (S && S.v117 && S.v117.ctys) || regCtys());
    const ty = (t) => { try { return typeof v66kbTy === "function" ? v66kbTy(t) : (typeof V66KB_TY !== "undefined" && V66KB_TY[t] ? V66KB_TY[t][0] : t); } catch (e) { return t; } }; // eslint-disable-line no-undef
    const meta = (c) => { try { return typeof v66kbMeta === "function" ? v66kbMeta(c) : [c.cn, c.s].filter(Boolean).join("｜"); } catch (e) { return ""; } }; // eslint-disable-line no-undef
    const head = M("🧭 AI商社マンが参照した STANDAGE の現場の記録（" + L.length + "件・匿名）", "🧭 STANDAGE field records used for this answer (" + L.length + ", anonymized)", "🧭 本次回答参考的 STANDAGE 现场记录（" + L.length + "条・匿名）", "🧭 Registros de campo de STANDAGE usados (" + L.length + ", anónimos)");
    V.n.list++; if (!L.length) V.n.list0++;
    return `<div class="v66kb v117src-kb" data-noi18n="1" data-v117src-kb="${L.length}"><p class="v117src-kbh">${E(head)}</p>${w ? `<p class="v117src-kbw">${E(M("選び方：", "How they were chosen: ", "选择方式：", "Cómo se eligieron: ") + w)}</p>` : ""}${L.length ? `<ol>${L.map((c) => `<li><span class="v66kbt v66kbt-${E(c.t)}">${E(ty(c.t))}</span><span class="v66kbx">${E(c.x)}</span><span class="v66kbm">${E(meta(c))}</span></li>`).join("")}</ol>` : `<p class="v117src-kb0">${E(M("この選び方に合う記録は 0件でした。", "No records matched.", "符合条件的记录为 0 条。", "Ningún registro coincidió."))}</p>`}</div>`;
  }
  V.listHtml = listHtml;
  try {
    if (typeof W.v66kbList === "function" && !W.v66kbList.__v117src) {
      const l0 = W.v66kbList;
      const g = function (S, n) {
        if (!on("kbList") || !inFmt) return l0.apply(this, arguments);
        try { return listHtml(S, n); } catch (e) { err("list", e); return l0.apply(this, arguments); }
      };
      g.__v117src = 1;
      setG("v66kbList", g);
    }
    if (typeof W.ppFormat === "function" && !W.ppFormat.__v117src) {
      const f0 = W.ppFormat;
      const g = function (txt) {
        inFmt++;
        let a;
        try { a = f0.apply(this, arguments); } finally { inFmt--; }
        try {
          // AI が「一次情報・現場の記録」に触れたのに、合う記録が 0件だったとき：0件と書く（無関係な記録で埋めない）
          const K = V.kb.last;
          if (on("kbList") && fly.size && K && K.raw > 0 && !K.kept && K.at >= Math.min.apply(null, [...fly]) - 1000 && typeof a === "string" && a.indexOf("v66kb") < 0 && /一次情報|現場の記録/.test(String(txt || ""))) {
            a += `<div class="v66kb v117src-kb" data-noi18n="1" data-v117src-kb="0"><p class="v117src-kb0">${E(M("STANDAGE の現場の記録：", "STANDAGE field records: ", "STANDAGE 现场记录：", "Registros de campo de STANDAGE: ") + (K.why ? K.why + M("は 0件でした。", ": none.", "为 0 条。", ": ninguno.") : M("合う記録は 0件でした。", "none matched.", "符合的记录为 0 条。", "ninguno coincidió.")))}</p></div>`;
            V.n.list0++;
          }
        } catch (e) { err("list0", e); }
        return a;
      };
      for (const k in f0) { try { g[k] = f0[k]; } catch (e) { /* 写すだけ */ } }
      g.__v117src = 1;
      setG("ppFormat", g);
    }
    if (typeof W.brain === "function" && !W.brain.__v117src) {
      // 答えを作っている間（頼みを控える窓）と、AI が使えないときの一覧（21.66 が答えの後ろに足す details.v66kb）を新しい形に
      const b0 = W.brain;
      const fix = (x) => {
        try {
          if (!on("kbList") || !x || typeof x !== "object" || typeof x.a !== "string" || x.a.indexOf("details class=\"v66kb\"") < 0) return x;
          const tpl = Dc.createElement("template");
          tpl.innerHTML = x.a;
          const d = tpl.content.querySelector("details.v66kb");
          if (!d) return x;
          const S = (typeof V66KB !== "undefined" && V66KB && V66KB.cur) ? V66KB.cur : null; // eslint-disable-line no-undef
          const t2 = Dc.createElement("template");
          t2.innerHTML = listHtml(S, 4);
          d.replaceWith(t2.content);
          return Object.assign({}, x, { a: tpl.innerHTML });
        } catch (e) { err("brainList", e); return x; }
      };
      const g = function () {
        if (!on()) return b0.apply(this, arguments);
        const t0 = Date.now() + Math.random() / 1000;
        fly.add(t0);
        let r;
        try { r = b0.apply(this, arguments); } catch (e) { fly.delete(t0); throw e; }
        if (r && typeof r.then === "function") return r.then((x) => { fly.delete(t0); return fix(x); }, (e) => { fly.delete(t0); throw e; });
        fly.delete(t0);
        return fix(r);
      };
      for (const k in b0) { try { g[k] = b0[k]; } catch (e) { /* 写すだけ */ } }
      g.__v117src = 1;
      setG("brain", g);
    }
  } catch (e) { err("listWrap", e); }
})();
