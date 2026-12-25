/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25, P7 = W.V127PROP, PR = W.V130PRIO;
  if (!V || V.PP || !P7 || !PR || typeof P7.answer !== "function") return;
  const { M } = V, U = (V.PP = {}), DAY = 864e5, safe = V.safe, HJ = (k) => safe(() => V.HJ.hj(k), false); // HJ＝補助金の一覧の層がある（一般的な「農水省の補助金を見ましょう」は、向こうの具体的な提案に任せる）
  const CK = ["2026-12-25 確認", "checked 2026-12-25", "2026-12-25 确认", "verificado el 2026-12-25"];
  const S = (u, ...n) => ({ u, p: CK.map((c, i) => `${n[i] || n[1] || n[0]}（${c}）`) });
  const SRC = (U.SRC = {
    sub: S("https://it-shien.smrj.go.jp/news/40373", "デジタル化・AI導入補助金2026 スマートレジ類型 公募要領", "Digital & AI Subsidy 2026, Smart Register type: guidelines"),
    eudr: S("https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en", "欧州委員会 森林破壊防止規則の適用日", "European Commission: EUDR application dates"),
    red3: S("https://www.fda.gov/food/hfp-constituent-updates/fda-revoke-authorization-use-red-no-3-food-and-ingested-drugs", "米国 FDA 赤色3号の許可の取り消し", "US FDA: revocation of Red No. 3"),
    cos: S("https://eur-lex.europa.eu/eli/reg/2026/909/oj/eng", "EU 化粧品の規則 (EU) 2026/909（官報）", "Regulation (EU) 2026/909 on cosmetics (Official Journal)"),
    pay: S("https://squareup.com/jp/ja/townsquare/creditcard-merchant-application-process", "Square 加盟店の申請の流れ", "Square: merchant application process"),
    maff: S("https://www.maff.go.jp/j/supply/hozyo/index.html", "農林水産省 補助事業の公募の一覧", "MAFF: open calls for subsidies"),
    tko: S("https://www.tokyo-kosha.or.jp/TTC/matching/digital_marketing/", "東京都中小企業振興公社 デジタルマーケティング支援", "Tokyo SME Support Center: digital marketing support"),
  });

  /* ───── 事実（V127PROP.facts と、今回足した記録だけを読む） ───── */
  const at = (s) => { const p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); };
  const EU = "EU|欧州|ドイツ|フランス|イタリア|スペイン|オランダ|ベルギー|ポーランド|スウェーデン|オーストリア|デンマーク|フィンランド|アイルランド|ポルトガル|ギリシャ|チェコ|ハンガリー|ルーマニア|ブルガリア|クロアチア|スロバキア|スロベニア|リトアニア|ラトビア|エストニア|ルクセンブルク|マルタ|キプロス".split("|");
  const US = ["アメリカ", "米国"], to = (F, L) => (F.mine || []).map((c) => c.cty).concat(F.ctys || []).find((c) => L.indexOf(c) >= 0) || "";
  const shop = (F) => /^(food|alcohol|supp|cosme|fresh|goods)$/.test(F.prof);
  const ps = () => Object.keys(safe(() => W.v33Get().ps, null) || {}).length > 0;
  const ing = (F) => (String(F.txt || "") + " " + safe(() => JSON.stringify([F.d.compRows, F.T.compRows]), "")).normalize("NFKC");
  const R3 = /赤色\s*3\s*号|食用赤色3|エリスロシン|erythrosine|red\s*(?:no\.?\s*)?3\b/i, CL = /着色料|合成着色|タール色素|飴|キャンディ|グミ|ゼリー|ケーキ|菓子|ガム|漬物|かまぼこ|さくらんぼ|チェリー|紅しょうが|candy|gummy|jelly/i;
  const eud = (F) => { const c = to(F, EU); if (!c || !F.hs) return ""; const h = safe(() => V85DOC_D.rules.find((r) => r.id === "r096").w.h, null); return h && safe(() => W.v85docHsHit(h, F.hs), false) ? c : ""; }; // eslint-disable-line no-undef
  const red = (F) => (F.prof === "food" && to(F, US) ? (R3.test(ing(F)) ? 2 : CL.test(ing(F)) ? 1 : 0) : 0);
  const cos = (F) => (F.prof === "cosme" ? to(F, EU) : "");
  const tko = (F) => /東京都|\btokyo\b/i.test(safe(() => { const m = W.dk3Meta(F.T) || {}, f = m.facts || {}; return [m.addr, f.addr, f.addrEn, F.T.sellerAddr, F.T.corp && F.T.corp.addr, V.P.cfg().adr].join(" "); }, ""));
  // STANDAGE と最後にやりとりした日から何日たったか（やりとりが1つも無い時は 0）
  const quiet = (F) => { let m = 0, st = 0; (safe(() => W.thMsgs(), null) || []).forEach((x) => { if (!x || /^(LINE|WhatsApp|WeChat|Messenger)$/i.test(x.org || "")) return; if (/standage/i.test(x.org || "")) st = 1; const a = +x.at || Date.parse(String(x.t || "").replace(" ", "T")) || 0; if (a > m) m = a; }); return st && m ? Math.floor((F.t - m) / DAY) : 0; };
  const REP = [["2027-08-01", "2027-11-01"], ["2028-04-01", "2028-07-01"], ["2029-04-01", "2029-07-01"]];
  const sub = (F) => shop(F) && F.t >= at("2026-12-25") && F.t < at("2027-04-01"), subB = (F) => /^(ind|elec|med)$/.test(F.prof) && F.t >= at("2026-12-25") && F.t < at("2027-04-01"), rep = (F) => ps() && REP.some((r) => F.t >= at(r[0]) && F.t < at(r[1]));
  const qr = (F) => F.deck > 0 && !!V.IQ && !safe(() => V.IQ.rows().length, 0), pay = () => ps() && !safe(() => V.P.cfg().svc.length, 0);
  const none = (F) => (V.DC && V.on("doc3") ? safe(() => V.DC.none(F.T), []) : []);
  U.is = { sub, subB, rep, qr, pay, none, eud, red, cos, tko, quiet };

  /* ───── 「持っていない」と答えた資料：頼める先 ───── */
  const xsOn = (id) => safe(() => { const m = W.XS.menu.find((x) => x.id === id); return !!m && m.on !== "soon" && m.on !== "stop"; }, false);
  const NONE = {
    "成分表": (F) => (/^(food|alcohol|supp)$/.test(F.prof) ? "rg_nutri" : F.prof === "cosme" ? "rg_pif" : ""), SDS: () => "rg_sds", "商品写真・画像": () => "c_photo", "ラベル・パッケージ": () => "c_pkg", "カタログ・営業資料": () => "deck",
  };
  const NM = { rg_nutri: ["栄養成分の分析", "nutrition analysis", "营养成分分析", "el análisis nutricional"], rg_pif: ["製品情報ファイルの作成", "a product information file", "产品信息文件制作", "el expediente del producto"], rg_sds: ["SDS の作成", "SDS preparation", "SDS 制作", "la elaboración de la SDS"], c_photo: ["写真の撮影", "a photo shoot", "照片拍摄", "una sesión de fotos"], c_pkg: ["パッケージの制作", "packaging design", "包装制作", "el diseño del envase"] };
  const dn = (k) => { const l = V.lang(); return l === "ja" ? k : safe(() => I18N.dict[l][k], "") || k; }; // eslint-disable-line no-undef

  /* ───── 候補 ───── */
  const SEE = () => M("くわしく見る", "See details", "查看详情", "Ver más"), PUB = () => M("公式の案内を開く", "Open official guide", "打开官方说明", "Abrir guía oficial"), RUL = () => M("規制を見る", "Open rules", "查看法规", "Ver normas");
  // 一度見た提案は、次の回では後ろに回す（何週間か後に開いた時、また同じ物が先頭に来ないように）
  const day0 = (k) => { const p = String(k).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); };
  const old = (key, t) => safe(() => { const n = P7.st().sn[key]; if (!n) return 0; if (+n.r) return 1; const d = n.d || []; return d.length && (t - day0(d[0]) >= 6.5 * DAY || (d.length >= 3 && t - day0(d[d.length - 1]) >= DAY)) ? 1 : 0; }, 0);
  function make(F) {
    const L = [], one = String(F.item || "").slice(0, 40), T = F.t;
    const add = (id, stg, pri, co, ti, wh, go, o) => { const key = "V:" + id + (co ? "" : "|" + one); L.push(Object.assign({ id: "V:" + id, key, th: key, stg, pri: pri + (stg === F.step ? 25 : 0) - (old(key, T) ? 25 : 0), ti, wh, go, rest: 45, co: co ? 1 : 0 }, o || {})); };
    // 近い日付の決まり
    const e = eud(F), late = T >= at("2026-12-30");
    if (e) add("eudr", 3, 84, 0, M("EU へ出す前に、原料の産地の情報を集めておきましょう", "Before shipping to the EU, gather origin data for your raw materials", "出口欧盟前，请先收集原料产地信息", "Antes de enviar a la UE, reúna los datos de origen de la materia prima"),
      late ? M("森林破壊を防ぐ規則が 2026-12-30 に始まりました（小さな輸入会社は 2027-06-30）", "The EU deforestation rule started on 2026-12-30 (small importers: 2027-06-30)", "欧盟防止毁林法规已于 2026-12-30 开始（小型进口商为 2027-06-30）", "La norma de la UE contra la deforestación empezó el 2026-12-30 (pequeños importadores: 2027-06-30)")
        : M("森林破壊を防ぐ規則が 2026-12-30 に始まります（小さな輸入会社は 2027-06-30）", "The EU deforestation rule starts on 2026-12-30 (small importers: 2027-06-30)", "欧盟防止毁林法规于 2026-12-30 开始（小型进口商为 2027-06-30）", "La norma de la UE contra la deforestación empieza el 2026-12-30 (pequeños importadores: 2027-06-30)"), { k: "scr", key: "ops:doc", find: ["EUDR", "森林破壊"], b: M("書類を見る", "Open documents", "查看单据", "Ver documentos") }, { src: SRC.eudr });
    const r = red(F), ov = T >= at("2027-01-16"); // 当日は、まだ期限の内
    if (r) add("red3", 3, r === 2 ? 88 : 66, 0, r === 2 ? M("原材料の赤色3号は、米国の食品に使えなくなります", "Red No. 3 in your ingredients will not be allowed in US food", "原料中的赤色3号将不能用于美国食品", "El Rojo n.º 3 de sus ingredientes no se permitirá en alimentos en EE. UU.") : M("米国へ出す前に、着色料の赤色3号が無いか確かめましょう", "Before shipping to the US, check for the colouring Red No. 3", "出口美国前，请确认是否含着色剂赤色3号", "Antes de enviar a EE. UU., compruebe si lleva Rojo n.º 3"),
      ov ? M("食品の切り替えの期限は 2027-01-15 でした", "The deadline for food was 2027-01-15", "食品的更换期限为 2027-01-15", "El plazo para alimentos era el 2027-01-15") : M("食品は 2027-01-15 までに、ほかの色に替える決まりです", "Food makers must switch by 2027-01-15", "食品须在 2027-01-15 前改用其他色素", "Los alimentos deben cambiarlo antes del 2027-01-15"), { k: "scr", key: "ops:reg", cty: "アメリカ", b: RUL() }, { src: SRC.red3 });
    const c = cos(F);
    if (c) add("eucos", 3, 85, 0, M("EU の化粧品は、使える成分の決まりが変わります", "Ingredient rules for cosmetics in the EU are changing", "欧盟化妆品的成分规定将有变化", "Cambian las normas de ingredientes cosméticos en la UE"),
      M("2027-01-01 から順に始まります。成分表と見くらべましょう", "They apply in stages from 2027-01-01. Compare them with your ingredient list", "自 2027-01-01 起分阶段实施。请与成分表对照", "Se aplican por etapas desde el 2027-01-01. Compárelas con sus ingredientes"), { k: "scr", key: "ops:reg", cty: c, b: RUL() }, { src: SRC.cos });
    // レジ・補助金
    if (sub(F)) add("sub", 5, 70, 1, M("催事や店頭のレジを入れる費用に、国の補助金があります", "There is a national subsidy for registers at events and shops", "展销会或门店引进收银系统，有国家补助金", "Hay una ayuda pública para cajas en ferias y tiendas"),
      M("申請は 2027-01-15 から 03-31。必要な GビズID は、発行まで約2週間です", "Apply 2027-01-15 to 03-31. The required gBizID takes about two weeks to get", "申请期为 2027-01-15 至 03-31。所需的 GビズID 约需两周办理", "Solicitud del 2027-01-15 al 03-31. El gBizID necesario tarda unas dos semanas"), { k: "url", u: SRC.sub.u, b: PUB() }, { src: SRC.sub, max: 3 });
    if (subB(F)) add("sub", 5, 58, 1, M("商談会で試作や見本を売る時のレジにも、国の補助金があります", "Selling prototypes or samples at a business fair? There is a national subsidy for the register", "在商谈会上销售试制品或样品时用的收银系统，也有国家补助金", "¿Vende prototipos o muestras en ferias? Hay una ayuda pública para la caja"),
      M("申請は 2027-01-15 から 03-31。必要な GビズID は、発行まで約2週間です", "Apply 2027-01-15 to 03-31. The required gBizID takes about two weeks to get", "申请期为 2027-01-15 至 03-31。所需的 GビズID 约需两周办理", "Solicitud del 2027-01-15 al 03-31. El gBizID necesario tarda unas dos semanas"), { k: "url", u: SRC.sub.u, b: PUB() }, { src: SRC.sub, max: 3 });
    if (rep(F)) add("rep", 7, 82, 1, M("補助金で入れたレジは、使っている記録を報告する時期です", "If a subsidy paid for your register, it is time to report its use", "用补助金引进的收银系统，现在需要报告使用记录", "Si pagó la caja con una ayuda, toca informar de su uso"),
      M("報告に出す画面と記録を、1か所で出せます", "Get the screens and records you need in one place", "可在一处导出报告所需的画面和记录", "Obtenga en un solo lugar las pantallas y registros necesarios"), { k: "vc", f: "proof", b: M("記録を出す", "Get the records", "导出记录", "Obtener registros") }, { src: SRC.sub, rest: 14 });
    if (pay(F)) add("pay", 5, 62, 1, M("カードやコード決済は、催事の前に早めに申し込みましょう", "Apply for card and QR payments well before your event", "刷卡和扫码支付请在展销会前尽早申请", "Solicite el cobro con tarjeta y QR mucho antes de la feria"),
      M("加盟店の審査に、数日から数週間かかります", "Merchant screening takes a few days to a few weeks", "商户审核需要数天到数周", "La revisión del comercio tarda de días a semanas"), { k: "url", u: SRC.pay.u, b: PUB() }, { src: SRC.pay, max: 3 });
    // 問い合わせ
    if (qr(F)) add("qr", 4, 52, 1, M("カタログに、問い合わせ用の QR を付けましょう", "Add an inquiry QR code to your catalog", "请在产品目录上加询盘二维码", "Añada a su catálogo un QR para consultas"),
      M("読み取ると、英語の問い合わせメールが開きます", "Scanning it opens an inquiry email in English", "扫码后会打开英文询盘邮件", "Al escanearlo se abre un correo de consulta en inglés"), { k: "vc", f: "inq", b: M("QR を作る", "Make the QR", "制作二维码", "Crear el QR") });
    // 持っていないと答えた資料（1つずつ）
    none(F).some((k) => { const f = NONE[k], id = f ? f(F) : "", n = dn(k);
      if (id === "deck") { if (F.deck > 0) return false; add("none:" + k, 4, 64, 0, M("カタログが無くても、営業資料をここで作れます", "No catalog? You can make a sales deck here", "没有产品目录也可以在这里制作营业资料", "¿Sin catálogo? Puede crear aquí una presentación"), M("登録した商品の情報から作ります", "It is built from your registered product details", "根据已登记的商品信息制作", "Se crea con los datos registrados del producto"), { k: "scr", key: "deck", b: M("資料を作る", "Make a deck", "制作资料", "Crear presentación") }); return true; }
      if (id && xsOn(id)) { const x = NM[id]; add("none:" + k, 1, 64, 0, M(`「${k}」が無ければ、${x[0]}を頼めます`, `No ${n}? You can request ${x[1]}`, `没有「${n}」时，可以委托${x[2]}`, `¿No tiene ${n}? Puede pedir ${x[3]}`), M("海外の会社との話で求められることが多い資料です", "Overseas buyers often ask for it", "海外公司洽谈时经常会要求这份资料", "Los compradores extranjeros suelen pedirlo"), { k: "xs", m: id, b: SEE() }); return true; }
      add("none:" + k, 1, 58, 0, M(`「${k}」が無い時の進め方を、STANDAGE に聞きましょう`, `Ask STANDAGE how to proceed without ${n}`, `请咨询 STANDAGE 没有「${n}」时如何推进`, `Pregunte a STANDAGE cómo avanzar sin ${n}`), M("作り方があるか、無くても進められるかを確かめます", "Find out how to prepare it, or whether you can go on without it", "确认制作方法，或是否可以没有它继续推进", "Sepa cómo prepararlo o si puede seguir sin él"), { k: "vc", f: "help", b: M("聞く", "Ask", "咨询", "Preguntar") }); return true; });
    // STANDAGE とのやりとりが空いている（14〜120日）
    const q = quiet(F); if (q >= 14 && q <= 120 && F.step >= 2) add("help", F.step, 24, 1, M("気になっていることを、STANDAGE に聞いておきましょう", "Ask STANDAGE about anything on your mind", "有疑问请尽早咨询 STANDAGE", "Pregunte a STANDAGE lo que le preocupe"),
      M(`STANDAGE とのやりとりが、${q}日ありません`, `No messages with STANDAGE for ${q} days`, `已有 ${q} 天没有与 STANDAGE 联系`, `${q} días sin mensajes con STANDAGE`), { k: "vc", f: "help", b: M("聞く", "Ask", "咨询", "Preguntar") });
    // 公の支援
    if (/^(food|fresh)$/.test(F.prof) && !HJ("prop")) add("maff", 5, 50, 1, M("輸出に使える農林水産省の補助金を、見ておきましょう", "Check MAFF subsidies you can use for exports", "请查看可用于出口的农林水产省补助金", "Vea las ayudas del ministerio de agricultura para exportar"),
      M("いま募集中の物を、公式の一覧で確かめられます", "The official list shows what is open now", "可在官方列表查看目前正在募集的项目", "La lista oficial muestra las convocatorias abiertas"), { k: "url", u: SRC.maff.u, b: PUB() }, { src: SRC.maff, rest: 90 });
    if (tko(F)) add("tko", 4, 52, 1, M("東京都の会社は、英語のページや動画の支援を受けられます", "Tokyo firms can get support for English pages and videos", "东京都的公司可获得英文网页和视频支援", "Las empresas de Tokio pueden recibir ayuda para webs y vídeos en inglés"),
      M("都の公社の海外展開の支援を受けている会社が対象。先着順です", "For firms in the Tokyo SME Support Center's export programs; first come, first served", "面向正在接受东京都公社海外支援的公司，先到先得", "Para empresas en los programas de exportación del centro de Tokio; por orden de llegada"), { k: "url", u: SRC.tko.u, b: PUB() }, { src: SRC.tko, rest: 90 });
    return L;
  }
  const memo = new WeakMap(), mine = (F) => { if (!F || !V.on("prop")) return []; let L = memo.get(F); if (!L) { L = safe(() => make(F), null); if (!L) { L = []; V.err("prop", "make"); } memo.set(F, L); } return L; };
  U.list = (F) => mine(F || P7.facts()); U.make = make;
  // 今の順番係の「足す候補」の口に入れる（1日1件などの決まりは、向こうがまとめて行う）
  const x0 = PR._mutX; PR._mutX = function (L, F) { if (typeof x0 === "function") x0.apply(this, arguments); try { mine(F).forEach((c) => L.push(c)); } catch (e) { V.err("propAdd", e); } };
  // 押した後の休みを、候補ごとの日数にする（決めていないと30日）
  const a0 = P7.answer, an = function (key, how) { try { if (how === "go" && /^V:/.test(String(key))) { const c = U.list().find((x) => x.key === key); if (c && c.rest > 30) P7.st().lt[key] = P7.clock() + c.rest * DAY; } } catch (e) { V.err("propAns", e); } return a0.apply(this, arguments); };
  Object.keys(a0).forEach((k) => { an[k] = a0[k]; }); P7.answer = an;
  // 押した先（この層の画面）
  const GO = (U.GO = { inq: () => V.IQ.go(), proof: () => { V.UI.go("set"); setTimeout(() => safe(() => V.proof()), 700); }, help: () => W.s30TkNew() });
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-v127p="go"][data-k^="V:"]') : null; if (!b) return; const c = U.list().find((x) => x.key === b.getAttribute("data-k"));
    if (c && c.go.k === "vc" && GO[c.go.f]) try { GO[c.go.f](); } catch (x) { V.err("propGo", x); }
  }, true);

  /* ───── 「すべて見る」の段ごとの一覧 ───── */
  const X = W.V116SUG && W.V116SUG.EXTRA, I = (id, ph, scr, ja, en, zh, es) => ({ id: "vc:" + id, ph, scr, tip: ja[0], ask: ja[1], en: { tip: en[0], ask: en[1] }, zh: { tip: zh[0], ask: zh[1] }, es: { tip: es[0], ask: es[1] } });
  const EX = (U.EX = [
    I("sub", 5, "pos", ["レジの費用に使える補助金を見ますか？", "催事や店頭のレジの費用に使える国の補助金（デジタル化・AI導入補助金2026 スマートレジ類型・申請 2027-01-15〜03-31）について、条件・用意する書類・進める順番を、公式の公募要領をもとに短く教えて。対象になるかは言い切らず、確かめる点を並べて。"],
      ["See the subsidy for registers?", "Based on the official guidelines, briefly explain Japan's Digital & AI Subsidy 2026 Smart Register type (applications 2027-01-15 to 03-31): conditions, documents and order of steps. Do not state that we qualify; list what to confirm."],
      ["要看收银系统的补助金吗？", "请根据官方公募要领，简要说明日本数字化・AI引进补助金2026 智能收银类型（申请 2027-01-15〜03-31）的条件、所需文件和步骤。不要断言我们符合条件，请列出需要确认的事项。"],
      ["¿Ver la ayuda para cajas?", "Según la guía oficial, explique brevemente la ayuda japonesa Digital & AI 2026, tipo caja inteligente (solicitud del 2027-01-15 al 03-31): condiciones, documentos y pasos. No afirme que cumplimos; liste lo que hay que confirmar."]),
    I("rep", 7, "pos", ["補助金の効果報告の用意を見ますか？", "補助金で入れた IT ツールの効果報告に向けて、いまから残しておく記録と、出す時期（2027年8〜10月・2028年4〜6月・2029年4〜6月）を短く教えて。"],
      ["Prepare for the subsidy report?", "For the effect report on an IT tool bought with a subsidy, briefly tell me which records to keep from now and when to report (Aug–Oct 2027, Apr–Jun 2028, Apr–Jun 2029)."],
      ["要准备补助金的效果报告吗？", "请简要说明用补助金引进的 IT 工具的效果报告需要从现在开始保留哪些记录，以及提交时间（2027年8〜10月、2028年4〜6月、2029年4〜6月）。"],
      ["¿Preparar el informe de la ayuda?", "Para el informe de resultados de una herramienta comprada con ayuda, indique qué registros guardar desde ahora y cuándo presentarlo (ago–oct 2027, abr–jun 2028, abr–jun 2029)."]),
    I("pay", 5, "pos", ["催事でのカード決済の用意を見ますか？", "催事や展示会で、カードとコード決済を使えるようにする手順を短く教えて。申し込みから使えるまでの日数の目安と、電波が弱い会場での備えも。"],
      ["Get ready for card payments at events?", "Briefly explain how to accept card and QR payments at an event or trade show, including the usual lead time and how to cope with a weak signal."],
      ["要准备展销会的刷卡支付吗？", "请简要说明在展销会或展会上受理刷卡和扫码支付的步骤，包括一般所需天数，以及会场信号弱时的应对。"],
      ["¿Preparar el cobro con tarjeta en ferias?", "Explique brevemente cómo aceptar tarjeta y QR en una feria, con el plazo habitual y qué hacer si la señal es débil."]),
    I("qr", 4, "deal", ["カタログに問い合わせの QR を付けますか？", "{商品}のカタログやチラシに問い合わせ用の QR を付ける時の、置く場所と、横に添える英語の一言を3つ考えて。"],
      ["Add an inquiry QR to your catalog?", "Where should we place an inquiry QR code on the {商品} catalog or flyer? Suggest three short English lines to put next to it."],
      ["要在目录上加询盘二维码吗？", "在{商品}的产品目录或传单上放询盘二维码时，请建议放置位置，并给出三句旁边使用的英文短句。"],
      ["¿Añadir un QR de consulta al catálogo?", "¿Dónde poner un QR de consulta en el catálogo o folleto de {商品}? Proponga tres frases cortas en inglés para acompañarlo."]),
    I("en", 5, "deal", ["英語で問い合わせる先は決まっていますか？", "海外の会社が{商品}について英語で問い合わせたい時、いまどこに連絡できるかを確かめる質問と、無い時に用意する物（英語のページ・メールの窓口・SNS）を、始めやすい順に短く教えて。"],
      ["Is there an English contact point?", "When an overseas company wants to ask about {商品} in English, how can we check where they can contact us now, and what should we prepare (English page, email contact, social media)? List from the easiest."],
      ["有英文咨询窗口吗？", "海外公司想用英文咨询{商品}时，如何确认目前能联系到哪里？如果没有，应准备什么（英文网页、邮箱窗口、社交媒体）？请按容易开始的顺序简要说明。"],
      ["¿Hay un contacto en inglés?", "Si una empresa extranjera quiere preguntar en inglés por {商品}, ¿dónde puede contactarnos ahora y qué deberíamos preparar (web en inglés, correo, redes)? Ordene de lo más fácil a lo más difícil."]),
    I("none", 1, "item", ["手元に無い資料の用意のしかたを見ますか？", "{商品}の輸出で求められることが多い資料（カタログ・成分表・規格書・SDS・写真）のうち、手元に無い時の作り方と頼み先を、急ぐ順に短く教えて。"],
      ["See how to prepare missing documents?", "Of the documents often requested when exporting {商品} (catalog, ingredient list, spec sheet, SDS, photos), briefly explain how to make or order the ones we lack, most urgent first."],
      ["要看缺少的资料如何准备吗？", "出口{商品}时常被要求的资料（目录、成分表、规格书、SDS、照片）中，请按紧急程度简要说明缺少时的制作方法和委托对象。"],
      ["¿Cómo preparar los documentos que faltan?", "De los documentos que suelen pedir al exportar {商品} (catálogo, ingredientes, ficha técnica, SDS, fotos), explique brevemente cómo preparar los que faltan, por urgencia."]),
    I("help", 0, "msg", ["困りごとを STANDAGE に聞きますか？", "いまの{商品}の進み具合を見て、STANDAGE に早めに聞いておいた方がよいことを3つ、聞き方の文と一緒に教えて。"],
      ["Ask STANDAGE about a concern?", "Looking at where {商品} stands now, give me three things we should ask STANDAGE early, with a ready-to-send question for each."],
      ["要向 STANDAGE 咨询问题吗？", "请根据{商品}目前的进展，列出三件应尽早向 STANDAGE 咨询的事项，并附上可直接发送的问题。"],
      ["¿Consultar una duda a STANDAGE?", "Según el estado actual de {商品}, indique tres cosas que convendría preguntar pronto a STANDAGE, con la pregunta lista para enviar."]),
    I("poa", 7, "ops:doc", ["通関委任状の書き方を見ますか？", "{商品}を{国}へ輸出する時に、通関業者へ渡す通関委任状に書く内容と、間違えやすい所を短く教えて。"],
      ["See how to write a customs power of attorney?", "Briefly explain what to write in the customs power of attorney given to the customs broker when exporting {商品} to {国}, and common mistakes."],
      ["要看报关委托书的写法吗？", "请简要说明{商品}出口到{国}时，交给报关行的报关委托书应填写的内容和容易出错之处。"],
      ["¿Cómo redactar el poder aduanero?", "Explique brevemente qué poner en el poder para el agente de aduanas al exportar {商品} a {国} y los errores habituales."]),
    I("ext", 6, "deal", ["見積の期限を延ばす連絡を書きますか？", "{商品}の見積の有効期限が近い相手に送る英語のメールを書いて。注文に進むか、期限を延ばすかを、相手が選びやすい形で短く。"],
      ["Write to extend a quote's validity?", "Write a short email to a buyer whose quote for {商品} is about to expire, making it easy to choose between ordering now and extending the validity."],
      ["要写延长报价有效期的邮件吗？", "请给{商品}报价即将到期的买家写一封英文邮件，简短地让对方在下单和延长有效期之间选择。"],
      ["¿Escribir para ampliar la validez?", "Escriba un correo breve en inglés a un comprador cuya cotización de {商品} vence pronto, para que elija entre pedir o ampliar la validez."]),
    I("eudr", 3, "ops:reg", ["EU の森林の決まりに当たるか見ますか？", "{商品}が EU の森林破壊防止規則（大企業・中堅は 2026-12-30、小さな輸入会社は 2027-06-30 から）の対象に当たるかと、原料の産地について仕入先に聞くことを短く教えて。"],
      ["Check the EU deforestation rule?", "Tell me briefly whether {商品} falls under the EU Deforestation Regulation (large and medium firms from 2026-12-30, small firms from 2027-06-30) and what to ask suppliers about the origin of raw materials."],
      ["要确认是否适用欧盟毁林法规吗？", "请简要说明{商品}是否属于欧盟毁林法规（大中型企业自 2026-12-30，小企业自 2027-06-30）的对象，以及应向供应商询问哪些原料产地信息。"],
      ["¿Comprobar la norma de la UE sobre deforestación?", "Indique brevemente si {商品} entra en el Reglamento de la UE contra la deforestación (empresas grandes y medianas desde el 2026-12-30, pequeñas desde el 2027-06-30) y qué preguntar a los proveedores."]),
    I("red3", 3, "ops:reg", ["赤色3号が入っていないか見ますか？", "米国の食品では赤色3号（エリスロシン・FD&C Red No. 3）が 2027-01-15 までに使えなくなる。{商品}で確かめる原材料の名前と、代わりに使われる色を短く教えて。"],
      ["Check for Red No. 3?", "Red No. 3 (erythrosine) must be out of US food by 2027-01-15. For {商品}, briefly list the ingredient names to look for and the usual alternative colours."],
      ["要确认是否含赤色3号吗？", "美国食品须在 2027-01-15 前停用赤色3号（赤藓红・FD&C Red No. 3）。请简要说明{商品}需要核对的原料名称和常用的替代色素。"],
      ["¿Comprobar si lleva Rojo n.º 3?", "El Rojo n.º 3 (eritrosina) debe desaparecer de los alimentos en EE. UU. antes del 2027-01-15. Para {商品}, indique qué nombres buscar en los ingredientes y los colorantes alternativos habituales."]),
    I("eucos", 3, "ops:reg", ["EU の化粧品の新しい決まりを見ますか？", "EU の化粧品の規則 (EU) 2026/909 で変わる成分（2027-01-01 から順に）と、{商品}の成分表で見る所を短く教えて。"],
      ["See the new EU cosmetics rules?", "Briefly explain which ingredients change under Regulation (EU) 2026/909 (in stages from 2027-01-01) and what to check in the ingredient list of {商品}."],
      ["要看欧盟化妆品的新规定吗？", "请简要说明欧盟化妆品法规 (EU) 2026/909 变更的成分（自 2027-01-01 起分阶段）以及{商品}成分表中应确认的地方。"],
      ["¿Ver las nuevas normas cosméticas de la UE?", "Explique brevemente qué ingredientes cambian con el Reglamento (UE) 2026/909 (por etapas desde el 2027-01-01) y qué revisar en los ingredientes de {商品}."]),
    I("maff", 5, "deal", ["農林水産省の輸出の補助金を見ますか？", "{商品}の輸出に使える農林水産省の補助金の種類と、いま募集中の物の探し方を、公式のページをもとに短く教えて。"],
      ["See MAFF export subsidies?", "Using official pages, briefly explain the kinds of MAFF subsidies for exporting {商品} and how to find the ones open now."],
      ["要看农林水产省的出口补助金吗？", "请根据官方网页，简要说明可用于{商品}出口的农林水产省补助金种类，以及如何查找正在募集的项目。"],
      ["¿Ver ayudas del ministerio para exportar?", "Con páginas oficiales, explique brevemente qué ayudas del ministerio de agricultura japonés sirven para exportar {商品} y cómo encontrar las abiertas."]),
    I("tko", 4, "deck", ["東京都の海外向けの支援を見ますか？", "東京都の中小企業が使える海外向けの支援（英語のページ・動画・SNS と広告）の中身と、申し込む前に確かめることを、公式のページをもとに短く教えて。"],
      ["See Tokyo's support for going overseas?", "Using official pages, briefly explain Tokyo's support for small firms selling overseas (English pages, videos, social media and ads) and what to check before applying."],
      ["要看东京都的海外支援吗？", "请根据官方网页，简要说明东京都中小企业可用的海外支援（英文网页、视频、社交媒体和广告）内容，以及申请前要确认的事项。"],
      ["¿Ver las ayudas de Tokio para exportar?", "Con páginas oficiales, explique brevemente las ayudas de Tokio a pymes para vender fuera (webs, vídeos, redes y anuncios) y qué comprobar antes de solicitarlas."]),
  ]);
  if (V.on("prop") && Array.isArray(X)) EX.forEach((x) => { if (!X.some((y) => y.id === x.id)) X.push(x); });
  // 合わない商品では、一覧からも外す（条件がそろえば戻る）
  if (P7.COND) Object.assign(P7.COND, { "sug:vc:sub": sub, "sug:vc:rep": () => ps(), "sug:vc:pay": (F) => shop(F), "sug:vc:none": (F) => none(F).length > 0, "sug:vc:eudr": (F) => !!eud(F), "sug:vc:red3": (F) => red(F) > 0, "sug:vc:eucos": (F) => !!cos(F), "sug:vc:maff": (F) => /^(food|fresh)$/.test(F.prof) && !HJ("list"), "sug:vc:tko": tko, "sug:vc:ext": (F) => (F.mine || []).some((c) => c.n === 3 || c.n === 4) });
  // 漏れの数え：候補の種類が全部、段ごとの一覧にもあるか
  U.leak = () => { const ids = ["sub", "rep", "pay", "qr", "none", "help", "eudr", "red3", "eucos", "maff", "tko"], has = {}; (X || []).forEach((x) => { has[x.id] = 1; }); return ids.filter((k) => !has["vc:" + k]); };
})();
