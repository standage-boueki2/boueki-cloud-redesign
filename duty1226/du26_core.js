/* 22.43 */
(function () {
  "use strict";
  const W = window, T = W.V127DUTY;
  const U = W.DU26 && typeof W.DU26 === "object" ? W.DU26 : (W.DU26 = {});
  if (U.__du26 || !T || T.sw === false || typeof T.of !== "function" || typeof T.vat !== "function") return;
  U.__du26 = 1; U.ver = "duty1226";
  if (U.sw === undefined) U.sw = true;
  U.opt = Object.assign({ roll: 1, ctx: 1, reg: 1, pre: 1, off: 1, fix: 1, late: 1, say: 1, px: 1, tax: 1, ui: 1 }, U.opt || {});
  U.err = null; U.errs = []; U.n = {};
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); U.err = m; U.errs.push(m); if (U.errs.length > 30) U.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { U.n[k] = (U.n[k] | 0) + 1; };
  const on = (k) => U.sw !== false && (!k || !!U.opt[k]);
  const lang = () => { try { return T.lang(); } catch (e) { return 0; } };
  const M = (ja, en, zh, es) => [ja, en, zh, es][lang()] || ja;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const digits = (s) => String(s == null ? "" : s).replace(/[^\d]/g, "");
  const canon = (c) => { try { return T.canon(c); } catch (e) { return String(c || ""); } };
  const nk = (s) => { try { return String(s == null ? "" : s).normalize("NFKC"); } catch (e) { return String(s || ""); } };
  /* eslint-disable no-undef */
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  /* eslint-enable no-undef */
  // 包む時に、前の層の印（__v117aiq など）を写す。写さないと、前の層が読み込みの後にもう一度包む
  const marks = (a, b) => { try { Object.keys(a).forEach((k) => { b[k] = a[k]; }); } catch (e) { /* 印だけ */ } b.__du26 = 1; return b; };
  const wrap = (n, mk) => { try { const f = W[n]; if (typeof f !== "function" || f.__du26) { cnt("no_" + n); return false; } W[n] = marks(f, mk(f)); return true; } catch (e) { err("wrap " + n, e); return false; } };

  /* ════════════ ② 2027年の税率（公的な頁か原文を開いて確かめた物だけ） ════════════
     R27＝[国, HS, { g:一般, e:EPA, ag:協定, t:決まった文, n:計算に使う率, s:出どころ, from:その日から, until:その日まで, at:確かめた日, sk:清酒だけ, sp:発泡も, x:別にかかる税 }] */
  const R27 = [["中国","220600",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["28.6%（RCEPの証明あり。証明なしの税率は確認中）","28.6% (with RCEP proof; rate without proof being confirmed)","28.6%（有RCEP证明。无证明时的税率确认中）","28.6% (con prueba del RCEP; tasa sin prueba en revisión)"],"n":null,"ep":1,"s":"cnr","x":"cn","sk":1,"sp":1}],["中国","220890",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["7.1%（RCEPの証明あり。証明なしの税率は確認中）","7.1% (with RCEP proof; rate without proof being confirmed)","7.1%（有RCEP证明。无证明时的税率确认中）","7.1% (con prueba del RCEP; tasa sin prueba en revisión)"],"n":null,"ep":1,"s":"cnr","x":"ex"}],["中国","220830",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["4.5%（RCEPの証明あり。証明なしの税率は確認中）","4.5% (with RCEP proof; rate without proof being confirmed)","4.5%（有RCEP证明。无证明时的税率确认中）","4.5% (con prueba del RCEP; tasa sin prueba en revisión)"],"n":null,"ep":1,"s":"cnr","x":"ex"}],["中国","090210",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["6.8%（RCEPの証明あり。証明なしの税率は確認中）","6.8% (with RCEP proof; rate without proof being confirmed)","6.8%（有RCEP证明。无证明时的税率确认中）","6.8% (con prueba del RCEP; tasa sin prueba en revisión)"],"n":null,"ep":1,"s":"cnr"}],["中国","848210",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["5.7%（RCEPの証明あり。調心・アンギュラ・スラストは3.6%。証明なしの税率は確認中）","5.7% (with RCEP proof; self-aligning, angular contact and thrust types 3.6%; rate without proof being confirmed)","5.7%（有RCEP证明。调心・角接触・推力球轴承3.6%。无证明时的税率确认中）","5.7% (con prueba del RCEP; autoalineables, contacto angular y axiales 3.6%; tasa sin prueba en revisión)"],"n":null,"ep":1,"s":"cnr"}],["韓国","220600",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","g":15,"e":9,"ag":"RCEP","s":"krr","x":"ex","sk":1,"sp":1}],["韓国","220830",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","g":20,"e":12,"ag":"RCEP","s":"krr","x":"ex"}],["韓国","220890",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","g":30,"e":21,"ag":"RCEP","s":"krr","x":"ex"}],["韓国","961700",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","g":8,"e":3.2,"ag":"RCEP","s":"krr"}],["マレーシア","220600",{"from":"2027-01-01","until":"2027-12-31","at":"2026-12-26","t":["純アルコール1LあたりRM25.5（CPTPPの証明でRM9.56）","RM25.5 per 1 L of alcohol (RM9.56 with CPTPP proof)","每1升纯酒精RM25.5（有CPTPP证明RM9.56）","RM25.5 por 1 L de alcohol (RM9.56 con prueba CPTPP)"],"n":null,"ep":1,"s":"my27","x":"ex","sk":1,"sp":1}],["タイ","848210",{"from":"2026-12-26","until":"2027-12-31","at":"2026-12-26","t":["0%","0%","0%","0%"],"n":0,"s":"wtoth"}],["インド","330499",{"from":"2026-12-26","until":"2027-02-01","at":"2026-12-26","g":22,"e":0,"ag":"日印CEPA","s":"in26"}],["インド","848210",{"from":"2026-12-26","until":"2027-02-01","at":"2026-12-26","t":["8.25%（ラジアル玉軸受は、日印CEPAの証明で0%）","8.25% (radial ball bearings 0% with India–Japan CEPA proof)","8.25%（向心球轴承凭日印CEPA证明为0%）","8.25% (rodamientos radiales de bolas: 0% con prueba del CEPA)"],"n":8.25,"ep":1,"s":"in26"}]];
  const S27 = {"cnr":{"p":["RCEP協定 附属書I 中国の譲許表（日本向け・6年目）","RCEP Annex I, China's schedule for Japan (year 6)","RCEP协定附件一 中国对日本减让表（第6年）","RCEP, Anexo I, lista de China para Japón (año 6)"],"u":"https://fta.mofcom.gov.cn/upload/agreementFiles/rcep/rceppdf/04%20Schedules%20-%20CN%20for%20JP_cn.pdf","d":"2027"},"krr":{"p":["RCEP協定 韓国の譲許表（6年目）・一般の税率は韓国の法令","RCEP Korea schedule for Japan (year 6); general rate under Korean law","RCEP协定韩国对日本减让表（第6年）・一般税率依韩国法令","RCEP, lista de Corea para Japón (año 6); tasa general según la ley coreana"],"u":"https://fta.mofcom.gov.cn/upload/agreementFiles/rcep/rceppdf/17%20Schedules%20-%20KR%20for%20JP.pdf","d":"2027"},"my27":{"p":["マレーシア 関税令 P.U.(A) 43/2026（CPTPP・2027年の列）と 384/2025（一般）","Malaysia Customs Duties Orders P.U.(A) 43/2026 (CPTPP, 2027 column) and 384/2025 (general)","马来西亚关税令 P.U.(A) 43/2026（CPTPP・2027年栏）及384/2025（一般）","Malasia, órdenes arancelarias P.U.(A) 43/2026 (CPTPP, columna 2027) y 384/2025 (general)"],"u":"https://www.customs.gov.my/images/06-prosedur/perintah-kastam/perintah/PUA43_2026.pdf","d":"2026-01-30"},"wtoth":{"p":["WTO 関税データベース タイ（2026年の税率）","WTO tariff database, Thailand (2026 rates)","WTO关税数据库 泰国（2026年税率）","Base arancelaria de la OMC, Tailandia (tasas de 2026)"],"u":"https://ttd.wto.org/en/data/idb/applied-duties?member=C764&product=84821000&year=2026","d":"2026-12-05"},"in26":{"p":["インド CBIC 関税率表・財政法2026・日印CEPA の告示 69/2011","India CBIC tariff, Finance Act 2026 and CEPA Notification 69/2011","印度CBIC税则、2026年财政法及日印CEPA通告69/2011","Arancel CBIC de la India, Ley de Finanzas 2026 y Notif. CEPA 69/2011"],"u":"https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy","d":"2026"}};
  const V27 = [["ベトナム","090210",10,"2027-01-01","https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/02/12-vbhn-vpqh.pdf"],["ベトナム","330499",10,"2027-01-01","https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/02/12-vbhn-vpqh.pdf"],["ベトナム","848210",10,"2027-01-01","https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/02/12-vbhn-vpqh.pdf"]]; // 付加価値税：[国, HS, 率, その日から, URL]
  const X27 = {"vn27":["特別消費税が別にかかる（2027-01-01から、20度未満は40%、20度以上は70%）","Special consumption tax also applies (from 1 Jan 2027: 40% below 20% ABV, 70% at 20% ABV or above)","另征特别消费税（2027-01-01起：低于20度40%，20度及以上70%）","Además, impuesto especial (desde el 1 ene 2027: 40% por debajo de 20°, 70% desde 20°)"],"de27f":["ドイツの酒税（2027-01-01から）：15度を超える酒は100Lあたり184ユーロ。15度以下は、発酵だけの酒はかからない。アルコールを足した10度超の酒は122ユーロ。発泡の酒は別の率","German liquor tax (from 1 Jan 2027): €184 per 100 L above 15% ABV. At 15% or below, none if only fermented; €122 if alcohol is added and above 10% ABV. Sparkling drinks have a different rate","德国酒税（2027-01-01起）：超过15度的酒每100升184欧元。15度及以下，仅经发酵的酒不征；添加酒精且超过10度的酒为122欧元。起泡酒适用其他税率","Impuesto alemán (desde el 1 ene 2027): 184 € por 100 L por encima de 15°. Hasta 15°, nada si solo hay fermentación; 122 € si se añade alcohol y supera 10°. Las bebidas espumosas tienen otra tasa"],"de27s":["ドイツの酒税（2027-01-01から）：純アルコール1Lあたり15.64ユーロ","German spirits tax (from 1 Jan 2027): €15.64 per litre of pure alcohol","德国酒税（2027-01-01起）：每升纯酒精15.64欧元","Impuesto alemán (desde el 1 ene 2027): 15,64 € por litro de alcohol puro"],"gb26":["英国の酒税：8.5〜22%の酒は純アルコール1Lあたり £30.62（2027-02-01から £32.01 の予定）","UK alcohol duty: £30.62 per litre of pure alcohol for 8.5–22% ABV (£32.01 planned from 1 Feb 2027)","英国酒税：8.5〜22%的酒每升纯酒精 £30.62（预定2027-02-01起 £32.01）","Impuesto británico: £30,62 por litro de alcohol puro, 8,5–22% (previsto £32,01 desde el 1 feb 2027)"],"gb27":["英国の酒税：8.5〜22%の酒は純アルコール1Lあたり £32.01（2027-02-01から）","UK alcohol duty: £32.01 per litre of pure alcohol for 8.5–22% ABV (from 1 Feb 2027)","英国酒税：8.5〜22%的酒每升纯酒精 £32.01（2027-02-01起）","Impuesto británico: £32,01 por litro de alcohol puro, 8,5–22% (desde el 1 feb 2027)"],"gs26":["英国の酒税：22%を超える酒は純アルコール1Lあたり £33.99（2027-02-01から £35.54 の予定）","UK alcohol duty: £33.99 per litre of pure alcohol above 22% ABV (£35.54 planned from 1 Feb 2027)","英国酒税：超过22%的酒每升纯酒精 £33.99（预定2027-02-01起 £35.54）","Impuesto británico: £33,99 por litro de alcohol puro por encima del 22% (previsto £35,54 desde el 1 feb 2027)"],"gs27":["英国の酒税：22%を超える酒は純アルコール1Lあたり £35.54（2027-02-01から）","UK alcohol duty: £35.54 per litre of pure alcohol above 22% ABV (from 1 Feb 2027)","英国酒税：超过22%的酒每升纯酒精 £35.54（2027-02-01起）","Impuesto británico: £35,54 por litro de alcohol puro por encima del 22% (desde el 1 feb 2027)"]}; // 別にかかる税の文（年明けの文）：鍵 → 4言語
  const XSW = [["ベトナム","vn","2026-12-26","vn27","","2027-12-31"],["ドイツ","ex","2026-12-26","de27f","2206","2027-12-31"],["ドイツ","ex","2026-12-26","de27s","2208","2027-12-31"],["イギリス","gb","2026-12-26","gb26","","2027-01-31"],["イギリス","gb","2027-02-01","gb27","","2028-01-31"],["イギリス","ex","2026-12-26","gs26","2208","2027-01-31"],["イギリス","ex","2027-02-01","gs27","2208","2028-01-31"]]; // [国, 前の鍵, その日から, 新しい鍵, HSの頭（""＝全部）, その日まで]。期限を過ぎたら前の鍵のまま（＝金額は要確認）
  U.R27 = R27; U.S27 = S27; U.V27 = V27; U.X27 = X27; U.XSW = XSW;
  const AG = { RCEP: ["RCEP", "RCEP", "RCEP", "RCEP"], CPTPP: ["CPTPP", "CPTPP", "CPTPP", "CPTPP"], "日EU・EPA": ["日EU・EPA", "Japan–EU EPA", "日欧EPA", "AAE Japón-UE"], 日英EPA: ["日英EPA", "Japan–UK EPA", "日英EPA", "AAE Japón-Reino Unido"], 日タイEPA: ["日タイEPA", "Japan–Thailand EPA", "日泰EPA", "AAE Japón-Tailandia"], 日ベトナムEPA: ["日ベトナムEPA", "Japan–Vietnam EPA", "日越EPA", "AAE Japón-Vietnam"], 日印CEPA: ["日印CEPA", "India–Japan CEPA", "日印CEPA", "CEPA Japón-India"] };
  const pc = (n) => String(n) + "%";
  function txt27(o) { // 書き方は 2026年の表（V127DUTY の txt4）と同じ。画面と計算が「A%→B%」を同じように読む
    if (o.t) return o.t;
    if (o.e != null && o.ag) { const a = AG[o.ag] || [o.ag, o.ag, o.ag, o.ag], k = pc(o.g) + "→" + pc(o.e); return [k + "（" + a[0] + "の証明あり）", k + " (with " + a[1] + " proof)", k + "（有" + a[2] + "证明）", k + " (con prueba del " + a[3] + ")"]; }
    return [pc(o.g), pc(o.g), pc(o.g), pc(o.g)];
  }
  const IX = {};
  R27.forEach((r) => { const o = r[2]; (IX[r[0]] = IX[r[0]] || []).push({ h: r[1], o, t: txt27(o) }); });
  const EU27 = "ドイツ,フランス,イタリア,スペイン,オランダ,ベルギー,ポルトガル,アイルランド,オーストリア,ポーランド,チェコ,ハンガリー,スウェーデン,デンマーク,フィンランド,ギリシャ,ルーマニア,ブルガリア,クロアチア,スロバキア,スロベニア,エストニア,ラトビア,リトアニア,ルクセンブルク,マルタ,キプロス".split(",");
  const isEU = (k) => EU27.indexOf(k) >= 0;
  function row27(k, h) { const L = IX[isEU(k) ? "EU" : k]; if (!L || h.length < 4) return null; let b = null; L.forEach((x) => { if (h.indexOf(x.h) === 0 && (!b || x.h.length > b.h.length)) b = x; }); return b; }
  const vat27 = (k, h) => { let b = null; V27.forEach((x) => { if (x[0] === k && h && h.indexOf(x[1]) === 0 && (!b || x[1].length > b[1].length)) b = x; }); return b; };
  const okSake = (o, p) => { if (!o.sk) return true; let q = ""; try { q = T.sakeOf(p); } catch (e) { q = ""; } return !!q && !(q === "spark" && !o.sp); };
  const live = (o, t) => t >= o.from && (!o.until || t <= o.until);
  const DT = (s) => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(s) || ["", "", "", ""], y = +m[1], n = +m[2], d = +m[3]; return [y + "年" + n + "月" + d + "日", d + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][n - 1] + " " + y, y + "年" + n + "月" + d + "日", d + "-" + n + "-" + y]; };
  const nextT = (x) => { const a = DT(x.o.from); return ["関税は" + a[0] + "から " + x.t[0], "Duty from " + a[1] + ": " + x.t[1], "关税自" + a[2] + "起 " + x.t[2], "Arancel desde el " + a[3] + ": " + x.t[3]]; };
  const nextV = (x) => { const a = DT(x[3]); return ["付加価値税は" + a[0] + "から " + x[2] + "%", "VAT from " + a[1] + ": " + x[2] + "%", "增值税自" + a[2] + "起 " + x[2] + "%", "IVA desde el " + a[3] + ": " + x[2] + "%"]; };
  const join4 = (L) => (L.length < 2 ? L[0] : [L.map((a) => a[0]).join("・"), L.map((a) => a[1]).join("; "), L.map((a) => a[2]).join("・"), L.map((a) => a[3]).join("; ")]);

  const of0 = T.of, vat0 = T.vat; let N0 = T.N27, LAST = null; // LAST＝いま引いた国（年明けの1行は、その国の物を出す）
  T.of = function (c, hs, p) {
    const x = of0.apply(this, arguments);
    if (!on("roll")) return x;
    try {
      const k = canon(c), h = digits(hs), r = row27(k, h), t = T.today();
      if (r && live(r.o, t)) {
        LAST = { k, soon: false, r: null, v: null, vs: false }; if (!okSake(r.o, p)) return null;
        const s = S27[r.o.s] || {}, o = r.o; cnt("y27");
        return { c: k, h: r.h, t: r.t, n: o.n !== undefined ? o.n : o.g, low: !!(o.ep || (o.e != null && o.e < o.g)), x: swX(k, o.x || (x && x.x) || "", t, h), p: s.p || ["", "", "", ""], u: (s.u || "") + (s.add ? o.code || "" : ""), d: s.d || "", at: o.at, until: o.until || "", soon: false, y27: 1 };
      }
      if (x) { x.x = swX(k, x.x, t, h); if (r && t < r.o.from && okSake(r.o, p) && r.t[0] !== x.t[0]) x.soon = true; }
      LAST = { k, soon: !!(x && x.soon), r: x && r && t < r.o.from ? r : null, v: null, vs: false };
    } catch (e) { err("of", e); }
    return x;
  };
  function swX(k, x, t, h) { let y = x; if (x) XSW.forEach((s) => { if (s[0] === k && s[1] === x && t >= s[2] && (!s[5] || t <= s[5]) && (!s[4] || String(h || "").indexOf(s[4]) === 0) && T.XT[s[3]]) y = s[3]; }); return y || ""; }
  T.vat = function (c, hs) {
    const v = vat0.apply(this, arguments);
    if (!on("roll")) return v;
    try {
      const k = canon(c), r = vat27(k, digits(hs)), t = T.today();
      if (r && t >= r[3]) { if (LAST && LAST.k === k) { LAST.v = null; LAST.vs = false; } return { n: r[2], u: r[4], hs: r[1] }; }
      if (!LAST || LAST.k !== k) LAST = { k, soon: false, r: null, v: null, vs: false };
      LAST.v = v && r ? r : null; LAST.vs = !!(v && v.soon);
    } catch (e) { err("vat", e); }
    return v;
  };
  // 「2027年1月に変わります（確かめ直します）」：新しい率を確かめた国では、その率を先に知らせる
  const n27 = () => { if (!on("roll") || !LAST) return N0; const L = []; if (LAST.r) L.push(nextT(LAST.r)); else if (LAST.soon) L.push(N0); if (LAST.v) L.push(nextV(LAST.v)); else if (LAST.vs && L.indexOf(N0) < 0) L.push(N0); return L.length ? join4(L) : N0; };
  try { Object.defineProperty(T, "N27", { configurable: true, enumerable: true, get: () => { try { return n27() || N0; } catch (e) { return N0; } }, set: (v) => { N0 = v; } }); } catch (e) { err("n27", e); }
  if (T.XT) Object.keys(X27).forEach((k) => { T.XT[k] = X27[k]; });
  // 画面の辞書（日本語の文 → 英中西）：前の層と同じ入れ方
  (function () { try { if (typeof I18N === "undefined" || !I18N || !I18N.dict) return; const D0 = I18N.dict, put = (a) => { if (a && a[0]) ["en", "zh", "es"].forEach((l, i) => { if (!D0[l]) D0[l] = {}; if (a[i + 1] && D0[l][a[0]] == null) D0[l][a[0]] = a[i + 1]; }); }; Object.keys(IX).forEach((c) => IX[c].forEach((x) => { put(x.t); put(nextT(x)); })); V27.forEach((x) => put(nextV(x))); Object.keys(X27).forEach((k) => put(X27[k])); } catch (e) { err("dict", e); } })(); // eslint-disable-line no-undef

  // 年が変わる前の税率で計算して確定した DDP の価格：消さずに「税率を見直したため要確認」の印（前の層と同じ扱い）
  const yearRow = (k, h) => { try { return (T.ROWS || []).some((r) => r[0] === (isEU(k) ? "EU" : k) && h.indexOf(r[1]) === 0 && r[2].until === "2026-12-31") || !!row27(k, h); } catch (e) { return false; } };
  if (typeof T.pxOld === "function") {
    const px0 = T.pxOld;
    const y27 = (r) => { try { if (!on("px") || !r || r.term !== "DDP" || !r.in || T.today() < "2027-01-01" || !(String(r.at || "").slice(0, 10) < "2027-01-01")) return false; const h = digits((dd() || {}).hs); if (!yearRow(canon(r.cty), h)) return false; const o = W.v56priceDuty(r.cty); return !o || o.n == null || Math.abs(+r.in.duty - o.n) > 1e-6; } catch (e) { return false; } };
    U.pxY27 = y27;
    T.pxOld = function (r) { return px0.apply(this, arguments) || y27(r); };
    // 価格の画面の知らせの日付：年明けの見直しだけの時は「2027-01-01」
    wrap("openDDP", (f) => function () { const z = f.apply(this, arguments); try { const t = ten(), P = (t && t.ddpPx) || {}, L = Object.keys(P).filter((c) => T.pxOld(P[c])); if (L.length && L.every((c) => y27(P[c]) && !px0(P[c]))) document.querySelectorAll(".v127d-rev").forEach((e) => { if (e.textContent.indexOf(T.CHK) >= 0) e.textContent = e.textContent.replace(T.CHK, "2027-01-01"); }); } catch (e) { err("ddp", e); } return z; });
  }

  // 証明ありの率だけ確かで、証明なしの率がまだ公布されていない行（n が null）：画面の「28.6%」を、DDP の計算に使わない（税率を入れてもらうか CIF・DAP で）
  wrap("v56priceDuty", (f) => function (c) { const o = f.apply(this, arguments); try { if (on("roll") && o && o.n != null) { const x = T.of(c, (dd() || {}).hs, dd()); if (x && x.y27 && x.n == null) { o.n = null; o.alt = null; o.note = ""; cnt("nonum"); } } } catch (e) { err("nonum", e); } return o; });

  /* ════════════ ① 聞かれた国 ════════════ */
  const rawQ = (q) => { try { return W.V117AIQ && W.V117AIQ.rawQ ? W.V117AIQ.rawQ(q) : String(q || ""); } catch (e) { return String(q || ""); } };
  // 質問の国：前の層の読み方が先。読めない時だけ、画面の辞書の国名（英・中・西）と「la UE」などの言い方で読む
  const EUW = /(^|[^A-Za-z])(?:EU|UE)(?![A-Za-z])|European Union|Uni[oó]n Europea|欧盟|歐盟|欧州連合/;
  function asked(q) {
    let L = []; try { L = W.V117AIQ && W.V117AIQ.qCtys ? W.V117AIQ.qCtys(q) || [] : []; } catch (e) { L = []; }
    if (L.length) return L;
    try {
      const s = rawQ(q), out = [], seen = {}, put = (c, i, eu) => { if (i >= 0 && !seen[c]) { seen[c] = 1; out.push(eu ? { c, rep: "ドイツ", eu: 1, i } : { c, rep: c, i }); } };
      const all = EU27.concat((T.ROWS || []).map((r) => r[0]), ["アメリカ", "シンガポール", "香港"]).filter((c, i, A) => c !== "EU" && A.indexOf(c) === i);
      all.forEach((c) => ["en", "zh", "es"].forEach((l) => { const n = ((I18N.dict || {})[l] || {})[c]; if (!n || n.length < 2) return; const m = /[A-Za-z]/.test(n) ? new RegExp("(^|[^A-Za-zÀ-ÿ])" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-zÀ-ÿ])").exec(s) : null; put(c, m ? m.index : /[A-Za-z]/.test(n) ? -1 : s.indexOf(n)); })); // eslint-disable-line no-undef
      const e = EUW.exec(s); if (e && !out.some((x) => isEU(x.c))) put("EU", e.index, 1);
      return out.sort((x, y) => x.i - y.i).slice(0, 3);
    } catch (e) { err("asked", e); return []; }
  }
  const RE_DUTY = /関税|輸入税|税率|\bdut(?:y|ies)\b|\btariffs?\b|关税|關稅|arancel/i, RE_HS = /(^|[^a-zA-Z])HS\s*(?:コード|code|番号|编码)|税番|品目分類/i;
  const otherItem = (q) => { try { const A = W.V130ANS; return !!(A && typeof A.otherItem === "function" && A.otherItem(q)); } catch (e) { return false; } };
  // いま答えている質問（前の層と同じ探し方）
  function chatQ() {
    const L = [W.V117AIQ && W.V117AIQ.chat, W.V116AIQ && W.V116AIQ.chat, W.V113AI && W.V113AI.chat];
    for (let i = 0; i < L.length; i++) { const c = L[i]; if (c && c.q0 && Date.now() - c.t0 < 300000) return String(c.q0); }
    const c = W.V92AI && W.V92AI.chat; return c && c.q && Date.now() - c.at < 300000 ? String(c.q) : "";
  }
  const catK = () => { try { const d = dd() || {}; return d.catKey || (typeof W.catKeyOf === "function" ? W.catKeyOf(d.cat) : "") || ""; } catch (e) { return ""; } };
  // 1つの国の税：{ k, eu, reg:登録の国か, t:4言語の率, ok:確かめた率か, x, v, u, p, at, d, n:年明けの文 }
  function info(c, eu) {
    const d = dd() || {}, k = eu ? "EU" : canon(c), h = digits(d.hs), reg = !!((d.regs || {})[c] || (d.regs || {})[k]);
    const x = T.of(k, h, d), v = k === "EU" ? null : T.vat(k, h), soon = !!((x && x.soon) || (v && v.soon)), n = soon ? T.N27 : null;
    const o = { k, eu: !!eu, reg, x, v, n, t: null, ok: false, p: null, u: "", at: "", d: "" };
    if (x) { o.t = x.t; o.ok = true; o.p = x.p; o.u = x.u; o.at = x.at || T.CHK; o.d = x.d || ""; return o; }
    // 香港・シンガポールの酒、米国：前の層が確かめた率（規制の表の行と同じ引き方）
    try {
      const a = typeof W.regsFor === "function" && k !== "EU" ? W.regsFor(catK(), [k]) : null, r = (d.regs || {})[c] || (a && a[k]), s = r && String(r.duty || "").trim();
      if (s && !/^要確認/.test(s)) { o.t = [s, tr(s, 1), tr(s, 2), tr(s, 3)]; o.ok = true; const y = W.V105PROG && typeof W.V105PROG.duty === "function" ? W.V105PROG.duty(k, d.hs) : null; if (y && y.u) { o.u = String(y.u); o.src = String(y.src || ""); } }
    } catch (e) { err("info", e); }
    return o;
  }
  function tr(s, l) { try { const D0 = I18N.dict[["", "en", "zh", "es"][l]] || {}; return D0[s] || s; } catch (e) { return s; } } // eslint-disable-line no-undef
  U.info = info; U.asked = asked;
  const targets = () => { try { const t = ten() || {}, d = dd() || {}, L = (Array.isArray(t.targets) && t.targets.length ? t.targets : d.targets) || []; return L.map((x) => String((x && x.c) || x || "")).filter(Boolean); } catch (e) { return []; } };

  /* ── AI の材料：「関税・税の決まり」の節に、聞かれた国（と進出希望国）の行を足す ── */
  function ruleLine(o, h) {
    const nm = o.eu ? "EU（関税は EU 共通）" : o.k, v = o.v;
    return "- " + nm + "（販売先国には未登録" + (o.ok ? "・税率は確かめ済み" : "") + "）：関税 " + (o.ok ? o.t[0] : "要確認（この品目の率は、まだ公的な頁で確かめていない。数は書かない）") +
      (o.x ? "（出どころ：" + o.p[0] + " " + o.u + "・確かめた日 " + o.at + "）" : o.u ? "（出どころ：" + (o.src || "") + " " + o.u + "）" : "") +
      "／付加価値税など " + (o.eu ? "国ごとに違う" : v ? (v.n ? v.n + "%" : "なし") : "要確認") + (o.x && o.x.x && T.xt(o.k, o.x.x) ? "／" + T.xt(o.k, o.x.x)[0] : "") + (o.n ? "／" + o.n[0] : "");
  }
  const MK = "\n- この節に無い国・品目の税率と";
  if (typeof T.aiRule === "function") {
    const r0 = T.aiRule;
    T.aiRule = function () {
      let s = r0.apply(this, arguments);
      try {
        if (!on("ctx") || !s) return s;
        const d = dd(); if (!d) return s; const h = digits(d.hs), i = s.indexOf(MK); if (i < 0) return s;
        // 登録の国の行：確かめた日は、その行の日
        let a = s.slice(0, i); const reg = d.regs || {};
        Object.keys(reg).forEach((c) => { const x = T.of(c, h, d); if (x && x.at && x.at !== T.CHK) a = a.split("\n").map((l) => (l.indexOf("- " + c + "：") === 0 ? l.replace("確かめた日 " + T.CHK, "確かめた日 " + x.at) : l)).join("\n"); });
        const q = chatQ(), oi = q && otherItem(q), seen = {}, L = [];
        const add = (c, eu) => { const k = eu ? "EU" : canon(c); if (!k || k === "日本" || seen[k] || reg[c] || reg[k] || L.length > 7) return; seen[k] = 1; L.push(ruleLine(info(c, eu), h)); };
        [q].concat(typeof flyQ === "function" ? flyQ() : []).filter((x, i, A) => x && A.indexOf(x) === i).forEach((y) => asked(y).forEach((x) => add(x.c, x.eu || x.c === "EU"))); // 予備の AI に切り替わる時は、頼みの文が作り直される。待っている質問の国も入れる
        targets().forEach((c) => add(c, canon(c) === "EU"));
        if (L.length) cnt("ctx");
        const g = Object.keys(reg).some((c) => { const x = T.of(c, h, d); return x && x.low; }) || L.some((l) => /%→/.test(l));
        return a + (L.length ? "\n" + L.join("\n") : "") + s.slice(i).replace(/\n*$/, "\n") +
          (L.length ? "- 「税率は確かめ済み」の行は、公的な頁で確かめた率。ほかの節に「関税は要確認」とあっても、関税を聞かれたら「要確認」と書かずに、この行の率で答える。書類・手続きは、まだ調べていないと書く\n" : "") +
          (g ? "- 質問の前提にある「関税 〇%」は、EPA を使わない時の率（計算用）。「A%→B%」の国は、A% と B% の両方と、B% になる条件（原産地の証明）を書く\n" : "") +
          (oi ? "- この節の率は、選んでいる商品（HS " + String(d.hs || "") + "）の率。質問がほかの品目の時は、この率を使わない\n" : "");
      } catch (e) { err("rule", e); return s; }
    };
    U.rule0 = r0;
  }
  /* ── AI の材料：「確かめた規制」の節。国の見出しだけが外れて、中身が国名なしで残らないように、1行ごとに国名を付ける ── */
  (function () {
    const R = W.V127REG; if (!R || typeof R.ctx !== "function" || R.ctx.__du26) return;
    const c0 = R.ctx;
    R.ctx = marks(c0, function () {
      const s = c0.apply(this, arguments);
      try {
        if (!on("reg") || !s) return s; let c = ""; const reg = Object.keys((dd() || {}).regs || {});
        return String(s).split("\n").map((l) => {
          if (/^## /.test(l) || !l.trim()) { if (/^## /.test(l)) c = ""; return l; }
          const m = reg.find((k) => l.indexOf(k + "の規制（") === 0); if (m) { c = m; return l; }
          if (!c) return l;
          return /^・/.test(l) ? "・〔" + c + "〕" + l.slice(1) : /^結論：/.test(l) ? "結論〔" + c + "〕：" + l.slice(3) : l;
        }).join("\n");
      } catch (e) { err("reg", e); return s; }
    });
  })();

  /* ── 答えの頭の前提の行：「中国 関税 40%」→「中国 関税 40%→30.5%（RCEPの証明あり）」 ── */
  const LB = () => M(" 関税 ", " duty ", " 关税 ", " arancel ");
  let PORT = null;
  // 画面の辞書に無い港の名前（着く港）
  const PN = { "ポートケラン": ["Port Klang", "巴生港", "Port Klang"], "上海": ["Shanghai", "上海", "Shanghái"], "ルアーブル": ["Le Havre", "勒阿弗尔", "El Havre"], "フェリクストウ": ["Felixstowe", "费利克斯托", "Felixstowe"], "ジャカルタ": ["Jakarta", "雅加达", "Yakarta"], "シドニー": ["Sydney", "悉尼", "Sídney"], "ナバシェバ": ["Nhava Sheva", "那瓦舍瓦", "Nhava Sheva"], "バンクーバー": ["Vancouver", "温哥华", "Vancouver"], "マニラ": ["Manila", "马尼拉", "Manila"], "サントス": ["Santos", "桑托斯", "Santos"] };
  function preL(p, cs) {
    const l = lang(); let s = p;
    try {
      if (!PORT) PORT = Object.keys((I18N.dict || {}).en || {}).filter((k) => /^[^\s<>（）。、]{2,8}港$/.test(k)); // eslint-disable-line no-undef
      PORT.concat(cs, Object.keys((dd() || {}).regs || {})).filter((k, i, A) => k && A.indexOf(k) === i).sort((a, b) => b.length - a.length).forEach((k) => { const t = tr(k, l), v = t === k && PN[k] ? PN[k][l - 1] : t, e = E(k); if (v !== k && s.indexOf(e) >= 0) s = s.split(e).join(E(v)); });
      s = s.replace(/(\d)(?:本|個|箱|袋|缶|枚|台|着|点|足|冊|瓶|セット|ケース|パック)(?= ×| x|<|\/| \/|／)/g, "$1" + ["", " units", "件", " uds."][l]);
    } catch (e) { err("preL", e); return p; }
    return s;
  }
  function fixPre(x) {
    try {
      if (!on("pre") || !x || typeof x.a !== "string" || x.a.indexOf('data-v117aiq="pre"') < 0) return x;
      const P = W.V117AIQ && W.V117AIQ.cur; if (!P || !Array.isArray(P.per) || otherItem(P.q0)) return x;
      const h = digits((dd() || {}).hs);
      x.a = x.a.replace(/<p class="v116aiq-pre v117aiq-pre"[\s\S]*?<\/p>/, (p) => {
        let s = p;
        P.per.forEach((e) => {
          if (!e || !e.duty || e.duty.ng) return; const o = T.of(e.eu ? "EU" : e.c, h, dd()); if (!o || !o.t || o.ban) return;
          const d1 = (e.duty.items || []).find((i) => /関税/.test(i.nm)), head = E((e.eu ? "EU" : e.c) + LB()), was = head + E(d1 ? d1.rate + "%" : M("要確認", "to be confirmed", "待确认", "por confirmar")), now = head + E(T.L4(o.t));
          if (was === now || s.indexOf(was) < 0) return; const i = s.indexOf(was), nx = s.charAt(i + was.length); if (nx === "→" || /[\d.]/.test(nx)) return;
          s = s.slice(0, i) + now + s.slice(i + was.length); cnt("pre");
        });
        return lang() ? preL(s, [].concat.apply([], P.per.map((e) => { const n = (e && e.lane) || {}, r = n.r || {}; return [e && e.c, n.pol, n.pod, r.pol, r.pod]; })).filter((k) => typeof k === "string")) : s;
      });
    } catch (e) { err("pre", e); }
    return x;
  }
  wrap("v92aiPost", (f) => function () { const r = f.apply(this, arguments), z = (x) => bx(fixPre(x)); return r && typeof r.then === "function" ? r.then(z) : z(r); });

  /* ── 相談の質問と、その質問のための AI への頼み ── */
  const QS = [], NOANS = /^(?:translate|legal|tc|tcdesk|doc85)$/, line1 = (s) => String(s || "").split("\n")[0].trim();
  function qPush(q0) {
    try {
      const q = rawQ(q0).trim(); if (q.length < 2) return; const ks = [q.slice(0, 200)], A = W.V130ANS; let parts = [];
      try { const h = A && typeof A.hear === "function" ? A.hear(q0) : null, k = h && h.q ? rawQ(h.q).trim().slice(0, 200) : ""; if (k && ks.indexOf(k) < 0) ks.push(k); } catch (e) { /* 読み替えなし */ }
      try { const P = typeof W.v70mktSplit === "function" ? W.v70mktSplit(q0) : null; if (Array.isArray(P) && P.length > 1) parts = P.map((x) => String(x).trim()); } catch (e) { parts = []; }
      QS.push({ q, ks, parts, at: Date.now() }); if (QS.length > 10) QS.shift();
    } catch (e) { err("qpush", e); }
  }
  // どの質問のための頼みか：頼みの文の頭（質問の所）で見る。前のやりとりの文には合わせない
  function qOf(q) {
    try {
      const h = rawQ(q), l1 = line1(q), t = Date.now(); let b = null, n = 0;
      QS.forEach((x) => { if (t - x.at > 300000) return; x.ks.forEach((k) => { if (k.length >= n && h.indexOf(k) >= 0) { b = x; n = k.length; } }); });
      if (!b && l1.length > 3) QS.forEach((x) => { if (t - x.at <= 300000 && x.parts.indexOf(l1) >= 0) b = x; });
      return b;
    } catch (e) { err("qof", e); return null; }
  }
  const flyQ = () => { const t = Date.now(); return on("late") ? QS.filter((x) => x.fly > 0 && t - x.at <= 300000).map((x) => x.q) : []; };
  const SAYH = "【関税の率（公的なページで確かめた物）】";
  function sayOf(c, q) {
    const l1 = line1(q), p = c.parts.indexOf(l1) >= 0 ? l1 : c.q; if (!RE_DUTY.test(nk(p)) || otherItem(c.q)) return ""; // 問いごとに頼む時は、関税を聞いている問いだけ
    const a = asked(p), l = lq(c.q);
    const L = (a.length ? a : asked(c.q)).map((x) => info(x.c, x.eu || x.c === "EU")).filter((o) => o.ok && o.x).map((o) => "・" + (o.k === "EU" ? "EU（関税は EU 共通）" : o.k) + "：" + o.t[0] + (l ? "［" + CN(o.k, l) + ": " + o.t[l] + "］" : "") + "（" + o.p[0] + "・確かめた日 " + o.at + "）" + (o.n ? "。" + o.n[0] : ""));
    return L.length ? SAYH + "\n" + L.join("\n") + "\n・関税を聞かれているので、結論の文に、この率をそのまま書く。この率を「要確認」「登録データに無い」と書かない。「A%→B%」は、原産地の証明が無い時は A%、ある時は B%\n・別にかかる税・書類・手続きで、まだ確かめていない物は、その物だけを「要確認」と書く" : "";
  }
  U.sayOf = (q) => { const c = qOf(q); return c ? sayOf(c, q) : ""; };
  wrap("llmAsk", (f) => function (q, mx, opts) {
    let a = arguments, c = null;
    try {
      c = typeof q === "string" && QS.length && !NOANS.test(String((opts && opts.task) || "")) ? qOf(q) : null;
      if (c) {
        a = [].slice.call(arguments);
        if (on("late") && !(opts && opts.__ans)) { a[2] = Object.assign({}, opts, { __ans: 1 }); cnt("late"); }
        // 質問から始まる頼み（相談の答え）だけに足す。分類などの頼みには足さない
        const h = rawQ(q).replace(/^【[^】\n]*】[^\n]*\n/, "").trim();
        c.fly = (c.fly || 0) + 1;
        if (on("say") && q.indexOf(SAYH) < 0 && (c.ks.some((k) => h.indexOf(k) === 0) || c.parts.indexOf(line1(h)) >= 0)) { const s = sayOf(c, h); if (s) { a[0] = q.replace(/\s+$/, "") + "\n\n" + s; cnt("say"); } }
      }
    } catch (e) { err("ask", e); a = arguments; }
    const r = f.apply(this, a); if (c && r && typeof r.then === "function") { const z = () => { c.fly = Math.max(0, (c.fly || 1) - 1); }; r.then(z, z); } return r;
  });

  /* ── 本物の AI の答え：確かめた率がある国の関税を「要確認」と書いた文は、その率に直す（数のまちがいは前の層が直す） ── */
  (function () {
    const A = W.V130ANS; if (!A || typeof A.dutyFix !== "function" || A.dutyFix.__du26) return;
    let QX = ""; // いま点検している答えの、頼みの文（質問＋アプリが添えた材料）
    // 届いた答えは、その頼みの質問で点検する（待つ間に、別の質問をしていることがある）
    if (typeof A.exit === "function" && !A.exit.__du26) { const x0 = A.exit; A.exit = marks(x0, function (txt, q) { const c = on("late") ? qOf(String(q || "")) : null, k = A.askNow, k0 = QX; QX = String(q || ""); if (c) A.askNow = c.q.slice(0, 600); try { return x0.apply(this, arguments); } finally { QX = k0; if (c) A.askNow = k; } }); }
    // 決まり文句（英語・スペイン語の「一般的な目安（要確認）」）は、AI への指示の中にも書いてある。前の層の「指示の文が漏れていないか」の点検が、これを漏れと読み違えて、その行（いちばん大事な1行目）をまるごと消していた。点検の間だけ、行の頭にある物を印に替えておく（指示の文そのもの〔引用符の中〕は替えない＝漏れの点検はいままでどおり働く）
    const GG = "General guidance \\(to be confirmed\\)|Orientaci[oó]n general \\(por confirmar\\)|一般的な目安です（要確認）|一般参考（需确认）", GGA = new RegExp("^(\\s*(?:[-・•]\\s*)?(?:\\*\\*)?(?:(?:結論|Conclusion|Conclusi[oó]n|结论)[:：]\\s*)?)(" + GG + ")", "gim"), GG1 = new RegExp("^\\s*(?:\\*\\*)?(?:" + GG + ")(?:\\*\\*)?\\s*[:：。.]?\\s*(?:\\*\\*(?=\\s))?\\s*", "i");
    // 前の層の「指示の文が漏れていないか」の点検は、頼みの文の後ろ9,000字を指示の文と見なす。ところが、覚えている頼みの文は直近2回分がつながっていて、その範囲に2回目の分の登録データ（取引条件・価格表など）と、質問に添えた材料まで入る。だから2つ目の質問からは、登録データを引いた正しい文（価格表の行など）まで「漏れ」として消していた。
    // 点検に渡す時だけ、［決まりの文（全部の回）］［空き］［登録データ・質問］の順に並べ替える（中身は1字も減らさない＝会社名や連絡先の点検は同じ）
    const SD = "=== 社内データ ===", TOP = "## 安全のルール", RJ = /\n【(?:MOQ・港|根拠の番号|優先順位（全社版）)/, PAD = "\n".repeat(9001);
    const rules1 = (C) => {
      try {
        const r = C && C.raw; if (typeof r !== "string" || r.indexOf(SD) < 0) return C;
        const S = QX && r.length > QX.length + 1 && r.slice(-QX.length) === QX ? r.slice(0, -QX.length - 1) : r; let R = "", T = "", p = 0, q0 = 0;
        for (let g = 0; g < 9; g++) { // 決まり → 社内データ → 決まり（1回目の後ろ＋2回目の前）→ 社内データ → 決まり、の順に並んでいる
          const i = S.indexOf(SD, p); if (i < 0) break;
          let a = S.lastIndexOf(TOP, i); if (a < p) a = i - p > 6000 ? i - 3000 : p; // 前に別の頼みの文がある時は、社内データのすぐ前だけを決まりと見る
          const n = S.indexOf(SD, i + 9), e = n < 0 ? S.length : n, z = S.slice(i, e).search(RJ); q0 = z < 0 ? 0 : 1;
          T += S.slice(p, a) + "\n" + S.slice(i, z < 0 ? e : i + z) + "\n"; R += S.slice(a, i) + "\n"; p = z < 0 ? e : i + z;
        }
        if (q0) { R += S.slice(p); p = S.length; }
        T += S.slice(p) + r.slice(S.length); cnt("rules"); return Object.assign({}, C, { raw: R + PAD + "\n" + SD + "\n" + T });
      } catch (e) { err("rules", e); return C; }
    };
    U.rules1 = (C, q) => { const k = QX; QX = String(q || ""); try { return rules1(C); } finally { QX = k; } };
    if (typeof A.clean === "function" && !A.clean.__du26) {
      const c0 = A.clean;
      A.clean = marks(c0, function (txt, C, o) {
        if (!on("late") || typeof txt !== "string" || (o && o.data)) return c0.apply(this, arguments);
        const C1 = rules1(C); if (txt.search(GGA) < 0) return c0.call(this, txt, C1, o);
        const K = [], t = txt.replace(GGA, (m, h, x) => { K.push(x); return h + "\uE102" + String.fromCharCode(0xE200 + K.length - 1) + "\uE103"; }), z = c0.call(this, t, C1, o);
        if (z && typeof z.t === "string") z.t = z.t.replace(/\uE102([\uE200-\uF8FF])\uE103/g, (m, x) => K[x.charCodeAt(0) - 0xE200] || ""); cnt("gg"); return z;
      });
    }
    const f = A.dutyFix;
    const TAXW = "酒税|特別消費税|消費税|付加価値税|物品税|VAT|GST|SST|(?:special )?consumption tax(?:es)?|value[- ]added tax(?:es)?|goods and services tax|excise(?: dut(?:y|ies)| tax(?:es)?)?|(?:liquor|alcohol|spirits|sin) (?:tax(?:es)?|dut(?:y|ies))|sales tax|增值税|消费税|酒税|货物税|商品及服务税|IVA|impuestos? (?:especial(?:es)?|al consumo|al valor|sobre el valor|sobre el alcohol|a las bebidas)";
    const NOT = new RegExp(TAXW + "|書類|手続|手順|通関|日数|期間|費用|運賃|HS ?コード|品目番号|document|procedure|clearance|HS code|单证|文件|手续|documento|tr[aá]mite", "i");
    const UNK = [
      /関税(?:率)?(?:は|が|も|について(?:は)?|：|:)?([^。\n%％]{0,40}?)(?:要確認|確認が必要|未確認|不明|分かりません|わかりません|確認でき(?:ません|ていません|ない)|確かめられません|確定できません|断定できません|お答えできません|お伝えできません|未登録|(?:登録|記載|データ)(?:が|は)?(?:ありません|されていません))[^。\n%％]{0,30}(?:。|$)/g,
      /\b(?:the )?(?:import )?(?:dut(?:y|ies)|tariffs?)(?: rates?)?\b([^.\n%]{0,72}?)(?:to be confirmed|needs? (?:to be )?confirm\w*|unconfirmed|not (?:yet )?(?:been )?confirmed|unknown|not available|not registered)[^.\n%]{0,40}(?:\.(?=[\s*]|$)|$)/gi,
      /(?:[^。！？：:，,；;|\n%％*]{0,34}的)?关税(?:税)?率?([^。\n%％]{0,24}?)(?:待(?:进一步)?确认|(?:尚|仍|还)?需(?:要)?(?:进一步)?确认|(?:尚|还)?未(?:经)?确认|尚不明确|无法确认|没有登记|未登记)[^。\n%％]{0,24}(?:。|$)/g,
      /(?:\b(?:el|la|los|las) )?(?:\b(?:tasa|tipo|tarifa|porcentaje)s? (?:del? )?)?\b(?:arancel(?:es|ari[oa]s?)?|derechos? de (?:importaci[oó]n|aduana))\b([^.\n%]{0,80}?)(?:por confirmar|(?:sin|debe|deben|necesita) confirmar(?:se)?|no (?:est[aá]n?|se han?|ha sido|han sido)(?: a[uú]n)? confirmad[oa]s?|desconocid[oa]s?|no disponibles?)[^.\n%]{0,40}(?:\.(?=[\s*]|$)|$)/gi];
    // 動詞が先の言い方（Cannot determine China’s import duty …）：文ごと率に替える
    const UNK2 = [null, /(^|[.!?:：]\s+|\n)((?:\*\*)?(?:(?:I|we|the app|it)\s+)?(?:cannot|can['’]t|could not|couldn['’]t|am unable to|unable to|not possible to)\s+(?:determine|confirm|state|provide|give|verify|answer)\b(?:[^.\n%]|\.(?=\d)){0,60}?\b(?:dut(?:y|ies)|tariffs?)\b(?:[^.\n%]|\.(?=\d)){0,140}\.?)(?=\s|$)/i, /(^|[。！？：:]\s*|\n)((?:\*\*)?(?:无法|不能)(?:判断|确定|确认|提供|回答)[^。\n%％]{0,40}关税[^。\n%％]{0,60}。?)/, /(^|[.!?:]\s+|\n)((?:\*\*)?No (?:se )?(?:puede|puedo|es posible) (?:determinar|confirmar|indicar|dar)\b(?:[^.\n%]|\.(?=\d)){0,60}?\barancel(?:es)?\b(?:[^.\n%]|\.(?=\d)){0,140}\.?)(?=\s|$)/i];
    const BOTH = new RegExp("関税(?:率)?(?:と|・|や|、|および|及び)(?=(?:" + TAXW + ")[^。\\n%％]{0,16}(?:要確認|未確認|不明|確認が必要))"); // 「関税と酒税は要確認」：酒税の方は残す
    const DUTYW = /関税(?:率)?|税率|(?:import )?dut(?:y|ies)|tariffs?|关税|arancel(?:es)?|RCEP|CPTPP|EPA|FTA|協定|証明|proof|证明|prueba/gi;
    // もう関税の率を書いているか：関税・協定の言葉のすぐ後ろの率だけを見る（ほかの税の率を、関税の率と取り違えない）
    const wrote = (s0, t) => {
      const s = nk(s0).replace(/(\d),(\d{1,2})(?=\s*(?:%|por ciento))/g, "$1.$2"), T0 = nk(t), P = (T0.match(/\d+(?:\.\d+)?(?=\s*%)/g) || []).map(Number); if (s.indexOf(T0.split("(")[0].trim()) >= 0) return true;
      if (!P.length) return (T0.match(/\d+(?:\.\d+)?/g) || []).filter((n) => n.length > 1).some((n) => new RegExp("(^|[^\\d.])" + n.replace(".", "\\.") + "(?![\\d.])").test(s));
      let m; DUTYW.lastIndex = 0; const tw = new RegExp(TAXW, "i");
      while ((m = DUTYW.exec(s))) { const g = s.slice(m.index + m[0].length, m.index + m[0].length + 130).split(/[。\n]|\.\s/)[0], r = /^([^%]{0,118}?)(\d+(?:\.\d+)?)\s*(?:%|パーセント|percent|por ciento)/i.exec(g); if (r && !tw.test(r[1]) && P.some((n) => Math.abs(n - +r[2]) < 0.051)) return true; }
      return false;
    };
    // 率に直した後に残る「登録データに確認済みの税率がない」の文（食い違うので外す）
    const NV1 = /データ|登録|確認済み|確かめた|registered|\bdata\b|records?|confirmed|登记|数据|已确认|datos|registr|confirmad/i, NV2 = /税率|関税|値|\brates?\b|dut(?:y|ies)|tariff|关税|arancel|\btasas?\b/i, NV3 = /ありません|見当たりません|含まれていません|されていません|確認できません|\bno\b|\bnot\b|n't\b|missing|没有|未登记|未确认|\bsin\b/i;
    const NVU = /(?:(?:どちら|両方|いずれ)[^。\n%％]{0,12}(?:税)?率[^。\n%％]{0,16}(?:要確認|確認が必要|未確認)|\b(?:neither|nor)\b[^\n%]{0,120}\brates?\b|\b(?:both|either|these|the)\s+rates?\b[^.\n%]{0,30}(?:confirm|verif)|(?:两种|两个|均|都)[^。\n%％]{0,8}税率[^。\n%％]{0,12}(?:确认|核实)|\bambas tasas\b[^.\n%]{0,40}confirm)/i;
    const noval = (t) => ((NV1.test(t) && NV2.test(t) && NV3.test(t)) || NVU.test(t)) && !NOT.test(t) && !/\d\s*[%％]/.test(t);
    // 前の層の点検に見せない割合：ほかの税の率（特別消費税率 40%・10% の VAT）、利益や値引きの割合、年明けの関税の率。見せると「関税の率のまちがい」と読み違えて、正しい文を置き換えてしまう
    const TOK = new RegExp("(関税|輸入税|\\b(?:import |customs )?dut(?:y|ies)\\b|\\btariffs?\\b|关税|關稅|\\barancel(?:es)?\\b)|(" + TAXW + "|個別消費税|売上税|営業税|砂糖税)|(価格|値段|代金|送料|運賃|原価|売価|売値|小売|利益|粗利|マージン|手数料|利率|金利|保険|シェア|市場|需要|成長|割引|値引|支払|前払|前金|残金|頭金|度数|アルコール|含有|精米|price|costs?|margin|profit|share|market|growth|deposit|advance|balance|alcohol|discount|freight|价格|成本|利润|份额|定金|预付|酒精|折扣|运费|precio|margen|cuota|anticipo|descuento|flete)|(\\d+(?:\\.\\d+)?)\\s*(?:[%％]|パーセント|percent\\b|por ciento\\b)", "gi");
    const AFT = new RegExp("^[\\s*（(]*(?:の|of |de |的)?[\\s*「]*(?:" + TAXW + ")", "i"), NOCL = /^(?:率|額)?\s*(?:込|を(?:含|払|支払|負担|除|足|入れ)|の?ほか|とは?別|に加え|以外|がかか(?:る|り|っ)(?:ため|ので|から|と)|等|など|と(?!し|なる|は|も))/, SUBJ = /^(?:率|額|比率|割合)?[\s*]*(?:は|が|も|:|：|=|\bis\b|\bare\b|为|是|\bes\b|\bson\b|\d)/i, Y27 = /2027|来年|年明け|next year|明年|pr[oó]ximo año/i;
    const NOPRE = /(?:separate(?:ly)? from|in addition to|besides|apart from|aside from|on top of|other than|excluding|además del?|aparte del?|adem[aá]s de los?|sin contar (?:el|los)|除(?:了)?)\s*(?:the |el |los )?(?:\*\*)?$/i, NOZH = /^(?:税率?)?\s*(?:以外|之外|外[，,、])/;
    const codeOf = (k) => "\uE100" + String.fromCharCode(0xE200 + k) + "\uE101";
    function hide(txt, ask) {
      const K = []; let st = "", nx = null;
      const next = () => { if (nx) return nx; nx = []; try { asked(rawQ(ask)).slice(0, 3).forEach((c) => { const o = info(c.c, c.eu || c.c === "EU"); if (o.n) nx = nx.concat((o.n[0].match(/\d+(?:\.\d+)?(?=\s*%)/g) || []).map(Number)); }); } catch (e) { nx = []; } return nx; };
      const s0 = String(txt).replace(/(^|[^\d.,])(\d{1,3}),(\d{1,2})(?=\s*(?:%|por ciento))/g, "$1\uE104$2.$3"); // スペイン語の「30,5%」は、点検の間だけ「30.5%」にして見せる
      const s = s0.split("\n").map((ln, i) => ln.replace(TOK, (m, d, t, n, v, at) => {
        const z = ln.slice(at + m.length);
        if (d) { st = NOCL.test(z) || NOPRE.test(ln.slice(Math.max(0, at - 32), at)) || NOZH.test(z) ? "n" : "d"; return m; } if (t) { st = "o"; return m; } if (n) { if (SUBJ.test(z)) st = "o"; return m; }
        if (st === "o" || st === "n" || AFT.test(z) || (Y27.test(ln) && next().some((y) => Math.abs(y - +v) < 0.051))) { if (K.length > 200) return m; K.push({ m, i, at }); return codeOf(K.length - 1); } // 読み違える割合
        return m;
      })).join("\n");
      return { s, K, src: s0 };
    }
    // 伏せた割合を元に戻す。前の層が文ごと置き換えて、ほかの税の率まで消えた時は、その部分を行の終わりに足す
    const show = (s0, H) => String(show0(s0, H)).replace(/\uE104(\d{1,3})\.(\d{1,2})/g, "$1,$2").replace(/\uE104/g, "");
    function show0(s0, H) {
      if (!H.K.length) return s0; let s = String(s0); const L0 = H.src.split("\n"), add = {};
      H.K.forEach((k, j) => {
        const c = codeOf(j); if (s.indexOf(c) >= 0) { s = s.split(c).join(k.m); return; }
        const ln = L0[k.i] || "", a = Math.max(ln.lastIndexOf("。", k.at), ln.lastIndexOf("\n", k.at)) + 1, e = ln.indexOf("。", k.at), sen = ln.slice(a, e < 0 ? ln.length : e + 1); let p = a;
        sen.split(/(?<=[、，;；])/).forEach((x) => { const b = p; p += x.length; if (k.at >= b && k.at < p && !/関税|輸入税|dut(?:y|ies)|tariff|关税|arancel/i.test(x)) { const g = (add[k.i] = add[k.i] || []); if (g.indexOf(x) < 0) g.push(x); } });
      });
      const ks = Object.keys(add); if (!ks.length) return s; const L = s.split("\n"); if (L.length !== L0.length) return s;
      ks.forEach((i) => { const x = add[i].join("").replace(/[、，;；]\s*$/, "").trim(); if (x) L[i] = L[i].replace(/\s+$/, "") + (/[。.]$/.test(L[i].trim()) ? "" : "。") + x + (/[。.]$/.test(x) ? "" : "。"); });
      return L.join("\n");
    }
    U.hide = hide; U.show = show;
    const RTS = (o) => [(o.k === "EU" ? "EU" : o.k) + "の関税は " + o.t[0] + " です（アプリの関税の表・" + o.at + " に確かめた値）。", "Import duty in " + CN(o.k, 1) + ": " + o.t[1] + " (checked table in this app, " + o.at + ").", CN(o.k, 2) + "的关税为 " + o.t[2] + "（应用的关税表・" + o.at + " 核对）。", "Arancel en " + CN(o.k, 3) + ": " + o.t[3] + " (tabla verificada de la app, " + o.at + ")."];
    A.dutyFix = marks(f, function (txt, ask, web) {
      let s = txt; if (on("fix") && typeof txt === "string") { try { const H = hide(txt, ask); s = show(f.call(this, H.s, ask, web), H); if (H.K.length) cnt("hide"); } catch (e) { err("hide", e); s = f.call(this, txt, ask, web); } } else s = f.call(this, txt, ask, web);
      try {
        if (!on("fix") || typeof s !== "string") return s; const d = dd(); if (!d) return s;
        // 直した文の「確かめた日」：その行の日
        s = s.replace(/([^\s。：:*]{1,16})の関税は (.{1,80}?) です（アプリの関税の表・2026-12-22 に確かめた値）/g, (m, c, r) => { const x = T.of(c, d.hs, d); return x && x.at && x.at !== "2026-12-22" ? c + "の関税は " + r + " です（アプリの関税の表・" + x.at + " に確かめた値）" : m; });
        const q = rawQ(ask), cs = asked(q), lg = lq(q);
        if (lg) [/(?:結論：)?([^\s。：:*]{1,16})の関税は (?:.{1,80}?) です（アプリの関税の表・[\d-]{10} に確かめた値）。/g, /Import duty in ([^:\n]{1,24}): (?:[^\n]{1,90}?) \(checked table in this app, [\d-]{10}\)\./g, /([^\s。：:*]{1,16})的关税为 (?:[^\n]{1,90}?)（应用的关税表・[\d-]{10} 核对）。/g, /Arancel en ([^:\n]{1,24}): (?:[^\n]{1,90}?) \(tabla verificada de la app, [\d-]{10}\)\./g].forEach((re) => { s = s.replace(re, (m, c) => { const o = info(c, c === "EU"); return o.ok && o.t && o.x ? RTS(o)[lg] : m; }); }); if (!RE_DUTY.test(nk(q)) || cs.length !== 1 || otherItem(q)) return s;
        const o = info(cs[0].c, cs[0].eu || cs[0].c === "EU"); if (!o.ok || !o.x || s.trim().length < 8 || /^\s*[[{]/.test(s) || !cs) return s;
        const head = (t) => (NOT.test(nk(q)) ? t : t.replace(GG1, "")); // 確かめた率の答えに「（要確認）」の見出しは付けない（関税だけを聞かれた時）
        if (wrote(s, o.t[0]) || wrote(s, o.t[1])) return head(s); // もう率を書いている
        let done = 0; const nm = o.k === "EU" ? "EU" : o.k;
        const bal = (z, t) => { if ((z.match(/\*\*/g) || []).length % 2 === 0) return z; const k = Math.max(z.indexOf(t), 0), a = z.lastIndexOf("**", k), i = a >= 0 ? a : z.indexOf("**"); return z.slice(0, i) + z.slice(i + 2); };
        const RT = RTS(o);
        if (o.n && s.indexOf("2027") < 0) [["", "。"], [" ", "."], ["", "。"], [" ", "."]].forEach((z, i) => { RT[i] += z[0] + o.n[i] + z[1]; }); // 年明けに変わる率も、1文で
        s = s.split("\n").map((ln) => {
          if (done) return ln;
          for (let i = 1; i < 4; i++) { if (UNK2[i].test(ln) && !NOT.test(UNK2[i].exec(ln)[2])) { done = 1; return ln.replace(UNK2[i], (m, h) => h + RT[i]); } }
          for (let i = 0; i < 4; i++) {
            const z = ln.replace(UNK[i], (m, g, at) => {
              if (done) return m; if (NOT.test(m)) return m;
              done = 1; const b = ln.slice(0, at), same = i === 0 && b.split(/[。\n]/).pop().indexOf(nm) >= 0; // 同じ文に国名があれば、国名をくり返さない
              return same ? RT[0].slice(nm.length + 1) : RT[i];
            });
            if (done) return bal(z, RT[i]);
          }
          if (BOTH.test(ln)) { done = 1; const at = ln.search(BOTH), b = ln.slice(0, at), k = Math.max(b.lastIndexOf("。"), b.lastIndexOf("：")) + 1; return ln.slice(0, k) + RT[0] + ln.slice(k).replace(BOTH, ""); }
          return ln;
        }).join("\n");
        if (done) { cnt("fix"); s = s.replace(/([^\n]*?(?:[。！？]|[.!?](?=\s|$)|$))((?:[ \t]*\[S?\d{1,3}\])*)/gm, (m, t) => (t && noval(t) ? "" : m)).replace(/\n{3,}/g, "\n\n").replace(/^\s+/, "").replace(/^(?:\*\*)?判断できません[。．]?(?:\*\*)?[。．]?\s*(?=\S)/, "結論："); }
        else { s = s.replace(/\s+$/, "") + "\n\n" + RT[lq(q)]; cnt("add"); } // どこにも率が無い時は、最後に1行
        s = head(s);
      } catch (e) { err("fix", e); }
      return s;
    });
  })();
  /* ── 答えの中の国の名前：前の層の一覧（V92AI_CTY）は日本語と英語だけ。スペイン語の答えの「Singapur」が見つからず「質問の国が出てこない」と見なされて、
     遅れて届いた AI の答えが、登録データの答えに取り替えられていた。中国語・スペイン語の名前でも見分ける ── */
  const NMX = { "アメリカ": "美国|Estados Unidos|EE\\.? ?UU", "ドイツ": "德国|Alemania", "フランス": "法国|Francia", "イギリス": "英国|Reino Unido", "イタリア": "意大利|Italia", "スペイン": "西班牙|España", "オランダ": "荷兰|Países Bajos|Holanda", "香港": "Hong ?Kong", "台湾": "台灣|Taiw[aá]n", "シンガポール": "新加坡|Singapur",
    "タイ": "泰国|Tailandia", "ベトナム": "越南|Vietnam|Viet Nam", "マレーシア": "马来西亚|Malasia", "韓国": "韩国|Corea(?! del Norte)", "中国": "China", "インドネシア": "印度尼西亚|印尼|Indonesia", "インド": "印度(?!尼西亚)|India", "フィリピン": "菲律宾|Filipinas", "オーストラリア": "澳大利亚|Australia", "ニュージーランド": "新西兰|Nueva Zelanda|Nueva Zelandia",
    "カナダ": "加拿大|Canad[aá]", "メキシコ": "墨西哥|M[eé]xico", "ブラジル": "巴西|Brasil", "UAE": "阿联酋|迪拜|Emiratos Árabes|EAU|Dub[aá]i", "サウジアラビア": "沙特|Arabia Saud", "カタール": "卡塔尔|Catar", "トルコ": "土耳其|Turqu[ií]a", "ケニア": "肯尼亚|Kenia", "ナイジェリア": "尼日利亚|Nigeria", "EU": "欧盟|欧洲|Unión Europea|UE" };
  const EUN = /^(?:ドイツ|フランス|イタリア|スペイン|オランダ)$/, nmc = new Map();
  U.named = (t, c) => { if (!NMX[c]) return false; let r = nmc.get(c); if (!r) { r = new RegExp("(?:^|[^A-Za-zÀ-ÿ])(?:" + NMX[c].split("|").filter((x) => /[A-Za-z]/.test(x)).join("|") + ")(?![A-Za-zÀ-ÿ])|" + (NMX[c].split("|").filter((x) => !/[A-Za-z]/.test(x)).join("|") || "(?!)")); if (/^(?:サウジアラビア)$/.test(c)) r = /沙特|Arabia Saud/; nmc.set(c, r); } return r.test(String(t || "")) || (EUN.test(c) && U.named(t, "EU")); };
  wrap("v92aiMentions", (f) => function (t, c) { const r = f.apply(this, arguments); if (r || !on("late")) return r; try { const y = U.named(t, c); if (y) cnt("named"); return y; } catch (e) { err("named", e); return r; } });
  /* ── 「判断できません」の箱のボタンが、「go('item')catch(e){}…」と崩れて出ないように。
     用語の印（{ }）に替える T() の前に、ボタンの中の { } を文字の印にする。前の版（v54askBraces）も同じことをするが、その後の「部品として読み直す」処理で { } に戻っていた。だから、いちばん外側（答えを返す直前・遅れた答えを入れる直前）でもう一度かける ── */
  U.brace = (h) => String(h).replace(/<[a-zA-Z][^<>]*>/g, (t) => /[{}]/.test(t) ? t.replace(/[{}]/g, (c) => c === "{" ? "&#123;" : "&#125;") : t);
  const bx = (x) => { try { if (on("late") && x && typeof x === "object") ["a", "c"].forEach((k) => { if (typeof x[k] === "string" && x[k].indexOf("{") >= 0) { const b = U.brace(x[k]); if (b !== x[k]) { x[k] = b; cnt("brace"); } } }); } catch (e) { err("brace", e); } return x; };

  /* ── AI が使えない時の答え：登録に無い国でも、確かめた率があれば答える ── */
  const lq = (q) => { const s = String(q || ""); return /[ぁ-んァ-ヶ関輸価証対]/.test(s) ? 0 : /[关關输证吗么]|多少/.test(s) ? 2 : /[一-龥]/.test(s) ? (lang() === 2 ? 2 : 0) : /[¿¡ñáéíóú]|\b(?:cu[aá]l|arancel|impuesto|para|en)\b/i.test(s) && /arancel|impuesto/i.test(s) ? 3 : /[A-Za-z]{3}/.test(s) ? 1 : lang(); };
  const CN = (c, l) => { if (!l || c === "EU") return c === "EU" && l === 3 ? "la UE" : c === "EU" && l === 1 ? "the EU" : c === "EU" && l === 2 ? "欧盟" : c; return tr(c, l); };
  const STALE = /まだ進出希望国に入っていない|進出希望国が決まっていない|その質問には答えられませんでした|該当する情報が見つかりませんでした|couldn['’]?t answer|could not answer|分かりません（規制を未調査）|unknown \(not researched\)|不明（未调查法规）|desconocido \(sin investigar\)/;
  function row(o, l) { return "<b>" + E(CN(o.k, l)) + "</b>" + E(["：", ": ", "：", ": "][l]) + "<b>" + E(o.ok ? o.t[l] : UNKT[l]) + "</b>"; }
  const FILL = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (o[k] != null ? o[k] : m));
  // 「規制を調べる」で選べる国か（ひな形の無い国は、開いても先頭の国が出る）。選べない国は「販売先国の選定」を、その国を入れた形で開く
  const SCR = (l) => { const k = "販売先国の選定", v = l ? tr(k, l) : k; return l && v === k ? ["", "Target market selection", "销售目标国选定", "Selección de países objetivo"][l] : v; }; // 画面の名前は、画面の辞書のとおりに
  const canReg = (c) => { try { return !!((dd().regs || {})[c]) || (typeof v5322Opts === "function" && String(v5322Opts()).indexOf('value="' + E(c) + '"') >= 0); } catch (e) { return false; } }; // eslint-disable-line no-undef
  function goBtn(c, l) {
    if (!c || c === "EU") return "";
    const o = { c: CN(c, l), s: SCR(l) };
    if (canReg(c)) return '<p><button type="button" class="btn v126u1-f16" data-act="v119aiq.reg" data-arg="' + E(c) + '">' + E(FILL(["「規制を調べる」で{c}を開く", "Open {c} in Regulations", "在“调查法规”中打开{c}", "Abrir {c} en Normativa"][l], o)) + "</button></p>";
    try {
      const h = typeof v51CtyBtn === "function" ? /(<button\b[^>]*>)[\s\S]*?<\/button>/.exec(String(v51CtyBtn(c) || "")) : null; // eslint-disable-line no-undef
      return h ? "<p>" + h[1].replace('class="btn"', 'class="btn v126u1-f16"') + E(FILL(["「{s}」で{c}を選ぶ", "Choose {c} in “{s}”", "在“{s}”中选择{c}", "Elegir {c} en «{s}»"][l], o)) + "</button></p>" : "";
    } catch (e) { err("btn", e); return ""; }
  }
  const UNKT = ["要確認（まだ公的なページで確かめていません）", "to be confirmed (not yet checked on an official page)", "待确认（尚未在官方页面确认）", "por confirmar (aún sin comprobar en una página oficial)"];
  // all=1：確かめた国が1つも無くても「要確認」の答えを作る（前の層の答えが、別の国の率だった時・聞いた言語でない時）
  function dutyHtml(q, all) {
    const d = dd(); if (!d || !digits(d.hs)) return null;
    const cs = asked(q); if (!cs.length || otherItem(q)) return null;
    const L = cs.map((x) => info(x.c, x.eu || x.c === "EU")); if (!all && !L.some((o) => !o.reg && o.ok)) return null; // 登録の国・確かめていない国だけの時は、前の答えのまま
    const l = lq(q), one = L.length === 1, b = [], S = [];
    let k;
    if (one) k = FILL(E(["{c}へ出すときの関税は {r} です。", "Import duty for {c}: {r}.", "出口到{c}的关税为 {r}。", "Arancel para {c}: {r}."][l]), { c: "<b>" + E(CN(L[0].k, l)) + "</b>", r: "<b>" + E(L[0].ok ? L[0].t[l] : UNKT[l]) + "</b>" });
    else k = E(["聞かれた国の関税です。", "Import duty for the countries you asked about.", "您询问的各国关税如下。", "Aranceles de los países consultados."][l]);
    L.forEach((o) => {
      const pre = one ? "" : row(o, l), x = o.x, ex = [];
      const m = o.ok ? /^(\d+(?:\.\d+)?)%→(\d+(?:\.\d+)?)%/.exec(o.t[0]) : null;
      if (one && m) ex.push(E(FILL(["原産地の証明を付けると {b}%、付けないと {a}% です。", "{b}% with proof of origin, {a}% without it.", "附原产地证明为 {b}%，不附则为 {a}%。", "{b}% con prueba de origen; {a}% sin ella."][l], { a: m[1], b: m[2] })));
      if (o.n) ex.push(E(o.n[l]));
      if (o.eu || o.k === "EU") ex.push(E(["付加価値税は、EU の国ごとに違います。", "VAT differs by EU country.", "增值税因欧盟各国而异。", "El IVA varía según el país de la UE."][l]));
      else if (o.v && o.v.n) ex.push(E(["付加価値税など：", "VAT / GST: ", "增值税等：", "IVA o similar: "][l] + o.v.n + "%"));
      if (x && x.x && T.xt(o.k, x.x)) ex.push(E(T.xt(o.k, x.x)[l] || T.xt(o.k, x.x)[0]));
      if (one) ex.forEach((y) => b.push(y)); else b.push(pre + (ex.length ? "<br>" + ex.join(E(["／", " / ", "／", " / "][l])) : ""));
      if (o.u) S.push('<a href="' + E(o.u) + '" target="_blank" rel="noopener noreferrer">' + E((o.x ? o.p[l] || o.p[0] : ["関税の出どころ", "Duty source", "关税出处", "Fuente del arancel"][l])) + "</a>" + (o.at ? E(["（確かめた日 ", " (checked ", "（确认日 ", " (verificado "][l] + o.at + ["）", ")", "）", ")"][l]) : ""));
    });
    const un = L.filter((o) => !o.reg && !o.eu && o.k !== "EU").map((o) => CN(o.k, l));
    const note = un.length ? "<p>" + E(FILL(["{c}は、この商品の進出希望国にまだ入っていません。書類と手続きは、「{s}」で選ぶと調べられます。", "Not yet a target country for this product: {c}. Choose it in “{s}” to check documents and procedures.", "{c}尚未列入此商品的目标国家。在“{s}”中选择后，即可调查单证和手续。", "Aún no es país objetivo de este producto: {c}. Elíjalo en «{s}» para revisar documentos y trámites."][l], { c: un.join(["・", ", ", "、", ", "][l]), s: SCR(l) })) + "</p>" : "";
    const bt = goBtn((L.find((o) => !o.reg && o.ok) || L[0]).k, l);
    return { a: '<div class="v119aiq-k du26-a" data-v119aiq="ketsu" data-noi18n="1"><p><b>' + E(["結論", "Answer", "结论", "Conclusión"][l]) + "</b>" + E(["：", ": ", "：", ": "][l]) + k + "</p>" + (b.length ? '<ul class="u24-ul">' + b.map((y) => "<li>" + y + "</li>").join("") + "</ul>" : "") + note + (S.length ? "<p>" + E(["出どころ：", "Source: ", "出处：", "Fuente: "][l]) + S.join(E(["／", " / ", "／", " / "][l])) + "</p>" : "") + bt + "</div>",
      c: ["根拠：関税の表（公的なページで確かめた率）", "Source: duty table (checked on official pages)", "依据：关税表（经官方页面确认）", "Fuente: tabla arancelaria (comprobada en páginas oficiales)"][l], ok: 1 };
  }
  U.dutyHtml = dutyHtml;
  const ALT = /AIにつながらなかった|AI につながらなかった|内蔵エンジン|内蔵の答え|契約の上限|上限のため|該当する情報が見つかりませんでした|built-in engine|could not be reached|from your registered data|plan limit|内置引擎|未能连接|motor integrado|no se pudo conectar/i;
  const KEEP = (a) => (/<div class="v119aiw-st"[\s\S]*?<\/div>/.exec(a) || /<div class="v92ai-note"[\s\S]*?<\/div>/.exec(a) || [""])[0]; // 「AI につながらない」の札は残す
  // 産地の輸入停止・制裁・輸出管理の注意書き（21.56 の data-v56rega ほか）は、答えを差し替えても残す
  const NOTES = (a) => { try { const t = document.createElement("template"); t.innerHTML = String(a || ""); return [...t.content.querySelectorAll("[data-v56rega]")].filter((e) => !(e.parentElement && e.parentElement.closest("[data-v56rega]"))).map((e) => e.outerHTML).join(""); } catch (e) { err("notes", e); return ""; } };
  const WARN = (c) => { const m = /⚠[^／]*/.exec(c); return m ? "／" + m[0].trim() : ""; }; // 「⚠ AI につながらなかった…」は、画面の言語のまま写す
  const says = (a, z) => { const s = String(a || ""); return z.eu || z.c === "EU" ? /(^|[^A-Za-z])(?:EU|UE)(?![A-Za-z])|欧|ドイツ|Germany|德国|Alemania/.test(s) : [z.c, tr(z.c, 1), tr(z.c, 2), tr(z.c, 3)].some((n) => n && s.indexOf(E(n)) >= 0); };
  // 英・中・西の画面：登録の国の率と税の名前だけが日本語で残っていた所を、画面の言語に（辞書にある文だけ）
  let TN = null; const KANA = /[ぁ-んァ-ヶ]|（.*）/;
  function locs(a, cs) {
    const l = lang(); if (!l) return a; let s = String(a);
    try {
      if (!TN) TN = Object.keys((I18N.dict || {}).en || {}).filter((k) => /（(?:.*・)?参考値）$/.test(k) || /^(?:VAT（付加価値税）|物品税（8年以上の上乗せ）|輸入申告手数料（IDF）|鉄道開発税（RDL）)$/.test(k)).sort((x, y) => y.length - x.length); // eslint-disable-line no-undef
      const R = (dd() || {}).regs || {}; TN.concat(Object.keys(R).map((k) => String((R[k] || {}).duty || "").trim()).filter((t) => KANA.test(t))).forEach((k) => { const e = E(k), v = tr(k, l); if (v !== k && s.indexOf(e) >= 0) s = s.split(e).join(E(v)); });
      Object.keys(R).concat(cs || []).filter((k, i, A) => k && k !== "EU" && A.indexOf(k) === i).forEach((k) => { const e = E(k), v = CN(k, l); if (v !== k && s.indexOf(e) >= 0) s = s.replace(new RegExp("([«“「>])" + e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=[»”」<:：])", "g"), (m, h) => h + E(v)); }); // 属性（data-arg="中国"）には触れない
    } catch (e) { err("locs", e); }
    return s;
  }
  const loc = (x, q) => { const a = locs(x.a, q ? asked(q).map((z) => z.c) : []); return a === x.a ? x : Object.assign({}, x, { a }); };
  const tax1 = (q, x) => { const a = taxFix(q, x.a), l = lang(), z = asked(q)[0], c = l && z ? String(x.c || "").replace(z.c, CN(z.c, l)) : x.c; return a === x.a && c === x.c ? x : Object.assign({}, x, { a, c, du26: "tax" }); };
  // 「出口到中国要交哪些税？」「どんな税がかかる？」：前の層が読めなかった時だけ、同じ税の表で答える
  const RE_TAXQ = /税(?!込|抜|別|関|务|理)|\btax(?:es)?\b|\bimpuestos?\b/i;
  function taxQ(q, x, c) {
    try {
      const A = W.V125AIQ, cs = asked(q); if (!on("tax") || !RE_TAXQ.test(nk(q)) || !(STALE.test(x.a) || STALE.test(c)) || cs.length !== 1 || cs[0].eu || cs[0].c === "EU" || otherItem(q) || !A || typeof A.taxAns !== "function") return x;
      const t = A.taxAns(q); if (!t || typeof t.a !== "string" || !says(t.a, cs[0])) return x; cnt("taxq");
      return tax1(q, Object.assign({}, x, t, { a: KEEP(x.a) + t.a + NOTES(x.a), c: String(t.c || "") + WARN(c), v92off: 1 }));
    } catch (e) { err("taxq", e); return x; }
  }
  function mine(q0, x) {
    try {
      if (!on("off") || !x || typeof x !== "object" || typeof x.a !== "string" || x.du26) return x;
      // 本物の AI の答えは触らない。「AI の答え」の印（v92how）は、AI が断って登録データで答えた時にも付くので、根拠の行と合わせて見る
      const c = String(x.c || ""), alt = !!x.v92off || ALT.test(c); if (!alt && (x.v92how === "ai" || /AI商社マン（/.test(c))) return lang() ? loc(x, rawQ(q0)) : x;
      const q = rawQ(q0), d = dd(); if (!d) return x;
      if (x.v125 === "tax" || /に輸出するときの税（登録データから）|: taxes when exporting|：出口时的税|: impuestos al exportar/.test(x.a)) return tax1(q, x);
      if (RE_HS.test(nk(q))) return x;
      if (!RE_DUTY.test(nk(q))) return taxQ(q, x, c);
      const cs = asked(q), l = lq(q), stale = STALE.test(x.a) || STALE.test(c), wrong = cs.length > 0 && !cs.some((z) => says(x.a, z)); // wrong＝聞かれた国が1つも出てこない（英・中・西では、先頭の登録国の率を答えていた）
      const y = stale || wrong || x.v130ans === "local" ? dutyHtml(q, wrong || l !== 0) : null; if (!y) return lang() ? loc(x, q) : x; cnt("off");
      return Object.assign({}, x, { a: KEEP(x.a) + y.a + NOTES(x.a), c: y.c + WARN(c), du26: "duty", v92off: 1 });
    } catch (e) { err("mine", e); return x; }
  }
  // 「〇〇に輸出するときの税金は？」の表：関税の行に、EPA の率と出どころも出す（登録の国でも、一般の率だけだった）
  function taxFix(q, a) {
    const c = asked(q)[0]; if (!c || otherItem(q)) return a; const l = lang(), o = info(c.c, c.eu || c.c === "EU"); let s = a, n = 0;
    if (o.ok && o.x && s.indexOf("du26-t") < 0) {
      const t = E(T.L4(o.t));
      s = s.replace(/(・(?:[^：<]{0,12}(?:関税|关税)|[^：<]{0,16}(?:[Dd]uty|[Aa]rancel)[^：<]{0,10})：)(\d+(?:\.\d+)?%|[^<]{1,40}(?:未調査|not researched|未调查|sin investigar)[^<]{0,4})/, (m, h) => { n = 1; return h + t; });
      if (n) {
        cnt("tax"); const xt = o.x.x ? T.xt(o.k, o.x.x) : null;
        // 別にかかる酒の税などを書いた国は、「分かりません」の行からその税を外す
        if (xt || o.v) s = s.replace(/<br>((?:分かりません|不明)：|(?:Unknown|Desconocido): )([^<]+)(?=<br>|$)/, (m, h, b) => { const L = b.split("・").filter((z) => !(xt && /^(?:酒税|Liquor tax|Liquor excise|Impuesto al alcohol)$/.test(z.trim())) && !((o.v || /GST|VAT|付加価値税/.test(xt[0])) && /^VAT（付加価値税）$/.test(z.trim()))); return L.length ? "<br>" + h + L.join("・") : ""; });
        const ex = [xt ? E(T.L4(xt)) : "", o.n ? E(T.L4(o.n)) : "", o.u ? E(M("出どころ：", "Source: ", "出处：", "Fuente: ")) + '<a href="' + E(o.u) + '" target="_blank" rel="noopener noreferrer">' + E(T.L4(o.p)) + "</a>" + E(M("（確かめた日 ", " (checked ", "（确认日 ", " (verificado ") + o.at + M("）", ")", "）", ")")) : ""].filter(Boolean);
        if (ex.length) s += '<br><span class="du26-t" data-noi18n="1">' + ex.join("<br>") + "</span>";
      }
    }
    if (l) { s = locs(s).replace("<b>" + E(c.c), "<b>" + E(CN(c.c, l))); ["関税", "物品税", "酒税"].forEach((k) => { s = s.split("・" + k + "：").join("・" + E(tr(k, l)) + "："); }); if (l !== 2) s = s.replace(/(・[^<：]{1,90})：/g, "$1: "); }
    return s;
  }
  U.mine = mine;
  const then = (r, f) => (r && typeof r.then === "function" ? r.then(f) : f(r));
  /* ════════════ 画面の小さな直し ════════════ */
  try {
    if (on("ui")) {
      const NF = "#pn#pn .nf", BC = "#pn#pn .v112f-bco :is(p, .v112f-otn)", NC = "body:not(.dens-compact) ", st = document.createElement("style");
      st.id = "du26-css";
      st.textContent = [
        // 知らせの一覧：文で終わる行だけ 16px で、短い行（提出のお願い・新しい動き・今日やること など）が 12px のまま混ざっていた（元の決まりに「12px !important」が1つある）
        NC + NF + "," + NC + BC + "{font-size:16px !important;line-height:1.6}",
        "body.dens-comfy " + NF + ",body.dens-comfy " + BC + "{font-size:17px !important}",
        "@media (max-width:700px){" + NC + NF + "," + NC + BC + "{font-size:17px !important}}",
        // 「〇〇の知らせです」の文が、見出しのカードの中と外に2回出ていた（中の方だけ残す）
        "#pn:has(.k-ntfhd .v112f-bco)>.v112f-bco{display:none}",
        // 文字を短くした時に残った、空の札と「?」だけの見出し（同じ中身は、すぐ上のカードにある）
        "#pn .dwhead h3>.p:has(>[data-z7up]:only-child:empty){display:none}",
        "#sec-0 h3:has(>[data-v121wh=\"it-h\"][data-v121wc]):not(:has(>.p:not([data-v119zh]))):not(:has(>[data-v121wn])){display:none}",
        // ファイルを選ぶボタン（label）の字が、上に寄っていた
        "label.btn:has(>input[data-d30req]){display:inline-flex;align-items:center;justify-content:center}",
        "label.btn:has(>input[type=\"file\"]){align-content:center}",
        // 業種ごとの項目の表：折り返さない列があり、右はしが枠の外に出ていた
        "#well .v68ptbl td.k{white-space:normal;width:34%}",
        "#well .v68ptbl .v68psrc{white-space:normal}",
        // 関税の答え：「出どころ」の行と、その下のボタンの間を空ける
        ".v119aiq-k.du26-a p:has(>button){margin-top:12px}",
      ].join("\n");
      document.head.appendChild(st);
      // 案内：仕入価格は「社内参考」の欄に入る（登録しないのは、利益などの社内用の列だけ）
      const OLD = "原価・利益・社内用の列は登録しません。", NEW = "仕入価格（原価）と仕入先は「社内参考」の欄だけに入り、バイヤーに見せる価格表や資料には出ません。利益などの社内用の列は登録しません。";
      const g = typeof V49G !== "undefined" && Array.isArray(V49G) ? V49G.find((x) => x && x.id === "item") : null; // eslint-disable-line no-undef
      if (g && Array.isArray(g.tips)) g.tips.forEach((s, i) => { if (typeof s === "string" && s.indexOf(OLD) >= 0) { g.tips[i] = s.replace(OLD, NEW); cnt("tip"); } });
    }
  } catch (e) { err("ui", e); }
  // 「新機能と改善」に1行（両版に共通）
  try {
    if (typeof S30_NEWS !== "undefined" && Array.isArray(S30_NEWS)) { // eslint-disable-line no-undef
      const vv = "v22.39", N = [
        "関税の答え：進出希望国に入れていない国でも、公的なページで確かめた国と品目は、関税の率・証明（RCEP など）を付けた時の率・付加価値税・出どころを答えます。まだ確かめていない国は「要確認」のままです",
        R27.length ? "年明けの税率：2027年に変わる国の関税・付加価値税・酒税は、その日から新しい率に切り替わります。前の率で計算した DDP の価格には「要確認」の印が付きます" : "",
        "規制の答え：国ごとの決まりが、どの国の物かを取り違えないようにしました",
        on("ui") ? "画面：知らせの一覧の字を読みやすい大きさにそろえ、ボタンの字の位置と、業種ごとの項目の表の右はしの切れを直しました" : "",
      ].filter(Boolean);
      if (!S30_NEWS.some((x) => x && x[1] === vv)) { S30_NEWS.unshift(["2026-12", vv, "登録していない国の関税にも答えます", N]); U.news = vv; } // eslint-disable-line no-undef
      const v2 = "v22.43", N2 = [
        "AI の返事に時間がかかった時も、関税の率と答えの点検が、いつもと同じように働きます（スペイン語で、後から届いた AI の答えに入れ替わらないことがあったのも直しました）",
        "続けて質問した時に、AI の答えから、登録した価格表などを引いた文が消えることがあったのを直しました（英語・スペイン語では、答えの1行目が消えることもありました）",
        "「判断できません」の答えに付くボタンの文字が、崩れて出ることがあったのを直しました",
        "「規制を調べる」の送り先の国の欄が、縦に大きく見えることがあったのを直しました",
        "「AI商社マンに相談」の成長度の「育て方」を押しても、何も開かなかったのを直しました（この商品の育て方の窓が開きます）",
        "「依頼ページ」の一覧で「そのほか」のメニューが開いたままになり、ほかの行に重なっていたのを直しました（「締め切る」「ゴミ箱へ」は、そのまま押せるボタンになりました）",
      ];
      if (!S30_NEWS.some((x) => x && x[1] === v2)) { S30_NEWS.unshift(["2026-12", v2, "AI の答えの点検と、画面の直し", N2]); U.news2 = v2; } // eslint-disable-line no-undef
    }
  } catch (e) { err("news", e); }
  wrap("v92aiOffline", (f) => function (q) { return then(f.apply(this, arguments), (x) => mine(q, x)); });
  wrap("brain", (f) => function (q, o) { const q0 = String((o && o.raw) || q || ""); qPush(q0); return then(f.apply(this, arguments), (x) => bx(mine(q0, x))); });
})();
