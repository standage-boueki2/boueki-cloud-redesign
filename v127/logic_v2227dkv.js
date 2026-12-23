/* ═══ 22.27 dkv（2026-12-22 大森さん「右の見本の方向で進めて」）海外営業資料の見た目（deck-09・10・14）
   ・ページの絵（DK3_SL.*）を作り直す。文・照合・並び・国の既定・最終チェックは deck（logic_v2227deck.js）。ここは受け取って置く側。
   ・背景は2つ：生成り＋朱の角印（酒・茶・食品・工芸・化粧品など）／白と濃紺（工業・化学・医療など）。「見せ方」を手で選んだ時はそれに従う（力強い＝全ページ濃い色）。
   ・型ごとの図（kind:"figure"）は登録の数字から描く。値が無ければ描かない（空の枠を出さない）。
   ・画面・PDF・PPTX は同じ部品（四角・丸・線・文字・写真・多角形）で描くので同じ形になり、PPTX では文字も図形も直せる。
   ・朱の角印の中は漢字でなくページの番号（漢字は相手に意味が伝わらず、日本語の残りの点検にも当たり、認証の印と紛れるため）。
   切り替え：V127DKV.sw=false で 22.26 の絵。opt.fig＝図・opt.kit＝背景と見出し・opt.ea＝英字だけの文の書体。 */
(function () {
  "use strict";
  const W = window;
  if (W.V127DKV && W.V127DKV.__logic) return;
  const V = (W.V127DKV = W.V127DKV || {});
  V.__logic = 1; V.v = "22.27"; V.err = V.err || null; V.errs = V.errs || []; if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ kit: true, draw: true, fig: true, ea: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  /* eslint-disable no-undef */
  if (typeof DK3_SL === "undefined" || typeof dk3Kit !== "function" || typeof dk3Model !== "function") { err("base", "資料の土台が無い"); return; }
  const SL = DK3_SL;
  const S0 = (v) => dk3S(v), NF = (s) => String(s == null ? "" : s).normalize("NFKC");
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const CJK = /^(zhCN|zhTW|ko|ja)$/;

  /* ══════════ 図に付ける短い言葉（12言語）。文は増やさない ══════════ */
  const LK = ["mine", "yours", "tax", "duty", "per", "est", "sweet", "dry", "light", "rich", "taste", "before", "after", "keep", "size", "daily", "nrv", "cmp", "checked", "months", "chosen", "ask", "ref", "thisp"];
  const LX = {
    en: ["We prepare", "You prepare", "Duty and tax", "Import duty", "per unit", "Estimate", "Sweet", "Dry", "Light", "Rich", "Taste", "Before", "After", "Storage and shelf life", "Size and weight", "Per day", "% of the EU nutrient reference value (Regulation (EU) No 1169/2011), for comparison", "Model comparison", "Checked", "months", "This model", "To be confirmed by your customs broker", "Reference", "This product"],
    zhCN: ["我方准备", "贵方准备", "关税与税费", "进口关税", "每件", "估算", "甜", "辣", "清爽", "浓郁", "口味", "使用前", "使用后", "储存与保质期", "尺寸与重量", "每日", "占欧盟营养素参考值的百分比（(EU) No 1169/2011 法规），仅供比较", "型号比较", "确认日期", "个月", "本型号", "最终以贵方报关行确认为准", "基准", "本产品"],
    zhTW: ["我方準備", "貴方準備", "關稅與稅費", "進口關稅", "每件", "估算", "甜", "辣", "清爽", "濃郁", "口味", "使用前", "使用後", "保存與期限", "尺寸與重量", "每日", "占歐盟營養素參考值的百分比（(EU) No 1169/2011 法規），僅供比較", "型號比較", "確認日期", "個月", "本型號", "最終以貴方報關行確認為準", "基準", "本產品"],
    es: ["Preparamos", "Usted prepara", "Arancel e impuestos", "Arancel de importación", "por unidad", "Estimación", "Dulce", "Seco", "Ligero", "Intenso", "Sabor", "Antes", "Después", "Conservación y vida útil", "Tamaño y peso", "Al día", "% del valor de referencia de nutrientes de la UE (Reglamento (UE) n.º 1169/2011), como comparación", "Comparación de modelos", "Comprobado", "meses", "Este modelo", "Lo confirma su agente de aduanas", "Referencia", "Este producto"],
    ko: ["당사 준비", "귀사 준비", "관세 및 세금", "수입 관세", "개당", "추정", "단맛", "드라이", "가벼움", "진함", "맛", "사용 전", "사용 후", "보관 및 유통기한", "크기와 무게", "하루", "EU 영양소 기준치 대비 % ((EU) No 1169/2011), 비교용", "모델 비교", "확인일", "개월", "이 모델", "최종 금액은 관세사가 확인합니다", "기준", "이 제품"],
    th: ["เราเตรียม", "คุณเตรียม", "อากรและภาษี", "อากรขาเข้า", "ต่อหน่วย", "ประมาณการ", "หวาน", "ดราย", "เบา", "เข้ม", "รสชาติ", "ก่อน", "หลัง", "การเก็บและอายุสินค้า", "ขนาดและน้ำหนัก", "ต่อวัน", "% ของค่าอ้างอิงสารอาหารของ EU (ข้อบังคับ (EU) No 1169/2011) เพื่อเปรียบเทียบ", "เปรียบเทียบรุ่น", "ตรวจสอบเมื่อ", "เดือน", "รุ่นนี้", "ตัวแทนออกของของคุณยืนยันจำนวนสุดท้าย", "ค่าอ้างอิง", "สินค้านี้"],
    vi: ["Chúng tôi chuẩn bị", "Bạn chuẩn bị", "Thuế", "Thuế nhập khẩu", "mỗi đơn vị", "Ước tính", "Ngọt", "Khô", "Nhẹ", "Đậm", "Hương vị", "Trước", "Sau", "Bảo quản và hạn dùng", "Kích thước và khối lượng", "Mỗi ngày", "% giá trị tham chiếu dinh dưỡng của EU (Quy định (EU) No 1169/2011), để so sánh", "So sánh mẫu", "Ngày kiểm tra", "tháng", "Mẫu này", "Đại lý hải quan của bạn xác nhận số cuối cùng", "Mốc so sánh", "Sản phẩm này"],
    id: ["Kami siapkan", "Anda siapkan", "Bea dan pajak", "Bea masuk", "per unit", "Perkiraan", "Manis", "Kering", "Ringan", "Kaya", "Rasa", "Sebelum", "Sesudah", "Penyimpanan dan masa simpan", "Ukuran dan berat", "Per hari", "% nilai acuan gizi UE (Regulasi (EU) No 1169/2011), sebagai pembanding", "Perbandingan model", "Diperiksa", "bulan", "Model ini", "Dikonfirmasi oleh agen kepabeanan Anda", "Acuan", "Produk ini"],
    ms: ["Kami sediakan", "Anda sediakan", "Duti dan cukai", "Duti import", "seunit", "Anggaran", "Manis", "Kering", "Ringan", "Pekat", "Rasa", "Sebelum", "Selepas", "Penyimpanan dan jangka hayat", "Saiz dan berat", "Sehari", "% nilai rujukan nutrien EU (Peraturan (EU) No 1169/2011), untuk perbandingan", "Perbandingan model", "Disemak", "bulan", "Model ini", "Disahkan oleh ejen kastam anda", "Rujukan", "Produk ini"],
    fr: ["Nous préparons", "Vous préparez", "Droits et taxes", "Droit de douane", "par unité", "Estimation", "Doux", "Sec", "Léger", "Riche", "Goût", "Avant", "Après", "Conservation et durée", "Dimensions et poids", "Par jour", "% de la valeur nutritionnelle de référence de l'UE (règlement (UE) n° 1169/2011), à titre de comparaison", "Comparaison des modèles", "Vérifié le", "mois", "Ce modèle", "À confirmer par votre déclarant en douane", "Référence", "Ce produit"],
    de: ["Wir bereiten vor", "Sie bereiten vor", "Zoll und Steuern", "Einfuhrzoll", "je Stück", "Schätzung", "Süß", "Trocken", "Leicht", "Kräftig", "Geschmack", "Vorher", "Nachher", "Lagerung und Haltbarkeit", "Maße und Gewicht", "Pro Tag", "% der EU-Nährstoffbezugswerte (Verordnung (EU) Nr. 1169/2011), zum Vergleich", "Modellvergleich", "Geprüft am", "Monate", "Dieses Modell", "Endgültig bestätigt durch Ihren Zollagenten", "Referenz", "Dieses Produkt"],
    ja: ["自社が用意", "相手が用意", "関税と税", "輸入関税", "1個あたり", "目安", "甘口", "辛口", "淡麗", "濃醇", "味わい", "使う前", "使った後", "保存と期限", "寸法と重さ", "1日あたり", "EU の栄養素等参照量に対する％（規則 (EU) No 1169/2011・比較のため）", "型番の比較", "確かめた日", "か月", "この型番", "最終の額は通関業者が確認します", "基準", "この商品"]
  };
  const X = (lang, k) => { const a = LX[lang] || LX.en, i = LK.indexOf(k); return a[i] || LX.en[i] || ""; };
  V.words = LX; V.X = X;

  /* ══════════ 色と背景 ══════════ */
  const WA = new Set(["food", "fresh", "tea", "beverage_alcohol", "cosmetics", "craft_interior", "supplement", "pet", "apparel", "household", "toy_stationery"]);
  const curT = () => { try { return (typeof DK3G !== "undefined" && DK3G.run && DK3G.ten) || (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } };
  function theme(K) {
    const P = K.P, M = K.M || {}, lang = K.lang, cat = (M.v85 || {}).cat || "food";
    const man = String((curT() || {}).deckStyle || "auto");
    const fam = K.st === "bold" ? "D" : man === "elegant" ? "W" : man === "clinical" ? "I" : (WA.has(cat) ? "W" : "I");
    const h = P.h == null ? 0.6 : P.h, s = P.s == null ? 0.4 : P.s, cool = h > 0.47 && h < 0.74;
    const dh = fam === "I" && !cool ? 0.6 : h, ds = fam === "I" && !cool ? 0.42 : cl(s, 0.3, 0.55);
    const dk = hslHex(dh, ds, 0.155), dk2 = hslHex(dh, ds, 0.225), dk3c = hslHex(dh, ds * 0.8, 0.34);
    const paper = fam === "W" ? "F8F3E9" : fam === "I" ? "FFFFFF" : dk;
    const t = { fam, paper, dark: dk, dark2: dk2, darkLn: dk3c, dim: hslHex(dh, 0.22, 0.83), dim2: hslHex(dh, 0.2, 0.7) };
    t.panel = fam === "W" ? "FFFCF5" : fam === "I" ? hslHex(dh, 0.34, 0.966) : dk2;
    t.panel2 = fam === "W" ? "EFE6D3" : fam === "I" ? hslHex(dh, 0.34, 0.925) : dk3c;
    t.line = fam === "W" ? "DDD3C0" : fam === "I" ? hslHex(dh, 0.2, 0.86) : dk3c;
    const gold = fam === "W" ? cool : false;
    t.ac = gold ? "96702C" : dk3Ensure(hslHex(fam === "I" ? dh : h, cl(s, 0.4, 0.75), 0.42), fam === "D" ? "FFFFFF" : paper, 4.6);
    t.acL = gold ? "DCC38D" : hslHex(fam === "I" ? dh : h, cl(s * 0.7, 0.35, 0.62), 0.76);
    t.acL = dk3Ensure(t.acL, dk, 4.6);
    if (fam === "D") { t.ac = t.acL; t.ink = "FFFFFF"; t.ttl = "FFFFFF"; t.sub = t.dim; t.mut = t.dim2; }
    else { t.ttl = dk3Ensure(dk, paper, 7); t.ink = fam === "W" ? "1F2329" : "1B2430"; t.sub = "535C68"; t.mut = "6A7079"; }
    t.bg0 = dk; t.mk = dk; if (fam === "D") { t.dark = hslHex(dh, ds * 0.95, 0.29); t.panel2 = hslHex(dh, ds * 0.75, 0.38); t.darkLn = hslHex(dh, ds * 0.7, 0.44); t.line = t.darkLn; t.mk = t.acL; }
    t.seal = fam === "W" ? "A8382B" : fam === "I" ? dk : t.acL;
    t.H = (CJK.test(lang) || lang === "th" || lang === "vi") ? { f: K.F.b, b: 1 } : fam === "I" ? { f: "Segoe UI Semibold", b: 0 } : { f: "Georgia", b: 0 };
    t.N = (CJK.test(lang) || lang === "th" || lang === "vi" || fam === "I") ? { f: "Segoe UI Semibold", b: 0 } : { f: "Georgia", b: 0 };
    return t;
  }
  V.theme = theme;

  /* ══════════ 置くための小さな道具 ══════════ */
  const KP = { v85keep: 1 };
  const R = (S, x, y, w, h, fill, o) => dk3Add(S, dk3R(x, y, w, h, Object.assign({ fill }, o || {})));
  const O = (S, x, y, d, fill, o) => dk3Add(S, dk3O(x, y, d, d, Object.assign({ fill }, KP, o || {})));
  const L = (S, x1, y1, x2, y2, c, w, o) => dk3Add(S, dk3L(x1, y1, x2, y2, Object.assign({ c, w: w || 0.8 }, o || {})));
  const Ic = (S, x, y, s, n, c) => dk3Add(S, dk3Ic(x, y, s, dk3IconOk(n) ? n : "circle-check", c));
  const RING = (S, x, y, d, c, w) => dk3Add(S, dk3O(x, y, d, d, Object.assign({ ln: { c, w: w || 1.2 } }, KP)));
  const PATH = (S, x, y, w, h, ring, o) => dk3Add(S, Object.assign({ k: "path", x, y, w, h, vw: w, vh: h, rings: ring }, o || {}));
  const inRing = (S, m, k, cx, cy, d, name) => { const a = (m.w || 1) / (m.h || 1), h = a <= 0.62 ? d * 1.1 : 0.93 * d / Math.sqrt(1 + a * a), w = h * a; dk3Add(S, Object.assign(dk3I(cx - w / 2, cy - h / 2, w, h, k, { fit: "contain" }), name ? { name } : {})); };
  const h1 = (t, K, sz, c, o) => Object.assign({ t, sz, c, f: K.v.H.f, b: K.v.H.b, lh: 1.14 }, o || {});
  const nm = (t, K, sz, c, o) => Object.assign({ t, sz, c, f: K.v.N.f, b: K.v.N.b }, o || {});
  function hOf(K, ps, w) { const e = K.T(0, 0, w, 999, ps); return e ? dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE) : 0; }
  let _c2 = null; const _mw = new Map();
  const TOK = /\s+|(?<=[A-Za-z]-)(?=[A-Za-z])|(?<=[\u2E80-\uFFEF])|(?=[\u2E80-\uFFEF])|(?<=[\u0E00-\u0E7F])|(?=[\u0E00-\u0E7F])|(?<=[–—/·])/;
  function wordW(K, t, sz, b, f) { let m = 0; String(t == null ? "" : t).split(TOK).forEach((q) => { if (!q) return; const k = q + "|" + (b ? 1 : 0) + "|" + (f || ""); let u = _mw.get(k); if (u == null) { if (!_c2) _c2 = document.createElement("canvas").getContext("2d"); _c2.font = (b ? "700 " : "400 ") + "100px " + dk3FontCss(f || K.F.b, K.lang); u = _c2.measureText(q).width / 100; if (_mw.size > 6000) _mw.clear(); _mw.set(k, u); } m = Math.max(m, u * sz); }); return m; }
  const tooWide = (K, ps, w) => ps.some((p) => p && (p.r || [p]).some((r) => r && wordW(K, p.caps ? String(r.t).toUpperCase() : r.t, r.sz || 14, r.b, r.f) + (r.spc || 0) * 8 > w * 0.985));
  /* 文字を置く。枠に入るまで小さくする（本文は 11pt、表は 10pt より小さくしない。どうしても入らない時だけ土台の縮め方に任せる） */
  function tx(K, S, x, y, w, h, ps, o) {
    o = o || {}; const e = K.T(x, y, w, h, ps, o.va || o.one ? { va: o.va, one: o.one } : null); if (!e) return null; if (o.name) e.name = o.name;
    const big = Math.max.apply(null, e.ps.map((p) => Math.max.apply(null, p.r.map((r) => r.sz || 14)))), min = o.min || 11;
    if (!o.one) for (let j = 0; j < 12 && tooWide(K, e.ps, w); j++) e.ps.forEach((p) => p.r.forEach((r) => { r.sz = Math.max(9, Math.round((r.sz || 14) * 0.94 * 10) / 10); }));
    K.fit(e, Math.min(1, min / big)); if (e.mh > h + 0.5) K.fit(e, Math.max(0.4, 8.5 / big));
    if (o.one && (dk3TextW(e, K.lang, K.deck) > w + 1 || (o.name !== "foot" && big >= 10 && !(ps.length > 1) && h < 30 && Math.max.apply(null, e.ps.map((p) => Math.max.apply(null, p.r.map((r) => r.sz || 14)))) < 9.3))) { /* とても長い社名など：1行に入らない時は2行に（字を消さない・はみ出さない） */ delete e.one; e.ps.forEach((p) => { p.lh = 1.3; p.r.forEach((r) => { r.sz = o.name === "foot" ? cl(r.sz || 10, 8.5, 9.5) : 9.5; delete r.spc; }); }); e.mh = dk3TextHeight(e, K.lang, K.deck, w * DK3_SAFE); e.h = Math.max(h, Math.ceil(e.mh)); }
    return dk3Add(S, e);
  }
  /* 並んだ文の、入る中でいちばん大きい字を選ぶ（空きを作らない） */
  function best(K, its, w, h, sizes, mk) { for (const s of sizes) if (its.every((it) => { const ps = mk(it, s).filter(Boolean); return !tooWide(K, ps, w) && hOf(K, ps, w) <= h; })) return s; return sizes[sizes.length - 1]; }
  const plain = (K, s) => K.plain(s || "").replace(/\s+/g, " ").trim();
  const nb = (s) => String(s || "").replace(/(\d)\s+(?=(?:ppm|kg|g|mg|ml|mL|L|mm|cm|m|μm|µm|nm|min|minutes?|seconds?|hours?|days?|weeks?|months?|years?|pcs|pieces|people|women|men|countries|°C|Stunden|Tage|Wochen|Monate|Jahre|heures|jours|mois|ans|horas|días|meses|años|jam|hari|bulan|tahun|giờ|ngày|tháng|năm)(?![A-Za-z]))/g, "$1\u00a0");
  const TT = (K, kind, t) => { const q = (K.M.titles || {})[kind]; return nb(plain(K, q || t || "")); };
  const country = (K) => { const it = ((K.M.markets || {}).items || []); return it.length === 1 ? it[0].c : ""; };
  const monthY = (lang, d) => { const m = { en: "en-US", zhCN: "zh-CN", zhTW: "zh-TW", es: "es-ES", ko: "ko-KR", th: "th-TH-u-ca-gregory", vi: "vi-VN", id: "id-ID", ms: "ms-MY", fr: "fr-FR", de: "de-DE", ja: "ja-JP" }; try { return (d || new Date()).toLocaleDateString(m[lang] || "en-US", { year: "numeric", month: "long" }); } catch (e) { return String((d || new Date()).getFullYear()); } };

  /* ══════════ キット（背景・見出し・下端・四角） ══════════ */
  const __kit = W.dk3Kit || dk3Kit;
  function kit2(deck) {
    const K = __kit.apply(this, arguments);
    try { if (V.sw && V.opt.kit) dress(K); } catch (e) { err("kit", e); }
    return K;
  }
  function dress(K) {
    const v = (K.v = theme(K)), deck = K.deck, M = K.M || {};
    K.v127 = 1;
    K.bg = (S) => { S.bg = { fill: v.paper }; S.v127 = 1; };
    K.bgD = (S) => { S.bg = { fill: v.bg0 }; S.v127 = 1; S.dk = 1; };
    K.seal = (S, x, y, dk) => {
      const n = String(K.pg + 1).padStart(2, "0"), on = v.fam === "D" || (dk && v.fam !== "W") ? v.bg0 : "FFFFFF", f = dk && v.fam === "I" ? v.acL : v.seal;
      R(S, x == null ? 878 : x, y == null ? 34 : y, 30, 30, f);
      const e = dk3Add(S, K.T(x == null ? 878 : x, y == null ? 34 : y, 30, 30, [{ t: n, sz: 13, b: 1, c: on, al: "ctr" }], { va: "m", name: "pno" })); return e;
    };
    /* 見出し：小見出し（分類）＋結論の一文。返すのは中身の始まりの高さ */
    K.head = (S, o) => {
      const dk = !!(S.dk || v.fam === "D"), x = o.x == null ? 56 : o.x, w = o.w || 782 - (x - 56); let y = 36;
      let t = TT(K, S.kind, o.t), eb = plain(K, o.eb); if (!t) t = eb || plain(K, M.co && M.co.name) || " "; if (eb.toLowerCase() === t.toLowerCase()) eb = plain(K, (M.products || []).length === 1 ? M.products[0].name : (M.co || {}).name);
      if (eb && eb.toLowerCase() !== t.toLowerCase()) tx(K, S, x, y, w, 16, [{ t: eb, sz: 10.5, b: 1, c: dk ? v.acL : v.ac, spc: CJK.test(K.lang) ? 1 : 1.8, caps: 1 }], { one: 1, min: 8.5 });
      y = 53; let sz = 29; const mk = (s) => [h1(t, K, s, dk ? "FFFFFF" : v.ttl)];
      while (sz > 25 && hOf(K, mk(sz), w) > sz * 1.14 * 1.4) sz -= 1; if (hOf(K, mk(sz), w) > sz * 1.14 * 1.4) sz = 25;
      const e = dk3Add(S, K.T(x, y, w, 64, mk(sz), { name: "title" })); if (hOf(K, mk(sz), w) > sz * 1.14 * 1.4) dk3Balance(e, K.lang, deck); K.fit(e, 0.62); e.h = Math.ceil(e.mh + 4); y += e.h;
      const sb = plain(K, o.sub); if (sb && sb !== t) { const q = tx(K, S, x, y + 2, w, 34, [{ t: sb, sz: 14, c: dk ? v.dim : v.sub, lh: 1.2 }]); if (q) { q.h = Math.ceil(q.mh + 2); y += q.h + 4; } }
      if (o.seal !== false) K.seal(S, null, null, dk);
      return Math.max(o.min || 110, y + 14);
    };
    K.foot = (S, o) => {
      o = o || {}; K.pg++; const dk = !!(S.dk || v.fam === "D"), x = o.x || 56, x1 = o.x1 || 904;
      if (o.src) tx(K, S, x, 490, x1 - x, 14, [{ t: o.src, sz: 9.5, c: dk ? v.dim2 : v.mut }], { one: 1, name: "foot", min: 7.5 });
      L(S, x, 508, x1, 508, dk ? v.darkLn : v.line, 0.8);
      tx(K, S, x, 513, x1 - x, 13, [{ t: [plain(K, M.co && M.co.name), (M.co || {}).city ? M.co.city : ""].filter(Boolean).join("  |  "), sz: 9.5, c: dk ? v.dim2 : v.mut }], { one: 1, name: "foot", min: 7.5 });
    };
    K.card = (S, x, y, w, h, o) => { o = o || {}; const inv = o.fill && dk3Lum(o.fill) < 0.2 && v.fam !== "D"; R(S, x, y, w, h, inv ? v.dark : v.panel, { r: 6, ln: inv ? null : { c: v.line, w: 0.8 } }); if (o.top && !inv) R(S, x, y, w, 4, v.ac); };
    K.disc = (S, x, y, d, ic) => { const dk = S.dk || v.fam === "D"; if (dk) { RING(S, x, y, d, v.acL, 1.2); Ic(S, x + d * 0.25, y + d * 0.25, d * 0.5, ic, v.acL); } else { O(S, x, y, d, v.dark); Ic(S, x + d * 0.25, y + d * 0.25, d * 0.5, ic, "FFFFFF"); } };
    /* 写真：切り抜きの商品は淡い面に収め、ほかは枠いっぱい */
    K.pic = (S, k, x, y, w, h, o) => {
      o = o || {}; const m = deck.media[k]; if (!m) return false; K.use(k); const cut = deck.media[k + "c"], r = o.r == null ? 6 : o.r, box = w / h, im = (m.w || 1) / (m.h || 1);
      if (cut) { R(S, x, y, w, h, o.pf || (S.dk ? v.dark2 : v.panel2), { r }); dk3Add(S, dk3I(x + w * 0.08, y + h * 0.07, w * 0.84, h * 0.86, k + "c", { fit: "contain" })); }
      else if (m.role === "product" && m.edge && (im / box > 1.3 || box / im > 1.3)) { const v2 = im > box, ih = v2 ? w / im : h, iw = v2 ? w : h * im, x0 = x + (w - iw) / 2, y0 = y + (h - ih) * (v2 ? 0.45 : 0.5); if (v2) { R(S, x, y, w, y0 - y + 1, m.edge.t); R(S, x, y0 + ih - 1, w, y + h - y0 - ih + 1, m.edge.b); } else { R(S, x, y, x0 - x + 1, h, m.edge.l); R(S, x0 + iw - 1, y, x + w - x0 - iw + 1, h, m.edge.r); } dk3Add(S, dk3I(x, y0, w, ih, k, { r: 0, fit: "contain" })); }
      else if (m.role === "product" && (im / box > 2.2 || box / im > 2.2)) { R(S, x, y, w, h, o.pf || (S.dk ? v.dark2 : v.panel2), { r }); dk3Add(S, dk3I(x + 10, y + 10, w - 20, h - 20, k, { fit: "contain" })); }
      else dk3Add(S, dk3I(x, y, w, h, k, { r, fy: o.fy == null ? (m.role === "product" ? 0.6 : 0.5) : o.fy }));
      return true;
    };
    const all = () => { const p = M.photos || {}; return [p.hero, p.hero2].concat(p.prod || [], p.scene || [], [p.material, p.building, p.people, p.ceo, p.expert]).filter((k, i, a) => k && deck.media[k] && a.indexOf(k) === i); };
    /* まだ使っていない写真を、望む役割の順に。無ければ2回目まで（同じ写真を3回は使わない） */
    K.v.rsv = (((M.products || [])[0] || {}).ph) || (((M.photos || {}).prod || [])[0]) || null; K.v.rsvB = (M.photos || {}).building || null; K.take = (roles, lim, me) => {
      const a = all(), rk = (k) => { const i = roles.indexOf(deck.media[k].role || "product"); return i < 0 ? 99 : i; };
      for (let u = 0; u < (lim || 1); u++) { const c = a.filter((k) => (K.used[k] || 0) === u && rk(k) < 99 && (me === 1 || k !== K.v.rsv) && (me === 2 || K.v.abDone || k !== K.v.rsvB)).sort((p, q) => rk(p) - rk(q)); if (c.length) return c[0]; }
      return null;
    };
  }
  V.dress = dress;

  /* ══════════ くり返し使う形 ══════════ */
  const norm = (K, its) => (its || []).filter(Boolean).map((i) => (plain(K, i.t) ? i : Object.assign({}, i, { t: i.d, d: "" }))).filter((i) => plain(K, i.t));
  /* 行を高さいっぱいに並べる：左に番号か絵、右に見出しと説明 */
  function rowsFill(K, S, its, x, y, w, h, o) {
    its = norm(K, its); o = o || {}; const v = K.v, dk = !!(S.dk || v.fam === "D"), n = its.length; if (!n) return; const lead = o.num || its.some((i) => i.ic) ? (o.lead || 58) : 0, rh = Math.min(o.max || 130, h / n), y0 = y + Math.max(0, (h - rh * n) / 2);
    const mk = (it, s) => [h1(plain(K, it.t), K, s, dk ? "FFFFFF" : v.ttl, { lh: 1.16 }), { t: plain(K, it.d), sz: cl(s * 0.68, 12, 17), c: dk ? v.dim : v.ink, lh: 1.26, sb: 4 }];
    const pad = rh < 72 ? 3 : 7, s = best(K, its, w - lead, rh - pad * 2 - 2, [27, 25, 23, 21, 19, 17.5, 16, 15, 14, 13, 12.5, 12], mk);
    its.forEach((it, i) => {
      const yy = y0 + i * rh; if (i) L(S, x, yy, x + w, yy, dk ? v.darkLn : v.line, 0.8);
      if (o.num) tx(K, S, x, yy, lead - 8, rh, [nm(String(i + 1), K, Math.min(44, rh * 0.42), dk ? v.acL : v.ac, { lh: 1 })], { va: "m", one: 1 });
      else if (lead) K.disc(S, x, yy + (rh - 42) / 2, 42, it.ic);
      tx(K, S, x + lead, yy + pad, w - lead, rh - pad * 2, mk(it, s), { va: "m" });
    });
  }
  /* 札の行：左に濃い四角（番号か絵）、右に大きな字。文が短い時に空きを作らない */
  function stack(K, S, its, x, y, w, h, o) {
    its = norm(K, its); o = o || {}; const v = K.v, dk = !!(S.dk || v.fam === "D"), n = its.length, g = 12, rh = Math.min(o.max || 170, (h - g * (n - 1)) / n), y0 = y + Math.max(0, (h - rh * n - g * (n - 1)) / 2), lw = Math.min(92, rh * 0.86);
    const mk = (it, s) => [h1(plain(K, it.t), K, s, dk ? "FFFFFF" : v.ttl, { lh: 1.16 }), { t: plain(K, it.d), sz: cl(s * 0.66, 12, 18), c: dk ? v.dim : v.ink, lh: 1.26, sb: 4 }];
    const s = best(K, its, w - lw - 44, rh - 16, [28, 26, 24, 22, 20, 18, 16, 14.5, 13, 12], mk);
    its.forEach((it, i) => { const yy = y0 + i * (rh + g); R(S, x, yy, w, rh, dk ? v.dark2 : v.panel, { r: 6, ln: dk ? null : { c: v.line, w: 0.8 } }); R(S, x, yy, lw, rh, dk ? v.darkLn : v.dark, { r: 6 });
      if (o.num) tx(K, S, x, yy, lw, rh, [nm(String(i + 1), K, Math.min(46, rh * 0.42), v.acL, { al: "ctr", lh: 1 })], { va: "m", one: 1 }); else { const d = Math.min(38, rh * 0.42); Ic(S, x + (lw - d) / 2, yy + (rh - d) / 2, d, it.ic, v.acL); }
      tx(K, S, x + lw + 24, yy + 6, w - lw - 44, rh - 12, mk(it, s), { va: "m" }); });
  }
  /* 札の升：2×2・3×2 */
  function cells(K, S, its, x, y, w, h, c) {
    its = norm(K, its); const v = K.v, r = Math.ceil(its.length / c), g = 14, cw = (w - g * (c - 1)) / c, ch = (h - g * (r - 1)) / r; const mk = (it, s) => [h1(plain(K, it.t), K, s, v.ttl, { lh: 1.16 }), { t: plain(K, it.d), sz: cl(s * 0.66, 12, 17), c: v.ink, lh: 1.28, sb: 5 }];
    const s = best(K, its, cw - 116, ch - 24, [26, 24, 22, 20, 18, 16, 14.5, 13, 12], mk);
    its.forEach((it, i) => { const last = i === its.length - 1 && its.length % c, xx = x + (i % c) * (cw + g), yy = y + Math.floor(i / c) * (ch + g), ww = last ? w - (i % c) * (cw + g) : cw; R(S, xx, yy, ww, ch, v.panel, { r: 6, ln: { c: v.line, w: 0.8 } }); R(S, xx, yy, 5, ch, v.ac); K.disc(S, xx + 26, yy + (ch - 58) / 2, 58, it.ic); tx(K, S, xx + 102, yy + 10, ww - 120, ch - 20, mk(it, s), { va: "m" }); });
  }
  /* 2列の行：絵記号＋見出し＋説明（特長が5〜6つの時） */
  function duo(K, S, its, x, y, w, h) {
    const v = K.v, dk = !!(S.dk || v.fam === "D"), c = 2, r = Math.ceil(its.length / c), g = 26, cw = (w - g) / c, rh = h / r, ld = 44; const mk = (it, s) => [h1(plain(K, it.t), K, s, dk ? "FFFFFF" : v.ttl, { lh: 1.16 }), { t: plain(K, it.d), sz: cl(s * 0.76, 11.5, 14), c: dk ? v.dim : v.ink, lh: 1.26, sb: 3 }];
    /* 行ごとに要る高さを測って、いちばん大きい字を選ぶ（余った高さは行に等しく分ける） */
    const odd = its.length % 2 === 1, wOf = (n0) => (odd && n0 === its.length - 1 ? w : cw), need = (z) => { const a = []; for (let q = 0; q < r; q++) a.push(Math.max.apply(null, its.slice(q * c, q * c + c).map((it, m0) => hOf(K, mk(it, z), wOf(q * c + m0) - ld))) + 20); return a; };
    let s = 12.5, hs = need(12.5); for (const z of [20, 19, 18, 17, 16, 15, 14, 13]) { const a = need(z); if (a.reduce((x1, y1) => x1 + y1, 0) <= h && its.every((it) => !tooWide(K, mk(it, z).filter(Boolean), cw - ld))) { s = z; hs = a; break; } }
    const ex = Math.max(0, h - hs.reduce((x1, y1) => x1 + y1, 0)) / r, ys = []; hs.reduce((t0, q, n0) => { ys[n0] = t0; return t0 + q + ex; }, y); void rh;
    its.forEach((it, n0) => { const q = Math.floor(n0 / c), xx = x + (n0 % c) * (cw + g), yy = ys[q], hh = hs[q] + ex; if (q) L(S, xx, yy, xx + wOf(n0), yy, dk ? v.darkLn : v.line, 0.8); K.disc(S, xx, yy + 10, 34, it.ic); tx(K, S, xx + ld, yy + 9, wOf(n0) - ld, hh - 12, mk(it, s)); });
  }
  /* 縦の段に並べる：上に絵か番号、下に見出しと説明 */
  function colsFill(K, S, its, x, y, w, h, o) {
    its = norm(K, its); o = o || {}; const v = K.v, dk = !!(S.dk || v.fam === "D"), n = its.length, g = o.gap == null ? 16 : o.gap, cw = (w - g * (n - 1)) / n, top = o.num ? 74 : 86;
    const mk = (it, s) => [h1(plain(K, it.t), K, s, dk ? "FFFFFF" : v.ttl, { lh: 1.18 }), { t: plain(K, it.d), sz: cl(s * 0.74, 12, 16), c: dk ? v.dim : v.ink, lh: 1.3, sb: 8 }];
    const s = best(K, its, cw - 36, h - top - 22, [28, 26, 24, 22, 20, 18, 16, 14.5, 13, 12.5], mk);
    its.forEach((it, i) => {
      const xx = x + i * (cw + g); R(S, xx, y, cw, h, dk ? v.dark2 : v.panel, { r: 6, ln: dk ? null : { c: v.line, w: 0.8 } }); R(S, xx, y, cw, 4, dk ? v.acL : v.ac);
      if (o.num) tx(K, S, xx + 18, y + 18, cw - 36, 50, [nm(String(i + 1), K, 38, dk ? v.acL : v.ac, { lh: 1 })], { one: 1 }); else K.disc(S, xx + 18, y + 22, 50, it.ic);
      tx(K, S, xx + 18, y + top, cw - 36, h - top - 14, mk(it, s), { va: o.va || (h - top > 170 ? "m" : "t") });
    });
  }
  /* 割合の輪（多角形なので PPTX でも図形のまま） */
  function donut(S, cx, cy, r, pct, c, bgc, w) {
    const seg = (a0, a1) => { const p = [], n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 6)), ri = r - w; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n - 90) * Math.PI / 180; p.push([r + r * Math.cos(a), r + r * Math.sin(a)]); } for (let i = n; i >= 0; i--) { const a = (a0 + (a1 - a0) * i / n - 90) * Math.PI / 180; p.push([r + ri * Math.cos(a), r + ri * Math.sin(a)]); } return p.map((q) => [Math.round(q[0] * 10), Math.round(q[1] * 10)]); };
    const pa = (a0, a1, col) => dk3Add(S, { k: "path", x: cx - r, y: cy - r, w: r * 2, h: r * 2, vw: r * 20, vh: r * 20, rings: [seg(a0, a1)], fill: col });
    const e = cl(pct, 0.5, 100) * 3.6; if (e < 359) pa(e, 360, bgc); pa(0, Math.min(e, 359.9), c);
  }
  /* 横の棒：項目・棒・値 */
  function bars(K, S, its, x, y, w, h, o) {
    o = o || {}; const v = K.v, dk = !!(S.dk || v.fam === "D"), n = its.length, rh = Math.min(o.max || 46, h / n), lw = o.lw || 150, vw = o.vw || 96, mx = o.mx || Math.max.apply(null, its.map((i) => i.n)) || 1, bw = w - lw - vw, bh = Math.min(o.fat ? 34 : 20, rh * 0.5), y0 = o.mid ? y + (h - rh * n) / 2 : y;
    its.forEach((it, i) => {
      const yy = y0 + i * rh; tx(K, S, x, yy, lw - 12, rh, [{ t: it.l, sz: 13, b: it.hi ? 1 : 0, c: dk ? "FFFFFF" : it.hi ? v.ttl : v.ink, lh: 1.1 }], { va: "m", min: 10 });
      R(S, x + lw, yy + (rh - bh) / 2, Math.max(4, bw * cl(it.n / mx, 0, 1)), bh, it.hi ? (dk ? v.acL : v.ac) : (dk ? v.darkLn : v.panel2), { r: 3 });
      tx(K, S, x + lw + bw * cl(it.n / mx, 0, 1) + 8, yy, vw + bw * (1 - cl(it.n / mx, 0, 1)) - 8, rh, [{ t: it.v, sz: 13, b: 1, c: it.hi ? (dk ? v.acL : v.ac) : (dk ? v.dim : v.sub) }], { va: "m", one: 1, min: 10 });
    });
  }
  /* 項目と値の表（行の高さいっぱい・字の大きさはそろえる） */
  function kvTable(K, S, rows, x, y, w, h, o) {
    o = o || {}; const v = K.v, dk = !!(S.dk || v.fam === "D"), n = rows.length, kw = Math.min(w * 0.44, Math.max(o.kw || Math.min(230, w * 0.34), Math.max.apply(null, rows.map((r) => wordW(K, r[0], 13.5, 1))) + 18)), rh = Math.min(o.max || 46, h / n);
    const s = best(K, rows, w - kw, rh - 5, [18, 17, 16, 15, 14, 13, 12, 11, 10.5], (r, z) => [{ t: r[1], sz: z, lh: 1.16 }]), s2 = best(K, rows, kw - 12, rh - 5, [15, 14, 13, 12, 11, 10.5], (r, z) => [{ t: r[0], sz: z, b: 1, lh: 1.12 }]);
    rows.forEach((r, i) => { const yy = y + i * rh; tx(K, S, x, yy, kw - 12, rh, [{ t: r[0], sz: s2, b: 1, c: dk ? v.acL : v.ac, lh: 1.12 }], { va: "m", min: 10 }); tx(K, S, x + kw, yy, w - kw, rh, [{ t: r[1], sz: s, c: dk ? "FFFFFF" : v.ink, lh: 1.16 }], { va: "m", min: 10 }); L(S, x, yy + rh, x + w, yy + rh, dk ? v.darkLn : v.line, 0.8); });
    return y + rh * n;
  }
  /* 目盛りの棒 */
  function gauge(K, S, x, y, w, ttl, val, lo, hi, pos, a, b) {
    const v = K.v; tx(K, S, x, y, w * 0.62, 20, [{ t: ttl, sz: 13.5, b: 1, c: v.ttl }], { one: 1 }); tx(K, S, x + w * 0.62, y - 4, w * 0.38, 26, [nm(val, K, 19, v.ac, { al: "r" })], { one: 1 });
    R(S, x, y + 28, w, 6, v.panel2, { r: 3 }); R(S, x, y + 28, Math.max(6, w * pos), 6, v.mk, { r: 3 }); O(S, x + w * pos - 8, y + 23, 16, v.ac, { ln: { c: "FFFFFF", w: 1.6 } });
    tx(K, S, x, y + 42, w / 2, 15, [{ t: a, sz: 11, c: v.mut }], { one: 1, min: 9 }); tx(K, S, x + w / 2, y + 42, w / 2, 15, [{ t: b, sz: 11, c: v.mut, al: "r" }], { one: 1, min: 9 });
  }
  /* 温度計（°C の帯） */
  function thermo(K, S, x, y, w, h, lo, hi, label, blw) {
    const v = K.v; R(S, x, y, w, h, v.dark, { r: 8 }); const a = Math.min(lo, hi), b = Math.max(lo, hi), c0 = a < -5 ? -30 : a < 0 ? -10 : 0, c1 = b > 60 ? 100 : b > 26 ? 40 : a < -5 ? 10 : 25, th = h - 140, tx0 = x + w / 2 - 24, ty = y + 22, Y = (t) => ty + th * (1 - (cl(t, c0, c1) - c0) / (c1 - c0));
    R(S, tx0, ty, 30, th + 20, v.darkLn, { r: 15 }); O(S, tx0 - 9, ty + th + 2, 48, v.acL); R(S, tx0 + 7, Y(b), 16, ty + th + 16 - Y(b), v.acL, { r: 8 });
    Ic(S, x + 14, y + 14, 24, b <= 0 ? "snowflake" : "thermometer", v.acL);
    const step = c1 - c0 > 60 ? 20 : c1 - c0 > 30 ? 10 : 5; for (let t = c0; t <= c1; t += step) { const on = t >= a && t <= b; L(S, tx0 + 36, Y(t), tx0 + 46, Y(t), on ? "FFFFFF" : v.dim2, 1); tx(K, S, tx0 + 50, Y(t) - 9, 60, 18, [{ t: String(t).replace("-", "−") + "°C", sz: 11.5, b: on ? 1 : 0, c: on ? "FFFFFF" : v.dim2 }], { va: "m", one: 1, min: 9 }); }
    tx(K, S, x + 12, y + h - 62, w - 24, 52, [nm((blw ? "≤ " : a === b ? "" : String(a).replace("-", "−") + "–") + String(b).replace("-", "−") + "°C", K, 27, "FFFFFF", { al: "ctr", lh: 1.05 }), { t: label || "", sz: 13, c: v.dim, al: "ctr", sb: 3 }], { va: "m" });
  }

  /* ══════════ 登録の値を読む ══════════ */
  const NUMU = /([+＋−\-±≈~約]?\s?\d[\d,.]*(?:\s?[–\-〜~]\s?\d[\d,.]*)?)\s?(%|％|°C|℃|度|μm|µm|mm|cm|kg|mg|μg|µg|mcg|ppm|oz|ml|mL|g(?![a-z])|L(?![a-z])|N(?![a-z])|min(?:utes?)?\b|minutes?|seconds?|hours?|days?|weeks?|months?|years?|times|x(?![a-z])|pcs|pieces|items|layers?|sizes|colou?rs|cycles|万|億|种|種|天|小时|小時|日|時間|分|年|個月|个月|か月|か国|倍|일|시간|개월|년|분|días?|meses|años|horas?|jours?|mois|ans|heures?|Tage?|Stunden?|Monate?|Jahre?|hari|bulan|tahun|jam|ngày|tháng|năm|giờ)/;
  const RNG = /([+＋−-]?\d[\d.,]*)\s?(?:°C|℃|度|%)?\s?(to|–|〜|~|から|至|bis|à|a|hasta|đến|hingga|sampai|ถึง)\s?([+＋−-]?\d[\d.,]*)\s?(°C|℃|度|%|mm|μm|µm|ppm|kg|g|ml|L)/;
  const OVER = /(?:over|more than|at least|以上|超过|超過|超|más de|plus de|über|mehr als|lebih dari|hơn|trên|มากกว่า|최소)\s*$/i;
  const cap1 = (s) => { s = String(s || "").replace(/^[\s,.;:·–—-]+|[\s,;:·–—-]+$/g, "").trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; };
  /* 数字のページに出す「商品の価値の数字」（3つまで）。取引条件（最低数量・納期・価格）は入れない */
  const first = (d) => { const a = String(d || "").split(/(?<=[.。])\s+/)[0] || ""; return a.length <= 88 ? a : ""; };
  function values(K) {
    const M = K.M, given = (Array.isArray(M.values) ? M.values : []).filter((x) => x && S0(x.v)).slice(0, 3); if (given.length >= 3) return given; /* deck の数字が3つに足りない時は、他社との違い・強み・実績・仕様の数字で3つにする */
    const out = [], seen = new Set(), add = (v, u, t, d, s) => { v = String(v).trim().replace(/([+＋±−-])\s+(?=\d)/, "$1"); if (!/^pH /.test(v)) v = v.replace(/\s+/g, ""); const k = v + (u || ""); if (!v || seen.has(k) || !t) return; seen.add(k); out.push({ v, u: u || "", t: cap1(t), d: d && d !== t ? d : "", s: s - out.length * 0.01 }); };
    const terms = /moq|minimum order|lead time|price|in stock|最小|起订|訂購|交期|交货|pedido|plazo/i;
    const wy = ((M.v85 || {}).plan || {}).items || [], ft = ((M.products || [])[0] || {}).feats || [];
    wy.concat(ft).forEach((it) => {
      const t = plain(K, it.t), d = plain(K, it.d); if (terms.test(t)) return; const ph = t.match(/\bpH\s?(\d+(?:\.\d+)?)\s?(?:to|–|-|〜|~|bis|à|a|đến|hingga)\s?(\d+(?:\.\d+)?)/i); if (ph) { add("pH " + ph[1] + "–" + ph[2], "", t, d, 4.8); return; } const rg = t.match(RNG); if (rg) { add(rg[1].replace(/＋/, "+") + "…" + rg[3].replace(/＋/, "+"), rg[4], d || t, "", 4.8); return; } let m = t.match(NUMU);
      if (m && !/^(19|20)\d\d$/.test(m[1].trim())) { const head = t.indexOf(m[0]) === 0, rest = head ? t.slice(m[0].length) : t; add(m[1], m[2], head && rest.trim().length > 3 ? rest.replace(/^\s*(of|de|des|du|von)\s+/i, "") : t, first(d), 5); return; }
      const hd0 = t.match(/^(\d[\d,.]*)\s+(\D{4,})$/); if (hd0 && !/^(19|20)\d\d$/.test(hd0[1])) { add(hd0[1], "", hd0[2], d, 4.6); return; }
      m = d.match(NUMU); if (m && /°C|℃|度|%/.test(m[2]) && /test|trial|room|\bRH\b|試験|室温|测试|測試|prueba|ensayo|시험|Prüf|essai/i.test(d)) return; if (m && !terms.test(d) && !/^(19|20)\d\d$/.test(m[1].trim())) { const ov = OVER.test(d.slice(0, m.index)) && !/^[+±<>≤≥]/.test(m[1]); if (/^(?:within|under|less than|up to|以内|以下)/i.test(d.slice(Math.max(0, m.index - 10), m.index).trim())) return; add(m[1] + (ov ? "+" : ""), m[2], t, d.length < 70 ? d : "", 3.6); }
    });
    (((M.diff || {}).rows) || []).forEach((r) => { const c = plain(K, r.ours), m = c.match(NUMU); if (!m || m.index > 9 || terms.test(r.f + " " + c) || c.length > 34) return; const ov = /lower|less|reduc|geringer|menor|moins|低|少/i.test(c); add(m[1], m[2], ov ? c.slice(m.index + m[0].length).trim() + " " + plain(K, r.f).toLowerCase() : plain(K, r.f), "", 4.7); });
    (((M.stats || {}).items) || []).forEach((s) => { if (S0(s.v) && !terms.test(String(s.l))) add(s.v, s.u, s.l || "", s.d || "", 4); });
    const cr = (((M.v127d || {}).prods || [])[0] || {}).comp || { rows: [] };
    (cr.rows || []).forEach((r) => { const m = String(r[1] || "").match(NUMU); if (m && String(r[1]).trim().indexOf(m[0].trim()) === 0 && !/net|weight|volume|shelf|size|容量|重|期限|保质/i.test(r[0])) add(m[1], m[2], r[0], "", 3); });
    if (out.length < 2) (cr.rows || []).forEach((r) => { const c = String(r[1] || ""), m = c.match(NUMU); if (m && c.length < 24 && !/[×x*]\s?\d/.test(c) && !/shelf|期限|保质/i.test(r[0])) add(m[1], m[2], c.trim().indexOf(m[0].trim()) === 0 ? r[0] : r[0] + ": " + c, "", 2); });
    const key = (q) => NF(q.v).replace(/[^\d.]/g, "") + "|" + NF(q.u || "").toLowerCase(), wd = (z) => NF(z).toLowerCase().split(/[^a-z0-9À-ɏ぀-鿿가-힯฀-๿]+/).filter((q) => q.length > 4); const res = given.slice(); out.sort((a, b) => b.s - a.s).forEach((q) => { if (res.length >= 3 || res.some((g) => key(g) === key(q)) || (given.length && (q.t.length > 46 || res.some((g) => { const a = wd(g.t), b = wd(q.t); return a.filter((z) => b.indexOf(z) >= 0).length >= 2; })))) return; res.push(q); }); return res;
  }
  V.values = values;
  const raw = (K, k) => ((((K.M.v127s || {}).prods || [])[0] || {})[k]) || (Array.isArray(K.M[k]) ? [] : ""); // 訳す前の登録
  const tr = (K, k) => ((((K.M.v127d || {}).prods || [])[0] || {})[k]) || "";
  const compRow = (K, re) => { const a = (raw(K, "comp") || {}).rows || [], b = (tr(K, "comp") || {}).rows || []; const i = a.findIndex((r) => re.test(NF(r[0]))); return i < 0 ? null : { ja: a[i], tr: b[i] || a[i], i }; };
  const n1 = (s) => { const m = NF(s).replace(/−/g, "-").replace(/(\d),(?=\d{3})/g, "$1").match(/[+-]?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };
  const BLW = /below|under|or less|less than|no more than|up to|以下|未満|低于|低於|≤|bajo |menos de|unter|höchstens|inférieur|moins de|이하|미만|ต่ำกว่า|ไม่เกิน|dưới|di bawah|maks/i;
  const temps = (s) => { s = NF(s).replace(/−/g, "-"); if (!/°\s?C|℃|度|degrees? C/i.test(s)) return null; const m = s.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s?C|℃)?\s*(?:to|–|-|〜|~|から|至|a|à|bis)\s*(-?\d+(?:\.\d+)?)\s*(?:°\s?C|℃|度)/i); if (m) return [+m[1], +m[2]]; const o = s.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s?C|℃|度)/); return o ? [+o[1], +o[1]] : null; };
  const monthsOf = (s) => { s = NF(s); let m = s.match(/(\d+)\s*(?:か月|ヶ月|カ月|ケ月|個月|个月|months?|meses|mois|Monate?|bulan|tháng|เดือน|개월)/i); if (m) return +m[1]; m = s.match(/(\d+)\s*(?:年|years?|años?|ans?|Jahre?|tahun|năm|ปี|년)/i); return m ? +m[1] * 12 : null; };
  V.parse = { temps, monthsOf, n1, NUMU };

  /* ══════════ 図（登録の数字から。値が無ければ null） ══════════ */
  const F = {};
  const fpage = (K, eb, t, sub, tie) => { const S = dk3Slide("figure"); K.bg(S); const o = K.M.titles, wd = (z) => NF(z).toLowerCase().split(/[^a-z0-9À-ɏ぀-鿿가-힯฀-๿]+/).filter((q) => q.length > 3), a = o && o.figure ? wd(o.figure) : [], fit = tie === true || (typeof tie === "string" && wd(tie).some((q) => a.indexOf(q) >= 0)); if (!fit && o && o.figure) { const c = o.figure; delete o.figure; try { return { S, y: K.head(S, { eb, t, sub }) }; } finally { o.figure = c; } } return { S, y: K.head(S, { eb, t, sub }) }; };
  /* 酒：味の地図（日本酒度×酸度）・目盛り・精米 */
  F.taste = (K) => {
    const smv = compRow(K, /日本酒度|sake meter|\bSMV\b/i), ac = compRow(K, /酸度|acidity/i); if (!smv || !ac) return null;
    const sv = n1(smv.ja[1]), av = n1(ac.ja[1]); if (sv == null || av == null) return null; const v = K.v, lg = K.lang, pol = compRow(K, /精米歩合|polish|seimai/i), abv = compRow(K, /アルコール|alcohol|\bABV\b/i);
    const sg = (n) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n); const p1 = (K.M.products || [])[0] || {};
    const { S, y } = fpage(K, X(lg, "taste"), plain(K, p1.tag) && plain(K, p1.tag).length <= 48 ? p1.tag : p1.name, smv.tr[0] + " " + sg(sv) + "   ·   " + ac.tr[0] + " " + av, true);
    const bx = 100, by = y + 22, bw = Math.min(310, 484 - by - 22), hx = bx + bw * cl(0.5 + sv / 24, 0.08, 0.92), hy = by + bw * cl(0.5 + (av - 1.5) * 0.62, 0.08, 0.92);
    R(S, bx, by, bw, bw, v.panel, { r: 4, ln: { c: v.line, w: 0.8 } }); [1, 3].forEach((i) => { L(S, bx + bw * i / 4, by, bx + bw * i / 4, by + bw, v.line, 0.6); L(S, bx, by + bw * i / 4, bx + bw, by + bw * i / 4, v.line, 0.6); });
    L(S, bx + bw / 2, by, bx + bw / 2, by + bw, v.dim2, 1.2); L(S, bx, by + bw / 2, bx + bw, by + bw / 2, v.dim2, 1.2);
    tx(K, S, bx, by - 19, bw, 17, [{ t: X(lg, "light"), sz: 12, b: 1, c: v.sub, al: "ctr" }], { one: 1 }); tx(K, S, bx, by + bw + 3, bw, 17, [{ t: X(lg, "rich"), sz: 12, b: 1, c: v.sub, al: "ctr" }], { one: 1 });
    tx(K, S, bx - 62, by + bw / 2 - 10, 56, 20, [{ t: X(lg, "sweet"), sz: 12, b: 1, c: v.sub, al: "r" }], { one: 1, va: "m", min: 9 }); tx(K, S, bx + bw + 6, by + bw / 2 - 10, 60, 20, [{ t: X(lg, "dry"), sz: 12, b: 1, c: v.sub }], { one: 1, va: "m", min: 9 });
    O(S, hx - 32, hy - 32, 64, v.acL, { a: 0.45 }); O(S, hx - 9, hy - 9, 18, v.fam === "D" ? "FFFFFF" : v.dark);
    Ic(S, bx + 12, by + 12, 26, "wine", v.ac); const gx = 490, gw = 414; gauge(K, S, gx, y + 4, gw, smv.tr[0], sg(sv), -15, 15, cl(0.5 + sv / 30, 0.03, 0.97), X(lg, "sweet"), X(lg, "dry")); gauge(K, S, gx, y + 78, gw, ac.tr[0], String(av), 0.8, 2.4, cl((av - 0.8) / 1.6, 0.03, 0.97), X(lg, "light"), X(lg, "rich"));
    const yy = y + 158, pv = pol ? n1(pol.ja[1]) : null, bv = abv ? n1(abv.ja[1]) : null; const cell = [];
    if (pv != null && pv > 0 && pv <= 100) cell.push([pv, pol.tr[0], pv + "%", 1]); if (bv != null && bv > 0 && bv < 80) cell.push([bv, abv.tr[0], bv + "%", 0]);
    const r = Math.min(80, (484 - yy - 36) / 2), cw = gw / Math.max(1, cell.length); cell.forEach((c, i) => { const cx = gx + cw * (i + 0.5), cy = yy + r; if (c[3]) { O(S, cx - r, cy - r, r * 2, v.panel2); const d = r * 2 * Math.sqrt(c[0] / 100); O(S, cx - d / 2, cy - d / 2, d, v.dark); } else donut(S, cx, cy, r, c[0], v.ac, v.panel2, 15); tx(K, S, cx - r + 14, cy - 20, r * 2 - 28, 40, [nm(c[2], K, 26, c[3] ? "FFFFFF" : v.ttl, { al: "ctr" })], { va: "m", one: 1 }); tx(K, S, cx - cw / 2 + 4, yy + r * 2 + 6, cw - 8, 30, [{ t: c[1], sz: 14, b: 1, c: v.ink, al: "ctr", lh: 1.1 }], {}); });
    K.foot(S, { src: dk3Lb(lg, "src") + ": " + dk3Lb(lg, "srcReg") }); return S;
  };
  /* 食品・茶・生鮮ほか：期限の升・保存の温度・箱の中身 */
  F.keep = (K) => {
    const v = K.v, lg = K.lang, sh = monthsOf(raw(K, "shelf")), tp = temps(raw(K, "store")), cs = NF(raw(K, "ctn")), cm = cs.match(/(\d[\d,]*)\s*(袋|本|個|箱|パック|枚|缶|セット|packs?|bottles?|pcs|pieces?|bags?|pouches|kits?|units?|cans?|sets?|jars?)/i), cn = cm ? +cm[1].replace(/,/g, "") : 0;
    const its = []; if (sh && sh <= 60) its.push("sh"); if (tp) its.push("tp"); if (cn >= 2 && cn <= 200) its.push("ct"); if (its.length < 2) return null;
    const { S, y } = fpage(K, dk3Lb(lg, "packEb"), X(lg, "keep"), ""); const n = its.length, g = 18, w = (848 - g * (n - 1)) / n, h = 484 - y;
    its.forEach((k, i) => {
      const x = 56 + i * (w + g);
      if (k === "tp") return thermo(K, S, x, y, w, h, tp[0], tp[1], dk3Lb(lg, "store"), BLW.test(NF(raw(K, "store"))));
      R(S, x, y, w, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } });
      const big = k === "sh" ? String(sh) : String(cn), u = k === "sh" ? X(lg, "months") : "", cap = k === "sh" ? dk3Lb(lg, "shelf") : dk3Lb(lg, "carton"), d = k === "sh" ? tr(K, "shelf") : tr(K, "ctn");
      const N = k === "sh" ? sh : cn, cols = N <= 12 ? (N <= 6 ? 3 : 4) : N <= 24 ? 6 : N <= 60 ? 10 : 14, rows = Math.ceil(N / cols), ah = h - 122, cs2 = Math.min((w - 48 - (cols - 1) * 5) / cols, (ah - (rows - 1) * 5) / rows, 58), gw = cols * cs2 + (cols - 1) * 5, gx = x + (w - gw) / 2, gy = y + 20 + Math.max(0, (ah - rows * cs2 - (rows - 1) * 5) / 2);
      for (let j = 0; j < N; j++) R(S, gx + (j % cols) * (cs2 + 5), gy + Math.floor(j / cols) * (cs2 + 5), cs2, cs2, k === "sh" ? v.ac : v.dark, { r: Math.min(5, cs2 / 6) });
      const cwD = K.tw(big + (u ? " " + u : ""), 26, 0) + 44; Ic(S, x + w / 2 - Math.min(w - 40, cwD) / 2 - 12, y + h - 82, 24, k === "sh" ? "calendar-check" : "package", v.ac); tx(K, S, x + 30, y + h - 92, w - 28, 44, [{ r: [nm(big, K, 34, v.ttl), nm(u ? " " + u : "", K, 18, v.ttl)], al: "ctr", lh: 1.05 }], { one: 1, va: "m" }); tx(K, S, x + 14, y + h - 46, w - 28, 38, [{ t: cap, sz: 13, b: 1, c: v.ac, al: "ctr" }].concat(d && plain(K, d) !== big + " " + u ? [{ t: d, sz: 12, c: v.sub, al: "ctr", lh: 1.15, sb: 1 }] : []), { va: "m", min: 9.5 });
    });
    K.foot(S, { src: dk3Lb(lg, "src") + ": " + dk3Lb(lg, "srcReg") }); return S;
  };
  /* 上がった・下がったの割合：2本の棒と割合の輪（化粧品の使用試験・工業の比較・農業の試験） */
  const UPW = /\+|＋|\bup\b|\brise\b|\brises\b|\bgain|higher|increase|rose|more|improv|up by|提升|增加|提高|上升|aument|mayor|erhöh|höher|mehr|augment|meningkat|tăng|เพิ่ม|증가|향상/i, DNW = /lower|less|reduc|down|cut|decrease|降低|减少|減少|menor|reducc|gering|weniger|réduc|moins|lebih rendah|giảm|ลด|감소|낮/i;
  const dkvOver = (a, b) => { const f = (z) => NF(z).toLowerCase().split(/[^a-z0-9À-ɏ぀-鿿가-힯]+/).filter((q) => q.length > 3), B = f(b); return f(a).some((q) => B.indexOf(q) >= 0); };
  F.proof = (K) => {
    const v = K.v, lg = K.lang, M = K.M, pool = (((M.v85 || {}).plan || {}).items || []).concat(((M.products || [])[0] || {}).feats || [], ((M.quality || {}).items) || [], (M.values || []).map((q) => ({ t: q.v + (q.u || "") + " " + q.t, d: q.d }))); let hit = null;
    for (const it of pool) { const s = NF(plain(K, it.t) + " ／ " + plain(K, it.d)).replace(/−/g, "-"), re = /([+\-])?\s?(\d+(?:\.\d+)?)\s?%/g; let m; while (!hit && (m = re.exec(s))) { const near = s.slice(Math.max(0, m.index - 26), m.index + m[0].length + 26), up = m[1] === "+" || UPW.test(near), dn = m[1] === "-" || DNW.test(near); if (up === dn || +m[2] >= 300 || +m[2] < 3 || /\d\s?-\s?$/.test(s.slice(0, m.index + (m[1] ? 1 : 0)))) continue; hit = { n: +m[2], up, it }; } if (hit) break; }
    if (!hit) return null; const src1 = plain(K, hit.it.t) + " " + plain(K, hit.it.d), tm = hit.up && /week|day|month|after|before|週|日間|か月|周|週間|semana|días|mes|Woche|Tag|Monat|semaine|jour|mois|주|일|minggu|hari|bulan|tuần|ngày|tháng|สัปดาห์|วัน|เดือน/i.test(src1); const vs = !hit.up || /standard|typical|versus|vs\.?|than|标准|標準|estándar/i.test(plain(K, hit.it.t) + plain(K, hit.it.d));
    void vs; const la = tm ? X(lg, "before") : X(lg, "ref"), lb = tm ? X(lg, "after") : X(lg, "thisp");
    const main = (() => { const a = (raw(K, "comp") || {}).rows || [], q = (M.values || []).find((z) => /^\d{2}$/.test(NF(z.v)) && /^[%％]$/.test(String(z.u || "")) && +z.v !== hit.n && !/purchase|repeat|share|rate|on time|lower|higher|less|more|reduc|torque|customers|retail/i.test(z.t)); if (q && a.some((r) => dkvOver(q.t, r.join(" ")))) return { n: +NF(q.v), t: cap1(q.t) }; const p = pool.map((i) => plain(K, i.t)).find((t) => /^\s?\d{2}\s?%/.test(NF(t)) && !/lower|higher|less|more|reduc|rate|repeat/i.test(t) && parseInt(NF(t), 10) !== hit.n && a.some((r) => dkvOver(t, r.join(" ")))); if (!p) return null; const m = NF(p).match(/(\d{2})\s?%\s*(.*)/); return a.length && m ? { n: +m[1], t: cap1(m[2]) } : null; })();
    const { S, y } = fpage(K, dk3Lb(lg, "qualityEb"), hit.it.t, "", plain(K, hit.it.t) + " " + plain(K, hit.it.d)); const h = 484 - y, w = main ? 560 : 848; R(S, 56, y, w, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } });
    const base = y + h - 46, mxh = h - 100, after = hit.up ? 100 + hit.n : 100 - hit.n, top = Math.max(100, after), bw = main ? 110 : 130, x1 = 56 + (main ? 50 : 90), x2 = x1 + bw + 44;
    const f = hit.up && hit.n < 60 ? 0 : 0; const H = (q) => mxh * (q - f) / (top - f); L(S, x1 - 20, base, x2 + bw + 20, base, v.dim2, 1);
    R(S, x1, base - H(100), bw, H(100), v.panel2, { r: 3 }); R(S, x2, base - H(after), bw, H(after), v.ac, { r: 3 });
    tx(K, S, x1, base - H(100) - 24, bw, 20, [{ t: "100", sz: 14, b: 1, c: v.sub, al: "ctr" }], { one: 1 }); tx(K, S, x2, base - H(after) - 24, bw, 20, [{ t: String(Math.round(after * 10) / 10), sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1 });
    tx(K, S, x1 - 16, base + 8, bw + 32, 32, [{ t: la, sz: 13, b: 1, c: v.sub, al: "ctr", lh: 1.1 }], { min: 10 }); tx(K, S, x2 - 16, base + 8, bw + 32, 32, [{ t: lb, sz: 13, b: 1, c: v.ttl, al: "ctr", lh: 1.1 }], { min: 10 });
    const rx = x2 + bw + 30, rw = 56 + w - rx - 20; Ic(S, 56 + w - 44, y + 14, 28, hit.up ? "trending-up" : "gauge", v.ac); tx(K, S, rx, y + 14, rw, h - 28, [nm((hit.up ? "+" : "−") + hit.n + "%", K, main ? 46 : 78, v.ac, { lh: 1.02 }), { t: plain(K, hit.it.d) || plain(K, hit.it.t), sz: main ? 14 : 19, c: v.ink, lh: 1.32, sb: 10 }], { va: "m" });
    if (main) { const X0 = 56 + w + 18, ww = 848 - w - 18; R(S, X0, y, ww, h, v.dark, { r: 8 }); const r = Math.min(88, ww / 2 - 24, h / 2 - 50), cy = y + 26 + r; donut(S, X0 + ww / 2, cy, r, main.n, v.acL, v.darkLn, 20); tx(K, S, X0 + ww / 2 - r + 22, cy - 26, r * 2 - 44, 52, [nm(main.n + "%", K, 36, "FFFFFF", { al: "ctr" })], { va: "m", one: 1 }); tx(K, S, X0 + 18, cy + r + 10, ww - 36, y + h - (cy + r + 10) - 12, [h1(main.t, K, 18, "FFFFFF", { al: "ctr" })], { va: "m" }); }
    K.foot(S, { src: dk3Lb(lg, "src") + ": " + dk3Lb(lg, "srcReg") }); return S;
  };
  /* サプリ：1日あたりの量を EU の参照量と比べる棒 */
  const NRV = [[/folic|folate|葉酸|叶酸/i, 200, "ug"], [/B12/i, 2.5, "ug"], [/B6/i, 1.4, "mg"], [/B1\b|thiamin|チアミン/i, 1.1, "mg"], [/B2\b|riboflavin|リボフラビン/i, 1.4, "mg"], [/niacin|ナイアシン|烟酸|菸鹼/i, 16, "mg"], [/biotin|ビオチン/i, 50, "ug"], [/pantothen|パントテン/i, 6, "mg"], [/vitamin a\b|ビタミンA/i, 800, "ug"], [/vitamin c\b|ビタミンC/i, 80, "mg"], [/vitamin d|ビタミンD/i, 5, "ug"], [/vitamin e|ビタミンE/i, 12, "mg"], [/vitamin k|ビタミンK/i, 75, "ug"], [/calcium|カルシウム|钙|鈣/i, 800, "mg"], [/magnesium|マグネシウム|镁|鎂/i, 375, "mg"], [/iron|^鉄|铁|鐵/i, 14, "mg"], [/zinc|亜鉛|锌|鋅/i, 10, "mg"], [/copper|銅|铜/i, 1, "mg"], [/manganese|マンガン|锰|錳/i, 2, "mg"], [/selenium|セレン|硒/i, 55, "ug"], [/chromium|クロム|铬|鉻/i, 40, "ug"], [/molybden|モリブデン|钼|鉬/i, 50, "ug"], [/iodine|ヨウ素|碘/i, 150, "ug"], [/potassium|カリウム|钾|鉀/i, 2000, "mg"], [/phosph|リン\b|磷/i, 700, "mg"]];
  F.nutrients = (K) => {
    const c = raw(K, "comp") || {}, d = tr(K, "comp") || {}, hd = NF((c.cols || []).join(" ") + " " + (raw(K, "compTitle") || "")); if (!/1日|日量|day|daily|tablets|capsules|粒|錠|カプセル/i.test(hd)) return null;
    const it = []; (c.rows || []).forEach((r, i) => { const nr = NRV.find((q) => q[0].test(NF(r[0]))), m = NF(r[1]).replace(/,/g, "").match(/([\d.]+)\s*(mg|μg|µg|mcg|g)\b/i); if (!nr || !m) return; const u = /μ|µ|mcg/i.test(m[2]) ? "ug" : m[2].toLowerCase(), mg = u === "ug" ? +m[1] / 1000 : u === "g" ? +m[1] * 1000 : +m[1], base = nr[2] === "ug" ? nr[1] / 1000 : nr[1]; it.push({ l: ((d.rows || [])[i] || r)[0] + "  " + ((d.rows || [])[i] || r)[1], n: Math.round(mg / base * 100) }); });
    if (it.length < 4) return null; it.sort((a, b) => b.n - a.n); const lg = K.lang, v = K.v, p1 = (K.M.products || [])[0] || {}; const top = it[0], use = it.slice(0, 11);
    const { S, y } = fpage(K, X(lg, "daily"), p1.tag && plain(K, p1.tag).length < 56 ? p1.tag : p1.name, ""); const mx = Math.max.apply(null, use.map((i) => i.n));
    use.forEach((i, j) => { i.v = i.n + "%"; i.hi = !j; }); bars(K, S, use, 56, y, 580, 484 - y, { lw: 210, vw: 56, mx: mx, max: 40 }); const bx = 56 + 210 + (580 - 210 - 56) * 100 / mx; if (mx > 110) L(S, bx, y - 4, bx, Math.min(484, y + use.length * Math.min(40, (484 - y) / use.length)), v.dim2, 1, { dash: true }), tx(K, S, bx - 30, y - 16, 60, 14, [{ t: "100%", sz: 10.5, b: 1, c: v.mut, al: "ctr" }], { one: 1, min: 8.5 });
    R(S, 664, y, 240, 484 - y, v.dark, { r: 8 }); const r = 84, cy = y + 34 + r; Ic(S, 680, y + 14, 26, "pill", v.acL); dk3Add(S, dk3O(784 - r, cy - r, r * 2, r * 2, Object.assign({ ln: { c: v.acL, w: 6 } }, KP))); tx(K, S, 784 - r + 12, cy - 30, r * 2 - 24, 60, [nm(top.n + "%", K, 40, "FFFFFF", { al: "ctr" })], { va: "m", one: 1 }); tx(K, S, 680, cy + r + 14, 208, 484 - (cy + r + 14) - 14, [h1(top.l, K, 19, "FFFFFF", { al: "ctr" })], { va: "m" });
    K.foot(S, { src: X(lg, "nrv") }); return S;
  };
  /* 寸法：φD×H／W×D×H を実際の比で描く。軸受は正面と断面 */
  const dimOf = (s) => { s = NF(s).replace(/[Ø⌀]/g, "φ").replace(/,/g, ""); let m = s.match(/[φΦ]\s?(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*[×xX*]\s*(?:H|h|L|高さ)?\s?(\d+(?:\.\d+)?)\s*(mm|cm)?/); if (m) return { cyl: 1, w: +m[1], h: +m[2], u: m[3] || "mm" }; m = s.match(/(?:W|幅)?\s?(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*[×xX*]\s*(?:D|L|奥行)?\s?(\d+(?:\.\d+)?)\s*(?:mm|cm)?\s*[×xX*]\s*(?:H|高さ)?\s?(\d+(?:\.\d+)?)\s*(mm|cm|m)?/); return m ? { w: +m[1], d: +m[2], h: +m[3], u: m[4] || "mm" } : null; };
  V.parse.dimOf = dimOf;
  const dimL = (K, S, x1, y1, x2, y2, t, vert) => { const v = K.v; L(S, x1, y1, x2, y2, v.ac, 1.2); if (vert) { L(S, x1 - 5, y1, x1 + 5, y1, v.ac, 1.2); L(S, x1 - 5, y2, x1 + 5, y2, v.ac, 1.2); tx(K, S, x1 - 84, (y1 + y2) / 2 - 11, 74, 22, [{ t, sz: 14, b: 1, c: v.ac, al: "r" }], { va: "m", one: 1, min: 9 }); } else { L(S, x1, y1 - 5, x1, y1 + 5, v.ac, 1.2); L(S, x2, y1 - 5, x2, y1 + 5, v.ac, 1.2); tx(K, S, Math.min(x1, x2) - 40, y1 + 6, Math.abs(x2 - x1) + 80, 20, [{ t, sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1, min: 9 }); } };
  function boxDraw(K, S, q, x, y, w, h, o) { // q＝{w,d,h}・等しい比の斜めの箱。o.lab＝寸法の字
    const v = K.v, k = 0.5, c = Math.cos(Math.PI / 6), sn = Math.sin(Math.PI / 6), D = q.d * 0.8, sc = Math.min(w / (q.w * c + D * c), h / (q.h + (q.w + D) * sn * k * 1.2)), a = q.w * sc, b = D * sc, hh = q.h * sc, s2 = sn * 0.6 * 1; const Ww = a * c + b * c, Hh = hh + (a + b) * s2, ox = x + (w - Ww) / 2, oy = y + (h - Hh) / 2;
    const A = [0, b * s2 + 0], pA = [ox, oy + b * s2 * 1], pB = [ox + b * c, oy], pC = [ox + b * c + a * c, oy + a * s2], pD = [ox + a * c, oy + (a + b) * s2]; const poly = (pts, f) => PATH(S, ox, oy, Ww, Hh, [pts.map((p) => [Math.round((p[0] - ox) * 10) / 10, Math.round((p[1] - oy) * 10) / 10])], { fill: f, ln: { c: v.fam === "D" ? v.acL : v.dark, w: 1.2 } });
    const dn = (p) => [p[0], p[1] + hh]; poly([pA, pB, pC, pD], v.panel2); poly([pA, pD, dn(pD), dn(pA)], v.panel); poly([pD, pC, dn(pC), dn(pD)], v.fam === "D" ? v.darkLn : "FFFFFF"); void A;
    return { ox, oy, Ww, Hh, hh, pA, pB, pC, pD };
  }
  F.size = (K) => {
    const v = K.v, lg = K.lang, r = raw(K, "dim") || {}, d = tr(K, "dim") || {}, rows = (r.rows || []); let i = rows.findIndex((x) => x.some((c) => dimOf(c)) && !/外装|カートン|carton|outer|case|箱\(|（\d+/i.test(NF(x[0]))); if (i < 0) i = -1;
    if (i < 0) return null; const c = rows[i].findIndex((z) => dimOf(z)), q = dimOf(rows[i][c]), dr = (d.rows || [])[i] || rows[i], p1 = (K.M.products || [])[0] || {}; if (!q) return null;
    const { S, y } = fpage(K, X(lg, "size"), p1.name || dr[0], ""); const h = 484 - y, w = 470; R(S, 56, y, w, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } });
    if (q.cyl) { const sc = Math.min(230 / q.w, (h - 80) / q.h), cw = q.w * sc, ch = q.h * sc, x0 = 56 + w / 2 - cw / 2 + 24, y0 = y + (h - 34 - ch) / 2; const btl = q.h / q.w > 2.2 && /瓶|びん|ボトル|bottle|botella|flasche|bouteille|botol|chai|병|ขวด/i.test(NF([rows[i][0], (curT() || {}).ctn, (curT() || {}).moq].join(" ")));
      if (btl) { const P = [], pt = (a, b) => P.push([Math.round(a * cw * 10) / 10, Math.round(b * ch * 10) / 10]), sh = [[0.34, 0.09], [0.34, 0.27]]; sh.forEach((a) => pt(a[0], a[1])); for (let j = 0; j <= 8; j++) { const g = j / 8, e2 = (1 - Math.cos(g * Math.PI)) / 2; pt(0.34 - 0.34 * e2, 0.27 + 0.13 * g); } pt(0, 0.97); pt(0.04, 1); pt(0.96, 1); pt(1, 0.97); for (let j = 8; j >= 0; j--) { const g = j / 8, e2 = (1 - Math.cos(g * Math.PI)) / 2; pt(0.66 + 0.34 * e2, 0.27 + 0.13 * g); } pt(0.66, 0.09); PATH(S, x0, y0, cw, ch, [P], { fill: v.panel2, ln: { c: v.mk, w: 1.4 } }); R(S, x0 + cw * 0.31, y0, cw * 0.38, ch * 0.09, v.mk, { r: 3 }); R(S, x0 + cw * 0.1, y0 + ch * 0.5, cw * 0.8, ch * 0.34, v.panel, { r: 3, ln: { c: v.line, w: 1 } }); R(S, x0 + cw * 0.2, y0 + ch * 0.6, cw * 0.6, 2, v.ac); R(S, x0 + cw * 0.28, y0 + ch * 0.66, cw * 0.44, 2, v.line); }
      else { R(S, x0, y0, cw, ch, v.panel2, { r: Math.min(14, cw * 0.12), ln: { c: v.mk, w: 1.4 } }); R(S, x0, y0 + ch * 0.1, cw, 2, v.mk, {}); R(S, x0 + cw * 0.12, y0 + ch * 0.16, cw * 0.08, ch * 0.74, "FFFFFF", { r: 4, a: 0.7 }); } dimL(K, S, x0 - 18, y0, x0 - 18, y0 + ch, q.h + " " + q.u, 1); dimL(K, S, x0, y0 + ch + 14, x0 + cw, y0 + ch + 14, "φ" + q.w + " " + q.u); }
    else { const b = boxDraw(K, S, q, 56 + 96, y + 26, w - 150, h - 96); dimL(K, S, b.pA[0] - 16, b.pA[1], b.pA[0] - 16, b.pA[1] + b.hh, q.h + " " + q.u, 1); tx(K, S, b.ox - 20, b.oy + b.Hh + 6, b.Ww * 0.5 + 20, 20, [{ t: q.w + " " + q.u, sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1 }); tx(K, S, b.ox + b.Ww * 0.5, b.oy + b.Hh + 6, b.Ww * 0.5 + 20, 20, [{ t: q.d + " " + q.u, sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1 }); }
    const kv = []; (d.cols || []).forEach((cn, j) => { if (j && S0(dr[j])) kv.push([cn || X(lg, "size"), dr[j]]); }); ((tr(K, "comp") || {}).rows || []).forEach((z) => { if (kv.length < 7 && S0(z[1]) && !kv.some((e) => e[1] === z[1])) kv.push([z[0], z.slice(1).filter(Boolean).join(" · ")]); });
    kvTable(K, S, kv.slice(0, 7), 556, y, 348, h, { kw: 122, max: 62 }); K.foot(S, { src: dk3Lb(lg, "src") + ": " + dk3Lb(lg, "srcReg") }); return S;
  };
  /* 工業：軸受の正面と断面・型番ごとの棒 */
  F.models = (K) => {
    const v = K.v, lg = K.lang, r = raw(K, "dim") || {}, d = tr(K, "dim") || {}, rows = r.rows || [], cols = (r.cols || []).map(NF); if (rows.length < 2 || cols.length < 4) return null; const t = curT() || {}, key = NF([t.sku, t.item, t.itemEn].join(" ")).toLowerCase(); let mi = rows.findIndex((x) => x[0] && key.indexOf(NF(x[0]).toLowerCase()) >= 0); if (mi < 0) mi = 0;
    const ci = (re) => cols.findIndex((c) => re.test(c)), a = ci(/内径|bore|inner/i), b = ci(/外径|outside|outer d/i), c = ci(/幅|width/i), dr = d.rows || rows, dc = d.cols || cols; const nums = cols.map((x, i) => i && i !== a && i !== b && i !== c && rows.every((q) => n1(q[i]) != null) ? i : -1).filter((i) => i > 0); if (!nums.length && a < 0) return null;
    const { S, y } = fpage(K, X(lg, "cmp"), dr[mi][0], ""); const h = 484 - y; let x = 56, w = 848;
    if (a >= 0 && b >= 0 && c >= 0) {
      const A = n1(rows[mi][a]), B = n1(rows[mi][b]), C = n1(rows[mi][c]), W0 = 430; R(S, 56, y, W0, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } }); const r0 = Math.min((W0 - 100) / (2 + 2 * C / B), (h - 90) / 2), cx = 56 + 34 + r0, cy = y + (h - 34) / 2, k = r0 / (B / 2);
      Ic(S, 56 + 14, y + 12, 24, "ruler", v.ac); O(S, cx - r0, cy - r0, r0 * 2, v.panel2, { ln: { c: v.mk, w: 1.6 } }); const rm = (B / 2 + A / 2) / 2 * k, bl = (B - A) / 2 * k * 0.42; O(S, cx - rm - bl * 0.72, cy - rm - bl * 0.72, (rm + bl * 0.72) * 2, "FFFFFF", { ln: { c: v.mk, w: 1 } }); O(S, cx - rm + bl * 0.72, cy - rm + bl * 0.72, (rm - bl * 0.72) * 2, v.panel2, { ln: { c: v.mk, w: 1 } }); for (let i = 0; i < 9; i++) { const g = i * 2 * Math.PI / 9; O(S, cx + Math.cos(g) * rm - bl * 0.62, cy + Math.sin(g) * rm - bl * 0.62, bl * 1.24, v.ac); } O(S, cx - A / 2 * k, cy - A / 2 * k, A * k, "FFFFFF", { ln: { c: v.mk, w: 1.4 } });
      dimL(K, S, cx - A / 2 * k, cy, cx + A / 2 * k, cy, ""); tx(K, S, cx - A / 2 * k, cy - 22, A * k, 20, [{ t: A + " mm", sz: 13, b: 1, c: v.ac, al: "ctr" }], { one: 1, min: 9 }); dimL(K, S, cx - r0, cy + r0 + 14, cx + r0, cy + r0 + 14, B + " mm"); const sx = 56 + W0 - 34 - C * k; R(S, sx, cy - r0, C * k, r0 * 2, v.panel2, { ln: { c: v.mk, w: 1.6 }, r: 3 }); R(S, sx, cy - A / 2 * k, C * k, A * k, "FFFFFF", { ln: { c: v.mk, w: 1 } }); [-1, 1].forEach((g) => O(S, sx + C * k / 2 - bl * 0.62, cy + g * rm - bl * 0.62, bl * 1.24, v.ac)); dimL(K, S, sx, cy + r0 + 14, sx + C * k, cy + r0 + 14, C + " mm"); x = 56 + W0 + 26; w = 848 - W0 - 26;
    }
    const use = nums.slice(0, 3), gh = (h - (use.length - 1) * 12) / use.length; use.forEach((ni, j) => { const yy = y + j * (gh + 12); tx(K, S, x, yy, w, 20, [{ t: dc[ni], sz: 13.5, b: 1, c: v.ttl }], { one: 1 }); bars(K, S, rows.map((q, i) => ({ l: dr[i][0], n: n1(q[ni]), v: dr[i][ni], hi: i === mi })).slice(0, 6), x, yy + 22, w, gh - 24, { lw: Math.min(130, w * 0.32), vw: 92, max: 34 }); });
    K.foot(S, { src: dk3Lb(lg, "src") + ": " + dk3Lb(lg, "srcReg") }); return S;
  };
  const FIG = { beverage_alcohol: ["taste", "size", "keep"], food: ["keep", "proof"], fresh: ["keep"], tea: ["keep", "proof"], pet: ["size", "keep"], feed_agri: ["proof", "keep"], cosmetics: ["proof", "keep"], cosmetic_ingredient: ["keep", "proof"], supplement: ["nutrients", "keep"], industrial: ["models", "proof", "size"], electronics: ["size", "proof"], chemical: ["keep", "size"], medical: ["size", "keep"], household: ["size", "proof"], craft_interior: ["size"], apparel: ["size"], toy_stationery: ["size"] };
  V.FIG = FIG; V.F = F;
  function figures(K) { const out = [], cat = (K.M.v85 || {}).cat || "food", max = cat === "industrial" ? 2 : 1; if (!V.opt.fig) return out; for (const f of FIG[cat] || ["size", "keep"]) { if (out.length >= max) break; const sv = K.pg; try { const s = F[f](K); if (s) { s.fig = f; out.push(s); } } catch (e) { K.pg = sv; err("fig " + f, e); } } return out; }

  /* ══════════ ページの絵 ══════════ */
  const N = {};
  N.cover = (K) => {
    const { M, deck } = K, v = K.v, S = dk3Slide("cover"), dk = v.bg0; S.bg = { fill: dk }; S.v127 = 1; S.dk = 1;
    const one = M.products.length === 1 && M.products[0], ks = (M.photos || {}).hero, m = ks && deck.media[ks], im = m ? (m.w || 1) / (m.h || 1) : 0, cut = ks && deck.media[ks + "c"]; let tw = 420;
    if (m && !cut) { K.use(ks); const px = im < 0.85 ? 540 : 400, pw = 960 - px; dk3Add(S, dk3I(px, 0, pw, 540, ks, { r: 0, name: "hero", fy: m.role === "product" ? 0.62 : 0.5 })); R(S, px - 1, 0, im < 0.85 ? 150 : 270, 540, null, { grad: { ang: 0, stops: [[0, dk, 1], [0.35, dk, 0.82], [1, dk, 0]] } }); tw = im < 0.85 ? 470 : 430; }
    else if (cut) { K.use(ks); O(S, 556, 88, 364, v.fam === "W" ? "F8F3E9" : "FFFFFF"); inRing(S, cut, ks + "c", 738, 270, 364, "hero"); tw = 470; }
    else { const vl = values(K)[0]; const cx = 744, r = 142; dk3Add(S, dk3O(cx - r, 270 - r, r * 2, r * 2, Object.assign({ ln: { c: v.acL, w: 7 } }, KP))); dk3Add(S, dk3O(cx - r + 14, 284 - r, r * 2 - 28, r * 2 - 28, Object.assign({ ln: { c: v.darkLn, w: 1 } }, KP))); if (vl) { tx(K, S, cx - r + 26, 200, r * 2 - 52, 84, [{ r: [nm(vl.v, K, 72, "FFFFFF"), nm(vl.u ? " " + vl.u : "", K, 26, v.acL)], al: "ctr", lh: 1 }], { one: 1, va: "m" }); tx(K, S, cx - r + 40, 290, r * 2 - 80, 56, [{ t: vl.t, sz: 14, c: v.dim, al: "ctr", lh: 1.2 }]); } else Ic(S, cx - 50, 220, 100, (V85DK_CATS[(M.v85 || {}).cat] || {}).icon || "package", v.acL); tw = 500; }
    let y = 46; if (deck.media.logo) { const g = deck.media.logo, lh = 26, lw = Math.min(170, lh * (g.w / g.h || 3)); R(S, 56, y - 8, lw + 22, lh + 16, "FFFFFF", { r: 5 }); dk3Add(S, dk3I(67, y, lw, lh, "logo", { fit: "contain", ax: 0 })); }
    const eb = plain(K, M.hero.eyebrow) || M.co.name, head = M.hero.headline || (one ? one.name : M.co.name); y = deck.media.logo ? 104 : 56;
    tx(K, S, 56, y, tw - 20, 16, [{ t: eb, sz: 10.5, b: 1, c: v.acL, spc: CJK.test(K.lang) ? 1 : 1.8, caps: 1 }], { one: 1, min: 8.5 }); y += 28;
    let hs = plain(K, head).length > 60 ? 34 : plain(K, head).length > 34 ? 38 : 44; const hq = (z) => K.T(56, y, tw - 10, 188, [{ r: K.rich(nb(head), z, "FFFFFF", v.acL, { b: v.H.b, f: v.H.f }), lh: 1.1 }]); for (let j = 0; j < 5; j++) { const e = hq(hs); if (Math.abs(dk3TextHeight(e, K.lang, deck, (tw - 10) * DK3_SAFE) - dk3TextHeight(e, K.lang, deck, tw - 10)) < 4) break; hs -= 1.5; } /* 幅ぎりぎりの行は少し小さく（下に空きを作らない） */
    const hl = dk3Add(S, K.T(56, y, tw - 10, 188, [{ r: K.rich(nb(head), hs, "FFFFFF", v.acL, { b: v.H.b, f: v.H.f }), lh: 1.1 }], { name: "title" })); K.fit(hl, 0.55); hl.h = Math.ceil(hl.mh + 4); y += hl.h + 14;
    R(S, 56, y, 54, 2, v.acL); y += 16; const nmT = one && M.hero.headline && plain(K, head).indexOf(one.name) < 0 ? one.name : ""; const sub = plain(K, M.hero.sub);
    const st = [nmT ? { t: nmT, sz: 17, b: 1, c: "FFFFFF", lh: 1.18 } : null, sub ? { t: sub, sz: 13.5, c: v.dim, lh: 1.3, sb: nmT ? 5 : 0 } : null].filter(Boolean), by = 420, room = by - 22 - y; if (st.length && room > 22) tx(K, S, 56, y, tw - 30, Math.min(110, room), st);
    const kk = (z) => NF(z).toLowerCase().replace(/[\s.,;:!?·・、。–—-]+/g, ""), hk0 = kk(plain(K, head) + " " + nmT), bd = (M.hero.badges || []).map((b) => plain(K, b.t)).filter((z) => z && hk0.indexOf(kk(z)) < 0).slice(0, 3); const pills = []; let bx = 56, byy = by; bd.forEach((t) => { const w = Math.min(tw - 10, K.tw(t, 11.5, 0) + 28); if (bx + w > 56 + tw + (m && !cut ? 60 : 0)) { bx = 56; byy += 34; } if (byy > 460) return; const q0 = R(S, bx, byy, w, 28, null, { r: 14, ln: { c: v.acL, w: 0.9 } }), q1 = tx(K, S, bx + 10, byy, w - 20, 28, [{ t, sz: 11.5, c: "FFFFFF", al: "ctr" }], { va: "m", one: 1, min: 8.5 }); pills.push([q0, q1]); bx += w + 8; });
    tx(K, S, 56, 500, tw, 15, [{ t: M.co.name + "   |   " + monthY(K.lang), sz: 10.5, c: v.dim }], { one: 1, name: "foot", min: 8 });
    try { if (W.V101OUT && typeof W.V101OUT.coverDup === "function") W.V101OUT.coverDup(S); } catch (e) { /* 重なり外しは無くてよい */ } pills.forEach((q) => { if (q[1] && S.els.indexOf(q[1]) < 0) S.els = S.els.filter((e) => e !== q[0]); }); return S;
  };
  N.glance = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), vals = values(K); if (vals.length < 2) return factsGrid(K); K.v.usedVals = vals.map((x) => x.v + (x.u || ""));
    const S = dk3Slide("glance"); K.bgD(S); const nmP = (M.products.length === 1 && M.products[0]) ? M.products[0].name : M.co.name, y = K.head(S, { eb: L0("glanceEb"), t: L0("glance"), sub: (M.titles || {}).glance ? "" : nmP }); const n = vals.length;
    const st0 = v85dkGlanceList(K).filter((f) => !/^(package|clock|ship|wallet)$/.test(f.ic) && !vals.some((q) => { const a = NF(q.v + (q.u ? " " + q.u : "")).toLowerCase(), b = NF(f.v).toLowerCase(); return a.length > 1 && b.indexOf(a) === 0; })), strip = st0.length >= 2 ? st0.slice(0, 4) : [], sy = strip.length ? 426 : 484, d = Math.min(190, sy - y - 78);
    if (n >= 3 || !strip.length) { const w = 848 / n; vals.forEach((x, i) => { const cx = 56 + w * (i + 0.5), yy = y + 4; dk3Add(S, dk3O(cx - d / 2, yy, d, d, Object.assign({ ln: { c: v.fam === "W" ? v.acL : v.acL, w: 6 } }, KP))); dk3Add(S, dk3O(cx - d / 2 + 11, yy + 11, d - 22, d - 22, Object.assign({ ln: { c: v.darkLn, w: 1 } }, KP))); ringNum(K, S, x, cx, yy + d / 2, d); tx(K, S, cx - w / 2 + 8, yy + d + 8, w - 16, sy - (yy + d + 8) - 8, [h1(x.t, K, 17, "FFFFFF", { al: "ctr", lh: 1.15 })].concat(x.d ? [{ t: x.d, sz: 12.5, c: v.dim, al: "ctr", lh: 1.25, sb: 4 }] : []), { min: 10.5 }); }); }
    else { const w = 230; vals.forEach((x, i) => { const yy = y + 6 + i * ((sy - y) / n), hh = (sy - y) / n - 10; tx(K, S, 56, yy, w + 80, hh, [{ r: [nm(x.v, K, 76, "FFFFFF"), nm(x.u ? " " + x.u : "", K, 28, v.acL)], lh: 1 }], { va: "m", one: 1 }); tx(K, S, 56 + w + 100, yy, 848 - w - 100, hh, [h1(x.t, K, 24, "FFFFFF"), { t: x.d, sz: 15, c: v.dim, sb: 5 }], { va: "m" }); if (i) L(S, 56, yy - 6, 904, yy - 6, v.darkLn, 0.8); }); }
    if (strip.length) { L(S, 56, sy, 904, sy, v.darkLn, 0.8); const w = 848 / strip.length; strip.forEach((f, i) => { Ic(S, 56 + i * w, sy + 16, 24, f.ic, v.acL); tx(K, S, 56 + i * w + 34, sy + 10, w - 48, 50, [nm(f.v, K, 16.5, "FFFFFF", { lh: 1.1 }), { t: f.k, sz: 12, c: v.dim, sb: 2 }], { min: 10 }); }); }
    K.foot(S); return S;
  };
  function ringNum(K, S, x, cx, cy, d) { const v = K.v, w = d - 36, W1 = K.tw(x.v, 58, 0), W2 = x.u ? K.tw(" " + x.u, 21, 0) : 0; if (W1 + W2 <= w) return tx(K, S, cx - w / 2, cy - d * 0.3, w, d * 0.6, [{ r: [nm(x.v, K, 58, "FFFFFF"), nm(x.u ? " " + x.u : "", K, 21, v.acL)], al: "ctr", lh: 1 }], { va: "m", one: 1 }); tx(K, S, cx - w / 2, cy - (x.u ? 40 : 30), w, 54, [nm(x.v, K, 54, "FFFFFF", { al: "ctr", lh: 1 })], { va: "m", one: 1 }); if (x.u) tx(K, S, cx - w / 2 + 14, cy + 16, w - 28, 26, [nm(x.u, K, 17, v.acL, { al: "ctr" })], { va: "m", one: 1, min: 10 }); return null; }
  /* 価値の数字が1つも無い時：事実の升 */
  function factsGrid(K) {
    const v = K.v, L0 = (k) => dk3Lb(K.lang, k), al = v85dkGlanceList(K), nt = al.filter((f) => !/^(package|clock|ship|wallet)$/.test(f.ic)), it = (nt.length >= 3 ? nt : nt.concat(al.filter((f) => nt.indexOf(f) < 0))).slice(0, 6); if (it.length < 3) return null; /* 商品の事実が3つに足りない時だけ、取引条件を足す（このページを無くさない） */ const M = K.M, S = dk3Slide("glance"); K.bgD(S); const y = K.head(S, { eb: L0("glanceEb"), t: L0("glance"), sub: M.products.length === 1 ? M.products[0].name : M.co.name });
    const c = it.length === 4 ? 2 : 3, r = Math.ceil(it.length / c), w = 848 / c, h = (484 - y) / r; it.forEach((f, i) => { const x = 56 + (i % c) * w, yy = y + Math.floor(i / c) * h; L(S, x, yy, x + w - 24, yy, v.acL, 1.2); Ic(S, x, yy + 18, 24, f.ic, v.acL); tx(K, S, x + 34, yy + 20, w - 60, 20, [{ t: f.k, sz: 13, b: 1, c: v.dim }], { one: 1 }); tx(K, S, x, yy + 50, w - 26, h - 62, [nm(f.v, K, 30, "FFFFFF", { lh: 1.12 })], { va: "t", min: 13 }); });
    K.foot(S); return S;
  }
  N.why = (K) => {
    const { M } = K, L0 = (k) => dk3Lb(K.lang, k), W0 = M.v85 && M.v85.plan; if (!W0 || (W0.items || []).length < 2) return null; const S = dk3Slide("why"); K.bg(S); const cty = country(K), y = K.head(S, { eb: L0("whyEb") + (cty ? " · " + cty : ""), t: W0.title || L0("why") }), it = W0.items.slice(0, 3);
    const ph = K.take(["scene", "material", "people"]) || (((M.photos || {}).prod || []).concat((M.photos || {}).scene || []).length >= 2 ? K.take(["product", "scene"], 2) : null);
    if (ph) { const im = K.deck.media[ph], wd = im.w / im.h > 1.35 ? 330 : 270; K.pic(S, ph, 904 - wd, y, wd, 484 - y); rowsFill(K, S, it, 56, y - 4, 848 - wd - 28, 490 - y, { num: 1 }); } else stack(K, S, it, 56, y, 848, 484 - y, { num: 1 });
    K.foot(S, { src: L0("src") + ": " + L0("srcReg") }); return S;
  };
  N.product = (K, p, idx) => {
    const { M, deck } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), S = dk3Slide("product"), many = M.products.length > 1; K.bg(S); const ph = p.ph && deck.media[p.ph] ? p.ph : null, right = idx % 2 === 1, many5 = norm(K, p.feats).length > 4, pw = many5 ? 268 : 384;
    const x = ph ? (right ? 56 : 56 + pw + 32) : 56, w = ph ? 848 - pw - 32 : 848; if (ph) { const m = deck.media[ph]; K.pic(S, ph, right ? 960 - pw : 0, 0, pw + (right ? 0 : 24), 540, { r: 0, pf: v.panel2, fy: m.role === "product" ? 0.6 : 0.5 }); }
    const tw = w - 44; let y = 36; tx(K, S, x, y, tw, 16, [{ t: many ? L0("product") + " " + String(idx + 1).padStart(2, "0") : L0("product"), sz: 10.5, b: 1, c: v.ac, spc: 1.8, caps: 1 }], { one: 1, min: 8.5 }); K.seal(S);
    const t = dk3Add(S, K.T(x, 54, tw, 84, [h1(p.name, K, 28, v.ttl)], { name: "title" })); dk3Balance(t, K.lang, deck); K.fit(t, 0.5); t.h = Math.ceil(t.mh + 4); y = 54 + t.h + 4; const g = plain(K, p.tag) || plain(K, p.desc); if (g) { const e = tx(K, S, x, y, w, 58, [{ t: g, sz: 15, c: v.sub, lh: 1.3 }]); if (e) { e.h = Math.ceil(e.mh + 2); y += e.h + 6; } }
    const ch = (p.chips || []).map((c) => plain(K, c)).filter(Boolean).filter((c, i, a) => !a.some((d, j) => j !== i && d.toLowerCase().indexOf(c.toLowerCase()) >= 0 && (d.length > c.length || j < i))).slice(0, 4), by = ch.length ? 452 : 486; const ft = (p.feats || []).slice(0, 6); y = Math.max(y + 8, 124);
    if (ft.length) { if (ph && many5) duo(K, S, norm(K, ft), x, y, w, by - y - 6); else if (ph || ft.length < 3) rowsFill(K, S, ft, x, y, w, by - y - 6, { lead: 58, max: 118 }); else { const a = ft.slice(0, 3), b = ft.slice(3); if (b.length >= 2) { cells(K, S, ft, x, y, w, by - y - 8, ft.length > 4 ? 3 : 2); } else stack(K, S, a, x, y, w, by - y - 8, {}); } }
    let cx = x; ch.forEach((c) => { const cw = K.tw(c, 12, 1) + 24; if (cx + cw > x + w) return; R(S, cx, 458, cw, 26, v.panel2, { r: 13 }); tx(K, S, cx + 6, 458, cw - 12, 26, [{ t: c, sz: 12, b: 1, c: v.ttl, al: "ctr" }], { va: "m", one: 1 }); cx += cw + 8; });
    K.foot(S, ph ? (right ? { x: 56, x1: 56 + w } : { x }) : {}); return idx === 0 ? [S].concat(figures(K)) : S;
  };
  N.productNoPh = (K, p, idx) => N.product(K, Object.assign({}, p, { ph: null }), idx);
  N.about = (K) => {
    const { M, deck } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), S = dk3Slide("about"); K.bg(S); const y = K.head(S, { eb: L0("aboutEb"), t: M.about.title || L0("about"), sub: M.about.lead }), rows = M.co.facts.slice(0, 7).map((r) => [r.k, r.v]), q = M.story && M.story.quote && S0(M.story.quote.t) ? M.story.quote : null;
    const ph = K.take(["building", "people", "material", "scene"], 1, 2) || K.take(["building", "scene"], 2, 2); K.v.abDone = 1; const pref = M.co.pref; const pw = 392; let x = 56;
    const map = (mx, my, mw, dk) => { const mm = dk3Map(mx, my, mw, dk ? v.darkLn : v.panel2, {}); if (!mm) return; dk3Add(S, mm); const [px, py] = dk3JpXY(pref[2], pref[3]), s = mw / DK3_JPM.w; O(S, mx + px * s - 9, my + py * s - 9, 18, dk ? v.acL : v.ac, { a: 0.3 }); O(S, mx + px * s - 5, my + py * s - 5, 10, dk ? v.acL : v.ac, { ln: { c: "FFFFFF", w: 1.2 } }); };
    if (ph) { K.pic(S, ph, 56, y, pw, 484 - y); if (pref && typeof DK3_JP !== "undefined" && 484 - y > 260) { const cw = 122, chh = 158; R(S, 56 + pw - cw, 484 - chh, cw, chh, v.dark, { r: 6 }); map(56 + pw - cw + 22, 484 - chh + 10, 78, 1); tx(K, S, 56 + pw - cw + 4, 484 - 34, cw - 8, 28, [{ t: M.co.city || pref[1], sz: 12, b: 1, c: "FFFFFF", al: "ctr" }], { va: "m", one: 1 }); } x = 56 + pw + 30; }
    else if (pref && typeof DK3_JP !== "undefined") { const hh = 484 - y; R(S, 56, y, 320, hh, v.dark, { r: 8 }); const mw = Math.min(230, (hh - 60) * DK3_JPM.w / DK3_JPM.h); map(56 + (320 - mw) / 2, y + 16, mw, 1); tx(K, S, 66, y + hh - 38, 300, 28, [{ t: (M.co.city || pref[1]) + ", Japan", sz: 15, b: 1, c: "FFFFFF", al: "ctr" }], { va: "m", one: 1 }); x = 56 + 350; }
    const w = 904 - x; let yy = y; if (q) { const mk = (s) => [h1("“" + plain(K, q.t).replace(/^[“"「]|[”"」]$/g, "") + "”", K, s, v.ttl, { lh: 1.24, i: v.H.f === "Georgia" ? 1 : 0 })]; const s = best(K, [0], w, 112, [22, 20, 18, 16, 14.5, 13], (_, z) => mk(z)), s1 = (() => { let z = s; for (let j = 0; j < 6; j++) { const e = K.T(0, 0, w, 999, mk(z)); if (hOf(K, mk(z), w) - dk3TextHeight(e, K.lang, deck, w) < 4) return z; z -= 0.5; } return s; })(), hq = Math.ceil(hOf(K, mk(s1), w)) + 4; tx(K, S, x, y, w, hq, mk(s1)); tx(K, S, x, y + hq + 4, w, 18, [{ t: [q.by, q.role].map((z) => plain(K, z)).filter(Boolean).join(", "), sz: 12, c: v.sub }], { one: 1 }); yy = y + hq + 34; }
    if (rows.length) kvTable(K, S, rows, x, yy, w, 484 - yy, { kw: 132, max: rows.length <= 4 ? 74 : 56 }); K.foot(S); return S;
  };
  N.history = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), it = (M.history.items || []).slice(0, 7); if (it.length < 3) return null; const S = dk3Slide("history"); K.bg(S); const st = M.story && S0(M.story.statement) ? M.story : null, y = K.head(S, { eb: L0("histEb"), t: M.history.title || L0("hist"), sub: M.history.sub }), n = it.length;
    const ph = K.take(["material", "scene", "people", "building"]); let ty = y + 14;
    const pil = st ? (st.pillars || []).filter((p) => S0(p.t)).slice(0, 3) : []; const cw = 848 / n, big = n <= 4 ? 32 : 24, mk = (h, s) => [{ t: plain(K, h.t), sz: s, c: v.ink, lh: 1.3 }], s = best(K, it, cw - 18, 96, [19, 18, 17, 16, 15, 14, 13, 12, 11], mk), need = big + 48 + Math.max.apply(null, it.map((q) => hOf(K, mk(q, s), cw - 18))); const bh = st || ph ? Math.min(280, 484 - y - 28 - need) : 0;
    if (bh) { const pw = ph ? (st ? 300 : 848) : 0; if (ph) K.pic(S, ph, 904 - pw, y, pw, bh); if (st) { const w = 848 - (pw ? pw : 0); R(S, 56, y, w, bh, v.dark, { r: ph ? 0 : 6 }); K.v.missionDone = 1; const sw = pil.length ? w * 0.5 : w - 60; tx(K, S, 82, y + 14, sw - (pil.length ? 26 : 0), bh - 28, [h1(plain(K, st.statement), K, pil.length ? 26 : 34, "FFFFFF", { lh: 1.22 })], { va: "m" }); pil.forEach((p, i) => { const hh = (bh - 24) / pil.length; tx(K, S, 56 + w * 0.54 + 24, y + 12 + i * hh, w * 0.46 - 44, hh - 4, [{ t: p.t, sz: 13, b: 1, c: v.acL, lh: 1.15 }, { t: p.d || "", sz: 11.5, c: v.dim, lh: 1.2, sb: 1 }], { va: "m" }); Ic(S, 56 + w * 0.54 - 2, y + 12 + i * hh + hh / 2 - 9, 16, p.ic, v.acL); }); } ty = y + bh + 26; }
    const ly = ty + big + 22; L(S, 56, ly, 904, ly, v.ac, 1.6);
    it.forEach((h, i) => { const x = 56 + i * cw; tx(K, S, x, ty, cw - 10, big + 8, [nm(String(h.y), K, big, i === n - 1 ? v.ac : v.ttl, { lh: 1.05 })], { one: 1 }); O(S, x, ly - 13, 26, i === n - 1 ? v.ac : v.dark); Ic(S, x + 6, ly - 7, 14, h.ic || "milestone", v.fam === "D" && i === n - 1 ? v.bg0 : "FFFFFF"); tx(K, S, x, ly + 20, cw - 18, 484 - ly - 18, mk(h, s)); });
    K.foot(S); return S;
  };
  N.mission = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), m = M.story; if (!m || !(S0(m.statement) || m.quote) || K.v.missionDone) return null; const S = dk3Slide("mission"); K.bgD(S); const ph = K.take(["building", "people", "material", "scene"], 1); if (ph) { dk3Add(S, dk3I(560, 0, 400, 540, ph, { r: 0 })); K.use(ph); R(S, 559, 0, 160, 540, null, { grad: { ang: 0, stops: [[0, v.bg0, 1], [1, v.bg0, 0]] } }); }
    const w = ph ? 480 : 780, y = K.head(S, { eb: L0("missionEb"), t: m.title || L0("mission"), w, seal: !ph }); const pil = (m.pillars || []).filter((p) => S0(p.t)).slice(0, 4), q = m.quote && S0(m.quote.t) ? m.quote : null, h = 484 - y; const sh = pil.length || q ? h * 0.42 : h;
    if (!ph) Ic(S, 846, 37, 24, "quote", v.acL); if (S0(m.statement)) tx(K, S, 56, y, w, sh - 10, [h1(plain(K, m.statement), K, pil.length || q ? 28 : 40, "FFFFFF", { lh: 1.22 })], { va: "m" }); const y2 = S0(m.statement) ? y + sh : y, h2 = 484 - y2; if (pil.length) rowsFill(K, S, pil, 56, y2, w, h2, {}); else if (q) { L(S, 56, y2, 56 + w, y2, v.darkLn, 0.8); tx(K, S, 56, y2 + 12, w, h2 - 16, [h1("“" + plain(K, q.t) + "”", K, 21, v.acL, { lh: 1.3, i: v.H.f === "Georgia" ? 1 : 0 }), { t: [q.by, q.role].filter(Boolean).join(", "), sz: 13, c: v.dim, sb: 8 }], { va: "m" }); }
    K.foot(S, ph ? { x1: 56 + w } : {}); return S;
  };
  const unitBack = (s) => { if (!s || S0(s.u)) return s; const m = String(s.l || "").match(/(^|\s)(°C|℃|%|mm|μm|kg)(?=\s|$)/); return m ? Object.assign({}, s, { u: m[2], l: String(s.l).replace(m[0], " ").replace(/\s{2,}/g, " ").trim() }) : s; };
  N.stats = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), all = (M.stats.items || []).slice(0, 4).map(unitBack); if (all.length < 3) return null; const used = K.v.usedVals || []; if (all.filter((s) => used.indexOf(String(s.v).replace(/\s+/g, "") + (s.u || "")) < 0).length < 2) return null;
    const S = dk3Slide("stats"); K.bgD(S); const y = K.head(S, { eb: L0("statsEb"), t: M.stats.title || L0("stats"), sub: M.stats.sub }), ph = K.take(["scene", "building", "material", "people"]), w = ph ? 540 : 848, h = 484 - y, rh = h / all.length; if (ph) K.pic(S, ph, 56 + w + 28, y, 848 - w - 28, h);
    all.forEach((s, i) => { const yy = y + i * rh; if (i) L(S, 56, yy, 56 + w, yy, v.darkLn, 0.8); const nw = w * 0.5; tx(K, S, 56, yy, nw, rh, [{ r: [nm(String(s.v || ""), K, Math.min(58, rh * 0.6), v.acL), nm(s.u ? " " + s.u : "", K, 21, v.acL)], lh: 1.02 }], { va: "m", one: 1 }); if (!ph) Ic(S, 56 + nw + 14, yy + rh / 2 - 14, 28, s.ic || "chart-column-increasing", v.acL); tx(K, S, 56 + nw + (ph ? 14 : 58), yy + 4, w - nw - (ph ? 14 : 58), rh - 8, [h1(s.l || "", K, 19, "FFFFFF"), { t: s.d || "", sz: 13, c: v.dim, lh: 1.25, sb: 3 }], { va: "m" }); });
    K.foot(S, { src: S0(M.stats.note) || (L0("src") + ": " + L0("srcReg")) }); return S;
  };
  /* 工程：丸と線の流れ＋写真の帯。並列の特長は段 */
  N.tech = (K) => {
    const tc = K.M.tech, v = K.v, L0 = (k) => dk3Lb(K.lang, k), it = ((tc || {}).steps || []).slice(0, 5), n = it.length; if (!tc || n < (tc.kind === "layers" ? 2 : 3)) return null; const S = dk3Slide("tech"); K.bg(S); const y = K.head(S, { eb: tc.eb || L0("techEb"), t: tc.title || L0("tech"), sub: tc.sub }), ph = K.take(["material", "scene", "building", "people"]), h = 484 - y;
    if (tc.kind === "points" || tc.kind === "layers") { if (ph) { K.pic(S, ph, 56, y, 300, h); rowsFill(K, S, it, 384, y - 4, 520, h + 4, {}); } else if (n <= 3) stack(K, S, it, 56, y, 848, h, {}); else cells(K, S, it, 56, y, 848, h, 2); K.foot(S); return S; }
    if (!ph) { const g = 14, w = (848 - g * (n - 1)) / n, d = Math.min(104, w * 0.5), mk0 = (t, s) => [h1(t.t, K, s, v.ttl, { al: "ctr" }), { t: plain(K, t.d), sz: cl(s * 0.72, 12, 18), c: v.ink, al: "ctr", lh: 1.3, sb: 8 }], s0 = best(K, it, w - 28, h - d - 80, [27, 25, 23, 21, 19, 17, 15, 13], mk0), mh = Math.max.apply(null, it.map((t) => hOf(K, mk0(t, s0), w - 28))), top = y + Math.max(24, (h - d - 26 - mh) / 2); it.forEach((t, i) => { const x = 56 + i * (w + g); R(S, x, y, w, h, v.panel, { r: 6, ln: { c: v.line, w: 0.8 } }); R(S, x, y, w, 4, v.ac); }); L(S, 56 + w / 2, top + d / 2, 904 - w / 2, top + d / 2, v.ac, 1.6); it.forEach((t, i) => { const x = 56 + i * (w + g), cx = x + w / 2, last = i === n - 1; O(S, cx - d / 2, top, d, last ? v.dark : v.panel2, { ln: { c: last ? v.dark : v.ac, w: 1.6 } }); Ic(S, cx - d * 0.24, top + d * 0.26, d * 0.48, t.ic, last ? "FFFFFF" : v.ttl); R(S, cx + d * 0.28, top - 2, 26, 26, v.seal, { r: 13 }); tx(K, S, cx + d * 0.28, top - 2, 26, 26, [{ t: String(i + 1), sz: 13, b: 1, c: v.fam === "D" ? v.bg0 : "FFFFFF", al: "ctr" }], { va: "m", one: 1 }); tx(K, S, x + 14, top + d + 22, w - 28, y + h - (top + d + 22) - 8, mk0(t, s0)); }); K.foot(S); return S; }
    const cw = 848 / n, d = ph ? 76 : 104, fy = y + (ph ? 2 : 24), mk = (t, s) => [h1(t.t, K, s, v.ttl, { al: "ctr" }), { t: plain(K, t.d), sz: cl(s * 0.76, 12, 16), c: v.ink, al: "ctr", lh: 1.28, sb: 5 }], th = ph ? 112 : h - d - 50, s = best(K, it, cw - 20, th, ph ? [18, 17, 16, 15, 14, 13, 12] : [23, 21, 19, 17, 15, 13], mk); L(S, 56 + cw / 2, fy + d / 2, 904 - cw / 2, fy + d / 2, v.ac, 1.6);
    it.forEach((t, i) => { const cx = 56 + cw * (i + 0.5), last = i === n - 1; O(S, cx - d / 2, fy, d, last ? v.dark : v.panel, { ln: { c: last ? v.dark : v.ac, w: 1.6 } }); Ic(S, cx - d * 0.24, fy + d * 0.26, d * 0.48, t.ic, last ? "FFFFFF" : v.ttl); R(S, cx + d * 0.26, fy - 2, 24, 24, v.seal, { r: 12 }); tx(K, S, cx + d * 0.26, fy - 2, 24, 24, [{ t: String(i + 1), sz: 12, b: 1, c: v.fam === "D" ? v.bg0 : "FFFFFF", al: "ctr" }], { va: "m", one: 1 }); tx(K, S, cx - cw / 2 + 10, fy + d + 12, cw - 20, th, mk(t, s)); });
    if (ph) K.pic(S, ph, 56, fy + d + th + 20, 848, 484 - (fy + d + th + 20)); K.foot(S); return S;
  };
  N.techLayers = N.techSteps = N.tech;
  N.usage = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), u = M.usage; if (!u || (u.steps || []).length < 2) return null; const S = dk3Slide("usage"); K.bg(S); const y = K.head(S, { eb: u.kind === "uses" ? L0("usesEb") : L0("usageEb"), t: u.title || L0("usage") }), it = u.steps.slice(0, 5).map((s) => ({ ic: s.ic, t: s.t, d: "" })), h = 484 - y;
    let tp = null, ti = -1; it.forEach((s, i) => { if (!tp) { const q = temps(s.t); if (q && q[0] > -30 && q[1] <= 100) { tp = q; ti = i; } } }); const ph = tp ? null : K.take(["scene", "people", "product", "material"]) || K.take(["product", "scene", "material"], 2);
    if (tp) { thermo(K, S, 56, y, 240, h, tp[0], tp[1], "", BLW.test(NF(it[ti].t))); rowsFill(K, S, it, 326, y - 4, 578, h + 4, { num: u.kind !== "uses" }); }
    else if (ph) { K.pic(S, ph, 56, y, 330, h); rowsFill(K, S, it, 414, y - 4, 490, h + 4, { num: u.kind !== "uses" }); } else stack(K, S, it, 56, y, 848, h, { num: u.kind !== "uses" });
    K.foot(S); return S;
  };
  N.quality = (K) => {
    const { M } = K, L0 = (k) => dk3Lb(K.lang, k), q = M.quality, it = ((q && q.items) || []).slice(0, 6).map((c) => ({ ic: c.ic, t: c.t, d: [plain(K, c.d), c.cite ? "— " + c.cite : ""].filter(Boolean).join(" ") })); if (it.length < 2) return null; const S = dk3Slide("quality"); K.bg(S); const y = K.head(S, { eb: L0("qualityEb"), t: q.title || L0("quality"), sub: q.sub }), h = 484 - y, ph = K.take(["building", "material", "people", "scene"]) || (it.length <= 3 ? K.take(["building", "material", "product"], 2) : null);
    if (ph && it.length <= 4) { const pw = it.length <= 2 ? 420 : 300; K.pic(S, ph, 904 - pw, y, pw, h); rowsFill(K, S, it, 56, y - 4, 848 - pw - 28, h + 4, { max: 200 }); } else if (it.length <= 3) stack(K, S, it, 56, y, 848, h, {}); else cells(K, S, it, 56, y, 848, h, 2);
    K.foot(S); return S;
  };
  N.diff = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), d = M.diff, rows = ((d && d.rows) || []).slice(0, 7); if (rows.length < (K.V127two ? 2 : 2)) return null; const S = dk3Slide("diff"); K.bg(S); const y = K.head(S, { eb: L0("diffEb"), t: d.title || L0("diff"), sub: d.sub }), h = 484 - y, hh = 34, rh = Math.min(118, (h - hh) / rows.length), y1 = y + hh, X2 = 600;
    R(S, X2, y - 6, 304, hh + rh * rows.length + 12, v.dark, { r: 6 }); tx(K, S, 300, y, 288, hh - 4, [{ t: d.typ || L0("typical"), sz: 13, b: 1, c: v.sub, al: "ctr" }], { va: "m", one: 1 }); Ic(S, X2 + 16, y + 5, 20, "circle-check", v.acL); tx(K, S, X2 + 40, y, 252, hh - 4, [{ t: d.ours || L0("ours"), sz: 13, b: 1, c: v.acL, al: "ctr" }], { va: "m", one: 1 });
    const a = best(K, rows, 228, rh - 12, [19, 18, 17, 16, 15, 14, 13, 12], (r, s) => [h1(r.f, K, s, v.ttl)]), b = best(K, rows, 276, rh - 12, [18, 17, 16, 15, 14, 13, 12, 11], (r, s) => [{ t: r.typ, sz: s, lh: 1.2 }]), c = best(K, rows, 272, rh - 12, [24, 22, 20, 18, 17, 16, 15, 14, 13, 12], (r, s) => [h1(r.ours, K, s, "FFFFFF")]);
    rows.forEach((r, i) => { const yy = y1 + i * rh; if (i) { L(S, 56, yy, X2, yy, v.line, 0.8); L(S, X2 + 16, yy, 888, yy, v.darkLn, 0.8); } tx(K, S, 56, yy + 4, 232, rh - 8, [h1(r.f, K, a, v.ttl)], { va: "m" }); tx(K, S, 304, yy + 4, 284, rh - 8, [{ t: r.typ, sz: b, c: v.sub, al: "ctr", lh: 1.2 }], { va: "m" }); tx(K, S, X2 + 16, yy + 4, 272, rh - 8, [h1(r.ours, K, c, "FFFFFF", { al: "ctr" })], { va: "m" }); });
    K.foot(S, { src: S0(d.note) || "" }); return S;
  };
  N.targets = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), tg = M.targets, it = ((tg && tg.items) || []).slice(0, 3); if (it.length < 2) return null; const S = dk3Slide("targets"); K.bg(S); const y = K.head(S, { eb: L0("targetsEb"), t: tg.title || L0("targets"), sub: tg.sub }), n = it.length, g = 16, w = (848 - g * (n - 1)) / n, h = 484 - y;
    const secs = [["need", L0("need")], ["benefit", L0("benefit")], ["ch", L0("channels")]].filter((s) => it.some((p) => S0(p[s[0]]) && plain(K, p[s[0]]).toLowerCase() !== plain(K, p.name).toLowerCase())), full = secs.filter((q) => it.every((p) => S0(p[q[0]]))), use = full.length >= 2 ? full : secs, top = 92;
    const s = best(K, [].concat.apply([], use.map((q) => it.map((p) => p[q[0]] || ""))), w - 36, (h - top - 10) / Math.max(1, use.length) - 32, [22, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11], (t, z) => [{ t: plain(K, t), sz: z, lh: 1.26 }]);
    it.forEach((p, i) => { const x = 56 + i * (w + g); R(S, x, y, w, h, v.panel, { r: 6, ln: { c: v.line, w: 0.8 } }); R(S, x, y, w, top - 14, v.dark, { r: 6 }); Ic(S, x + 18, y + (top - 14) / 2 - 15, 30, p.ic, v.acL); tx(K, S, x + 62, y + 4, w - 76, top - 22, [h1(p.name, K, 19, "FFFFFF")], { va: "m" }); const my = use.filter((q) => S0(p[q[0]])), sh = (h - top - 10) / Math.max(1, my.length); my.forEach((q, j) => { const yy = y + top + j * sh; if (j) L(S, x + 18, yy - 2, x + w - 18, yy - 2, v.line, 0.8); tx(K, S, x + 18, yy + 4, w - 36, 16, [{ t: q[1], sz: 11, b: 1, c: v.ac }], { one: 1 }); tx(K, S, x + 18, yy + 22, w - 36, sh - 30, [{ t: plain(K, p[q[0]]), sz: s, c: v.ink, lh: 1.26 }]); }); });
    K.foot(S, { src: S0(tg.note) || "" }); return S;
  };
  N.lineup = (K) => {
    const { M, deck } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), it = (M.lineup.items || []).filter((x) => x.ph && deck.media[x.ph]).slice(0, 6); if (it.length < 2) return null; const S = dk3Slide("lineup"); K.bg(S); const y = K.head(S, { eb: L0("lineupEb"), t: M.lineup.title || L0("lineup"), sub: M.lineup.sub }), n = it.length, c = n <= 4 ? n : 3, r = Math.ceil(n / c), g = 16, w = (848 - g * (c - 1)) / c, h = (484 - y - g * (r - 1)) / r;
    it.forEach((p, i) => { const x = 56 + (i % c) * (w + g), yy = y + Math.floor(i / c) * (h + g), th = r > 1 ? 54 : 78; K.pic(S, p.ph, x, yy, w, h - th); tx(K, S, x, yy + h - th + 8, w, th - 10, [h1(p.name, K, r > 1 ? 15 : 18, v.ttl), { t: p.d || "", sz: 12, c: v.sub, sb: 2 }]); }); K.foot(S); return S;
  };
  N.ingr = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), g = M.ingr; if (!g || !((g.groups || []).length || g.hero)) return null; const S = dk3Slide("ingr"); K.bg(S); const y = K.head(S, { eb: L0("ingrEb"), t: g.title || L0("ingr"), sub: g.sub }), h = 484 - y; let x = 56, w = 848;
    if (g.hero) { const hw = 280; R(S, 56, y, hw, h, v.dark, { r: 8 }); tx(K, S, 76, y + 18, hw - 40, 16, [{ t: L0("keyIngr"), sz: 11, b: 1, c: v.acL }], { one: 1 }); let yy = y + 42; if (S0(g.hero.v)) { tx(K, S, 76, yy, hw - 40, 70, [{ r: [nm(g.hero.v, K, 60, "FFFFFF"), nm(g.hero.u ? " " + g.hero.u : "", K, 24, v.acL)], lh: 1 }], { one: 1 }); yy += 78; } tx(K, S, 76, yy, hw - 40, y + h - yy - 16, [h1(g.hero.name || "", K, S0(g.hero.v) ? 20 : 26, "FFFFFF"), { t: g.hero.d || "", sz: 14, c: v.dim, lh: 1.34, sb: 8 }], { va: S0(g.hero.v) ? "t" : "m" }); x = 56 + hw + 26; w = 848 - hw - 26; }
    const gs = (g.groups || []).slice(0, 3), fr = (g.free || []).slice(0, 5), fh = fr.length ? 46 : 0, flh = (g.fullList || []).length ? 40 : 0, gh = (h - fh - flh) / Math.max(1, gs.length); const s = best(K, gs, w - 58, gh - 18, [17, 16, 15, 14, 13, 12, 11], (q, z) => [h1(q.name, K, z + 3, v.ttl), { t: (q.items || []).join("  ·  "), sz: z, lh: 1.32, sb: 4 }]);
    gs.forEach((q, i) => { const yy = y + i * gh; if (i) L(S, x, yy, x + w, yy, v.line, 0.8); K.disc(S, x, yy + (gh - 42) / 2, 42, q.ic || "leaf"); tx(K, S, x + 58, yy + 6, w - 58, gh - 12, [h1(q.name, K, s + 3, v.ttl), { t: (q.items || []).join("  ·  "), sz: s, c: v.ink, lh: 1.32, sb: 4 }], { va: "m" }); K.ingDrawn = (K.ingDrawn || 0) + (q.items || []).length; });
    if (flh) tx(K, S, x, 484 - fh - flh + 4, w, flh - 6, [{ r: [{ t: L0("fullIngr") + ": ", sz: 11, b: 1, c: v.sub }, { t: g.fullList.join(", "), sz: 11, c: v.sub }], lh: 1.2 }], { min: 9 });
    if (fr.length) { L(S, x, 484 - fh + 4, x + w, 484 - fh + 4, v.line, 0.8); tx(K, S, x, 484 - fh + 12, 90, 28, [{ t: L0("free"), sz: 12, b: 1, c: v.ac }], { va: "m", one: 1, min: 9 }); const fw = (w - 96) / fr.length; fr.forEach((t, i) => { Ic(S, x + 96 + i * fw, 484 - fh + 17, 18, "circle-check", v.ac); tx(K, S, x + 96 + i * fw + 23, 484 - fh + 12, fw - 26, 28, [{ t, sz: 13, b: 1, c: v.ink, lh: 1.05 }], { va: "m", min: 9 }); }); }
    K.foot(S, { src: S0(g.note) || "" }); return S;
  };
  function inciFn(K, rows) { const d = tr(K, "comp") || {}, r0 = raw(K, "comp") || {}, cs = (r0.cols || []).map(NF), j = cs.findIndex((c, i) => i && /配合目的|目的|機能|働き|function|purpose/i.test(c)); if (j < 0) return null; const key = (s) => NF(s).toLowerCase().replace(/[^a-z0-9]/g, ""), mp = {}; (r0.rows || []).forEach((r, i) => { const t = (d.rows || [])[i] || r; if (S0(t[j]) && !(K.lang !== "ja" && dk3JPfor(K.lang, t[j]))) r.concat(t).forEach((c) => { const k = key(c); if (k.length > 3) mp[k] = t[j]; }); }); const m = (r) => mp[key(r[0])] || ""; return rows.filter((r) => m(r)).length >= Math.max(2, rows.length * 0.5) ? { h: (d.cols || [])[j] || r0.cols[j], m } : null; }
  N.specs1 = (K, sp) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k); if (!sp || !(sp.rows || []).length) return null; const S = dk3Slide("specs"); K.bg(S); const y = K.head(S, { eb: sp.eb || L0("spec"), t: sp.title || L0("spec"), sub: [sp.sub, sp.pg].filter(Boolean).join("   ·   ") }); const rows = sp.rows, ph = sp.idx > 0 ? (sp.ph && (K.used[sp.ph] || 0) < 2 ? sp.ph : null) : K.take(["product", "material", "scene"], 2); K.shown.comp += rows.length; if (!ph) Ic(S, 846, 37, 24, "clipboard-list", v.ac);
    let x = 56, w = 848; if (ph) { K.pic(S, ph, 56, y, 250, 484 - y); x = 336; w = 568; } let yy = y; if (sp.hdr && (sp.hdr[1] || sp.hdr[0])) { tx(K, S, x, y - 2, w * 0.32, 20, [{ t: sp.hdr[0] || "", sz: 11, b: 1, c: v.mut }], { one: 1, min: 9 }); tx(K, S, x + w * 0.34, y - 2, w * 0.66, 20, [{ t: sp.hdr[1] || "", sz: 11, b: 1, c: v.mut }], { one: 1, min: 9 }); L(S, x, y + 20, x + w, y + 20, v.ttl, 1.4); yy = y + 21; }
    const fn = sp.idx === 0 && sp.hdr && /INCI/i.test(sp.hdr[0] || "") ? inciFn(K, rows) : null;
    if (fn) { const c = [0.36, 0.30, 0.34], n = rows.length, rh = Math.min(56, (484 - yy) / n), q = [sp.hdr[0], fn.h, sp.hdr[1]]; S.els = S.els.filter((e) => !(e.k === "text" && e.y === y - 2)); [0, 1, 2].forEach((j) => tx(K, S, x + w * (j ? c[0] + (j > 1 ? c[1] : 0) : 0), y - 2, w * c[j] - 10, 20, [{ t: q[j] || "", sz: 11, b: 1, c: v.mut }], { one: 1, min: 8.5 })); const z = [0, 1, 2].map((j) => best(K, rows, w * c[j] - 12, rh - 5, [15, 14, 13, 12, 11, 10], (r, k) => [{ t: j === 0 ? r[0] : j === 1 ? fn.m(r) : r[1], sz: k, b: j ? 0 : 1, lh: 1.14 }])); rows.forEach((r, i) => { const ry = yy + i * rh; tx(K, S, x, ry, w * c[0] - 12, rh, [{ t: r[0], sz: z[0], b: 1, c: v.ac, lh: 1.14 }], { va: "m", min: 9.5 }); tx(K, S, x + w * c[0], ry, w * c[1] - 12, rh, [{ t: fn.m(r), sz: Math.min(z[1], z[2] + 1), c: v.ink, lh: 1.14 }], { va: "m", min: 9.5 }); tx(K, S, x + w * (c[0] + c[1]), ry, w * c[2] - 4, rh, [{ t: r[1], sz: Math.min(z[1], z[2]), c: v.sub, lh: 1.14 }], { va: "m", min: 9.5 }); L(S, x, ry + rh, x + w, ry + rh, v.line, 0.8); }); }
    else kvTable(K, S, rows, x, yy, w, 484 - yy, { kw: w * 0.34, max: rows.length <= 5 ? 92 : 64 }); void M; K.foot(S, { src: S0(sp.note) || "" }); return S;
  };
  N.specsPair = (K, a, b) => {
    const v = K.v, L0 = (k) => dk3Lb(K.lang, k), S = dk3Slide("specs"); K.bg(S); Ic(S, 846, 37, 24, "clipboard-list", v.ac); const y = K.head(S, { eb: a.eb || L0("spec"), t: a.title || L0("spec") }); [a, b].forEach((sp, i) => { const x = 56 + i * 436, w = 412; R(S, x, y, w, 34, v.dark, { r: 5 }); tx(K, S, x + 14, y, w - 28, 34, [h1(sp.sub || "", K, 15, "FFFFFF")], { va: "m", one: 1 }); K.shown.comp += (sp.rows || []).length; kvTable(K, S, sp.rows || [], x, y + 38, w, 484 - y - 38, { kw: 148, max: 58 }); }); K.foot(S); return S;
  };
  /* 規制：1か国は「自社が用意／相手が用意／税の計算」。いくつもの国は表 */
  const YRS = /ライセンス|免許|輸入許可|輸入者|責任者|届出|通知|届け出|CPNP|HSA|SFA|COLA|代理店|通関業者|輸入届|現地/i;
  N.markets = (K) => {
    const { M } = K, v = K.v, lg = K.lang, L0 = (k) => dk3Lb(lg, k), mk = M.markets, it = ((mk && mk.items) || []).slice(0, 7); if (!it.length) return null; const S = dk3Slide("markets"); K.bg(S); const tbc = (s) => !S0(s) || /confirm|確認|確定|待定|确认|confirmar|확인|TBC|bestätig|konfirm|xác nhận|ยืนยัน/i.test(String(s));
    if (it.length > 1) { Ic(S, 846, 37, 24, "globe", v.ac); const y = K.head(S, { eb: L0("marketsEb"), t: mk.title || L0("markets"), sub: mk.sub }), hh = 26, rh = Math.min(96, (478 - y - hh) / it.length), cw = [170, 190, 488]; let x = 56; [L0("marketsC"), L0("duty"), L0("docs")].forEach((t, i) => { tx(K, S, x, y, cw[i] - 14, 20, [{ t, sz: 12, b: 1, c: v.mut }], { one: 1, min: 9 }); x += cw[i]; }); L(S, 56, y + 23, 904, y + 23, v.ttl, 1.4); it.forEach((c, i) => { const yy = y + hh + i * rh; tx(K, S, 56, yy, 156, rh, [h1(c.c, K, 18, v.ttl)], { va: "m" }); tx(K, S, 226, yy + 2, 176, rh - 4, [{ t: tbc(c.duty) ? L0("dutyAsk") : c.duty, sz: tbc(c.duty) ? 12 : 16, b: tbc(c.duty) ? 0 : 1, c: tbc(c.duty) ? v.mut : v.ac, lh: 1.15 }], { va: "m" }); tx(K, S, 416, yy + 2, 488, rh - 4, [{ t: (c.docs || []).join("  ·  "), sz: 13.5, c: v.ink, lh: 1.28 }], { va: "m" }); L(S, 56, yy + rh, 904, yy + rh, v.line, 0.8); }); K.foot(S, { src: "* " + L0("dutyNote") }); return S; }
    const c = it[0], q = c.v127 || {}, sc = (((M.v127s || {}).markets) || [])[0] || {}, jd = sc.docs || []; let mine = q.mine || [], yrs = q.yours || []; if (!mine.length && !yrs.length) (c.docs || []).forEach((d, i) => (YRS.test(NF(jd[i] || d)) || /licen[cs]e|permit|importer|responsible person|notification/i.test(d) ? yrs : mine).push(d));
    const y = K.head(S, { eb: L0("marketsEb") + " · " + c.c, t: mk.title || L0("markets") }), h = 484 - y; const tax = taxOf(K, c, q), P3 = tax ? 3 : 2, g = 16; const lists = [[X(lg, "mine"), mine], [X(lg, "yours"), yrs]].filter((a) => a[1].length); const n = lists.length + (tax ? 1 : 0); if (!n) return null; const pk = n === 1 ? K.take(["scene", "building", "material", "people"], 2) : null; if (pk) K.pic(S, pk, 584, y, 320, h); const w = n === 1 && pk ? 512 : (848 - g * (n - 1)) / n; const nt = String(L0("dutyNote")), nt2 = nt.split(/(?<=[.。])\s*/).filter(Boolean).slice(1).join(" "); void P3;
    const two = n === 1 && !pk && lists[0] && lists[0][1].length > 3; if (two) { const li = lists[0][1].slice(0, 8), rr = Math.ceil(li.length / 2), cw = 392, rh = Math.min(150, (h - 72) / rr); R(S, 56, y, 848, h, v.panel, { r: 6, ln: { c: v.line, w: 0.8 } }); R(S, 56, y, 848, 4, v.ac); tx(K, S, 80, y + 18, 800, 32, [h1(lists[0][0], K, 22, v.ttl)], { va: "m", one: 1 }); const s = best(K, li, cw - 60, rh - 14, [22, 20, 19, 18, 17, 16, 15, 14, 13, 12], (t, z) => [{ t, sz: z, lh: 1.2 }]); li.forEach((t, j) => { const xx = 80 + Math.floor(j / rr) * (cw + 16), yy = y + 60 + (j % rr) * rh; if (j % rr) L(S, xx, yy, xx + cw, yy, v.line, 0.7); Ic(S, xx, yy + rh / 2 - 12, 24, "circle-check", v.ac); tx(K, S, xx + 38, yy + 4, cw - 44, rh - 8, [{ t, sz: s, c: v.ink, lh: 1.2 }], { va: "m" }); }); } else lists.forEach((a, i) => { const x = 56 + i * (w + g), li = a[1].slice(0, 8), rh = Math.min(74, (h - 66) / li.length); R(S, x, y, w, h, v.panel, { r: 6, ln: { c: v.line, w: 0.8 } }); R(S, x, y, w, 4, v.ac); tx(K, S, x + 20, y + 16, w - 40, 30, [h1(a[0], K, 20, v.ttl)], { va: "m", one: 1 }); const s = best(K, li, w - 68, rh - 8, [19, 18, 17, 16, 15, 14, 13, 12, 11], (t, z) => [{ t, sz: z, lh: 1.2 }]); li.forEach((t, j) => { const yy = y + 56 + j * rh; Ic(S, x + 20, yy + rh / 2 - 9, 18, "circle-check", v.ac); tx(K, S, x + 48, yy + 2, w - 66, rh - 4, [{ t, sz: s, c: v.ink, lh: 1.2 }], { va: "m" }); if (j) L(S, x + 20, yy, x + w - 20, yy, v.line, 0.6); }); });
    if (tax) { const x = 56 + lists.length * (w + g); R(S, x, y, w, h, v.dark, { r: 6 }); tx(K, S, x + 20, y + 16, w - 40, 30, [h1(X(lg, "tax"), K, 20, "FFFFFF")], { va: "m", one: 1 }); const big = tax.total || tax.duty; tx(K, S, x + 20, y + 52, w - 40, tax.rows.length ? 62 : h - 124, [nm(big, K, tax.total ? 40 : /^\s*\d+(\.\d+)?\s?%\s*$/.test(big) ? 84 : 32, v.acL, { lh: 1.08 }), tax.total ? null : h1(X(lg, "duty"), K, 18, "FFFFFF", { sb: 4 })].filter(Boolean).concat(tax.total ? [{ t: X(lg, "per") + " · " + X(lg, "est"), sz: 12, c: v.dim, sb: 2 }] : []), { va: "m", min: 12 }); let yy = y + 122; const rh = Math.min(48, (h - 122 - 62) / Math.max(1, tax.rows.length)); tax.rows.forEach((r) => { L(S, x + 20, yy, x + w - 20, yy, v.darkLn, 0.8); tx(K, S, x + 20, yy + 2, (w - 40) * 0.4, rh - 4, [{ t: r[0], sz: 13, c: v.dim, lh: 1.1 }], { va: "m" }); tx(K, S, x + 20 + (w - 40) * 0.4, yy + 2, (w - 40) * 0.6, rh - 4, [{ t: r[1], sz: 14, b: 1, c: "FFFFFF", al: "r", lh: 1.12 }], { va: "m" }); yy += rh; }); tx(K, S, x + 20, y + h - 56, w - 40, 46, [{ t: tax.note || X(lg, "ask"), sz: 12, c: v.dim, lh: 1.22 }], { va: "m" }); }
    K.foot(S, { src: q.src && q.at ? L0("src") + ": " + q.src + ".  " + X(lg, "checked") + " " + q.at : "* " + (tax || !nt2 ? nt : nt2) }); return S;
  };
  /* 税：deck（reg の結果）が式を渡せばそれ。無ければ、酒税（純アルコール1Lあたり）と、％の関税×単価だけを計算する */
  function taxOf(K, c, q) {
    const M = K.M, lg = K.lang; if (q.tax && (q.tax.formula || q.tax.total)) return { total: q.tax.total || "", rows: q.tax.formula || [], note: q.tax.note || "", duty: q.duty || c.duty || "" }; const du = S0(q.duty) || S0(c.duty); if (!du || /confirm|確認|确认|confirmar|확인|TBC/i.test(du) || (c.v127 && !(q.src && q.at))) return null; /* deck の層がある時は、出典と確かめた日のある税率だけ */ const s = NF(du), t = curT() || {};
    const m = s.match(/(S\$|US\$|HK\$|A\$|NT\$|€|£|\$)\s?([\d.]+)\s*(?:\/|per)\s*(?:L\b|l\b|litre|liter)/); if (m && /alcohol|酒精|アルコール|alkohol|alcool|cồn|แอลกอฮอล์/i.test(s)) { const ab = compRow(K, /アルコール|alcohol|\bABV\b/i), vol = NF([t.itemEn, t.item, JSON.stringify(t.dimRows || [])].join(" ")).match(/(\d+(?:\.\d+)?)\s*(ml|mL|L)\b/), a = ab ? n1(ab.ja[1]) : null; if (a && vol) { const L1 = /^m/i.test(vol[2]) ? +vol[1] / 1000 : +vol[1], T0 = L1 * a / 100 * +m[2]; return { total: "≈ " + m[1] + T0.toFixed(2), rows: [[vol[1] + " " + vol[2], L1 + " L"], [ab.tr[0], "× " + a + "%"], [m[1] + m[2] + " / L", "× " + m[1] + m[2]]], note: "", duty: du }; } }
    return { total: "", duty: du, rows: [], note: "" }; void M; void lg;
  }
  V.taxOf = taxOf;
  /* ── 価格 ── */
  const priceN = (s) => { const m = NF(s).replace(/,(?=\d{3})/g, "").match(/\d+(?:\.\d+)?/); return m ? +m[0] : null; };
  const priceFoot = (K) => plain(K, K.M.priceNote127 || "");
  const termList = (K, S, terms, x, y, w, h) => { const v = K.v, n = terms.length; if (!n) return; const rh = Math.min(96, h / n), y0 = y + (h - rh * n) / 2; terms.forEach((t, i) => { const yy = y0 + i * rh; if (i) L(S, x, yy, x + w, yy, v.line, 0.8); Ic(S, x, yy + rh / 2 - 13, 26, t.ic, v.ac); tx(K, S, x + 40, yy + 4, w - 40, rh - 8, [{ t: t.k, sz: 12, b: 1, c: v.ac }, h1(String(t.v).replace(/^→ /, ""), K, 18, v.ttl, { sb: 2, lh: 1.14 })], { va: "m" }); }); };
  N.pricing1 = (K, pr) => {
    const v = K.v, L0 = (k) => dk3Lb(K.lang, k); if (!pr || !((pr.tables || []).length || (pr.terms || []).length)) return null; const S = dk3Slide("pricing"), tb = (pr.tables || [])[0], rows = tb ? tb.rows.slice(0, 8) : [], hi = (tb && tb.hi) || [], terms = (pr.terms || []).slice(0, 5), tier = !!(tb && hi.length === 1 && rows.length <= 5 && rows.length >= 1 && !rows.some((r) => r && r.group)); K.bg(S);
    const cap = tier ? plain(K, tb.cols[hi[0]] || "") : "", y = K.head(S, { eb: L0("pricingEb"), t: pr.title || L0("pricing"), sub: [pr.product || "", cap, pr.sub || ""].filter(Boolean).join("   ·   ") }), src = [priceFoot(K), S0(pr.note)].filter(Boolean).join("  "); K.v.pr = (K.v.pr || 0) + 1;
    if (tier) {
      const pc = hi[0], n = rows.length, tl = terms, lw = tl.length ? 548 : 848, g = 12, w = (lw - g * (n - 1)) / n, ns = rows.map((r) => priceN(r[pc])), mx = Math.max.apply(null, ns.filter((q) => q != null)), mn = Math.min.apply(null, ns.filter((q) => q != null)), h = 484 - y; K.shown.price += n; const step = n > 1 && mx > mn && ns.every((q) => q != null);
      rows.forEach((r, i) => { const x = 56 + i * (w + g), bh = step ? Math.max(130, h * ns[i] / mx) : h, yy = 484 - bh, last = step ? ns[i] === mn : i === n - 1, dk = last && n > 1; R(S, x, yy, w, bh, dk ? v.dark : v.panel2, { r: 4 }); const ex = r.map((c, j) => j !== 0 && j !== pc && S0(c) ? (tb.cols[j] ? tb.cols[j] + ": " : "") + c : "").filter(Boolean).join(" · "); tx(K, S, x + 8, yy + 22, w - 16, 52, [nm(String(r[pc] || ""), K, n <= 3 ? 42 : 34, dk ? v.acL : v.ttl, { al: "ctr", lh: 1.05 })], { one: 1, va: "m" }); tx(K, S, x + 10, yy + 80, w - 20, bh - 90, [{ t: String(r[0] || ""), sz: n <= 3 ? 20 : 17, b: 1, c: dk ? "FFFFFF" : v.ink, al: "ctr", lh: 1.18 }].concat(ex ? [{ t: ex, sz: 13, c: dk ? v.dim : v.sub, al: "ctr", lh: 1.22, sb: 6 }] : []), {}); });
      termList(K, S, tl, 632, y, 272, h); if ((pr.terms || []).some((t) => t.key === "moq" && /^→/.test(t.v))) { const mc = (tb.cols || []).findIndex((c) => DK3_MOQRE.test(c)); if (mc > 0 && mc !== pc) K.shown.moqRef = false; }
    } else {
      const moq = terms.find((t) => t.key === "moq"), tl = terms.filter((t) => !(tb && t.key === "moq" && /^→/.test(t.v))), sh = tl.length ? 66 : 0, h = 484 - y - sh - (sh ? 12 : 0); void moq; if (tb) grid(K, S, tb.cols, rows, 56, y, 848, h, { hi, key: priceKey(K), count: (r) => { K.shown.price += (r.__w != null ? r.__w : 1); } });
      if (tl.length) { const n = tl.length, w = 848 / n; tl.forEach((t, i) => { const x = 56 + i * w; if (i) L(S, x - 10, 484 - sh + 6, x - 10, 482, v.line, 0.8); Ic(S, x, 484 - sh + 18, 24, t.ic, v.ac); tx(K, S, x + 32, 484 - sh + 4, w - 50, sh - 6, [{ t: t.k, sz: 12, b: 1, c: v.ac }, h1(String(t.v).replace(/^→ /, ""), K, 16, v.ttl, { sb: 2, lh: 1.12 })], { va: "m" }); }); }
    }
    K.foot(S, { src }); return S;
  };
  const priceKey = (K) => { const t = curT() || {}; void K; return NF([t.sku, t.item, t.itemEn].join(" ")).toLowerCase(); };
  /* 表：列の幅はいちばん長い語が入る幅から（deck の dk3ColW／minCol があれば使う）。主役の型番の行を濃く */
  function grid(K, S, cols, rows, x, y, w, h, o) {
    o = o || {}; const v = K.v, hs = new Set(o.hi || []), data = rows.filter((r) => !(r && r.group)), nC = cols.length, word = (t, z, b) => Math.max.apply(null, [0].concat(String(t == null ? "" : t).split(/\s+/).map((q) => K.tw(q, z, b)))); let z = 14, mins;
    for (; z >= 10; z -= 0.5) { mins = cols.map((c, i) => Math.max(word(c, Math.min(z, 12), 1), ...data.map((r) => /\d/.test(String(r[i] || "")) && String(r[i]).length <= 12 ? K.tw(String(r[i]), z, 1) : word(r[i], z, 1))) + 16); if (mins.reduce((a, b) => a + b, 0) <= w) break; }
    const want = cols.map((c, i) => Math.max(mins[i], Math.min(190, Math.max(...data.map((r) => K.tw(String(r[i] || ""), z, 1)), 20) + 18))), sm = want.reduce((a, b) => a + b, 0), smn = mins.reduce((a, b) => a + b, 0); let cw = sm <= w ? want.map((q) => q + (w - sm) / nC) : smn >= w ? mins.map((q) => q * w / smn) : mins.map((q, i) => q + (want[i] - q) * (w - smn) / Math.max(1, sm - smn));
    const hh = Math.min(44, Math.max(28, Math.max(...cols.map((c, i) => hOf(K, [{ t: c || " ", sz: Math.min(z, 12), b: 1, lh: 1.1 }], cw[i] - 10))) + 12)), rh = Math.min(o.max || 60, (h - hh) / rows.length); let xx = x; R(S, x, y, w, hh, v.dark, { r: 4 }); cols.forEach((c, i) => { tx(K, S, xx + 6, y, cw[i] - 10, hh, [{ t: c, sz: Math.min(z, 12), b: 1, c: "FFFFFF", al: i ? "ctr" : "l", lh: 1.1 }], { va: "m", min: 8.5 }); xx += cw[i]; });
    rows.forEach((r, ri) => { const yy = y + hh + ri * rh; if (r && r.group) { R(S, x, yy + 2, w, rh - 4, v.panel2, { r: 3 }); tx(K, S, x + 10, yy, w - 20, rh, [h1(r.group, K, 14, v.ttl)], { va: "m" }); return; } if (o.count) o.count(r); const me = o.key && r[0] && NF(r[0]).length > 2 && o.key.indexOf(NF(r[0]).toLowerCase()) >= 0; if (me) R(S, x, yy, w, rh, v.panel2, { r: 3 }); xx = x; r.forEach((c, i) => { const p = hs.has(i) || (!!r.__hi && i > 0); tx(K, S, xx + 6, yy + 1, cw[i] - 10, rh - 2, [{ t: String(c == null ? "" : c), sz: z, b: p || !i || me ? 1 : 0, c: p ? v.ac : v.ink, al: i ? "ctr" : "l", lh: 1.12 }], { va: "m", min: 9 }); xx += cw[i]; }); L(S, x, yy + rh, x + w, yy + rh, v.line, 0.7); });
    return y + hh + rh * rows.length;
  }
  N.pricingBands = (K, pr, gs) => {
    const v = K.v, L0 = (k) => dk3Lb(K.lang, k), S = dk3Slide("pricing"); K.bg(S); const y = K.head(S, { eb: L0("pricingEb"), t: pr.title || L0("pricing"), sub: pr.sub }), terms = (pr.terms || []).filter((t) => t.key !== "moq").slice(0, 4), th = terms.length ? 62 : 0, h = 484 - y - th, bh = (h - 10 * (gs.length - 1)) / gs.length;
    gs.forEach((g, gi) => { const yy = y + gi * (bh + 10), tb = g.table, pc = tb.hi[0], n = tb.rows.length, moq = (g.terms || []).find((t) => t.key === "moq"); if (moq && /^→/.test(moq.v)) K.shown.moqRef = false; tx(K, S, 56, yy, 250, bh, [h1(g.name, K, 19, v.ttl)].concat(moq && !/^→/.test(moq.v) ? [{ t: L0("moq") + ": " + moq.v, sz: 13, b: 1, c: v.ac, sb: 5 }] : []), { va: "m" }); const w = (584 - 10 * (n - 1)) / n; K.shown.price += n; tb.rows.forEach((r, i) => { const x = 320 + i * (w + 10), dk = i === n - 1 && n > 1; R(S, x, yy, w, bh, dk ? v.dark : v.panel2, { r: 4 }); tx(K, S, x + 6, yy + 6, w - 12, bh - 12, [nm(String(r[pc] || ""), K, 26, dk ? v.acL : v.ttl, { al: "ctr" }), { t: String(r[0] || ""), sz: 13, b: 1, c: dk ? "FFFFFF" : v.ink, al: "ctr", sb: 3 }], { va: "m" }); }); });
    if (terms.length) { const w = 848 / terms.length; terms.forEach((t, i) => Ic(S, 56 + i * w, 484 - th + 22, 24, t.ic, v.ac)); terms.forEach((t, i) => tx(K, S, 56 + i * w + 32, 484 - th + 8, w - 48, th - 8, [{ t: t.k, sz: 12, b: 1, c: v.ac }, h1(t.v, K, 15, v.ttl, { sb: 2 })], { va: "m" })); } K.foot(S, { src: [priceFoot(K), S0(pr.note)].filter(Boolean).join("  ") }); return S;
  };
  /* 梱包：箱を実際の比で描き、寸法を入れる */
  N.pack1 = (K, pk, pi) => {
    const v = K.v, L0 = (k) => dk3Lb(K.lang, k); if (!pk || !((pk.rows || []).length || (pk.facts || []).length)) return null; const S = dk3Slide("pack"); K.bg(S); const y = K.head(S, { eb: L0("packEb"), t: pk.title || L0("pack"), sub: pk.sub }), rows = (pk.rows || []).slice(0, 7), facts = (pk.facts || []).slice(0, 5), h = 484 - y; if (!pk.noCount) K.shown.dim += rows.reduce((a, r) => a + (r.__w != null ? r.__w : 1), 0);
    if ((pk.cols || []).length > 4) { const fh = facts.length ? 74 : 0; const e = grid(K, S, pk.cols, rows, 56, y, 848, h - fh - (fh ? 14 : 0), { key: priceKey(K), max: 58 }); void e; if (fh) { const w = 848 / facts.length; facts.forEach((f, i) => { const x = 56 + i * w; Ic(S, x, 484 - fh + 22, 24, f.ic, v.ac); tx(K, S, x + 34, 484 - fh + 4, w - 46, fh - 8, [{ t: f.k, sz: 12, b: 1, c: v.ac }, h1(f.v, K, 15.5, v.ttl, { sb: 2 })], { va: "m" }); }); } K.foot(S); return S; }
    const all = rows.map((r, i) => { const c = r.findIndex((z) => dimOf(z)); return c >= 0 ? { r, i, q: dimOf(r[c]) } : null; }).filter(Boolean), cz = all.filter((a) => !a.q.cyl), ct = cz.find((a) => /外装|carton|outer|外箱|case|caja|karton|thùng|kardus/i.test(NF(a.r[0]))) || cz.sort((a, b) => b.q.w * b.q.d * b.q.h - a.q.w * a.q.d * a.q.h)[0]; let x = 56, w = 848;
    if (ct && !pi) { const bw = 380; R(S, 56, y, bw, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } }); const b = boxDraw(K, S, ct.q, 56 + 88, y + 18, bw - 120, h - 104), u = " " + ct.q.u; dimL(K, S, b.pA[0] - 14, b.pA[1], b.pA[0] - 14, b.pA[1] + b.hh, ct.q.h + u, 1); tx(K, S, b.ox - 24, b.oy + b.Hh + 5, b.Ww / 2 + 24, 20, [{ t: ct.q.w + u, sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1 }); tx(K, S, b.ox + b.Ww / 2, b.oy + b.Hh + 5, b.Ww / 2 + 24, 20, [{ t: ct.q.d + u, sz: 14, b: 1, c: v.ac, al: "ctr" }], { one: 1 }); tx(K, S, 70, y + h - 44, bw - 28, 34, [h1(ct.r[0], K, 16, v.ttl, { al: "ctr" })], { va: "m" }); x = 56 + bw + 28; w = 848 - bw - 28; }
    if (!rows.length && facts.length >= 2) { cells(K, S, facts.map((f) => ({ ic: f.ic, t: f.v, d: f.k })), 56, y, 848, h, 2); K.foot(S); return S; }
    let yy = y; if (rows.length) { const gh = facts.length ? Math.min(h * 0.56, 36 + rows.length * 50) : h; yy = grid(K, S, pk.cols, rows, x, y, w, gh, { max: 62 }) + 16; } if (facts.length) kvTable(K, S, facts.map((f) => [f.k, f.v]), x, yy, w, 484 - yy, { kw: Math.min(150, w * 0.36), max: 72 }); K.foot(S); return S;
  };
  N.contact = (K) => {
    const { M, deck } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), c = M.contact, S = dk3Slide("contact"); S.bg = { fill: v.bg0 }; S.v127 = 1; S.dk = 1; const ph = K.take(["product", "scene", "building"], 2, 1) || K.take(["material", "people"], 2, 1); let w = ph ? 848 : 500;
    if (ph) { const m = deck.media[ph], cut = deck.media[ph + "c"]; K.use(ph); if (cut) { O(S, 636, 96, 300, v.fam === "W" ? "F8F3E9" : "FFFFFF"); inRing(S, cut, ph + "c", 786, 246, 300); } else { dk3Add(S, dk3I(610, 0, 350, 540, ph, { r: 0, fy: m.role === "product" ? 0.6 : 0.5 })); R(S, 609, 0, 190, 540, null, { grad: { ang: 0, stops: [[0, v.bg0, 1], [0.3, v.bg0, 0.8], [1, v.bg0, 0]] } }); } w = 540; }
    tx(K, S, 56, 44, w, 16, [{ t: L0("nextT"), sz: 10.5, b: 1, c: v.acL, spc: 1.8, caps: 1 }], { one: 1, min: 8.5 }); const tt = dk3Add(S, K.T(56, 62, w, 84, [h1(TT(K, "contact", c.title || L0("contact")), K, 34, "FFFFFF", { lh: 1.1 })], { name: "title" })); dk3Balance(tt, K.lang, deck); K.fit(tt, 0.6); tt.h = Math.ceil(tt.mh + 4); let y = 62 + tt.h + 6; const sb = tx(K, S, 56, y, w, 38, [{ t: plain(K, c.sub) || L0("nextS"), sz: 14, c: v.dim, lh: 1.28 }]); y += Math.ceil(sb ? sb.mh : 0) + 14;
    const op = v85dkCta(M), oh = Math.min(ph ? 84 : 112, ((ph ? 386 : 484) - y) / op.length); op.forEach((o, i) => { const yy = y + i * oh, d = Math.min(46, oh - 10); dk3Add(S, dk3O(56, yy + (oh - d) / 2, d, d, Object.assign({ ln: { c: v.acL, w: 1.5 } }, KP))); tx(K, S, 56, yy + (oh - d) / 2, d, d, [nm(String(i + 1), K, 20, v.acL, { al: "ctr" })], { va: "m", one: 1 }); tx(K, S, 56 + d + 18, yy + 2, w - d - 18, oh - 4, [h1(v85dkLb(K.lang, "o_" + o), K, 19, "FFFFFF", { lh: 1.14 }), { t: v85dkLb(K.lang, "o_" + (o === "tdsS" ? "tds" : o) + "D"), sz: 13, c: v.dim, lh: 1.24, sb: 2 }], { va: "m" }); });
    y = 398; if (ph) L(S, 56, y, 56 + w, y, v.darkLn, 0.8); const role = S0(c.role), pn = S0(c.person), pr = pn ? (role && NF(pn).toLowerCase().indexOf(NF(role).toLowerCase()) < 0 ? pn + ", " + role : pn) : ""; /* 役職の重なりを外す（deck-14） */
    const ln = [pr ? { t: pr, sz: 17, b: 1, c: "FFFFFF" } : null, { r: [c.mail ? { t: c.mail, sz: 15, c: v.acL, link: "mailto:" + c.mail } : null, c.tel ? { t: (c.mail ? "      " : "") + c.tel, sz: 15, c: v.acL } : null].filter(Boolean), sb: 5 }, { t: [M.co.name, c.web].filter(Boolean).join("   |   "), sz: 12.5, c: v.dim, sb: 5 }].filter((p) => p && (!p.r || p.r.length)); const lg = deck.media.logo; let lx = 56, lw2 = w; if (!ph) { const X0 = 600, W0 = 304; R(S, X0, 44, W0, 440, v.dark2, { r: 8 }); R(S, X0, 44, W0, 4, v.acL); let cy = 76; if (lg) { const lh = 34, lw = Math.min(200, lh * (lg.w / lg.h || 3)); R(S, X0 + 26, cy, lw + 24, lh + 22, "FFFFFF", { r: 5 }); dk3Add(S, dk3I(X0 + 38, cy + 11, lw, lh, "logo", { fit: "contain", ax: 0 })); cy += lh + 44; } tx(K, S, X0 + 26, cy, W0 - 52, 484 - cy - 22, [h1(M.co.name, K, 22, "FFFFFF", { lh: 1.18 }), pr ? { t: pr, sz: 15.5, b: 1, c: v.acL, sb: 16 } : null, c.mail ? { t: c.mail, sz: 15, c: "FFFFFF", link: "mailto:" + c.mail, sb: 8 } : null, c.tel ? { t: c.tel, sz: 15, c: "FFFFFF", sb: 4 } : null, c.web ? { t: c.web, sz: 13.5, c: v.dim, sb: 4 } : null, S0(c.addr) ? { t: plain(K, c.addr), sz: 13, c: v.dim, sb: 14, lh: 1.3 } : null].filter(Boolean), { va: lg ? "t" : "m" }); } else if (lg) { const lh = 30, lw = Math.min(140, lh * (lg.w / lg.h || 3)); R(S, 56, y + 24, lw + 20, lh + 20, "FFFFFF", { r: 5 }); dk3Add(S, dk3I(66, y + 34, lw, lh, "logo", { fit: "contain", ax: 0 })); lx = 56 + lw + 38; lw2 = w - lw - 38; } if (ph) tx(K, S, lx, y + 12, lw2, 78, ln, { va: "m" });
    if (S0(L0("replyLn"))) tx(K, S, 56, 498, w, 16, [{ t: L0("replyLn"), sz: 12, b: 1, c: v.acL }], { one: 1 }); try { if (W.V101OUT && typeof W.V101OUT.contactFix === "function") W.V101OUT.contactFix(S, K); } catch (e) { /* 無くてよい */ } return S;
  };
  N.problem = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), p = M.problem; if (!p || !(p.points || []).length) return null; const S = dk3Slide("problem"); K.bg(S); const y = K.head(S, { eb: p.eb || L0("problem"), t: p.title || L0("problem"), sub: p.sub || p.lead }), ch = p.chart && (p.chart.bars || []).length >= 2 ? p.chart : null, h = 484 - y, it = p.points.slice(0, 4);
    if (ch) { R(S, 496, y, 408, h, v.panel, { r: 8, ln: { c: v.line, w: 0.8 } }); tx(K, S, 514, y + 12, 372, 24, [h1(ch.title || "", K, 16, v.ttl)], { one: 1 }); const b = ch.bars.slice(0, 6); bars(K, S, b.map((q) => ({ l: q.l, n: +q.v || 0, v: dk3ChartLab(q.v, ch.unit), hi: q.hi })), 514, y + 46, 372, h - 60, { lw: 110, vw: 76, max: 84, mid: 1, fat: 1 }); rowsFill(K, S, it, 56, y - 4, 416, h + 4, {}); }
    else { const ph = K.take(["scene", "material", "people"]); if (ph) { K.pic(S, ph, 604, y, 300, h); rowsFill(K, S, it, 56, y - 4, 520, h + 4, {}); } else if (it.length <= 3) stack(K, S, it, 56, y, 848, h, {}); else cells(K, S, it, 56, y, 848, h, 2); } K.foot(S, { src: ch && S0(ch.src) && !/^[A-Z]\d/.test(ch.src) ? L0("src") + ": " + ch.src : "" }); return S;
  };
  N.spotlight = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), s = M.spotlight; if (!s) return null; const S = dk3Slide("spotlight"); K.bgD(S); const pts = (s.points || []).slice(0, 3), y = K.head(S, { eb: s.eb || L0("spotEb"), t: s.title }), h = 484 - y, w = pts.length ? 420 : 848, num = S0(s.v), cmp = (s.compare || []).slice(0, 3);
    let yy = y; if (num) { tx(K, S, 56, yy, w, 110, [{ r: [nm(s.v, K, 92, v.acL), nm(s.u ? " " + s.u : "", K, 34, v.acL)], lh: 1 }], { one: 1, va: "m" }); yy += 118; } if (S0(s.claim) || S0(s.seal)) { const hh = cmp.length >= 2 ? 70 : 484 - yy; tx(K, S, 56, yy, w, hh, [h1(plain(K, s.claim || s.seal), K, 22, "FFFFFF", { lh: 1.28 })], { va: cmp.length >= 2 ? "t" : "m" }); yy += 78; } if (cmp.length >= 2 && 484 - yy > 60) bars(K, S, cmp.map((c) => ({ l: c.l, n: +c.v || 0, v: dk3ChartLab(c.v, s.u), hi: c.hi })), 56, yy, w, 484 - yy, { lw: 120, vw: 80, max: 72, fat: 1 }); if (pts.length) rowsFill(K, S, pts, 516, y - 4, 388, h + 4, {}); K.foot(S); return S;
  };
  N.endorse = (K) => {
    const { M } = K, v = K.v, L0 = (k) => dk3Lb(K.lang, k), e = M.endorse; if (!e || !e.quote) return null; const S = dk3Slide("endorse"); K.bgD(S); const pk = e.ph && K.deck.media[e.ph] ? e.ph : K.take(["people"]) || K.take(["scene", "material", "building"], 2), x = pk ? 372 : 56, w = 904 - x - (pk ? 40 : 60); if (pk) { K.use(pk); dk3Add(S, dk3I(0, 0, 330, 540, pk, { r: 0, fy: 0.2 })); } const y = K.head(S, { x, w, eb: L0("endorse"), t: e.title || L0("endorse") });
    const qt = "“" + plain(K, e.quote).replace(/^[“"]|[”"]$/g, "") + "”", qk = (_, z) => [h1(qt, K, z, "FFFFFF", { lh: 1.3, i: v.H.f === "Georgia" ? 1 : 0 })]; if (!pk) Ic(S, 846, 37, 24, "quote", v.acL); tx(K, S, x, y, w, 236, qk(0, best(K, [0], w, 232, [58, 52, 46, 42, 38, 34, 30, 27, 24, 21, 18], qk)), { va: "m" }); L(S, x, y + 246, x + 60, y + 246, v.acL, 2); tx(K, S, x, y + 258, w, 484 - y - 258, [{ t: e.name || "", sz: 19, b: 1, c: "FFFFFF" }, { t: [e.role, e.org].filter(Boolean).join(", "), sz: 14, c: v.acL, sb: 3 }].concat((e.creds || []).slice(0, 3).map((c) => ({ t: c, sz: 13, c: v.dim, sb: 3 })))); K.foot(S, { x }); return S;
  };
  N.moment = (K) => { const M = K.M, ph = K.take(["scene", "material"]); if (!ph) return null; const n = Object.keys(K.deck.media).filter((k) => /^p\d+:\d+$/.test(k) && K.deck.media[k].good !== false).length; if (n < 5) return null; const m = K.deck.media[ph]; if (Math.min(m.w, m.h) < 500) return null; const t = plain(K, (M.story && M.story.statement) || M.hero.sub); if (!t || K.v.missionDone) return null; const v = K.v, S = dk3Slide("moment"); S.bg = { fill: v.bg0 }; S.v127 = 1; S.dk = 1; K.use(ph); dk3Add(S, dk3I(0, 0, 960, 540, ph, { r: 0 })); R(S, 0, 0, 960, 540, null, { grad: { ang: 0, stops: [[0, v.bg0, 0.94], [0.5, v.bg0, 0.62], [1, v.bg0, 0.05]] } }); tx(K, S, 56, 140, 560, 230, [h1(t, K, 38, "FFFFFF", { lh: 1.18 })], { va: "m" }); K.pg++; return S; };

  /* 登録の上付き・下付き（min⁻¹・10⁻⁶・m²・CO₂）は、表を作る所で「min−1」になるので、登録にある書き方だけ元に戻す */
  function supMap(K) { if (K.v.sup) return K.v.sup; const mp = [], seen = new Set(), walk = (o) => { if (typeof o === "string") (o.match(/[^\s,;、。()（）\/]*[⁰¹²³⁴-⁹⁻⁺₀-₉][^\s,;、。()（）]*/g) || []).forEach((w) => { const f = NF(w); if (f !== w && f.length > 1 && !seen.has(f)) { seen.add(f); mp.push([f, w]); } }); else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === "object" && !o.b64) Object.keys(o).forEach((k) => { if (k !== "assets" && k !== "b64" && k !== "deckRich") walk(o[k]); }); }; const t = curT() || {}; [t.dimRows, t.dimCols, t.compRows, t.compCols, t.priceRows, t.strengths, t.item, t.itemEn].forEach(walk); return (K.v.sup = mp.sort((a, b) => b[0].length - a[0].length)); }
  /* 日本語の「〜」の幅の書き方（-40~+150°C・58~64）を、相手の言葉の書き方に（58–64・-40 to +150°C） */
  const TOW = { en: " to ", es: " a ", fr: " à ", de: " bis ", id: " sampai ", ms: " hingga ", vi: " đến ", th: " ถึง ", zhCN: "至", zhTW: "至" };
  const rngFix = (K, S) => { if (!S || K.lang === "ja" || K.lang === "ko") return; (Array.isArray(S) ? S : [S]).forEach((q) => (q && q.els || []).forEach((e) => (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { if (typeof r.t === "string" && /[~〜～]/.test(r.t)) r.t = r.t.replace(/([\dA-Z])\s?[~〜～]\s?([+＋−-])(?=\d)/g, (m, a, b) => a + (TOW[K.lang] || " to ") + b).replace(/(\d(?:\s?(?:%|°C|mm|μm|µm))?)\s?[~〜～]\s?(?=\d)/g, "$1–").replace(/\b([A-Z]{1,2}\d?)\s?[~〜～]\s?(?=[A-Z]{1,2}\d?\b)/g, "$1–"); })))); };
  const supFix = (K, S) => { try { rngFix(K, S); } catch (e) { err("rng", e); } const mp = supMap(K); if (!mp.length || !S) return; (Array.isArray(S) ? S : [S]).forEach((q) => (q && q.els || []).forEach((e) => (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { if (typeof r.t === "string") mp.forEach((m) => { if (r.t.indexOf(m[0]) >= 0) r.t = r.t.split(m[0]).join(m[1]); }); })))); };

  /* ══════════ つなぐ ══════════ */
  if (typeof W.dk3Kit === "function") W.dk3Kit = kit2; try { dk3Kit = kit2; } catch (e) { /* 関数の宣言は window と同じ */ }
  Object.keys(N).forEach((k) => {
    const old = SL[k];
    const f = function (K) {
      if (!V.sw || !V.opt.draw || !K || !K.v) return old ? old.apply(this, arguments) : null;
      const sv = { pg: K.pg, ing: K.ingDrawn, shown: Object.assign({}, K.shown), used: Object.assign({}, K.used) };
      try { const q = N[k].apply(this, arguments); try { supFix(K, q); } catch (e2) { err("sup", e2); } return q; } catch (e) { err(k, e); K.pg = sv.pg; K.ingDrawn = sv.ing; Object.assign(K.shown, sv.shown); Object.keys(K.used).forEach((q) => { delete K.used[q]; }); Object.assign(K.used, sv.used); return old ? old.apply(this, arguments) : null; }
    };
    f.v127dkv = 1; f.old = old; SL[k] = f;
  });
  /* 訳す前と後の登録を、図のために控える（M の値は変えない） */
  const __mo = W.dk3Model;
  W.dk3Model = function (lang, plan, data, ph, deck, src, T) { const M = __mo.apply(this, arguments); try { if (M && V.sw) { M.v127d = data || null; M.v127s = src || (typeof dk3DataSrc === "function" ? dk3DataSrc(T) : null); } } catch (e) { err("model", e); } return M; };
  /* PDF：印刷の窓（標準モード）では、段落の親の字（16px）と中の字の大きさがずれて、行の間が約1.2倍に広がっていた（画面は互換モードで広がらない）。
     段落の親の字を、中のいちばん大きい字とそろえて、画面・PDF・PPTX の行の高さを同じにする */
  if (typeof W.dk3ParasHtml === "function") { const __ph = W.dk3ParasHtml; W.dk3ParasHtml = function (el, lang, deck) { const h = __ph.apply(this, arguments); try { if (V.sw === false || typeof h !== "string") return h; let i = 0; const F0 = (deck && deck.font) || { b: "Segoe UI" }; return h.replace(/<div style="margin:/g, () => { const p = el.ps[i++], m = p && p.r ? p.r.reduce((a, r) => ((r.sz || 14) > (a.sz || 14) ? r : a), p.r[0]) : null; return m ? '<div style="font-size:' + (m.sz || 14) + "px;font-family:" + dk3FontCss(m.f || F0.b, lang) + ";margin:" : '<div style="margin:'; }); } catch (e) { err("paras", e); return h; } }; }
  /* PPTX：英字と記号だけの文は、日本語の書体の指定も英字の書体にする（「5°C」「φ90 × 300」の記号が全角の幅になるのを防ぐ） */
  if (typeof W.dk3RunXml === "function") { const __rx = W.dk3RunXml; W.dk3RunXml = function (r, lang, deck) { let x = __rx.apply(this, arguments); try { if (V.sw && r && r.link && /<a:hlinkClick [^>]*\/>/.test(x)) x = String(x).replace(/<a:hlinkClick ([^>]*)\/>/g, '<a:hlinkClick $1><a:extLst><a:ext uri="{A12FA001-AC4F-418D-AE19-62706E023703}"><ahyp:hlinkClr xmlns:ahyp="http://schemas.microsoft.com/office/drawing/2018/hyperlinkcolor" val="tx"/></a:ext></a:extLst></a:hlinkClick>'); } catch (e) { err("link", e); } try { if (V.sw && V.opt.ea && !/^(zhCN|zhTW|ko|ja|th)$/.test(lang) && !/[　-鿿가-힯＀-￯]/.test(String(r && r.t))) { const f = dk3X((r && r.f) || (deck && deck.font && deck.font.b) || "Segoe UI"); return String(x).replace(/<a:ea typeface="[^"]*"\/>/g, '<a:ea typeface="' + f + '"/>'); } } catch (e) { err("ea", e); } return x; }; }
  /* 切り抜いた商品写真の、まわりの透明な余白を落とす（小さく写っている商品を大きく見せる）。元の写真は変えない */
  const trim = (m) => new Promise((ok) => { try { const im = new Image(); im.onload = () => { try { const w0 = im.naturalWidth, h0 = im.naturalHeight, k = Math.min(1, 260 / Math.max(w0, h0)), w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k)), c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } const bw = x1 - x0 + 1, bh = y1 - y0 + 1; if (x1 < 0 || (bw > w * 0.9 && bh > h * 0.9) || bw < w * 0.12 || bh < h * 0.12) return ok(null); const p = 2, sx = Math.max(0, (x0 - p) / k), sy = Math.max(0, (y0 - p) / k), sw = Math.min(w0 - sx, (bw + 2 * p) / k), sh = Math.min(h0 - sy, (bh + 2 * p) / k); const o = document.createElement("canvas"); o.width = Math.round(sw); o.height = Math.round(sh); o.getContext("2d").drawImage(im, sx, sy, sw, sh, 0, 0, o.width, o.height); ok(Object.assign({}, m, { b64: o.toDataURL("image/png").split(",")[1], mime: "image/png", w: o.width, h: o.height, trim127: 1, _url: undefined })); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = "data:" + (m.mime || "image/png") + ";base64," + m.b64; } catch (e) { ok(null); } });
  /* 写真のふちの色（上・下・左・右）。ふちがほぼ同じ色の時だけ返す */
  const edgeOf = (m) => new Promise((ok) => { try { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"), n = 40; c.width = n; c.height = n; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data, px = (x, y) => [d[(y * n + x) * 4], d[(y * n + x) * 4 + 1], d[(y * n + x) * 4 + 2]], side = (f) => { const a = []; for (let i = 0; i < n; i++) a.push(f(i)); const av = [0, 1, 2].map((q) => a.reduce((s2, z) => s2 + z[q], 0) / n), dev = Math.max.apply(null, a.map((z) => Math.max(Math.abs(z[0] - av[0]), Math.abs(z[1] - av[1]), Math.abs(z[2] - av[2])))); return { h: av.map((z) => Math.round(z).toString(16).padStart(2, "0")).join("").toUpperCase(), dev }; }; const t = side((i) => px(i, 0)), b = side((i) => px(i, n - 1)), l = side((i) => px(0, i)), r = side((i) => px(n - 1, i)); if (Math.max(t.dev, b.dev) > 11) return ok(null); ok({ t: t.h, b: b.h, l: l.h, r: r.h }); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = "data:" + (m.mime || "image/jpeg") + ";base64," + m.b64; } catch (e) { ok(null); } });
  const __me = W.dk3Media;
  if (typeof __me === "function") W.dk3Media = async function (deck) { const r = await __me.apply(this, arguments); try { const md = (deck && deck.media) || (r && r.media) || null; if (V.sw && md) for (const k of Object.keys(md)) if (/^p\d+:\d+c$/.test(k) && md[k].b64) { const t = await trim(md[k]); if (t) { delete t._url; md[k] = t; } } if (V.sw && md) for (const k of Object.keys(md)) if (/^p\d+:\d+$/.test(k) && md[k].b64 && md[k].role === "product" && !md[k + "c"]) { const q = await edgeOf(md[k]); if (q) md[k].edge = q; } } catch (e) { err("trim", e); } return r; };
  /* 1枚の紹介シートも同じ見た目に */
  const who = (K, c) => { const role = S0(c.role), pn = S0(c.person); return pn ? (role && NF(pn).toLowerCase().indexOf(NF(role).toLowerCase()) < 0 ? pn + ", " + role : pn) : ""; };
  function onePage(deck) {
    const K = kit2(deck), v = K.v, M = K.M, lg = K.lang, L0 = (k) => dk3Lb(lg, k); if (!v) return null; K.shown = K.shown || { price: 0, comp: 0, dim: 0 }; const S = dk3Slide("onepager"); K.bg(S); const dk = v.fam === "D", PW = 330, X0 = 366, W1 = 538, by = 404;
    const hk = K.v.rsv && deck.media[K.v.rsv] ? K.v.rsv : (M.photos || {}).hero || ((M.photos || {}).prod || [])[0], hm = hk && deck.media[hk]; if (hm) K.pic(S, hk, 0, 0, PW, 540, { r: 0, fy: hm.role === "product" ? 0.6 : 0.5 }); else { R(S, 0, 0, PW, 540, v.dark2); Ic(S, PW / 2 - 60, 190, 120, (V85DK_CATS[(M.v85 || {}).cat] || {}).icon || "package", v.acL); }
    if (deck.media.logo) { const m = deck.media.logo, lh = 26, lw = Math.min(150, lh * (m.w / m.h || 3)); R(S, 20, 20, lw + 24, lh + 16, "FFFFFF", { r: 5 }); dk3Add(S, dk3I(32, 28, lw, lh, "logo", { fit: "contain", ax: 0 })); }
    const one = M.products.length === 1 && M.products[0]; let y = 32; tx(K, S, X0, y, W1, 15, [{ t: M.co.name, sz: 10.5, b: 1, c: dk ? v.acL : v.ac, spc: CJK.test(lg) ? 1 : 1.6, caps: 1 }], { one: 1, min: 8.5 }); y += 18; const hd = nb(plain(K, M.hero.headline || (one ? one.name : M.co.name))), hk1 = (_, z) => [h1(hd, K, z, v.ttl, { lh: 1.12 })], hs = best(K, [0], W1, 62, [27, 25, 23, 21, 19, 17, 15], hk1); const he = tx(K, S, X0, y, W1, 64, hk1(0, hs)); y += Math.ceil(he.mh) + 4; if (one && plain(K, hd).indexOf(one.name) < 0) { tx(K, S, X0, y, W1, 18, [{ t: one.name, sz: 13.5, b: 1, c: dk ? v.acL : v.ac }], { one: 1 }); y += 22; } y += 6;
    const vl = values(K), facts = v85dkGlanceList(K).slice(0, 4), fy = by - 58; if (vl.length >= 2) { L(S, X0, y, X0 + W1, y, v.line, 0.8); const w = W1 / vl.length; vl.forEach((q, i) => { tx(K, S, X0 + i * w, y + 8, w - 12, 34, [{ r: [nm(q.v, K, 30, v.ttl), nm(q.u ? " " + q.u : "", K, 14, v.ac)], lh: 1 }], { one: 1, va: "m" }); tx(K, S, X0 + i * w, y + 43, w - 14, 30, [{ t: q.t, sz: 12, c: v.sub, lh: 1.15 }], { min: 9.5 }); }); y += 80; }
    const it = norm(K, ((M.v85 || {}).plan || {}).items || ((one && one.feats) || [])).slice(0, 3); const ih = (facts.length ? fy - 10 : by - 12) - y; if (it.length >= 2) { const g2 = 18, cw = (W1 - g2 * (it.length - 1)) / it.length, mk = (q, z) => [h1(plain(K, q.t), K, z, v.ttl, { lh: 1.14 }), { t: plain(K, q.d), sz: cl(z * 0.8, 11, 13), c: v.ink, lh: 1.26, sb: 3 }], z0 = best(K, it, cw - 26, ih - 8, [18, 17, 16, 15, 14, 13, 12.5, 12], mk); it.forEach((q, i) => { const xx = X0 + i * (cw + g2); tx(K, S, xx, y + 1, 22, 26, [nm(String(i + 1), K, 21, dk ? v.acL : v.ac, { lh: 1.05 })], { one: 1 }); tx(K, S, xx + 25, y + 4, cw - 25, ih - 4, mk(q, z0), { min: 10 }); }); } else if (it.length) rowsFill(K, S, it, X0, y, W1, ih, { num: 1, lead: 40 });
    if (facts.length) { L(S, X0, fy, X0 + W1, fy, v.line, 0.8); const w = W1 / facts.length; facts.forEach((f, i) => { tx(K, S, X0 + i * w, fy + 7, w - 10, 14, [{ t: f.k, sz: 10.5, b: 1, c: dk ? v.acL : v.ac }], { one: 1, min: 8.5 }); tx(K, S, X0 + i * w, fy + 21, w - 10, 32, [{ t: f.v, sz: 13.5, b: 1, c: v.ttl, lh: 1.12 }], { min: 9.5 }); }); }
    R(S, PW, by, 960 - PW, 540 - by, dk ? v.dark2 : v.dark); const c = M.contact, op = v85dkCta(M), oh = 70 / op.length; tx(K, S, X0, by + 14, 270, 15, [{ t: L0("nextT"), sz: 11, b: 1, c: v.acL, spc: 0.8, caps: 1 }], { one: 1, min: 8.5 }); op.forEach((o, i) => tx(K, S, X0, by + 34 + i * oh, 270, oh, [{ r: [nm((i + 1) + "   ", K, 14, v.acL), { t: v85dkLb(lg, "o_" + o), sz: 13, b: 1, c: "FFFFFF" }] }], { va: "m", min: 9.5 })); tx(K, S, X0 + 290, by + 14, W1 - 290, 15, [{ t: (V85DK_L1[lg] || V85DK_L1.en)[1], sz: 11, b: 1, c: v.acL, spc: 0.8, caps: 1 }], { one: 1, min: 8.5 }); tx(K, S, X0 + 290, by + 34, W1 - 290, 74, [who(K, c) ? { t: who(K, c), sz: 13.5, b: 1, c: "FFFFFF" } : null, c.mail ? { t: c.mail, sz: 12.5, c: "FFFFFF", sb: 3 } : null, c.tel ? { t: c.tel, sz: 12.5, c: "FFFFFF", sb: 2 } : null, c.web ? { t: c.web, sz: 11.5, c: v.dim, sb: 2 } : null].filter(Boolean), { min: 9.5 });
    tx(K, S, X0, 516, W1, 14, [{ t: M.co.name + "  |  " + (V85DK_L1[lg] || V85DK_L1.en)[0] + "  |  " + monthY(lg), sz: 9.5, c: v.dim2 }], { one: 1, name: "foot", min: 7.5 }); supFix(K, S); return S;
  }
  const __one = W.v85dkOneSlide; if (typeof __one === "function") W.v85dkOneSlide = function (deck) { if (V.sw && V.opt.draw) { try { const S = onePage(deck); if (S) return S; } catch (e) { err("one", e); } } return __one.apply(this, arguments); };
  /* 最終チェック：空きの大きいページを知らせる（点は引かない）・数字のページの説明を今の作りに合わせる */
  function blanks(deck) { const out = []; (deck.slides || []).forEach((S, i) => { if (!S.v127 || /^(cover|contact|moment|onepager)$/.test(S.kind)) return; const nx = 53, ny = 24, g = new Uint8Array(nx * ny), fill = (x, y, w, h) => { for (let r = Math.max(0, Math.floor((y - 104) / 16) - 2); r <= Math.min(ny - 1, Math.floor((y + h - 104) / 16) + 2); r++) for (let c = Math.max(0, Math.floor((x - 56) / 16) - 2); c <= Math.min(nx - 1, Math.floor((x + w - 56) / 16) + 2); c++) g[r * nx + c] = 1; }; S.els.forEach((e) => { if (e.k === "text") { if (/^(foot|pno)$/.test(e.name || "")) return; let w = e.w; try { w = Math.min(e.w, dk3TextW(e, deck.lang, deck)); } catch (x) { /* 幅はそのまま */ } const h = Math.min(e.h, e.mh || e.h), al = (e.ps[0] || {}).al; fill(al === "ctr" ? e.x + (e.w - w) / 2 : al === "r" ? e.x + e.w - w : e.x, e.va === "m" ? e.y + (e.h - h) / 2 : e.y, w, h); } else if (e.k === "img" || e.k === "icon" || e.k === "path" || ((e.k === "rect" || e.k === "oval") && e.fill && e.w * e.h < 90000)) fill(e.x, e.y, e.w, e.h); }); let n = 0; g.forEach((q) => { n += q; }); const v = 1 - n / g.length; if (v > 0.45) out.push([i + 1, v]); }); return out; }
  V.blanks = blanks;
  const __ck = W.dk3Check;
  if (typeof __ck === "function") W.dk3Check = function (deck) { const r = __ck.apply(this, arguments); try { if (V.sw && r && Array.isArray(r.warn) && deck && (deck.slides || []).some((s) => s.v127)) { r.warn.forEach((w) => { if (w.k === "v85glance") w.t = "「数字で見る」のページは作っていません（商品の価値を表す数字が2つ以上ある時に作ります。強みや実績に、数字と単位を入れて登録すると載ります）"; }); const b = blanks(deck); if (b.length) r.warn.push({ k: "dkvBlank", t: "空きの大きいページがあります（" + b.map((x) => x[0]).join("・") + "枚目）。写真を足すか、強み・仕様の登録を増やすと埋まります" }); } } catch (e) { err("check", e); } return r; };
  /* 「見せ方を選ぶ」の説明を、今の見た目に合わせる（押す所・選び方は変えない） */
  const __st = W.dk3StyleHtml;
  if (typeof __st === "function") W.dk3StyleHtml = function () { let h = __st.apply(this, arguments); try { if (V.sw && typeof h === "string") { const c = (typeof V85DK !== "undefined" && V85DK.cat && V85DK.cat(curT())) || ""; h = h.replace("上品（白地・明朝体の見出し）", "上品（生成りの地・明朝体の見出し）").replace("根拠重視（数字と根拠を大きく）", "根拠重視（白と濃紺・数字を大きく）").replace("力強い（濃い地色・図解）", "力強い（全ページ濃い地色）").replace(/今は「(?:上品|根拠重視|力強い)」/, "今は「" + (WA.has(c) ? "上品" : "根拠重視") + "」"); } } catch (e) { err("styleHtml", e); } return h; };
  /* 資料に印（どの絵で作ったか） */
  /* ドイツ語：前の版の「くっついた語を分ける」直しが、正しい複合語（Versanddaten・Produktdatenblatt）まで分けるので、元の語に戻す */
  function deJoin(d) { const mp = new Map(), sq = (z) => String(z).replace(/\s+/g, ""), put = (z) => { if (typeof z === "string" && z.length > 5 && z.length < 240) mp.set(sq(z), z.trim()); }, walk = (o, n) => { if (typeof o === "string") put(o); else if (Array.isArray(o)) o.forEach((q) => walk(q, n)); else if (o && typeof o === "object" && n < 6) Object.keys(o).forEach((k) => { if (!/^(b64|_url|media|v127s)$/.test(k)) walk(o[k], n + 1); }); }; try { Object.keys(DK3_L.de || {}).forEach((k) => put(dk3Lb("de", k))); } catch (e) { /* 次へ */ } ["sample", "tds", "tdsS", "price", "call", "drawing", "docs", "visit"].forEach((k) => ["o_" + k, "o_" + k + "D"].forEach((q) => { try { put(v85dkLb("de", q)); } catch (e) { /* 次へ */ } })); LX.de.forEach(put); walk(d.M, 0); d.slides.forEach((S) => S.els.forEach((e) => (e.ps || []).forEach((p) => (p.r || []).forEach((r) => { const o = mp.get(sq(r.t || "")); if (o && o !== r.t && sq(o) === sq(r.t)) r.t = o; })))); }
  /* 前の版の「くっついた語を分ける」直しが、正しい英単語まで割る（climates → 「cli mates」・本物の AI の軸受の資料で見つけた）。3文字の切れ端が、ふだん使う短い語でない時は分けない */
  const SH3 = new Set("for the and our its all any new raw dry hot low sea soy tea ice oil pet use one two six ten net gut fat red old own per jar bag box can cup lid cap set kit fit day age air art car cat dog egg eat far few fix fun gas gel ham has her his how key law lot mat may men mix nut off out pan pay pen pie pot put rod row rub run rye say see sew sip sit sky sun tap tax tie tin tip too top try van via was wax way wet who why win yet you zip not but are had did get got let ink inn".split(" "));
  ["v86dkSplit", "v99dkSplit"].forEach((n) => { const o = W[n]; if (typeof o !== "function") return; W[n] = function (w) { const r = o.apply(this, arguments); try { if (V.sw !== false && r && typeof r.i === "number") { const q = String(w).toLowerCase(), a = q.slice(0, r.i), b = q.slice(r.i); if ((a.length === 3 && !SH3.has(a)) || (b.length === 3 && !SH3.has(b)) || /^(?:climates?|temperatures?|environments?)$/.test(q)) return null; } } catch (e) { err("split", e); } return r; }; });
  /* 組んだ後の点検（根拠の照合）で見出しだけ外れて空になった欄：説明の文を見出しの字にして、上の空きを残さない */
  function healHeads(d) { d.slides.forEach((S) => { if (!S.v127) return; S.els.forEach((e) => { if (e.k !== "text" || !e.ps || e.ps.length < 2) return; const tx0 = (p) => (p.r || []).map((r) => String(r.t == null ? "" : r.t)).join("").trim(); if (tx0(e.ps[0]) || !tx0(e.ps[1])) return; const r0 = (e.ps[0].r || [])[0] || {}, z1 = Math.max.apply(null, e.ps[1].r.map((r) => r.sz || 14)); if ((r0.sz || 0) <= z1) { e.ps.shift(); delete e.mh; return; } e.ps[1].r.forEach((r) => { r.sz = Math.max(r.sz || 14, Math.round(r0.sz * 0.86 * 10) / 10); r.f = r0.f; r.b = r0.b; r.c = r0.c; }); e.ps[1].lh = 1.2; e.ps[1].sb = 0; e.ps.shift(); try { dk3Fit(e, d.lang, d, 0.55); } catch (x) { /* 大きさはそのまま */ } }); }); }
  const __as = W.dk3Assemble;
  if (typeof __as === "function") W.dk3Assemble = async function () { const d = await __as.apply(this, arguments); try { if (d && V.sw && Array.isArray(d.slides)) healHeads(d); } catch (e) { err("heal", e); } try { if (d && V.sw && d.lang === "de") deJoin(d); } catch (e) { err("de", e); } try { if (d && V.sw) d.v127dkv = { v: V.v, fam: d.slides.some((s) => s.v127) ? 1 : 0 }; } catch (e) { err("asm", e); } return d; };
})();
