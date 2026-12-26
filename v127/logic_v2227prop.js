/* 22.27 prop（2026-12-22 大森さん②「Nice to Have の提案を、漏れなく・しつこくなく・貿易のステージに応じて・わかりやすく簡潔に・能動的に」）：提案の順番係（数えと判断だけ。画面は rd_v127prop.js）
   大森さんの決め（12/22）：理由の1行つきで1件だけ・新しい提案は1日1件・急ぎの用事がある間は休む・「今日の1手」のすぐ下・ほかは「すべて見る」に残す。国の無料の制度も、お客様の得になる順で STANDAGE のサービスより先に出してよい。
   前は、提案の仕組みが3つ（段ごとの提案 V116SUG・STANDAGE のサービス XS・目標と道筋 v88）別々に出て、1画面に最大6件・理由なし・7商品で同じ先頭3つだった。
   prop-01 理由の1行つき（お客様のデータの事実）。prop-02 相手ごとの商談の段と事実で選ぶ。prop-03 目標が無くても、止まっている時の提案を出す（目標の提案は 90日に1回）。
   prop-04 同時に1件・急ぎ（期限切れ・返事を待たせている相手）がある間は、返事の提案だけ。同じ急ぎが 7日続いたら、事実の提案は出す（ずっと黙らない。STANDAGE のサービスは休んだまま）。
   prop-05 見た日・押した日・断った日を会社ごとに覚える（XS の記録 bc20_xs_v1 の中の pp。保存しない見本の商品では、この端末の bc_v127p）。3日見るか7日たつかして押さなければ 14日→45日→90日 休み、次は後ろへ・あとで 3日・今は要らない 90日（同じ話題 30日）。
   prop-06 「HS コードを税関に前もって確かめますか？」＝日本の税関の事前教示は輸入の貨物の制度 → 相手国の税関に確かめてもらう文に。
   prop-07 合わない提案は、条件がそろう時だけ一覧に出す（ジーンズに食器・木の椅子に危険物・期限切れ0件・受注0件など）。中古車に商標の調査は出さない。
   prop-08 台帳（下の cand）：貿易保険・関税（V127DUTY が確かめた率だけ）・消費税・酒税・米国向けのサンプルと木の梱包・為替・JETRO・商標の補助・海外 PL 保険。公式ページで確かめた物だけ（確かめた日 2026-12-22・出どころは SRC）。
   prop-10 目標の提案の「似た商材（酒類）の記録」を、いまの商品の業種に合わせる。 prop-14 準備中の決済は自分から出さない。
   前の層は書き換えない（V116SUG.cur・XS.now を外から包む）。AI は呼ばない。見張り・繰り返しのタイマーは無い。
   切り替え：読み込む前に window.V127PROP=false で入れない。V127PROP.sw=false で 22.26 と同じ。V127PROP.opt.<slot|list|cond|hs|goal|svc|mob>=false で1つずつ（変えた後は V127PROP.apply()）。
   公開：pick()（いま出す1件・無ければ null）／all()（いま合う提案の全部）／facts()／answer(key, later|no|go)／seen(key)／st()／shift（試験用：時計を進めるミリ秒）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V127PROP === false) return;
  const pre = W.V127PROP && typeof W.V127PROP === "object" ? W.V127PROP : {};
  if (pre.__v127prop) return;
  const V = (W.V127PROP = pre);
  V.__v127prop = 1; V.ver = "22.27-prop"; V.CHK = "2026-12-22";
  if (V.sw !== false) V.sw = true;
  V.opt = Object.assign({ slot: true, list: true, cond: true, hs: true, goal: true, svc: true, mob: true }, V.opt || {});
  V.err = V.err || null; V.n = V.n || {}; V.shift = +V.shift || 0; V.ms = 0;
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V._err = err; V._cnt = cnt;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const DAY = 864e5;
  const clock = () => Date.now() + (+V.shift || 0);
  V.clock = clock;
  const dayOf = (t) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const safe = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const G = (n) => safe(() => (typeof W[n] === "function" ? W[n] : null), null);
  const ten = () => safe(() => (typeof TEN !== "undefined" ? TEN : null), null); // eslint-disable-line no-undef
  const dd = () => safe(() => (typeof D !== "undefined" && D ? D : null), null) || ten(); // eslint-disable-line no-undef
  const ses = () => safe(() => (typeof SES !== "undefined" ? SES : null), null); // eslint-disable-line no-undef
  const lang = () => safe(() => { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; }, "ja"); // eslint-disable-line no-undef
  const LI = { ja: 0, en: 1, zh: 2, es: 3 };
  const M = (ja, en, zh, es) => [ja, en, zh, es][LI[lang()]] || en || ja;
  V.M = M; V.lang = lang;
  // 国の名前を今の言葉に（土台の CTY_L。無い国はそのまま）
  function loc(nm) { const l = lang(); if (l === "ja" || !nm) return String(nm || ""); return safe(() => { const f = G("ctyL"); if (!f) return nm; const s = document.getElementById("lang"); const k = l === "zh" ? (/tw|hant|hk/i.test((s && s.value) || "") ? "zhTW" : "zhCN") : l; return f(k, nm) || nm; }, nm); }
  V.shipper = () => safe(() => { const S = ses(); if (!S || S.t === "admin" || S.role === "fwd" || S.fwd) return false; const R = W.RDX; if (R && typeof R.isFwd === "function" && R.isFwd()) return false; if (R && typeof R.locked === "function" && R.locked()) return false; return !!ten(); }, false);

  /* ══════════ 公式ページ（確かめた日 2026-12-22。中身は prop\AUDIT127.md 7章） ══════════ */
  const SRC = {
    nexi: { u: "https://www.nexi.go.jp/product/booklet/pdf/pr12_01.pdf", p: ["日本貿易保険（NEXI）", "NEXI", "日本贸易保险（NEXI）", "NEXI"] },
    fr800: { u: "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm", p: ["米国の官報", "US Federal Register", "美国联邦公报", "Registro Federal de EE. UU."] },
    nta: { u: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6551.htm", p: ["国税庁", "National Tax Agency", "日本国税厅", "Agencia Tributaria de Japón"] },
    ntasake: { u: "https://www.nta.go.jp/taxes/sake/qa/20/02.htm", p: ["国税庁", "National Tax Agency", "日本国税厅", "Agencia Tributaria de Japón"] },
    pps: { u: "https://www.maff.go.jp/pps/j/konpozai/kuni/america/america.html", p: ["植物防疫所", "Plant Protection Station", "日本植物防疫所", "Protección Vegetal de Japón"] },
    jst: { u: "https://www.jetro.go.jp/services/japan_street/", p: ["ジェトロ", "JETRO", "JETRO", "JETRO"] },
    jfx: { u: "https://www.jetro.go.jp/world/qa/04A-010912.html", p: ["ジェトロ", "JETRO", "JETRO", "JETRO"] },
    inpit: { u: "https://www.inpit.go.jp/shien/gaikoku/index.html", p: ["INPIT", "INPIT", "INPIT", "INPIT"] },
    pl: { u: "https://www.shokokai.or.jp/assets/pdf/support/PL_ab_2-2_pamph_sj_202607.pdf", p: ["全国商工会連合会", "Societies of Commerce and Industry (Japan)", "全国商工会联合会", "Shokokai de Japón"] },
  };
  V.SRC = SRC;

  /* ══════════ STANDAGE のサービスの短い言い方（XS のメニュー id → 40字以内。理由は XS の計算した文の1つ目） ══════════
     lg_coo（EPA）は、確かめた率だけを使う P03 が受け持つ。fn_pay（準備中）・停止中の物は自分から出さない */
  const SVC = {
    fn_trade: [70, "代金の受け取りを、STANDAGE が間に入って守れます", "STANDAGE can stand between you and the buyer to secure payment", "STANDAGE 可以居中，保障货款回收", "STANDAGE puede intermediar para asegurar el cobro"],
    cs_ttb: [63, "米国で売るお酒のラベル登録を、早めに始めましょう", "Start the US label registration for your alcohol early", "尽早开始美国酒类标签注册", "Empiece pronto el registro de etiquetas para EE. UU."],
    rg_fda: [62, "米国で売る前の登録（FDA）を、早めに始めましょう", "Start the US FDA registration early", "尽早开始美国 FDA 注册", "Empiece pronto el registro ante la FDA"],
    tm_search: [52, "売る国で商品名が使えるか、先に確かめましょう", "Check first that your product name is free to use there", "先确认商品名在目标国家能否使用", "Compruebe antes si puede usar el nombre en ese país"],
    rg_survey: [50, "規制の調べを、専門のチームに任せられます", "Our specialists can research the rules for you", "法规调查可以交给专业团队", "Nuestros especialistas pueden investigar la normativa"],
    fn_logi: [46, "船や飛行機の送料を、まとめて見積もれます", "Get sea and air freight quotes in one place", "可一次取得海运和空运报价", "Pida juntas las cotizaciones marítima y aérea"],
    rg_pif: [45, "化粧品の製品情報ファイル（PIF）を用意しましょう", "Prepare the cosmetics product information file (PIF)", "准备化妆品产品信息文件（PIF）", "Prepare el expediente de información (PIF)"],
    rg_nutri: [44, "表示に使う栄養成分の数字を、分析でそろえましょう", "Get the nutrition figures for your label tested", "通过检测备齐标签用营养成分数据", "Analice los valores nutricionales para la etiqueta"],
    tm_apply: [43, "売れ始める前に、商品名とロゴを出願しましょう", "File your name and logo before sales take off", "在热销之前申请商品名和标志", "Registre nombre y logo antes de vender más"],
    rg_ce: [42, "EU の CE マークが要るか、確かめましょう", "Check whether you need the EU CE mark", "确认是否需要欧盟 CE 标志", "Compruebe si necesita el marcado CE"],
    rg_sds: [41, "安全データシート（SDS）を、英語で用意しましょう", "Prepare an English safety data sheet (SDS)", "准备英文安全数据表（SDS）", "Prepare la ficha de seguridad (SDS) en inglés"],
    rg_frag: [36, "売る国に合わない香料がないか、確かめましょう", "Check for fragrances not allowed in your market", "确认是否含目标国家不允许的香料", "Revise si hay fragancias no permitidas allí"],
    ex: [48, "海外の展示会に、STANDAGE と一緒に出られます", "Exhibit abroad together with STANDAGE", "可与 STANDAGE 一起参加海外展会", "Exponga en el extranjero junto con STANDAGE"],
    c_ads: [40, "広告で、問い合わせが来る入口を作れます", "Ads can bring buyers to you", "可用广告让买家主动询盘", "Con anuncios, los compradores le contactan"],
    c_lp: [38, "バイヤーが見る英語のページを作れます", "We can build the English page buyers look at", "可制作买家查看的英文网页", "Podemos crear la página en inglés que ven los compradores"],
    c_photo: [37, "商品の写真と動画を、まとめて撮れます", "We can shoot your product photos and video together", "可一次拍好商品照片和视频", "Podemos hacer juntas las fotos y el vídeo"],
    tm_guard: [34, "似た商品や偽物を、見張って止められます", "We can watch for and stop look-alikes and fakes", "可监测并制止仿冒品", "Podemos vigilar y frenar copias y falsificaciones"],
    tm_ip: [33, "商品の形や技術を、権利で守れます", "Protect your design and technology with IP rights", "可用知识产权保护外观和技术", "Proteja el diseño y la técnica con derechos"],
    c_pkg: [32, "売る国の決まりに合うパッケージを作れます", "We can make packaging that meets local rules", "可制作符合当地规定的包装", "Podemos hacer envases que cumplan la norma local"],
    lc_red: [31, "中国語圏の SNS（小紅書）で、商品を紹介できます", "Introduce your product on Xiaohongshu (RED)", "可在小红书介绍商品", "Presente su producto en Xiaohongshu (RED)"],
    cf: [30, "作る前に、海外の反応とお金を集められます", "Gauge demand and raise funds before production", "投产前可先测试海外反应并筹资", "Mida la demanda y reúna fondos antes de producir"],
    c_catalog: [30, "展示会で渡すカタログを作れます", "We can make the catalogue you hand out at shows", "可制作展会用目录", "Podemos hacer el catálogo para la feria"],
    dg_shopee: [29, "東南アジアの売り場（Shopee）で、直接売れます", "Sell directly on Shopee", "可在 Shopee 直接销售", "Venda directamente en Shopee"],
    dg_amazon: [28, "海外の Amazon の出品と運営を任せられます", "We can run your overseas Amazon store", "可代运营海外亚马逊店铺", "Podemos gestionar su tienda en Amazon"],
    lc_shopee: [27, "生放送の販売で、消費者の反応を試せます", "Test consumer reaction with live selling", "可用直播销售测试消费者反应", "Pruebe la reacción con ventas en directo"],
    c_ig: [26, "海外の消費者に、SNS で知ってもらえます", "Reach overseas consumers on social media", "可通过社交媒体触达海外消费者", "Llegue al consumidor extranjero en redes"],
    cs_pr: [25, "現地のメディアに、商品のニュースを出せます", "Put your news in the local media", "可在当地媒体发布新闻", "Publique su noticia en medios locales"],
    c_logo: [24, "商標を出す前に、ロゴを決めておきましょう", "Settle your logo before filing the trademark", "申请商标前先确定标志", "Defina el logo antes de registrar la marca"],
  };
  const SVCW = { fn_trade: () => "取引の形（直接か、間に入るか）がまだ決まっていません", cs_pr: (F) => F.ctys.slice(0, 2).join("・") + "を販売先に選んでいます", fn_logi: (F) => (F.best >= 5 ? "取引が始まりました。出荷の手配に使えます" : "見積を出す段階です。送料を入れた価格が出せます"), tm_guard: () => "取引が始まりました。売れると出やすくなります" };
  V.SVC = SVC;
  // 業種に合わないサービス（XS の条件より細かい守り）
  const SVC_NG = {
    tm_search: (F) => F.car, tm_apply: (F) => F.car, tm_ip: (F) => F.car,
    rg_ce: (F) => F.prof === "ind" && !/機械|装置|電気|電源|モーター|充電|machine|motor|electric/i.test(F.txt),
    rg_sds: (F) => F.prof === "ind" && !/化学|塗料|洗剤|溶剤|樹脂|接着|潤滑|オイル|グリース|液体|電池|スプレー|chemical|solvent|grease|battery/i.test(F.txt),
  };

  /* ══════════ バイヤーがよく聞く項目（STANDAGE の記録の割合＝土台の V73_SPEC の why の数）。V110MUST_LOGIC.nice で「まだ」の物だけ ══════════ */
  const ASKED = {
    f_spec: [32, "味と使い方", "taste and how to use it", "口味和用法", "sabor y modo de uso"], f_samp: [10, "サンプルの出し方", "sample terms", "样品提供方式", "condiciones de muestras"], f_story: [12, "産地のストーリー", "the story of its origin", "产地故事", "la historia del origen"],
    a_story: [22, "蔵のストーリーと受賞歴", "brewery story and awards", "酒窖故事和获奖经历", "historia de la bodega y premios"], a_taste: [26, "味・香り・合う料理", "taste, aroma and pairings", "口味、香气和配餐", "sabor, aroma y maridaje"], a_route: [13, "代理店と独占の考え方", "distributor and exclusivity terms", "代理与独家条件", "distribuidor y exclusividad"],
    c_promo: [10, "販促の手伝い", "promotion support", "促销支持", "apoyo a la promoción"], i_use: [33, "用途と需要", "uses and demand", "用途和需求", "usos y demanda"], i_case: [11, "導入の実績", "installation track record", "应用案例", "casos de uso"],
    g_story: [20, "作り手のストーリー", "the maker's story", "制作者故事", "la historia del fabricante"], g_pkg: [11, "パッケージ", "packaging", "包装", "el envase"], v_demand: [43, "車種・年式の需要", "demand by model and year", "车型和年款需求", "demanda por modelo y año"], v_supply: [24, "供給できる台数", "how many you can supply", "可供数量", "cuántos puede suministrar"],
    s_ev: [7, "効き目の根拠の資料", "evidence data", "功效依据资料", "datos de eficacia"], m_use: [35, "使う施設と用途", "facilities and uses", "使用机构和用途", "centros y usos"], m_svc: [14, "代理店の体制", "distributor support", "代理商支持体系", "soporte del distribuidor"], e_use: [41, "用途と需要", "uses and demand", "用途和需求", "usos y demanda"], e_pkg: [12, "パッケージ", "packaging", "包装", "el envase"],
  };
  V.ASKED = ASKED;

  /* ══════════ お客様のデータの事実（読むだけ） ══════════ */
  const ORD = { コンタクト中: 0, 商談中: 1, サンプル出荷: 2, 見積提示: 3, 契約交渉: 4, 取引中: 5 };
  const stN = (s) => { s = String(s || ""); if (/失注|見送|辞退/.test(s)) return -1; const k = Object.keys(ORD).find((x) => s.indexOf(x) >= 0); return k == null ? 0 : ORD[k]; };
  const pk = (T) => safe(() => (W.V116NUM && typeof W.V116NUM.pk === "function" && W.V116NUM.pk()) || "", "") || (T ? String(T.co || "") + "｜" + String(T.item || "") : "");
  let FC = { sig: "", at: 0, f: null };
  function facts(force) {
    const T = ten(); if (!T || !T.item) return null;
    const sig = pk(T) + "|" + lang() + "|" + V.shift;
    if (!force && FC.f && FC.sig === sig && FC.f.T === T && Date.now() - FC.at < 2500) return FC.f;
    const t0 = performance.now(), d = dd() || T, t = clock();
    const F = { T, d, pk: pk(T), item: String(T.item || ""), co: String((d && d.co) || T.co || ""), t };
    const jn = safe(() => (W.RDX && W.RDX.jnyNow ? W.RDX.jnyNow() : null), null);
    const x = safe(() => W.XS.ctx(jn), null) || {};
    F.xc = x; F.prof = String(x.prof || ""); F.car = F.prof === "car"; F.best = x.best == null ? -1 : x.best; F.ctys = (x.ctyNm || []).slice();
    F.txt = String(x.txt || "") + " " + F.item + " " + safe(() => JSON.stringify([d.ctn, d.dimRows, d.cat]), "");
    F.type = safe(() => { const y = W.V110MUST_LOGIC.type(T); return String((y && (y.sub || y.type)) || ""); }, "");
    const J = safe(() => W.V120JNY.state(), null);
    F.step = J && J.cur >= 1 && J.cur <= 7 && (!J.item || J.item === T.item) ? J.cur : (x.step || 1);
    F.fixed = !!(J && J.steps && J.steps[1] && J.steps[1].pct >= 100);
    const all = safe(() => W.V110BALL.casesNow() || [], []) || [];
    const rel = (c) => safe(() => { const k = W.V119CASE && W.V119CASE.rel ? W.V119CASE.rel(c).k : "same"; return k !== "other"; }, true);
    F.cases = all.filter((c) => c && c.st != null).map((c) => { const w = safe(() => W.V119CASE.waitOf(c), null); return { id: String(c.id || c.key || c.name || ""), key: c.key, name: String(c.name || ""), cty: String(c.cty || ""), n: stN(c.st), rel: rel(c), why: String(c.why || ""), wait: w ? { kind: w.kind, d: Math.max(0, (+w.days || 0) + Math.floor((+V.shift || 0) / DAY)) } : null, lastAt: +c.lastAt || 0 }; });
    F.live = F.cases.filter((c) => c.n >= 0); F.mine = F.live.filter((c) => c.rel); F.lost = F.cases.filter((c) => c.n < 0);
    F.reply = F.live.filter((c) => c.wait && c.wait.kind === "reply" && c.wait.d >= 3).sort((a, b) => b.wait.d - a.wait.d);
    F.follow = F.live.filter((c) => c.wait && c.wait.kind === "follow" && c.wait.d >= 7).sort((a, b) => a.wait.d - b.wait.d);
    const SC = safe(() => W.V119SUG.ctx(), null) || {};
    F.noreg = (SC.noreg || []).map((y) => String(y.cty)).filter((c) => F.live.some((q) => q.cty === c));
    F.alt = (SC.alt || []).map((y) => String(y.cty)).filter((c) => F.mine.some((q) => q.cty === c));
    F.over = safe(() => { const o = W.V126PRIO.over(); return +(o.mine != null ? o.mine : o.n) || 0; }, 0);
    F.pay = String((d && (d.pay || d.payTerm)) || T.pay || "").trim();
    F.later = !!F.pay && !/前払|前受|前金|advance|prepaid|L\/C|信用状/i.test(F.pay);
    F.price = safe(() => JSON.stringify([d.priceCols, d.priceRows]), "") || "";
    F.hs = String((d && d.hs) || T.hs || "").replace(/\D/g, "");
    F.deck = Array.isArray(T.deckGen) ? T.deckGen.length : 0;
    F.svc = safe(() => W.XS.avail(W.XS.rank(jn).list, W.XS.rec(), t), []) || [];
    if (typeof V._mut === "function") V._mut(F); // 試験の時だけ（段・急ぎを作る）。ふだんは無い
    F.ms = Math.round((performance.now() - t0) * 10) / 10; V.ms = F.ms;
    FC = { sig, at: Date.now(), f: F }; cnt("facts");
    return F;
  }
  V.facts = facts;
  // 確かめた関税（V127DUTY）：一般 g・EPA の率 e・協定の名前。無い・要確認・EPA で下がらない時は null
  function epa(c, hs) {
    return safe(() => {
      const Y = W.V127DUTY; if (!Y || Y.sw === false || typeof Y.of !== "function") return null;
      const o = Y.of(c, hs); if (!o || !o.low || o.n == null) return null;
      const m = /^([\d.]+)%→([\d.]+)%（(.+?)の証明あり）$/.exec(String(o.t && o.t[0])); if (!m) return null;
      if (!(+m[2] < +m[1])) return null;
      const ag = [m[3], (/with (.+?) proof/.exec(o.t[1]) || [])[1] || m[3], (/有(.+?)证明/.exec(o.t[2]) || [])[1] || m[3], (/prueba del (.+?)\)/.exec(o.t[3]) || [])[1] || m[3]];
      return { g: +m[1], e: +m[2], ag, u: o.u, p: o.p };
    }, null);
  }
  function duty(c, hs) { return safe(() => { const Y = W.V127DUTY; if (!Y || Y.sw === false) return null; const o = Y.of(c, hs); return o && o.n != null && isFinite(+o.n) && !o.x && !o.ban && /^[\d.]+%(→.*)?$/.test(String(o.t[0]).split("（")[0]) ? { n: +o.n, u: o.u, p: o.p } : null; }, null); }
  V.epa = epa; V.duty = duty;

  /* ══════════ 台帳：いま合う提案（1件＝ key・段・点・文・理由・押した先・休む日数） ══════════ */
  const first = (s) => String(s || "").split("。")[0];
  function cand(F) {
    const L = [], one = (F.item || "").slice(0, 40), L4 = M;
    const add = (id, sub, stg, pri, ti, wh, go, o) => { o = o || {}; const key = id + (sub ? ":" + sub : "") + (o.co ? "" : "|" + one); L.push(Object.assign({ id, key, th: o.solo ? key : id, stg, pri: pri + (stg === F.step ? (o.svc ? 12 : 25) : 0), ti, wh, go, rest: 30 }, o)); };
    const c5 = F.live.filter((c) => c.n >= 5), q3 = F.mine.filter((c) => c.n >= 3);
    const DOC = L4("書類を見る", "Open documents", "查看单据", "Ver documentos"), PUB = L4("公式の案内を開く", "Open official guide", "打开官方说明", "Abrir guía oficial"), RUL = L4("規制を見る", "Open rules", "查看法规", "Ver normas");
    // P01 返事を待たせている（急ぎ・全部の商品の相手）
    F.reply.forEach((r, i) => add("P01", r.id, 5, 100 - i * 0.1,
      L4(`${r.cty}の相手を${r.wait.d}日待たせています。返事をしましょう`, `A buyer in ${loc(r.cty)} has waited ${r.wait.d} days. Send a reply`, `${loc(r.cty)}的买家已等 ${r.wait.d} 天，请回复`, `Un comprador de ${loc(r.cty)} espera desde hace ${r.wait.d} días. Responda`),
      // 名前は、同じ国にほかの相手がいる時・1社だけの時に出す（それ以外は国で分かる＝文字を増やさない）。窓の一覧では名前（nm）
      F.reply.length < 2 || F.live.some((c) => c.id !== r.id && c.cty === r.cty) ? r.name.replace(/^\[見本\]\s*/, "") : L4(`ほか${F.reply.length - 1}社も待っています`, `${F.reply.length - 1} more are waiting too`, `另有 ${F.reply.length - 1} 家也在等`, `Otros ${F.reply.length - 1} también esperan`),
      { k: "case", key: r.key, id: r.id, b: L4("返事を書く", "Write a reply", "写回复", "Responder") }, { urg: 1, co: 1, solo: 1, rest: 2, nm: r.name }));
    // P02 商談中の国の規制をまだ調べていない
    F.noreg.slice(0, 3).forEach((c, i) => add("P02", c, 3, 90 - i,
      L4(`商談中の${c}の決まりを、先に調べましょう`, `Check the rules in ${loc(c)} before the deal moves on`, `请先调查洽谈中的${loc(c)}的规定`, `Revise antes las normas de ${loc(c)}`), L4("この国の規制の表が、まだありません", "There is no rules table for this country yet", "还没有该国的法规表", "Aún no hay tabla de normas de ese país"),
      { k: "scr", key: "ops:reg", cty: c, b: RUL }, { solo: 1, rest: 14 }));
    // P03 EPA で関税が下がる（確かめた率だけ・商談中の相手の国）
    const eps = {}; F.mine.filter((c) => c.n >= 1).sort((a, b) => b.n - a.n).forEach((c) => { if (eps[c.cty]) return; const e = epa(c.cty, F.hs); if (e) eps[c.cty] = { e, n: c.n }; });
    Object.keys(eps).slice(0, 3).forEach((c, i) => { const e = eps[c].e; add("P03", c, 7, (eps[c].n >= 3 ? 85 : 73) - i,
      L4(`${c}の関税${e.g}%は、証明書があれば${e.e}%です`, `${loc(c)}: the ${e.g}% duty becomes ${e.e}% with a certificate`, `${loc(c)}关税 ${e.g}%，有证明则为 ${e.e}%`, `${loc(c)}: el arancel del ${e.g}% baja al ${e.e}% con certificado`), L4(`${e.ag[0]}。日本産と証明できた時の率です`, `${e.ag[1]}, once Japanese origin is proven`, `${e.ag[2]}，须证明为日本原产`, `${e.ag[3]}, si se prueba el origen japonés`),
      { k: "scr", key: "ops:doc", find: ["原産地"], b: DOC }, { rest: 45, src: { u: e.u, p: e.p } }); });
    // P04 貿易保険（後払い・見積より先）
    if (F.later && F.live.some((c) => c.n >= 3)) add("P04", "", 6, 80, L4("後払いの代金に、国の貿易保険を付けられます", "You can insure deferred payments with NEXI", "赊账货款可投保国家贸易保险", "Puede asegurar los cobros aplazados con NEXI"), L4(`お支払いは「${F.pay}」。払われない時に95%を補います`, `Your terms: “${F.pay}”. It covers 95% of unpaid amounts`, `付款条件「${F.pay}」。未付款时赔付 95%`, `Su plazo: «${F.pay}». Cubre el 95% del impago`), { k: "url", u: SRC.nexi.u, b: PUB }, { co: 1, rest: 90, src: SRC.nexi });
    // P05 米国へのサンプル（免税の停止）
    const us2 = F.mine.find((c) => c.cty === "アメリカ" && c.n === 2);
    if (us2) add("P05", us2.id, 5, 75, L4("米国へのサンプルも、通関の手続きが要ります", "Samples to the US also need customs entry", "寄往美国的样品也要办理通关", "Las muestras a EE. UU. también pasan aduana"), L4("800ドル以下の免税が、いま止まっています", "The duty-free limit of $800 is suspended now", "800 美元以下的免税目前已暂停", "La exención hasta 800 $ está suspendida"), { k: "scr", key: "ops:doc", b: DOC }, { src: SRC.fr800 });
    // P23 相手から返事が無い（7日以上・60日まで）
    const fo = F.follow.find((c) => c.wait.d <= 60);
    if (fo) add("P23", fo.id, 5, 72, L4(`${fo.cty}の相手から${fo.wait.d}日返事がありません。短く聞いてみましょう`, `No reply from ${loc(fo.cty)} for ${fo.wait.d} days. Send a short nudge`, `${loc(fo.cty)}的买家 ${fo.wait.d} 天未回复，简短问一下吧`, `Sin respuesta de ${loc(fo.cty)} en ${fo.wait.d} días. Escriba una nota breve`), fo.name, { k: "case", key: fo.key, id: fo.id, b: L4("連絡する", "Contact", "联系", "Contactar") }, { co: 1, solo: 1, rest: 10 });
    // P07 輸出の売上の消費税／P08 酒税
    if (c5.length) add("P07", "", 7, 68, L4("輸出許可書は、7年しまっておきましょう", "Keep your export permits for 7 years", "请将出口许可证保存 7 年", "Guarde los permisos de exportación 7 años"), L4("輸出の売上に消費税がかからない証明になります", "They prove your export sales are free of consumption tax", "可证明出口销售免征消费税", "Prueban que la venta exterior no paga el impuesto al consumo"), { k: "scr", key: "ops:doc", b: DOC }, { co: 1, rest: 90, src: SRC.nta });
    if (c5.length && F.prof === "alcohol" && /酒造|醸造|蒸留|蒸溜|ブルワリー|ワイナリー|brew|distill|winery/i.test(F.co)) add("P08", "", 7, 67, L4("輸出するお酒は、酒税が免除されます", "Alcohol you export is exempt from liquor tax", "出口的酒免征酒税", "El alcohol exportado no paga el impuesto japonés"), L4("輸出の証明書と、帳簿の記録が要ります", "You need proof of export and book records", "需要出口证明和账簿记录", "Hace falta prueba de exportación y registro contable"), { k: "url", u: SRC.ntasake.u, b: PUB }, { co: 1, rest: 90, src: SRC.ntasake });
    // P16 出しにくい国の相手
    if (F.alt.length) { const a = F.alt[0]; add("P16", a, 5, 66, L4(`${a}は出しにくい国です。似た相手を別の国で探しましょう`, `${loc(a)} is hard to export to. Find similar buyers elsewhere`, `${loc(a)}较难出口，请在别国寻找类似买家`, `${loc(a)} es difícil. Busque compradores similares en otro país`), L4("規制の表で「推奨外」になっています", "It is marked “not recommended” in the rules table", "法规表中为「不推荐」", "Figura como «no recomendado» en la tabla"), { k: "scr", key: "db", b: L4("相手を探す", "Find buyers", "寻找买家", "Buscar compradores") }); }
    // P17 中古車の国ごとの決まり（V127DUTY.CAR が確かめた文）
    if (F.car) { const CAR = safe(() => W.V127DUTY.sw !== false && W.V127DUTY.CAR, null) || {}; const cs = Array.from(new Set(F.mine.map((c) => c.cty).concat(F.ctys))).filter((c) => CAR[c]); cs.slice(0, 2).forEach((c, i) => add("P17", c, 3, 64 - i, L4(`${c}の車の決まりを、出荷の前に確かめましょう`, `Check ${loc(c)}'s car import rules before shipping`, `发货前请确认${loc(c)}的车辆规定`, `Revise las normas de coches de ${loc(c)} antes de enviar`), first(CAR[c][1][LI[lang()]] || CAR[c][1][0]).replace(/（[^（）]*）$/, ""), { k: "scr", key: "ops:reg", cty: c, b: RUL }, { solo: 1 })); }
    // P10 断られた理由
    if (F.lost.length >= 2) { const y = F.lost.map((c) => c.why).filter((s) => s && s.length <= 18)[0]; add("P10", "", 5, 60, L4(`断られた${F.lost.length}件の理由を、次の商談に生かしましょう`, `Use the reasons behind ${F.lost.length} lost deals in your next talks`, `把 ${F.lost.length} 次被拒的原因用于下次洽谈`, `Aproveche los motivos de ${F.lost.length} negocios perdidos`), y && lang() === "ja" ? `「${y}」などです` : L4("理由を並べて見られます", "See the reasons side by side", "可并列查看原因", "Vea los motivos juntos"), { k: "scr", key: "dash:rep", find: ["断られ", "失注"], b: L4("理由を見る", "See reasons", "查看原因", "Ver motivos") }, { co: 1 }); }
    // P11 サンプルの次は小さなテスト注文
    const s2 = F.mine.find((c) => c.n === 2);
    if (s2 && !F.car) add("P11", s2.id, 5, 58, L4("サンプルの次は、小さなテスト注文を提案しましょう", "After samples, suggest a small trial order", "寄样后，建议对方先下小额试订单", "Tras las muestras, proponga un pequeño pedido de prueba"), L4(`${s2.cty}の相手がサンプルの段階です`, `Your buyer in ${loc(s2.cty)} is at the sample stage`, `${loc(s2.cty)}的买家处于样品阶段`, `Su comprador de ${loc(s2.cty)} está en fase de muestras`), { k: "case", key: s2.key, id: s2.id, b: L4("相手を開く", "Open buyer", "打开买家", "Abrir comprador") }, { solo: 1 });
    // P12 米国へ木の箱・台
    if (q3.some((c) => c.cty === "アメリカ") && (/木箱|木枠|パレット|pallet|crate/i.test(F.txt) || F.type === "furniture" || F.prof === "ind")) add("P12", "", 7, 56, L4("米国へ木の箱や台で送るなら、消毒の印を確かめましょう", "Shipping to the US on wood? Check the treatment mark", "用木箱或木托盘运往美国时，请确认消毒标记", "¿Envía a EE. UU. con madera? Revise la marca"), L4("印が正しくない荷物は、送り返されます", "Cargo with a wrong mark is sent back", "标记不正确的货物会被退回", "La carga con marca incorrecta se devuelve"), { k: "scr", key: "ops:doc", b: DOC }, { src: SRC.pps });
    // P21 為替
    if (q3.length && F.later && /[$€£]|USD|EUR|GBP|HKD|AUD/.test(F.price)) add("P21", "", 6, 55, L4("入金の円の額を、前もって決められます", "You can fix the yen amount in advance", "可提前锁定收款的日元金额", "Puede fijar por adelantado el importe en yenes"), L4("外貨で見積もっています。銀行の為替予約です", "You quote in foreign currency; banks offer forward contracts", "您以外币报价，可用银行远期外汇", "Cotiza en divisa; el banco ofrece contratos a plazo"), { k: "url", u: SRC.jfx.u, b: PUB }, { co: 1, rest: 90, src: SRC.jfx });
    // P13 海外 PL 保険
    if (q3.length && !F.car) add("P13", "", 6, 54, L4("海外での事故に備える保険があります", "There is insurance for accidents overseas", "有应对海外事故的保险", "Hay un seguro para accidentes en el extranjero"), L4("商品が原因のけがや損害の賠償を補います（商工会）", "Covers claims for injury or damage caused by your product", "可赔付由商品造成的伤害或损失（商工会）", "Cubre daños causados por su producto"), { k: "url", u: SRC.pl.u, b: PUB }, { co: 1, rest: 90, src: SRC.pl });
    // P14 JETRO の無料の掲載
    if (F.live.length < 3 && !F.car && F.step >= 2) add("P14", "", 5, 53, L4("ジェトロのサイトで、海外の会社に無料で見せられます", "Show your product to overseas buyers free on JETRO's site", "可在 JETRO 网站免费向海外买家展示商品", "Muestre gratis su producto en la web de JETRO"), F.live.length ? L4(`いま商談中の相手は${F.live.length}社です`, `You are talking with ${F.live.length} buyer(s) now`, `目前洽谈中的买家有 ${F.live.length} 家`, `Ahora negocia con ${F.live.length} comprador(es)`) : L4("商談中の相手がまだいません", "You have no buyers in talks yet", "目前还没有洽谈中的买家", "Aún no negocia con nadie"), { k: "url", u: SRC.jst.u, b: PUB }, { co: 1, rest: 90, src: SRC.jst });
    // P22 商標の出願の補助
    if (!F.car && F.svc.some((y) => y.m.id === "tm_apply")) add("P22", "", 4, 51, L4("商標の海外出願に、国の補助があります", "There is a subsidy for filing trademarks abroad", "海外商标申请有国家补助", "Hay ayuda para registrar marcas en el extranjero"), L4("中小企業は費用の半分まで。年に数回の募集です", "Up to half the cost for SMEs; several rounds a year", "中小企业最多补助一半费用，每年多次募集", "Hasta la mitad para pymes; varias convocatorias al año"), { k: "url", u: SRC.inpit.u, b: PUB }, { co: 1, rest: 90, src: SRC.inpit });
    // P24 候補の国の関税くらべ（国がまだ決まっていない時・確かめた率だけ・酒は酒税が別にあるので出さない）
    if (!F.fixed && F.prof !== "alcohol") { const ds = F.ctys.filter((c) => !epa(c, F.hs)).map((c) => ({ c, d: duty(c, F.hs) })).filter((y) => y.d).sort((a, b) => a.d.n - b.d.n); const lo = ds[0], hi = ds[ds.length - 1]; /* 証明書で下がる国は P03 が受け持つ */ if (lo && hi && hi.d.n - lo.d.n >= 5) add("P24", "", 2, 71, L4(`関税は、${lo.c}が${lo.d.n}%、${hi.c}が${hi.d.n}%です`, `Duty: ${loc(lo.c)} ${lo.d.n}%, ${loc(hi.c)} ${hi.d.n}%`, `关税：${loc(lo.c)} ${lo.d.n}%，${loc(hi.c)} ${hi.d.n}%`, `Arancel: ${loc(lo.c)} ${lo.d.n}%, ${loc(hi.c)} ${hi.d.n}%`), L4("販売先の国を決める時の目安になります", "A guide for choosing your target country", "可作为选择目标国家的参考", "Sirve de guía para elegir el país"), { k: "scr", key: "cty", b: L4("国を比べる", "Compare countries", "比较国家", "Comparar países") }, { src: { u: hi.d.u, p: hi.d.p } }); }
    // P20 商談中なのに営業資料がまだ
    if (!F.deck && F.mine.length && F.step >= 2) add("P20", "", 4, 49, L4("相手に渡す営業資料を、作っておきましょう", "Prepare a sales deck to hand to buyers", "请准备好交给买家的营业资料", "Prepare una presentación para los compradores"), L4(`商談中の相手は${F.mine.length}社です。資料はまだありません`, `${F.mine.length} buyer(s) in talks, but no deck yet`, `洽谈中的买家有 ${F.mine.length} 家，尚无资料`, `${F.mine.length} comprador(es) y aún sin presentación`), { k: "scr", key: "deck", b: L4("資料を作る", "Make a deck", "制作资料", "Crear presentación") }, { rest: 21 });
    // P18 次の注文
    const od = c5.filter((c) => c.lastAt && !(c.wait && c.wait.kind === "reply")).map((c) => ({ c, d: Math.floor((F.t - c.lastAt) / DAY) })).filter((y) => y.d >= 45).sort((a, b) => b.d - a.d)[0];
    if (od) add("P18", od.c.id, 7, 57, L4(`${od.c.cty}の相手に、次の注文を聞いてみましょう`, `Ask your buyer in ${loc(od.c.cty)} about the next order`, `问问${loc(od.c.cty)}的买家下一次订单`, `Pregunte a su comprador de ${loc(od.c.cty)} por el próximo pedido`), L4(`最後の連絡から${od.d}日です`, `${od.d} days since last contact`, `距上次联系 ${od.d} 天`, `${od.d} días sin contacto`), { k: "case", key: od.c.key, id: od.c.id, b: L4("連絡する", "Contact", "联系", "Contactar") }, { co: 1, solo: 1, rest: 45 });
    // P19 バイヤーがよく聞く項目
    const as = [], ML = W.V110MUST_LOGIC;
    if (ML && typeof ML.nice === "function") for (let s = 1; s <= 7; s++) (safe(() => ML.nice(F.T, s), []) || []).forEach((y) => { const k = String((y && y.key) || "").replace(/^v:/, ""); if (y && !y.done && ASKED[k]) as.push([ASKED[k][0], k]); });
    as.sort((a, b) => b[0] - a[0]);
    if (as.length) { const k = as[0][1], a = ASKED[k]; add("P19", k, 1, 42, L4(`「${a[1]}」を、商品の情報に足しましょう`, `Add ${a[2]} to your product details`, `请在商品信息中补充「${a[3]}」`, `Añada ${a[4]} a los datos del producto`), L4(`バイヤーの${a[0]}%が聞くことです（STANDAGE の記録）`, `${a[0]}% of buyers ask about it (STANDAGE records)`, `${a[0]}% 的买家会问（STANDAGE 记录）`, `Lo pregunta el ${a[0]}% de los compradores (datos de STANDAGE)`), { k: "scr", key: "item", b: L4("商品の情報を見る", "Open product details", "查看商品信息", "Ver datos del producto") }, { solo: 1 }); }
    // P25 止まっている（目標が無くても出す＝prop-03）
    const st = safe(() => W.v88StageNow().stage, 0), R8 = safe(() => W.v88Get(), null);
    if (R8 && st >= 1 && st < 10) { const at = +(R8.prog && R8.prog.at) || 0, idle = at ? Math.floor((F.t - at) / DAY) : 0, lim = safe(() => W.v88StallDays(st, W.v88Bench()), 30) || 30; if (at && idle >= lim) { const nx = safe(() => V88_NEXT[st], null); add("P25", String(st), Math.min(7, Math.max(1, F.step)), 47, L4("動きが止まっています。次の一歩を決めましょう", "Things have stalled. Decide the next step", "进展停滞，请决定下一步", "Está parado. Decida el siguiente paso"), L4(`${idle}日、段が進んでいません`, `No progress for ${idle} days`, `已 ${idle} 天没有进展`, `Sin avances en ${idle} días`), { k: "scr", key: (nx && nx[1]) || "today", b: L4("次の一歩を見る", "See next step", "查看下一步", "Ver siguiente paso") }, { co: 1, rest: 21 }); } } // eslint-disable-line no-undef
    // P26 目標
    if (R8 && !safe(() => W.v88Goal(R8), null)) add("P26", "", 1, 8, L4("売上の目標を入れると、道筋が出ます", "Enter a sales goal to see your roadmap", "填写销售目标即可查看路线", "Ponga una meta de ventas y verá la ruta"), L4("目標がまだ入っていません", "No goal has been set yet", "尚未填写目标", "Aún no hay meta"), { k: "scr", key: "rm", b: L4("目標を入れる", "Set a goal", "填写目标", "Poner meta") }, { co: 1, rest: 90, max: 3 });
    // STANDAGE のサービス
    if (on("svc")) F.svc.forEach((y) => {
      const s = SVC[y.m.id]; if (!s || y.m.on === "soon" || y.m.on === "stop") return;
      if (SVC_NG[y.m.id] && safe(() => SVC_NG[y.m.id](F), false)) return;
      const stg = (y.m.st && y.m.st.indexOf(F.step) >= 0) ? F.step : (y.at || (y.m.st && y.m.st[0]) || F.step);
      const nm = safe(() => W.V116SUG.phName(stg), "");
      add("S:" + y.m.id, "", stg, s[0], s[1 + LI[lang()]], lang() === "ja" ? (SVCW[y.m.id] ? SVCW[y.m.id](F) : first(y.why)) : M("", `Fits your current stage: ${nm}`, `适合当前阶段：${nm}`, `Encaja con su etapa: ${nm}`), { k: "xs", m: y.m.id, b: L4("くわしく見る", "See details", "查看详情", "Ver más") }, { co: 1, svc: 1 });
    });
    return L.sort((a, b) => b.pri - a.pri);
  }
  V._cand = cand;

  /* ══════════ 記録（会社ごと） ══════════ */
  const LS = "bc_v127p";
  const persist = () => !!safe(() => W.v88Persist(), false);
  const coKey = () => safe(() => W.v88CoRaw(), "") || "_";
  let MEM = null;
  function root() {
    let o;
    if (persist() && W.XS && typeof W.XS.rec === "function") { const R = W.XS.rec(); o = R.pp && typeof R.pp === "object" ? R.pp : (R.pp = {}); }
    else { if (!MEM) MEM = safe(() => JSON.parse(localStorage.getItem(LS) || "{}"), {}) || {}; const k = coKey(); o = MEM[k] && typeof MEM[k] === "object" ? MEM[k] : (MEM[k] = {}); }
    ["no", "th", "lt", "sn", "pr"].forEach((k) => { if (!o[k] || typeof o[k] !== "object") o[k] = {}; });
    return o;
  }
  function save() {
    try {
      const o = root(), t = clock();
      ["no", "th", "lt"].forEach((k) => Object.keys(o[k]).forEach((i) => { if (+o[k][i] < t) delete o[k][i]; }));
      const ld = (i) => String(o.sn[i].l || (o.sn[i].d || []).slice(-1)[0] || "");
      const ks = Object.keys(o.sn); if (ks.length > 80) ks.sort((a, b) => ld(a).localeCompare(ld(b))).slice(0, ks.length - 80).forEach((i) => delete o.sn[i]);
      const ps = Object.keys(o.pr); if (ps.length > 40) ps.slice(0, ps.length - 40).forEach((i) => delete o.pr[i]);
      if (persist() && W.XS && typeof W.XS.save === "function") W.XS.save(); else localStorage.setItem(LS, JSON.stringify(MEM || {}));
      cnt("save");
    } catch (e) { err("save", e); }
  }
  V.st = root;
  const RESTS = [14, 45, 90]; // 見て押さなかった時の休み（1回目・2回目・3回目から）
  const atOf = (day) => { const p = String(day).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); };
  // 一回り：3日見た、または初めて見てから7日たった（たまにしか開かない方）→ 最後に見た日から休み、次に出る時はほかの提案より後ろ
  function roll(key, S, t) {
    const n = S.sn[key]; if (!n || !n.d || !n.d.length) return false;
    const la = n.d[n.d.length - 1], today = dayOf(t); if (la === today) return false;
    if (n.d.length < 3 && atOf(today) - atOf(n.d[0]) < 6.5 * DAY) return false;
    n.u = Math.max(+n.u || 0, atOf(la) + RESTS[Math.min(2, +n.r || 0)] * DAY); n.r = (+n.r || 0) + 1; n.d = [];
    return true;
  }
  // 出してよいか（断った・あとで・同じ話題・見て押さなかった・押した後の休み）
  function ok(c, S, t) {
    if (+S.no[c.key] > t || +S.lt[c.key] > t) return false;
    if (c.th !== c.key && +S.th[c.th] > t) return false;
    const n = S.sn[c.key]; if (!n) return true;
    if (+n.u > t) return false;
    if (c.max && (+n.r || 0) >= c.max) return false;
    return true;
  }
  V.ok = ok;
  // 頻度の設定（目標と道筋の画面の「提案の頻度」）：止める＝出さない・控えめ＝3日に1件・ほか＝1日1件。2回続けて断った後の30日も3日に1件
  function gapDays(S, t) { const f = safe(() => W.XS.freqDays(), 7); if (f === 0) return 0; return f >= 14 || +S.slow > t ? 3 : 1; }
  const settled = () => safe(() => { const N = W.V118NUM; return !N || N.sw === false || typeof N.settled !== "function" || !!N.settled(); }, true);

  /* ══════════ いま出す1件 ══════════ */
  function pick(force) {
    V.wait = false;
    if (!on("slot") || !V.shipper()) return null;
    const F = facts(force); if (!F) return null;
    const t = F.t, day = dayOf(t), S = root();
    const P = S.pr[F.pk] || (S.pr[F.pk] = {});
    const gap = gapDays(S, t); if (!gap) return null;
    let dirty = false;
    const C = cand(F).filter((c) => { if (roll(c.key, S, t)) { dirty = true; if (P.k === c.key) delete P.k; } return ok(c, S, t); });
    // 急ぎ：期限切れ（あなたの番）・返事を待たせている相手（「今は要らない」「3日見た」相手は急ぎに数えない）
    const rep = C.some((c) => c.urg), urgent = F.over > 0 || rep;
    const st = settled();
    if (st) { if (urgent && !P.h) { P.h = t; dirty = true; } else if (!urgent && P.h) { delete P.h; dirty = true; } }
    const long = urgent && P.h && t - P.h >= 7 * DAY;
    // 並び：見て押さなかった物は後ろへ。急ぎが7日続いた後は、返事の提案ばかりにならないよう、お金と安全の提案と代わる代わる
    // 同じ種類（例：商談中の国の決まり）を、国だけ替えて続けて出さない（45日のうちに同じ種類の別の物を見ていたら後ろへ）
    const kd = {}; Object.keys(S.sn).forEach((k) => { const m = /^(P\d+)/.exec(k), l = S.sn[k] && S.sn[k].l; if (m && l && t - atOf(l) < 45 * DAY) (kd[m[1]] = kd[m[1]] || []).push(k); });
    const w8 = (c) => c.pri - 30 * Math.min(2, (S.sn[c.key] && +S.sn[c.key].r) || 0) - (c.urg && long ? 35 : 0) - ((kd[c.id] || []).some((k) => k !== c.key) ? 25 : 0);
    const pool = (urgent ? C.filter((c) => c.urg || (long && !c.svc)) : C).map((c) => [w8(c), c]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
    V.why = { urgent, over: F.over, rep, long: !!long, n: C.length, pool: pool.length, day, gap, settled: st };
    const end = (r) => { if (dirty) save(); return r; };
    if (P.ans === day) return end(null); // 今日は答えた（あとで・今は要らない・押した）＝もう出さない
    let cur = P.k ? pool.find((c) => c.key === P.k) || null : null;
    const top = pool[0] || null;
    if (!st) { V.wait = true; return end(cur); } // ログインの直後（データがそろう前）は、新しい提案を選ばない
    if (cur && top && top.urg && !long && !cur.urg) cur = null; // 相手を待たせている時だけ、その日のうちに入れ替わる
    if (!cur) {
      if (!top) return end(null);
      // 新しい提案は1日1件（会社で1件＝商品を切り替えても増えない）。相手を待たせている時だけ、その日のうちに1回入れ替わる
      const since = S.nd ? Math.round((atOf(day) - atOf(S.nd)) / DAY) : 99;
      if (since < gap) {
        const same = pool.find((c) => c.co && c.key === S.nk); // 会社の話（貿易保険など）は、ほかの商品を開いても同じ1件
        if (same) { P.k = same.key; dirty = true; return end(same); }
        if (!top.urg || long || S.nu === day) return end(null);
      }
      cur = top; P.k = cur.key; S.nd = day; S.nk = cur.key; if (cur.urg) S.nu = day; dirty = true; cnt("new");
    }
    return end(cur);
  }
  V.pick = function (force) { try { return pick(force); } catch (e) { err("pick", e); return null; } };
  V.all = function () { try { const F = facts(); if (!F || !V.shipper()) return []; const S = root(); return cand(F).filter((c) => !(+S.no[c.key] > F.t)); } catch (e) { err("all", e); return []; } };
  // 画面に見えた日を1日1回だけ数える
  V.seen = function (key) {
    try {
      const S = root(), day = dayOf(clock()), n = S.sn[key] || (S.sn[key] = { d: [] }); n.d = n.d || [];
      if (n.d[n.d.length - 1] === day) return;
      n.d.push(day); n.l = day; save();
    } catch (e) { err("seen", e); }
  };
  V.answer = function (key, how) {
    try {
      const F = facts(), S = root(), t = clock(), c = (F ? cand(F) : []).find((x) => x.key === key) || { key, th: key, rest: 30, go: {} };
      const P = F ? S.pr[F.pk] || (S.pr[F.pk] = {}) : {};
      P.ans = dayOf(t); delete P.k;
      if (how === "later") { S.lt[key] = t + 3 * DAY; S.nr = 0; }
      else if (how === "no") {
        S.no[key] = t + 90 * DAY; if (c.th !== c.key) S.th[c.th] = t + 30 * DAY;
        S.nr = (+S.nr || 0) + 1; if (S.nr >= 2) { S.slow = t + 30 * DAY; S.nr = 0; }
        if (c.svc && W.XS && W.XS.rec) { const R = W.XS.rec(); R.no[c.go.m] = { until: t + 90 * DAY, grp: t + 30 * DAY }; }
      } else { const n = S.sn[key] || (S.sn[key] = { d: [] }); n.u = t + (+c.rest || 30) * DAY; S.nr = 0; }
      save(); cnt("ans_" + how); FC.at = 0;
      return true;
    } catch (e) { err("answer", e); return false; }
  };

  /* ══════════ 段ごとの提案の一覧（V116SUG.cur）を、合う物だけ・事実のある物を先に ══════════ */
  // アプリの使い方の話（貿易の提案の後ろへ。窓では「アプリの使い方」にまとめる）＝prop-12
  const APP = {}; ["zua:a23", "zua:a30", "zua:a31", "zua:a45", "zua:a67", "sug:nh15-fresh", "sug:jny:setup", "zua:c14", "sug:nh5-bench", "sug:nav:kbd", "sug:zw:today-why", "sug:zw:ai-pool", "sug:fwd:sync", "sug:nav:contract", "sug:nav:2fa", "sug:nav:dev", "sug:ana:per-cmp", "sug:ana:stat-top8", "zu:zu16-n01", "sug:jny:gaps", "zuc:zuc.k57", "sug:zw:db-why", "sug:nh3-score", "zub8:b8-c810", "zub8:b8-c809", "sug:zx:cty-all", "zud:zud.s12"].forEach((k) => { APP[k] = 1; });
  V.APP = APP;
  const DG = /電池|バッテリ|リチウム|スプレー|エアゾール|香水|塗料|接着|溶剤|シンナー|ハイブリッド|\bHV\b|・HV|\bEV\b|PHV|ドライアイス|火薬|焼酎|ウイスキー|リキュール|ブランデー|蒸留酒|battery|aerosol|solvent|perfume|whisk|spirits/i;
  // 条件：false なら、その間は一覧に出さない（条件がそろえば戻る）
  const COND = {
    "must:v:g_fcm": (F) => F.type !== "apparel" && F.type !== "furniture",
    "must:v:x_dg": (F) => DG.test(F.txt),
    "sug:prio:od": (F) => F.over > 0, "sug:prio:next": (F) => F.over > 0,
    "zua:r19": (F) => F.lost.length > 0, "zua:r22": (F) => F.best >= 5,
    "sug:v122:reexport": (F) => F.out, "sug:nh4-excl": (F) => F.out,
    "sug:zw:pay-first": (F) => !F.live.length || F.live.some((c) => c.n < 5),
  };
  V.COND = COND;
  const UP = { "zua:t04": (F) => F.reply.length + F.follow.length, "sug:nh17-casereg": (F) => F.noreg.length, "sug:nh13-requote": () => 1, "sug:nh14-alt": () => 1, "sug:nh10-hs": () => 1, "zua:r19": (F) => F.lost.length >= 2 };
  const HSR = () => ({ tip: M("相手国の税関に、HS コードを確かめてもらいますか？", "Have the destination customs confirm the HS code?", "请目标国海关确认 HS 编码吗？", "¿Pedir a la aduana de destino que confirme el código HS?"),
    ask: M("{国}へ{商品}を輸出するとき、関税を決める HS コードは{国}の税関が判断します。輸入者に頼んで、{国}の税関に前もって分類を確かめてもらう手順（事前教示）を短く教えて。日本の税関の事前教示は輸入の貨物のための制度であることも一言。", "When exporting {商品} to {国}, the customs of {国} decide the HS code that sets the duty. Briefly explain how the importer can ask them for an advance classification ruling. Note that Japan's own ruling system is for imports into Japan.", "向{国}出口{商品}时，决定关税的 HS 编码由{国}海关判定。请简要说明如何请进口商向{国}海关申请归类预裁定，并说明日本海关的事前教示用于进口货物。", "Al exportar {商品} a {国}, la aduana de {国} decide el código HS. Explica brevemente cómo el importador pide un dictamen previo de clasificación. Indica que el sistema japonés es para importaciones a Japón.") });
  let TC = { r: null, sig: "", o: null };
  function tidy(r) {
    if (!r || !r.ph) return r;
    const F = facts(); if (!F) return r;
    F.out = safe(() => { const f = W.V118RULE && W.V118RULE.outOf; return typeof f === "function" && F.ctys.concat(F.live.map((c) => c.cty)).some((c) => c && f(c)); }, false) || F.alt.length > 0;
    const sig = [F.pk, lang(), F.over, F.reply.length, F.lost.length, F.best, F.live.length, F.noreg.length, F.out ? 1 : 0, on("cond") ? 1 : 0, on("hs") ? 1 : 0].join("|");
    if (TC.r === r && TC.sig === sig) return TC.o;
    const o = Object.assign({}, r, { ph: {} }); let all = 0, done = 0; const held = [];
    for (let i = 1; i <= 7; i++) {
      let L = (r.ph[i] || []).slice();
      if (on("cond")) L = L.filter((x) => { const f = COND[x.id]; if (!f || x.done || safe(() => f(F), true)) return true; held.push(x.id); return false; });
      if (on("hs")) L = L.map((x) => { if (x.id !== "sug:zw:hs-ruling") return x; const q = HSR(), sb = (s) => safe(() => W.V116SUG.subst(F.ctys[0] ? s.split("{国}").join(loc(F.ctys[0])) : s, F.T), s); return Object.assign({}, x, { tip: sb(q.tip), ask: sb(q.ask) }); });
      const rk = (x) => (x.done ? 3 : UP[x.id] && safe(() => UP[x.id](F), 0) ? 0 : APP[x.id] ? 2 : 1);
      L = L.map((x, k) => [rk(x), k, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((y) => y[2]);
      o.ph[i] = L; const u = L.filter((x) => !x.done).length; all += u; done += L.length - u; if (i === r.now) o.n = u;
    }
    o.all = all; o.done = done; V.held = held;
    TC = { r, sig, o };
    return o;
  }
  function wrapCur() {
    const S = W.V116SUG; if (!S || S === false || typeof S.cur !== "function" || S.cur.__v127prop) return;
    const f0 = S.cur;
    const f = function () { const r = f0.apply(this, arguments); if (!on("list")) return r; try { return tidy(r); } catch (e) { err("tidy", e); return r; } };
    Object.keys(f0).forEach((k) => { try { f[k] = f0[k]; } catch (e) { /* 無視 */ } });
    f.__v127prop = 1; f.__v127orig = f0; S.cur = f;
  }
  /* ══════════ サービスのカードを二重に作らない（出すのは順番係の1件だけ） ══════════ */
  function wrapXS() {
    const X = W.XS; if (!X || typeof X.now !== "function" || X.now.__v127prop) return;
    const f0 = X.now;
    const f = function () { if (on("slot") && V.shipper()) return null; return f0.apply(this, arguments); };
    f.__v127prop = 1; f.__v127orig = f0; X.now = f;
  }
  /* ══════════ prop-10：目標の提案の「似た商材」を、いまの商品の業種に ══════════ */
  function fixGoal() {
    if (!on("goal")) return;
    try {
      const T8 = G("v88T"), M8 = G("v88M"); if (!T8 || !M8 || !G("v88Get") || !G("v88Bench")) return;
      const R = W.v88Get(), B = W.v88Bench(); if (!R || !B || !Array.isArray(R.props)) return;
      R.props.forEach((p) => {
        if (!p || p.kind !== "goal" || !Array.isArray(p.lines) || p.lines.length < 2) return;
        const cat = T8(B.nm), s = M8(`似た商材（${cat}）の STANDAGE の記録 約${B.projects}案件から、道筋の目安を出します`, `I'll use STANDAGE records from about ${B.projects} similar projects (${cat})`);
        if (p.lines[1] !== s) { p.lines[1] = s; cnt("goal"); }
      });
    } catch (e) { err("goal", e); }
  }
  V.fixGoal = fixGoal;
  /* 前の版の「漏れの数え」（V118SUG.leak118・V119SUG.leak119・V120SUG.leak120）は、いまの一覧に無い物を漏れと数える。
     条件がそろうまで休ませている物（V.held＝COND の id だけ）は漏れではないので、数える間だけ条件を外す。休ませている物は V127PROP.leak() で見られる */
  function wrapLeak() {
    [["V118SUG", "leak118"], ["V119SUG", "leak119"], ["V120SUG", "leak120"]].forEach(([o, k]) => {
      const O = W[o]; if (!O || typeof O[k] !== "function" || O[k].__v127prop) return;
      const f0 = O[k];
      const f = function () { const c = V.opt.cond; V.opt.cond = false; try { return f0.apply(this, arguments); } finally { V.opt.cond = c; } };
      f.__v127prop = 1; f.__v127orig = f0; O[k] = f;
    });
  }
  V.leak = function () { try { W.V116SUG.cur(true); } catch (e) { err("leak", e); } const h = (V.held || []).slice(); return { held: h, bad: h.filter((id) => !COND[id]) }; };
  V.wrap = function () { wrapCur(); wrapXS(); wrapLeak(); };
  V.wrap();
  try { W.addEventListener("load", () => V.wrap(), { once: true }); } catch (e) { /* 無視 */ }
})();
