/* 22.17 pi：22.16 で既定で外した V116PI.opt.jump（PI の「直す 2つ」と手順の見出し 1〜3 をボタンにして、押すとその欄へ移って光る）を既定で入れる。window.V117PI
   見せ方（押した後の番・光りの出かた）は rd_v117pi.js／rd_v117pi.css。
   ・opt.jump：V116PI.opt.jump = true（ボタンを出す・押すと移って光る＝22.16 の v116 の仕組みそのまま）
   ・opt.keep：光らせている間（v116 の 2.6秒）だけ、書類（#dO）が描き直されたり光りの印が外されたりしたら、新しい欄に光りとフォーカスを戻す
       （22.16 で「押した 0.5秒後に光りが消える」回が残った所。常時の見張りはしない＝押した後の 2.6秒だけ）
   ・opt.fast：いま見ている書類が PI でない（梱包明細など）とき、v116 は PI に切り替えて 0.7秒後に光らせていた → 切り替えた直後に光らせる
   ・opt.fade：光りは 0.2秒で静かに出て、決めた時間（2.6秒）で 0.2秒かけて静かに消える（出し直しのちらつきなし）
   第26回 UAT（22.16.2）の pi の追加（下の2つ目のかたまり）：
   ・opt.port：書類の港の英語を1つの書き方（「Kobe, Japan」の形）に。英語の名前の表に無かった国内の港（徳山下松・下関・敦賀など 60）を足す。
       見本（食品・化粧品・工業部品＝PRODUCTS の見本）は、登録の仕出港を変えても PI が見本の港（横浜など）のままだった → 登録の仕出港にそろえる
   ・opt.addr：「見本の値で試す」の英文住所「SAMPLE ADDRESS 1-1, SAMPLE CITY, JAPAN」が、会社の所在地（例：兵庫県神戸市）と食い違う
       → 見本の住所を会社の所在地に合わせる（例：1-1 SAMPLE-CHO, KOBE-SHI, HYOGO, JAPAN）。保存済みの古い見本の住所も、書類と AI に渡す値で読み替える（保存はしない）
   ・opt.data：見本のデータの食い違い（同じ事実を1つの値に）：日用品と衛生用品のパレットの段数
       （高さがコンテナに入らない）・アパレルのたたみの厚さ（20本が箱に入らない）・登録の例文（家具の強みの保証 10年 ⇔ 保証期間 2年 など）
   ・opt.moq：見本の MOQ・リードタイムが価格表の別の列（単価・備考）から取られたら、見本の元の値に戻す（酒類の「MOQ US$18.00」）
   切り替え：V117PI.sw = false で 22.16.2 と同じ（V116PI.opt.jump を false に戻し、番・fade を外す・データの直しも元に戻す）。V117PI.opt.<名前> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117PI === false) return;
  if (W.V117PI && W.V117PI.__v117pi) return;
  const V = (W.V117PI = Object.assign({ ver: "22.17" }, W.V117PI && typeof W.V117PI === "object" ? W.V117PI : {}));
  V.__v117pi = 1;
  V.opt = Object.assign({ jump: true, keep: true, fast: true, fade: true, port: true, addr: true, data: true, moq: true, sp: true, tt: true, same: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  V.e = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  V.cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  V.glowMs = 2600; // 光っている時間（v116 の jump の 2.6秒と同じ・試験が読む）
  let SW = V.sw !== false;
  V.on = (k) => SW && (!k || V.opt[k] !== false);
  V.u26 = function () { /* 下の2つ目のかたまりが入れる */ };
  const P = W.V116PI;
  if (!P || !P.__v116pi || !P.opt) {
    V.err = "V116PI が無い";
    V.set = function () { try { V.u26(); } catch (e) { V.e("set", e); } };
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; V.set(); } });
    return;
  }
  V.P = P;
  // いまの切り替えを v116 とページに写す（opt を変えたときも V117PI.set() で）
  V.set = function () {
    try {
      P.opt.jump = V.on("jump");
      const H = document.documentElement;
      if (H) H.classList.toggle("v117pi-fade", V.on("jump") && V.on("fade"));
      if (typeof V.stop === "function" && !V.on("keep")) V.stop();
      if (typeof P.later === "function") P.later();
      V.u26();
      V.cnt("set");
    } catch (e) { V.e("set", e); }
  };
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { SW = v !== false; V.set(); } });
})();

/* ══════ 第26回 UAT（22.16.2）の pi の追加：港の英語・見本の英文住所・見本のデータの食い違い・MOQ の欄の単価 ══════ */
(function () {
  "use strict";
  const W = window;
  const V = W.V117PI;
  if (!V || !V.__v117pi || V.__u26) return;
  V.__u26 = 1;
  const err = (k, e) => V.e("u26 " + k, e), cnt = V.cnt;
  const has = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } };
  const g = (f) => { try { return f(); } catch (e) { return undefined; } }; // 土台の let・const（TEN・D・PRODUCTS など）は window に無いので名前で読む
  const NF = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* 無視 */ } return x.trim(); };
  /* 元に戻せる直し：{ o, k, a（元）, b（直し） }。入れる・外すのは、いまの値がもう一方と同じときだけ（人が直した値は上書きしない） */
  const FIX = [];
  const fix = (o, k, a, b) => { if (o && typeof o === "object") FIX.push({ o, k, a, b }); };
  function put(on) { FIX.forEach((f) => { try { const v = f.o[f.k]; if (on && v === f.a) f.o[f.k] = f.b; else if (!on && v === f.b) f.o[f.k] = f.a; } catch (e) { /* 無視 */ } }); }

  /* ── (1) 港の英語：表に無かった国内の港を足す（「Kobe, Japan」と同じ形） ── */
  const PORTS_ADD = [["徳山下松", "Tokuyama-Kudamatsu"], ["徳山", "Tokuyama"], ["下関", "Shimonoseki"], ["敦賀", "Tsuruga"], ["舞鶴", "Maizuru"], ["小名浜", "Onahama"],
    ["石狩湾新", "Ishikari Bay New Port"], ["石狩", "Ishikari"], ["釧路", "Kushiro"], ["室蘭", "Muroran"], ["函館", "Hakodate"], ["小樽", "Otaru"], ["秋田", "Akita"], ["酒田", "Sakata"],
    ["八戸", "Hachinohe"], ["青森", "Aomori"], ["石巻", "Ishinomaki"], ["相馬", "Soma"], ["茨城", "Ibaraki"], ["常陸那珂", "Hitachinaka"], ["日立", "Hitachi"], ["鹿島", "Kashima"],
    ["木更津", "Kisarazu"], ["横須賀", "Yokosuka"], ["田子の浦", "Tagonoura"], ["御前崎", "Omaezaki"], ["三河", "Mikawa"], ["衣浦", "Kinuura"], ["津", "Tsu"],
    ["尼崎西宮芦屋", "Amagasaki-Nishinomiya-Ashiya"], ["阪神", "Hanshin"], ["姫路", "Himeji"], ["和歌山下津", "Wakayama-Shimotsu"], ["和歌山", "Wakayama"], ["宇野", "Uno"],
    ["福山", "Fukuyama"], ["呉", "Kure"], ["岩国", "Iwakuni"], ["三田尻中関", "Mitajiri-Nakanoseki"], ["宇部", "Ube"], ["境", "Sakaiminato"], ["浜田", "Hamada"],
    ["高松", "Takamatsu"], ["坂出", "Sakaide"], ["松山", "Matsuyama"], ["今治", "Imabari"], ["徳島小松島", "Tokushima-Komatsushima"], ["徳島", "Tokushima"], ["高知", "Kochi"],
    ["大分", "Oita"], ["細島", "Hososhima"], ["宮崎", "Miyazaki"], ["油津", "Aburatsu"], ["志布志", "Shibushi"], ["伊万里", "Imari"], ["長崎", "Nagasaki"], ["佐世保", "Sasebo"],
    ["熊本", "Kumamoto"], ["八代", "Yatsushiro"], ["三池", "Miike"], ["苅田", "Kanda"], ["直江津", "Naoetsu"], ["七尾", "Nanao"], ["能代", "Noshiro"], ["中城湾", "Nakagusuku Bay"],
    ["福井", "Fukui"], ["東予", "Toyo"], ["新居浜", "Niihama"], ["三島川之江", "Mishima-Kawanoe"], ["仙台空港", "Sendai Airport"], ["広島空港", "Hiroshima Airport"]]
    .map(([ja, en]) => [ja, /Airport$/.test(en) ? en + ", Japan" : en + ", Japan"]);
  let PADD = [];
  function ports(on) {
    const T = g(() => V56DOC_PORT); // eslint-disable-line no-undef
    if (!Array.isArray(T)) return;
    if (on && !PADD.length) {
      const known = new Set(T.map((r) => r && r[0]));
      // 長い名前を先に（「徳山下松」を「徳山」より先に）・表の後ろに足す（いまの訳は変えない）
      PADD = PORTS_ADD.filter((r) => !known.has(r[0])).sort((a, b) => b[0].length - a[0].length);
      PADD.forEach((r) => T.push(r));
      cnt("ports", PADD.length);
    } else if (!on && PADD.length) {
      PADD.forEach((r) => { const i = T.indexOf(r); if (i >= 0) T.splice(i, 1); });
      PADD = [];
    }
  }
  // 見本（PRODUCTS の見本＝食品・化粧品・工業部品）の案件の港を、登録の仕出港にそろえる（登録を変えたときだけ。元の値は覚えておいて戻せる）
  const KEYP = (s) => NF(s).replace(/\s+/g, "").replace(/(?:港|空港|port)$/i, "").replace(/^portof/i, "").toLowerCase();
  function samplePol() {
    try {
      const T = g(() => TEN), d = g(() => D); // eslint-disable-line no-undef
      if (!T || T.src !== "sample" || !d || !d.ship) return;
      const S = d.ship;
      if (!S.__v117pol0) S.__v117pol0 = { pol: S.pol, term: S.term, del: g(() => S.docRows.ex.find((r) => r && r[0] === "Delivery")[1]) };
      const o = S.__v117pol0;
      const want = V.on("port") ? NF(T.pol) : "";
      if (want && KEYP(want) !== KEYP(o.pol)) {
        if (KEYP(S.pol) === KEYP(want)) return;
        const code = (has("v56docInc") && (W.v56docInc(o.term) || W.v56docInc(T.term))) || "FOB";
        S.pol = want;
        if (has("v56shipSetTerm")) W.v56shipSetTerm(S, code + " " + want); else S.term = code + " " + want;
        cnt("samplePol");
      } else if (S.pol !== o.pol) {
        // 登録の仕出港が見本の港に戻った（か、直しを外した）→ 見本の値に戻す
        S.pol = o.pol; S.term = o.term;
        const r = g(() => S.docRows.ex.find((x) => x && x[0] === "Delivery")); if (r && o.del != null) r[1] = o.del;
      }
    } catch (e) { err("samplePol", e); }
  }
  try {
    if (has("render") && !W.render.__v117pi) {
      const r0 = W.render;
      const f = function () { samplePol(); return r0.apply(this, arguments); };
      f.__v117pi = 1; Object.keys(r0).forEach((k) => { if (!(k in f)) { try { f[k] = r0[k]; } catch (e) { /* 無視 */ } } });
      W.render = f;
    }
  } catch (e) { err("render", e); }

  /* ── (2) 見本の英文住所：会社の所在地（都道府県・市）に合わせる ── */
  const CITY = { 掛川: "KAKEGAWA", 三条: "SANJO", 諏訪: "SUWA", 燕: "TSUBAME", 横浜: "YOKOHAMA", 神戸: "KOBE", 倉敷: "KURASHIKI", 大阪: "OSAKA", 高山: "TAKAYAMA", 帯広: "OBIHIRO",
    静岡: "SHIZUOKA", 浜松: "HAMAMATSU", 名古屋: "NAGOYA", 京都: "KYOTO", 札幌: "SAPPORO", 仙台: "SENDAI", 新潟: "NIIGATA", 金沢: "KANAZAWA", 広島: "HIROSHIMA", 岡山: "OKAYAMA",
    福岡: "FUKUOKA", 北九州: "KITAKYUSHU", 熊本: "KUMAMOTO", 鹿児島: "KAGOSHIMA", 那覇: "NAHA", 川崎: "KAWASAKI", 堺: "SAKAI", 姫路: "HIMEJI", 岐阜: "GIFU", 長野: "NAGANO", 松本: "MATSUMOTO",
    宇都宮: "UTSUNOMIYA", 前橋: "MAEBASHI", 高崎: "TAKASAKI", 千葉: "CHIBA", 富山: "TOYAMA", 福井: "FUKUI", 甲府: "KOFU", 津: "TSU", 大津: "OTSU", 奈良: "NARA", 和歌山: "WAKAYAMA",
    松江: "MATSUE", 鳥取: "TOTTORI", 山口: "YAMAGUCHI", 徳島: "TOKUSHIMA", 高松: "TAKAMATSU", 松山: "MATSUYAMA", 高知: "KOCHI", 佐賀: "SAGA", 長崎: "NAGASAKI", 大分: "OITA", 宮崎: "MIYAZAKI",
    今治: "IMABARI", 燕三条: "TSUBAME-SANJO", 有田: "ARITA", 関: "SEKI", 豊田: "TOYOTA", 四日市: "YOKKAICHI", 東大阪: "HIGASHIOSAKA" };
  const SMP_OLD = "SAMPLE ADDRESS 1-1, SAMPLE CITY, JAPAN";
  V.smpAddr = function (city) {
    try {
      let c = NF(city);
      if (!c) { const T = g(() => TEN), d = g(() => D); c = NF((T && (T.origin || T.city)) || (d && (d.city || d.origin)) || ""); } // eslint-disable-line no-undef
      const PREF = g(() => V56DOC_PREF) || []; // eslint-disable-line no-undef
      const pf = PREF.find(([ja]) => c.indexOf(ja) === 0);
      if (!pf) return "";
      const rest = c.slice(pf[0].length).replace(/^[都道府県]/, "");
      const m = /^(.+?)([市区町村])/.exec(rest);
      const cj = m ? m[1] : "";
      const ce = cj && CITY[cj] ? CITY[cj] + (m[2] === "市" ? "-SHI" : m[2] === "区" ? "-KU" : m[2] === "町" ? "-CHO" : "-MURA") : "";
      const pe = pf[1].toUpperCase();
      return "1-1 SAMPLE-CHO, " + (ce ? ce + ", " : "") + pe + ", JAPAN";
    } catch (e) { err("smpAddr", e); return ""; }
  };
  const isOldSmp = (a) => NF(a) === SMP_OLD;
  const newSmp = () => V.smpAddr() || "";
  function addrHooks() {
    // 書類の Seller の欄（PI・請求書・梱包明細・PDF）
    try {
      if (has("v54docSellerCell") && !W.v54docSellerCell.__v117pi) {
        const c0 = W.v54docSellerCell;
        const f = function (sl) {
          try { if (V.on("addr") && sl && isOldSmp(sl.addr)) { const n = newSmp(); if (n) { sl = Object.assign({}, sl, { addr: n }); cnt("addrDoc"); } } } catch (e) { err("cell", e); }
          return c0.apply(this, [sl].concat([].slice.call(arguments, 1)));
        };
        f.__v117pi = 1; W.v54docSellerCell = f;
      }
    } catch (e) { err("cellHook", e); }
    // 22.10 の「見本の値で試す」（V110PI）：試す値・いまの値・見本の欄の見分け
    try {
      const X = W.V110PI;
      if (X && X.SMP && !X.__v117pi) {
        X.__v117pi = 1;
        const tv0 = X.trialVals, cur0 = X.cur, sf0 = X.smpFields;
        if (typeof tv0 === "function") X.trialVals = function () { const r = tv0.apply(this, arguments); try { if (V.on("addr") && r && isOldSmp(r.addr)) { const n = newSmp(); if (n) r.addr = n; } } catch (e) { err("trialVals", e); } return r; };
        if (typeof cur0 === "function") X.cur = function () { const r = cur0.apply(this, arguments); try { if (V.on("addr") && r && isOldSmp(r.addr)) { const n = newSmp(); if (n) r.addr = n; } } catch (e) { err("cur", e); } return r; };
        if (typeof sf0 === "function") X.smpFields = function () {
          const r = sf0.apply(this, arguments);
          try { if (V.on("addr") && Array.isArray(r) && r.indexOf("addr") < 0) { const c = X.cur(); const n = newSmp(); if (c && n && NF(c.addr) === n) { const ORD = ["coEn", "addr", "cbankEn", "cbranchEn", "cacct", "cswift", "cbenef"]; r.push("addr"); r.sort((a, b) => { const i = ORD.indexOf(a), j = ORD.indexOf(b); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }); } } } catch (e) { err("smpFields", e); }
          return r;
        };
      }
    } catch (e) { err("v110", e); }
  }

  /* ── (3) 見本のデータの食い違い（同じ事実を1つの値に） ── */
  const S2D = {
    daily: { ctn: ["外装40個入／パレット48ケース", "外装40個入／パレット36ケース"] }, // 440×360×300mm を 1,100mm 角のパレットに 6箱×8段＝2.55m はコンテナ（内高 約2.39m）に入らない → 6段＝1.95m
    medical: { ctn: ["外装50セット入／パレット48ケース", "外装50セット入／パレット20ケース"], dim: [2, 1, "外装48ケース", "外装20ケース"] }, // 500×370×330mm は1段4箱 → 48箱＝12段（3.96m）→ 5段
    apparel: { dim: [0, 1, "400×300×60mm", "400×300×40mm"] }, // 外装 600×400×400mm に 20本：1段2本×10段＝厚さ 40mm（60mm だと 12本しか入らない）
  };
  // 見本の会社・商品（SAMPLES2 の元と、TENS に入った写し）に当てる
  function fixT(t) {
    try {
      if (!t || t.src !== "sample2" || !V.on("data")) return t;
      const x = S2D[t.catKey]; if (!x) return t;
      const S2 = g(() => SAMPLES2); const s = S2 && S2[t.catKey]; // eslint-disable-line no-undef
      if (s && s.co && t.co && s.co !== t.co) return t;
      if (x.ctn && t.ctn === x.ctn[0]) { t.ctn = x.ctn[1]; cnt("dataT"); }
      if (x.dim && Array.isArray(t.dimRows) && t.dimRows[x.dim[0]] && t.dimRows[x.dim[0]][x.dim[1]] === x.dim[2]) { t.dimRows = t.dimRows.map((r) => r.slice()); t.dimRows[x.dim[0]][x.dim[1]] = x.dim[3]; cnt("dataT"); }
    } catch (e) { err("fixT", e); }
    return t;
  }
  // MOQ・リードタイムが価格表の別の列（単価・備考）から取られていたら、見本の元の値に戻す（opt.moq）
  const PRICELIKE = /^\s*(?:US\$|USD|\$|¥|￥|JPY|EUR|€)\s*[\d,]+(?:\.\d+)?\s*(?:\/\s*\S{1,4})?\s*$/i;
  function fixMoq(t, x) {
    try {
      if (!t || !V.on("moq")) return t;
      const S2 = g(() => SAMPLES2), PR = g(() => PRODUCTS); // eslint-disable-line no-undef
      const src = x || (t.src === "sample2" && S2 && S2[t.catKey]) || (t.src === "sample" && PR && PR[t.catKey]) || null;
      if (!src || (src.co && t.co && src.co !== t.co)) return t;
      const C = src.priceCols || [];
      const moqCol = C.findIndex((c) => /MOQ|最小|最低/i.test(String(c)));
      const leadCol = C.findIndex((c) => /リード|納期|lead/i.test(String(c)));
      const row = (src.priceRows || [])[0] || [];
      if (PRICELIKE.test(String(t.moq || "")) || (moqCol < 0 && t.moq && row.indexOf(t.moq) >= 0)) { const v = src.moq || (moqCol >= 0 ? row[moqCol] : "") || ""; if (v !== t.moq) { t.moq = v; cnt("moq"); } }
      if (leadCol < 0 && t.lead && row.indexOf(t.lead) >= 0) { const v = src.lead || ""; if (v !== t.lead) { t.lead = v; cnt("lead"); } }
    } catch (e) { err("fixMoq", e); }
    return t;
  }
  function dataHooks() {
    try {
      if (has("tenantFromSample") && !W.tenantFromSample.__v117pi) {
        const f0 = W.tenantFromSample;
        const f = function (x) { return fixMoq(f0.apply(this, arguments), x); };
        f.__v117pi = 1; W.tenantFromSample = f;
      }
      if (has("tenantFromSample2") && !W.tenantFromSample2.__v117pi) {
        const f0 = W.tenantFromSample2;
        const f = function (x) { return fixMoq(fixT(f0.apply(this, arguments)), x); };
        f.__v117pi = 1; W.tenantFromSample2 = f;
      }
      if (has("tenantToD") && !W.tenantToD.__v117pi) {
        const f0 = W.tenantToD;
        const f = function (t) { if (t && (t.src === "sample2" || t.src === "sample")) { fixT(t); fixMoq(t); } return f0.apply(this, arguments); };
        f.__v117pi = 1; W.tenantToD = f;
      }
    } catch (e) { err("dataHooks", e); }
  }
  // 元の見本（読み込みのときに1回だけ、元に戻せる形で）
  try {
    const S2 = g(() => SAMPLES2), PR = g(() => PRODUCTS), HX = g(() => V68H_TX); // eslint-disable-line no-undef
    if (S2) {
      Object.keys(S2D).forEach((k) => { const s = S2[k], x = S2D[k]; if (!s) return; if (x.ctn) fix(s, "ctn", x.ctn[0], x.ctn[1]); if (x.dim && s.dimRows && s.dimRows[x.dim[0]]) fix(s.dimRows[x.dim[0]], x.dim[1], x.dim[2], x.dim[3]); });
    }
    // 登録の例文（ヒアリングの「例：」）：同じ業種の例どうしで数が合うように
    if (HX) {
      const ex = (a, k) => HX[a] && HX[a][k];
      fix(ex("strengths", "furniture"), "ex", "例：ナラ無垢材／工具なしで10分で組立て／構造部分10年保証", "例：ナラ無垢材／工具なしで10分で組立て／構造部分2年保証"); // 保証期間の例「お届けから2年（構造部分）」と同じ年数
      fix(ex("dimRows", "daily"), "ex", "例：単品 φ75×200mm・0.3kg／外装 400×300×250mm・8kg・24個入", "例：単品 φ75×200mm・0.3kg／外装 450×300×250mm・8kg・24個入"); // 400×300 だと 1段 20個まで
      fix(ex("dimRows", "apparel"), "ex", "例：1着（たたみ）300×250×30mm・0.4kg／外装 600×400×300mm・12kg・30着入", "例：1着（たたみ）300×250×30mm・0.4kg／外装 600×500×300mm・13kg・30着入"); // 600×400 だと 20着まで・箱の重さ 0
      fix(ex("dimRows", "meddev"), "ex", "例：単品 130×95×80mm・0.6kg／外装 300×250×200mm・7kg・10台入", "例：単品 130×95×80mm・0.6kg／外装 400×300×200mm・7kg・10台入"); // 300×250 だと 8台まで
      fix(ex("dimRows", "industrial"), "ex", "例：単品 φ47×14mm・0.1kg／外装 400×300×200mm・15kg・100個入", "例：単品 φ47×14mm・0.1kg／外装 400×300×200mm・11kg・100個入"); // 100個×0.1kg＝10kg＋箱
    }
  } catch (e) { err("data0", e); }

  addrHooks();
  dataHooks();
  V.u26 = function () {
    try {
      ports(V.on("port"));
      put(V.on("data"));
      // TENS に入っている見本の写しも（いま見ている商品は次の描き直しで tenantToD を通る）
      const L = g(() => TENS); // eslint-disable-line no-undef
      if (Array.isArray(L) && V.on()) L.forEach((t) => { fixT(t); fixMoq(t); });
      samplePol();
      cnt("u26");
    } catch (e) { err("apply", e); }
  };
  V.u26fix = FIX; V.u26ports = () => PADD.slice();
})();
/* ══════ 3つ目：スマホ専用の画面で、22.10 pi の札（#v110piCard）と 22.07 受注の「今日の1手」（.v107o-one）が「見出しのすぐ後ろ」を取り合う（22.16.2 から） ══════
   出どころ：スマホ専用の画面の間は 22.10 mob が隠れた PC の画面の 22.08 zud の行（p.v108zud-st）を止める → 22.10 pi の札の置き場所の目印が
     見出し（.rd-hero）になり、22.07 受注の1行と同じ「見出しのすぐ後ろ」になる。札は RDX.after の 0.16秒後に、1行は RDX.after と
     body 全体の見張り（0.5秒後）で、相手が前に入ったのを見て自分を見出しのすぐ後ろへ入れ直す → #well の子が変わる → rd.js の見張り →
     RDX.after → … が止まらない（日用品の出荷 114回・受注 148回／6秒）。
   直し（opt.sp）：スマホ専用の画面の間だけ、22.10 pi の札を置かない（V110PI.sw.path をその間だけ false に見せる）。札は隠れた PC の画面の中＝見えている物は何も変わらない。
     PC の画面に戻したら札を置き直す（押したとき・幅が変わったとき・別のタブで見方を変えたときに1回だけ確かめる。常時の見張りはしない）。
     22.10 mob が 22.08 zud の行を止めた（12/8）のと同じ形。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V117PI;
  if (!V || !V.__v117pi || V.__sp) return;
  V.__sp = 1;
  const X = W.V110PI;
  if (!X || !X.sw || typeof X.sw !== "object") return;
  const HTML = document.documentElement;
  const isSp = () => !!(HTML && HTML.classList.contains("v110sp"));
  let base = X.sw.path, paused = false;
  try {
    const d0 = Object.getOwnPropertyDescriptor(X.sw, "path");
    if (!d0 || d0.configurable !== false) {
      Object.defineProperty(X.sw, "path", {
        configurable: true, enumerable: true,
        get() { if (base && V.on("sp") && isSp()) { if (!paused) { paused = true; V.cnt("spPause"); } return false; } return base; },
        set(v) { base = v; },
      });
    }
  } catch (e) { V.e("sp", e); }
  function resume() {
    try {
      if (!paused || (isSp() && V.on("sp"))) return;
      paused = false; V.cnt("spResume");
      if (typeof X.later === "function") X.later();
    } catch (e) { V.e("spResume", e); }
  }
  V.spPaused = () => paused;
  V.spResume = resume;
  const soon = () => { if (paused) setTimeout(resume, 400); };
  try { document.addEventListener("click", soon); } catch (e) { /* 無視 */ }
  try { W.matchMedia("(max-width: 600px)").addEventListener("change", soon); } catch (e) { /* 無視 */ }
  try { W.addEventListener("storage", (e) => { if (e && e.key === "rd_v110view") soon(); }); } catch (e) { /* 無視 */ }
  // V117PI.sw・opt.sp を切り替えたとき（V117PI.set の中の u26 の後）
  const u0 = V.u26;
  V.u26 = function () { const r = u0.apply(this, arguments); try { if (paused && !(V.on("sp") && isSp())) resume(); else if (!paused && V.on("sp") && isSp() && typeof X.later === "function") X.later(); } catch (e) { V.e("spSet", e); } return r; };
})();
/* ══════ 4つ目：英語・中国語の「書類をつくる」の PI の札の支払条件が「T/T undefined」になる（22.16.2 から・zu が見つけた） ══════
   出どころ：22.12 pi の札（.v112pi-x・data-noi18n）の支払条件の値「T/T 30日」の「T/T」を 22.07 zt の用語の印（abbr.k7-term）が包む → 残りの「 30日」が1つの文字になる →
     土台の訳（index.html の fixNo：data-noi18n の中を自分の表 mineStr で訳す）が、スペイン語の訳しか無い形 /^(\d+)日$/（es: "$1 días"）に当たり、
     英語・中国語では訳が無いのに String(undefined) を返して「 undefined」と書く（i18nStr は訳が無い形を飛ばすが、mineStr は飛ばさない）。
   直し（opt.tt）：英語・中国語の画面では、札の支払条件の値を PI に載る英語の字面（v54docPayEn＝PI の Payment の行と同じ。例「T/T 30 days」）にする。
     日本語・スペイン語は今のまま（スペイン語は「T/T 30 días」と正しく出ている）。札を組み直すたび（V112PI.piTerm が呼ばれた直後）に1回だけ当てる。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V117PI;
  if (!V || !V.__v117pi || V.__tt) return;
  V.__tt = 1;
  const P = W.V112PI;
  if (!P || typeof P.piTerm !== "function" || typeof P.dd !== "function") return;
  const JA = /[぀-ヿ㐀-鿿]/;
  const nz = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  // 12/14 まとめ役の決め（opt.same）：英・中・西の画面では、札の取引条件・支払条件を PI の Delivery・Payment の行と同じ字面に
  //   （例「FOB 神戸（Kobe）」→「FOB Kobe, Japan」・食品の見本「T/T 30 days」→「T/T 30 days after B/L date」）。日本語の画面は今のまま。
  //   PI の字面は土台と同じ組み立て（Delivery＝v56docDelivery の inc＋港の英語〔PI の行の元＝帳票の行 ex の Delivery〕・Payment＝帳票の行 ex の Payment）。
  //   PI の Delivery に「（…を入れてください）」が出る形（港が日本語のまま・国名だけ・空・建値なし）は札をそのまま。
  const TDT = /^(取引条件|Terms|贸易条件|Términos)$/, PDT = /^(支払条件|Payment|付款条件|Pago)$/;
  const bad = (s) => !s || JA.test(s) || /undefined|NaN/.test(s);
  function piPay(S) {
    let s = typeof W.v54docExPay === "function" ? nz(W.v54docExPay(S)) : "";
    if (bad(s)) s = S && S.pay && typeof W.v54docPayEn === "function" ? nz(W.v54docPayEn(S.pay)) : "";
    return bad(s) ? "" : s;
  }
  function piDeliv(d, S) {
    if (typeof W.v56docDelivery !== "function") return "";
    const R = S && S.docRows; const r = R && Array.isArray(R.ex) ? R.ex.find((x) => x && x[0] === "Delivery") : null;
    const raw = nz((r && r[1]) || S.term || (d && d.term));
    if (!raw) return "";
    const x = W.v56docDelivery(raw, S);
    if (!x || x.incMiss || !x.pe || !x.pe.t || x.pe.miss) return "";
    const t = nz(x.inc + " " + x.pe.t);
    return bad(t) ? "" : t;
  }
  V.piPay = piPay; V.piDeliv = piDeliv;
  function fix() {
    try {
      const l = lang();
      if (l === "ja") return;
      const tt = V.on("tt") && (l === "en" || l === "zh"), same = V.on("same");
      if (!tt && !same) return;
      const dl = document.querySelector("#v110piCard .v112pi-x dl.v112pi-tm");
      if (!dl) return;
      const d = P.dd(); const S = d && d.ship;
      if (!S) return;
      const ja = nz(S.pay);
      const en = tt && ja && JA.test(ja) && typeof W.v54docPayEn === "function" ? nz(W.v54docPayEn(S.pay)) : "";
      const pp = same ? piPay(S) : "", pt = same ? piDeliv(d, S) : "";
      const c = [...dl.children];
      for (let i = 0; i + 1 < c.length; i += 2) {
        const k = nz(c[i].textContent); const b = c[i + 1].querySelector(":scope > b");
        if (!b) continue;
        const t = nz(b.textContent);
        if (TDT.test(k)) {
          if (pt && t !== pt) { b.textContent = pt; b.setAttribute("data-v117pi-same", "t"); V.cnt("same"); }
        } else if (PDT.test(k)) {
          if (pp) { if (t !== pp) { b.textContent = pp; b.setAttribute("data-v117pi-same", "p"); V.cnt("same"); } }
          else if (en && !bad(en) && t !== en && (t === ja || (/undefined/.test(t) && t.split(" ")[0] === ja.split(" ")[0]))) { b.textContent = en; b.setAttribute("data-v117pi-pay", "1"); V.cnt("tt"); }
        }
      }
    } catch (e) { V.e("tt", e); }
  }
  V.ttFix = fix;
  // 22.13 pi の「発行の前に直す手順」（#v113piSteps・data-noi18n）の支払条件の「いま」も同じ形（「T/T 30日：銀行送金で…」の「 30日」が中国語で undefined）
  //   → 英語・中国語では先頭の値を PI の英語の字面に（説明の部分はそのまま）。V113PI.steps の結果だけを読み替える（保存しない）
  const Q = W.V113PI;
  if (Q && typeof Q.steps === "function" && !Q.steps.__v117tt) {
    const s0 = Q.steps;
    Q.steps = function () {
      const r = s0.apply(this, arguments);
      try {
        if (!r || !Array.isArray(r.st) || !V.on("tt")) return r;
        const l = lang(); if (l !== "en" && l !== "zh") return r;
        const d = P.dd(); const S = d && d.ship; const ja = String((S && S.pay) || "").trim();
        if (!ja || !JA.test(ja)) return r;
        const en = (V.on("same") && piPay(S)) || (typeof W.v54docPayEn === "function" ? nz(W.v54docPayEn(S.pay)) : ""); // 札と同じ PI の字面
        if (!en || JA.test(en) || /undefined/.test(en)) return r;
        r.st.forEach((x) => { if (x && x.k === "pay" && typeof x.now === "string" && x.now.indexOf(ja) === 0) { x.now = en + x.now.slice(ja.length); V.cnt("ttStep"); } });
      } catch (e) { V.e("ttStep", e); }
      return r;
    };
    Q.steps.__v117tt = 1;
  }
  const t0 = P.piTerm;
  P.piTerm = function () { const r = t0.apply(this, arguments); try { if (V.on("tt") || V.on("same")) queueMicrotask(fix); } catch (e) { /* 無視 */ } return r; };
  // 切り替え（V117PI.sw・opt.tt）：切ったら札を 22.16.2 の字面で組み直す（札の印 data-sig を外して V112PI.later）・入れたら当て直す
  const u0 = V.u26;
  V.u26 = function () {
    const r = u0.apply(this, arguments);
    try {
      const stale = (!V.on("tt") && document.querySelector("#v110piCard [data-v117pi-pay]")) || (!V.on("same") && document.querySelector("#v110piCard [data-v117pi-same]"));
      if (!stale) fix();
      else { const x = document.querySelector("#v110piCard .v112pi-x"); if (x) x.removeAttribute("data-sig"); if (typeof P.later === "function") P.later(); }
      if (Q && typeof Q.later === "function") Q.later(); // 手順の箱は印（data-sig）が中身で決まるので、描き直しで読み替えの有無が写る
    } catch (e) { V.e("ttSet", e); }
    return r;
  };
})();
/* 切り替えを写す（2つのかたまりを読み終えてから1回） */
(function () { try { const V = window.V117PI; if (V && V.__v117pi && typeof V.set === "function") V.set(); } catch (e) { /* 無視 */ } })();
