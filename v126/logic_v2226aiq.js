/* 22.26 aiq（2026-12-21・2つのレポート〔Muse 96セッション・CODEX 8商品×6条件〕の AI の答え〔上限の時の内蔵エンジン〕と AI 相談の画面の文の直し）。
   両版（トライアル版・刷新版）に入る共通の層。最上位 window.V126AIQ（印 __v126aiq）。読み込む前に window.V126AIQ = false で入れない。V126AIQ.sw = false で 22.25 と同じ。
   公開中の直し（22.25 V125AIQ〔C21 いか・C22 比較・A1〜A3〕・22.20 v70mkt の複合の質問・22.08 v68reg の HS の答え）が勝つ：上から包むだけ。前の層の opt は触らない。
   opt（既定 true・1つずつ切れる）：
     hs    F01  別の商品の HS を聞かれた時、選んでいる商品の HS を断りなく返さない。
                ①登録・見本にある商品なら、その商品名つきでその HS（出どころ＝その商品の登録）。②分からない物なら「判断できない・今の商品は ××（別の商品）」と分けて言う。
                今の商品について聞かれた時（この商品・商品名・業種の言い方）は今までの答えのまま。
     how   F02  段取り・手順・期限・計算の質問を、価格表など別のひな形にすり替えない（登録のタスク・7つのステップ・価格表の数で答える）。
     easy  F03  「やさしく」「難しい言葉を使わずに」の時は、用語集の説明で答え、答えの中の専門用語に短い説明を添える。
     multi F04  いくつも聞く質問（「価格と最小ロットと納期」「期限とリスク」）を、22.20 v70mkt と同じ形（ご質問は n つあります）で全部に答える。答えられない所は「分かりません・どこで確かめるか」を1行。
     dup   F04  上限の時、22.13 v113 の「AI の答えに『国』が出てこなかったため…」で同じ答えが2回出るのを、同じ時だけ外す。
   入れ所：F01〜F05 の答えは 21.92 の登録データの答え（__v92aiBr＝AI が断った・上限・使えない時）。AI が答える時は今までどおり AI（F01 の登録の商品の HS だけは AI の時も登録の表）。
     topic F05  値引き交渉は価格表の数量帯と商談の記録で、相場の変化は通関統計の推移で答える（バイヤーの数・全社概況にすり替えない）。
     key   F06  商品の要点（業種ごと8種の言い方）を返す V126AIQ.prodKey(ten)。AI 相談の最初の文・再訪の1行・ui1 の商品の一覧（F41）が使う。
     lean  F06・F07 の続き（12/21 夜）：同期サーバーにつながらない時（AI の利用の欄が出ない時）も AI 相談の画面の字数を 22.25 以下に。
                推奨の質問は同じ問いの質問の例の言い方＋（要点）・段6は［価格は？］にまとめる・読み込んだ中身は「参照：」・再訪の1行は要点だけ・提案の目的は「国を絞る：」。画面は rd_v126aiq.js。
   答えに無い数を作らない（数は登録データ〔価格表・タスク・通関統計・規制調査〕から計算したものだけ）。日付は端末の今日（new Date()）から。
   いつ：読み込みの時に1回包む（後から包む層があっても外に居るように load の後にもう1回・印があれば何もしない）。画面の手直しは rd_v126aiq.js。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V126AIQ === false || W.__v126aiq) return;
  W.__v126aiq = 1;
  const V = (W.V126AIQ = Object.assign({ v: "22.26 aiq" }, W.V126AIQ && typeof W.V126AIQ === "object" ? W.V126AIQ : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ hs: true, how: true, easy: true, multi: true, dup: true, topic: true, key: true, intro: true, revisit: true, sugp: true, lean: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (V._err = function (k, e) { try { const s = k + "：" + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (V._cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); });
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  function lang() {
    try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ }
    try { const l = DOC.getElementById("lang"); if (l && l.value) return /^en/.test(l.value) ? "en" : /^zh/.test(l.value) ? "zh" : /^es/.test(l.value) ? "es" : "ja"; } catch (e) { /* 無い */ }
    return "ja";
  }
  V.lang = lang;
  const M = (V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; });
  const E = (V.E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]));
  const DD = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const NK = (s) => String(s == null ? "" : s).normalize("NFKC");
  const thenMap = (r, f) => (r && typeof r.then === "function" ? r.then(f) : f(r));
  const NOANS = /答えられませんでした|該当する情報が見つかりませんでした/;
  const isNo = (r) => !r || typeof r.a !== "string" || NOANS.test(r.a) || NOANS.test(String(r.c || ""));
  const txtOf = (h) => { try { const d = DOC.createElement("div"); d.innerHTML = String(h || ""); return (d.textContent || "").replace(/\s+/g, " ").trim(); } catch (e) { return String(h || "").replace(/<[^>]+>/g, " "); } };
  const md = (d) => (d.getMonth() + 1) + "/" + d.getDate();
  const today0 = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
  const dOf = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const ctysOf = (q) => {
    try { const A = W.V125AIQ; if (typeof W.v92aiCtys === "function") return W.v92aiCtys(q) || []; if (A && A.isCmp) { /* 22.25 と同じ元 */ } } catch (e) { /* 次へ */ }
    try { const c = typeof W.pickCountry === "function" ? W.pickCountry(q) : null; return c ? [c] : []; } catch (e) { return []; }
  };
  function premCty() {
    try { const P = W.V120JNY && W.V120JNY.premise ? W.V120JNY.premise() : null; if (P && P.cty) return String(P.cty); } catch (e) { /* 次へ */ }
    try { const c = typeof W.ctyChosen === "function" ? W.ctyChosen() : []; if (c && c[0]) return String(c[0]); } catch (e) { /* 次へ */ }
    const d = DD(); const k = d && d.regs ? Object.keys(d.regs) : []; return k[0] || "";
  }
  V.premCty = premCty;

  /* ════════════ F06 key：商品の要点（業種ごとの言い方） ════════════ */
  const KL = {
    raw: ["原料", "Ingredients", "原料", "Ingredientes"], mkt: ["販売国", "Market", "销售国", "Mercado"], ing: ["成分", "Key ingredient", "成分", "Ingrediente"],
    vol: ["容量", "Volume", "容量", "Volumen"], mat: ["材質", "Material", "材质", "Material"], use: ["用途", "Use", "用途", "Uso"], mdl: ["型番", "Model", "型号", "Modelo"],
    spc: ["仕様", "Specs", "规格", "Especificaciones"], yr: ["年式", "Year", "年款", "Año"], km: ["走行距離", "Mileage", "行驶里程", "Kilometraje"], size: ["サイズ", "Sizes", "尺码", "Tallas"],
    col: ["色", "Color", "颜色", "Color"], dim: ["寸法", "Size", "尺寸", "Medidas"], pack: ["梱包数", "Per pack", "包装数", "Por bulto"], org: ["産地", "Origin", "产地", "Origen"],
  };
  const KLs = (k) => M(KL[k][0], KL[k][1], KL[k][2], KL[k][3]);
  const cutP = (s, n) => { let t = NK(s).replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, " ").trim(); if (Array.from(t).length > (n || 18)) t = Array.from(t).slice(0, n || 18).join(""); return t; };
  const rowBy = (rows, re) => (Array.isArray(rows) ? rows.find((r) => Array.isArray(r) && re.test(String(r[0] || ""))) : null);
  const volOf = (s) => { const m = NK(s).match(/(\d+(?:\.\d+)?)\s*(mL|ml|ML|L|l|g|kg|oz)\b/); return m ? m[1] + m[2] : ""; };
  function catOf(o) {
    const s = NK([o.cat, o.catKey, o.key, o.item].join(" "));
    if (/酒|liquor|sake|ワイン|ビール|焼酎/.test(s)) return "liquor";
    if (/中古車|乗用車|\bcar\b|自動車/.test(s)) return "car";
    if (/中古|machine/.test(s) && /年式/.test(s)) return "car";
    if (/化粧|cosme|セラム|美容/.test(s)) return "cosme";
    if (/アパレル|apparel|衣|ジーンズ|デニム/.test(s)) return "apparel";
    if (/家具|furn|チェア|椅子|テーブル/.test(s)) return "furn";
    if (/工業|部品|parts|軸受|ベアリング/.test(s)) return "parts";
    if (/日用|daily|雑貨|タンブラー/.test(s)) return "daily";
    if (/食品|food|飲料|茶|菓子|調味/.test(s)) return "food";
    return "other";
  }
  V.catOf = catOf;
  // 商品の要点の部品：[{k, v}]（v が空の部品は出さない）
  function keyParts(o, opt) {
    const d = o || {};
    const cat = catOf(d);
    const cr = d.compRows || [], dr = d.dimRows || [];
    const cty = (opt && opt.cty) || "";
    const P = [];
    const add = (k, v) => { v = String(v || "").trim(); if (v) P.push({ k, v }); };
    if (cat === "food") {
      const r = rowBy(cr, /原材料|原料/); add("raw", r ? cutP(String(r[1]).replace(/\d+(?:\.\d+)?\s*%/, ""), 14) : ""); add("mkt", cty);
    } else if (cat === "cosme") {
      const r = cr.find((x) => Array.isArray(x) && /主成分/.test(String(x[2] || ""))) || cr.find((x) => Array.isArray(x) && !/^水|water/i.test(String(x[0] || "")));
      add("ing", r ? cutP(String(r[0]).split(/\s*\/\s*/)[0], 14) : ""); add("vol", volOf(d.item));
    } else if (cat === "daily") {
      const r = rowBy(cr, /本体|材質|素材/); add("mat", r ? cutP(String(r[1]).split(/[（(]/)[0], 16) : "");
      const UR = /保温|保冷|調理|収納|洗浄|携帯|アウトドア|キッチン|食卓|入浴|掃除|ペット|介護|救急|筆記/;
      const src = [d.tagline, d.use, d.usage].concat((d.strengths || []).map((x) => (x && (x.t || x.h || x.n)) || x)).filter((x) => typeof x === "string");
      // 用途は、登録の文に出てくる用途の言葉だけを並べる（例「保温・保冷」）。文の切れ端は出さない
      const UG = new RegExp(UR.source, "g"); const us = [];
      src.forEach((x) => { (x.match(UG) || []).forEach((m) => { if (us.indexOf(m) < 0 && us.length < 2) us.push(m); }); });
      add("use", us.join("・"));
    } else if (cat === "parts") {
      add("mdl", d.sku || "");
      const cols = d.dimCols || [], row = Array.isArray(dr) ? (dr.find((x) => Array.isArray(x) && d.sku && String(x[0]) === String(d.sku)) || null) : null;
      if (row) { const L = []; for (let i = 1; i <= 3 && i < row.length; i++) { const c = cutP(cols[i] || "", 6); L.push((c ? c + " " : "") + String(row[i])); } add("spc", L.join("・")); }
    } else if (cat === "car") {
      const y = NK(d.item).match(/(\d{4})\s*年式/); add("yr", y ? y[1] + M("年式", "", "年款", "") : "");
      const r = rowBy(cr, /走行/); add("km", r ? cutP(r[1], 12) : "");
    } else if (cat === "apparel") {
      const r = rowBy(dr, /サイズ/) || rowBy(cr, /サイズ/); add("size", r ? cutP(r[1], 14) : "");
      const c = rowBy(cr, /色|カラー|染/); add("col", c ? cutP(c[1], 12) : "");
    } else if (cat === "furn") {
      const r = rowBy(dr, /単品|組立|本体/); add("dim", r ? cutP(r[1], 20) : "");
      add("pack", d.ctn ? cutP(String(d.ctn).split(/[／/]/)[0], 12) : "");
    } else if (cat === "liquor") {
      add("vol", volOf(d.item)); add("mkt", cty);
    } else {
      add("mdl", d.sku || ""); add("org", d.origin ? cutP(d.origin, 10) : "");
    }
    return P.slice(0, 2);
  }
  V.keyParts = keyParts;
  // 商品の要点の短い文（例「原料 有機緑茶・販売国 香港」）。ten は D の形（compRows など）か、テナント（tenantToD で D の形に）。今の商品なら販売国は前提の国。
  V.prodKey = function (ten, opt) {
    try {
      if (!on("key")) return "";
      let d = ten;
      const cur = DD();
      if (!d) d = cur;
      if (d && !d.compRows && !d.dimRows && typeof W.tenantToD === "function") { try { d = W.tenantToD(d) || d; } catch (e) { /* そのまま */ } }
      if (!d) return "";
      let cty = (opt && opt.cty) || "";
      if (!cty) { if (cur && d && (d === cur || (cur.item && d.item === cur.item))) cty = premCty(); else { const k = d.regs ? Object.keys(d.regs) : []; cty = k[0] || ""; } }
      const P = keyParts(d, { cty });
      cnt("key");
      return P.map((x) => KLs(x.k) + " " + x.v).join(M("・", " · ", "・", " · "));
    } catch (e) { err("prodKey", e); return ""; }
  };

  /* ════════════ F01 hs：別の商品の HS ════════════ */
  const HSRE = /(?:HS|ＨＳ)\s*(?:コード|code|番号|编码|編碼)?|関税番号|税番|品目分類|統計品目番号|c[oó]digo\s*HS/i;
  const isHsQ = (V.isHsQ = (q) => HSRE.test(NK(q)));
  // 聞かれた物（HS の前の名詞）を取り出す。無ければ ""
  function hsSubject(q) {
    const s = NK(q).replace(/\s+/g, " ").trim();
    let m = s.match(/HS\s*code\s*(?:for|of)\s+(?:the\s+|a\s+|an\s+|our\s+|my\s+)?([^?.,!]+)/i);
    if (m) return m[1].trim();
    m = s.match(/c[oó]digo\s*HS\s*(?:de|del|para)\s+(?:la\s+|el\s+|los\s+|las\s+|un\s+|una\s+)?([^?.,!¿]+)/i);
    if (m) return m[1].trim();
    m = s.match(/([^，。？?、\s]{1,20})的\s*HS/);
    if (m) return m[1].trim();
    const i = s.search(/HS|関税番号|税番|品目分類|統計品目番号/i);
    if (i <= 0) return "";
    let pre = s.slice(0, i);
    for (let k = 0; k < 4; k++) {
      const b = pre;
      pre = pre.replace(/\s+$/, "").replace(/(?:の|って|は|も|で|を|に|が|、|,)$/, "");
      pre = pre.replace(/(?:を|が)?(?:輸出|輸入|出荷|販売|売る|送る|申告)(?:する|したい|した|します)?(?:とき|時|場合|際|ため)?$/, "");
      pre = pre.replace(/(?:の場合|について|に関して|に関する)$/, "");
      if (pre === b) break;
    }
    const segs = pre.split(/[、。,，？?！!]|ちなみに|では|じゃあ|それと|あと|また|すみません/).map((x) => x.trim()).filter(Boolean);
    let sub = segs.length ? segs[segs.length - 1] : "";
    sub = sub.replace(/^(?:では|じゃあ|ちなみに|なお|それから|次に|では、)/, "").trim();
    return Array.from(sub).length > 30 ? "" : sub;
  }
  V.hsSubject = hsSubject;
  const SELFRE = /^(?:この|こちらの|うちの|弊社の|当社の|自社の|今の|いまの|選んでいる|選択中の|現在の|それ|これ|本)?\s*(?:商品|製品|品物?|もの|物|アイテム|商材)?\s*(?:カテゴリ|分類|名)?$/;
  const SELFIN = /この(?:商品|製品|品)|今の商品|いまの商品|選んでいる商品|自社|弊社|当社|うちの|this product|our product|este producto|本产品|这个产品/i;
  // 物の言い方のまとまり（聞かれた言葉 → 商品の名前・業種の言葉）
  const CON = [
    { s: /日本酒|清酒|お酒|酒|sake|純米|吟醸/i, p: /日本酒|清酒|純米|吟醸|酒類|liquor/i },
    { s: /ワイン|wine|vino/i, p: /ワイン|wine/i }, { s: /ビール|beer/i, p: /ビール|beer/i }, { s: /焼酎|ウイスキー|whisky/i, p: /焼酎|ウイスキー/i },
    { s: /椅子|いす|イス|チェア|chair|silla/i, p: /チェア|椅子|いす/i }, { s: /家具|furniture|mueble/i, p: /家具|furn/i },
    { s: /ジーンズ|デニム|jeans|denim|ズボン|vaquero/i, p: /ジーンズ|デニム/i }, { s: /衣類|衣料|洋服|アパレル|apparel|clothing|ropa/i, p: /アパレル|apparel/i },
    { s: /抹茶|緑茶|お茶|matcha|green tea|té verde/i, p: /抹茶|緑茶/i }, { s: /食品|food|alimento/i, p: /食品|^food$/i },
    { s: /中古車|自動車|乗用車|クルマ|\bcar\b|coche|汽车|アクア|ハイブリッド車/i, p: /乗用車|自動車|アクア|中古車/i },
    { s: /ベアリング|軸受|bearing|rodamiento|轴承/i, p: /軸受|ベアリング/i }, { s: /部品|parts|repuesto/i, p: /部品|parts/i },
    { s: /タンブラー|水筒|魔法瓶|tumbler|termo/i, p: /タンブラー|水筒/i }, { s: /日用品|日用雑貨|雑貨/i, p: /日用|雑貨|daily/i },
    { s: /セラム|美容液|serum|sérum/i, p: /セラム|美容液/i }, { s: /化粧品|コスメ|cosmetic|cosmético|化妆品|スキンケア/i, p: /化粧|cosme/i },
    { s: /ガーゼ|救急|ファーストエイド|first aid/i, p: /ガーゼ|ファーストエイド/i }, { s: /肥料|液肥|fertili[sz]er/i, p: /肥料/i },
    { s: /サプリ|乳酸菌|supplement/i, p: /サプリ|乳酸菌/i }, { s: /ショベル|建機|建設機械|重機|ユンボ|excavator/i, p: /ショベル|建機/i },
    { s: /書道|習字|calligraphy/i, p: /書道/i }, { s: /爪とぎ|爪研ぎ|猫用|ペット用品|scratcher/i, p: /爪とぎ|猫用/i },
  ];
  function toks(item) { return NK(item).toLowerCase().split(/[\s・()（）/／、,，\-]+/).filter((t) => Array.from(t).length >= 2 && !/^\d/.test(t) && !/^(見本|中古|有機|無垢材|入門用)$/.test(t)); }
  function matchProd(sub, o) {
    if (!o || !o.item) return false;
    const s = NK(sub).toLowerCase().replace(/\s+/g, "");
    if (!s) return false;
    const it = NK(o.item).toLowerCase().replace(/\s+/g, "");
    if (Array.from(s).length >= 2 && it.indexOf(s) >= 0) return true;
    if (toks(o.item).some((t) => s.indexOf(t.replace(/\s+/g, "")) >= 0)) return true;
    const pc = NK([o.item, o.cat, o.catKey, o.key].join(" "));
    return CON.some((c) => c.s.test(sub) && c.p.test(pc));
  }
  V.matchProd = matchProd;
  // 画面で選べる商品（登録・見本）と、その HS
  function registry() {
    const out = [], seen = new Set();
    const push = (o, kind) => { if (!o || !o.item) return; const k = NK(o.item); if (seen.has(k)) return; seen.add(k); out.push({ item: String(o.item), hs: String(o.hs || ""), cat: String(o.cat || ""), catKey: String(o.catKey || o.key || ""), co: String(o.co || ""), kind }); };
    try { if (typeof TENS !== "undefined" && Array.isArray(TENS)) TENS.forEach((t) => { let hs = t.hs; if (!hs && typeof W.tenantToD === "function") { try { hs = (W.tenantToD(t) || {}).hs; } catch (e) { hs = ""; } } push(Object.assign({}, t, { hs }), /sample/.test(String(t.src || "")) ? "demo" : "up"); }); } catch (e) { err("regT", e); } // eslint-disable-line no-undef
    try { if (typeof PRODUCTS !== "undefined") Object.values(PRODUCTS).forEach((p) => push(p, "demo")); } catch (e) { err("regP", e); } // eslint-disable-line no-undef
    try { if (typeof SAMPLES2 !== "undefined") Object.values(SAMPLES2).forEach((x) => push(x, "demo")); } catch (e) { err("regS", e); } // eslint-disable-line no-undef
    return out;
  }
  V.registry = registry;
  function hsDot(h) { const x = String(h || "").replace(/[^\d]/g, ""); return x.length >= 6 ? x.slice(0, 4) + "." + x.slice(4, 6) + (x.length > 6 ? x.slice(6) : "") : String(h || ""); }
  // 別の商品の HS の答え（今の商品なら null＝今までの答え）
  function hsOther(q, mode) {
    if (!on("hs") || !isHsQ(q)) return null;
    const d = DD(); if (!d || !d.item) return null;
    const sub0 = hsSubject(q);
    if (!sub0 || SELFRE.test(sub0) || SELFIN.test(sub0)) return null;
    // 国の名前（「中国の HS は何桁」「アメリカ向けの HS」）は物ではない
    try { const cs = ctysOf(sub0); if (cs.length) { let r = NK(sub0); cs.forEach((c) => { r = r.split(c).join(""); }); r = r.replace(/向け|あて|宛て?|の|で|用/g, ""); if (Array.from(r).length <= 1) return null; } } catch (e) { /* 次へ */ }
    const subs = sub0.split(/と|や|及び|および|\band\b|\by\b|以及|和/).map((x) => x.trim()).filter((x) => Array.from(x).length >= 1 && !SELFRE.test(x));
    if (!subs.length) return null;
    const cur = { item: d.item, cat: d.cat, catKey: d.catKey, key: d.key };
    const others = subs.filter((x) => !matchProd(x, cur));
    if (!others.length) { cnt("hsSelf"); return null; }
    const R = registry().filter((o) => NK(o.item) !== NK(d.item));
    // AI が使える時は、登録の商品だけここで答える（登録に無い物は AI に聞く）
    if (mode && mode.online && others.some((sb) => !R.some((o) => matchProd(sb, o) && o.hs))) return null;
    const L = [];
    let found = 0;
    others.forEach((sb) => {
      const hit = R.find((o) => matchProd(sb, o) && o.hs);
      if (hit) {
        found++;
        L.push(M("「<b>{s}</b>」は、登録の商品「{i}」（{c}{k}）の HS <b>{h}</b> です（出どころ：その商品の登録）。", "“<b>{s}</b>”: the registered product “{i}” ({c}{k}) has HS <b>{h}</b> (source: that product's registration).", "「<b>{s}</b>」：已登记商品「{i}」（{c}{k}）的 HS 为 <b>{h}</b>（出处：该商品的登记）。", "«<b>{s}</b>»: el producto registrado «{i}» ({c}{k}) tiene el HS <b>{h}</b> (fuente: su registro).")
          .replace("{s}", E(sb)).replace("{i}", E(hit.item)).replace("{c}", E(hit.co)).replace("{k}", hit.kind === "demo" ? M("・見本", ", sample", "・样本", ", muestra") : "").replace("{h}", E(hsDot(hit.hs))));
      } else {
        L.push(M("「<b>{s}</b>」の HS は、この画面の登録からは判断できません（登録の商品にありません）。", "The HS code of “<b>{s}</b>” cannot be determined from the data on this screen (not a registered product).", "无法根据本画面的登记判断「<b>{s}</b>」的 HS（不是已登记的商品）。", "El HS de «<b>{s}</b>» no se puede determinar con los datos de esta pantalla (no es un producto registrado).").replace("{s}", E(sb)));
      }
    });
    const ch = d.hs ? hsDot(d.hs) : M("未登録", "not registered", "未登记", "sin registrar");
    L.push(M("いま選んでいる商品「{i}」の HS は {h} で、聞かれた物とは別の商品です。", "The product selected now, “{i}”, has HS {h}; it is a different product.", "当前选择的商品「{i}」的 HS 为 {h}，与所问的不是同一商品。", "El producto seleccionado, «{i}», tiene el HS {h}; es otro producto.").replace("{i}", E(d.item)).replace("{h}", E(ch)));
    if (found) L.push(M("上の商品の欄でその商品に切り替えると、関税・規制・書類もその商品で答えます。", "Switch to that product above to get its duties, regulations and documents.", "在上方商品栏切换到该商品后，关税・法规・单据也会按该商品回答。", "Cambie a ese producto arriba para ver sus aranceles, normas y documentos."));
    if (found < others.length) L.push(M("確かめ方：税関の「輸出統計品目表」で調べるか、税関の事前教示で確かめてください（要確認）。", "How to check: look it up in Japan Customs' export statistical schedule or ask for an advance ruling (to be confirmed).", "确认方法：查阅日本海关的「出口统计品目表」或申请预先裁定（待确认）。", "Cómo comprobarlo: consulte el arancel estadístico de exportación de la aduana de Japón o pida una resolución anticipada (por confirmar)."));
    cnt("hsOther");
    return { a: L.join("<br>"), c: M("根拠：登録の商品 ", "Source: registered products ", "依据：已登记商品 ", "Fuente: productos registrados ") + (R.length + 1) + M("件の HS（商品マスタ）", " (HS in product master)", " 件的 HS（商品主数据）", " (HS del maestro)"), v126: "hsOther" };
  }
  V.hsOther = hsOther;

  /* ════════════ 共通：タスク・価格表 ════════════ */
  function tasksAll() {
    try { if (typeof W.taskStats === "function") { const S = W.taskStats(); if (S && Array.isArray(S.all)) return S.all; } } catch (e) { /* 次へ */ }
    const d = DD(); const out = [];
    ((d && d.tasks) || []).forEach((t) => { out.push(t); (t.kids || []).forEach((k) => out.push(Object.assign({}, k, { who: t.who }))); });
    return out;
  }
  const openT = (t) => t && t.st !== "完了" && t.st !== "中止";
  function dueLine(t, t0) {
    const e = dOf(t.e); if (!e) return "";
    const dd = Math.round((e - t0) / 864e5);
    const tag = dd < 0 ? M((-dd) + "日過ぎ", (-dd) + " days overdue", "已过 " + (-dd) + " 天", (-dd) + " días de retraso") : dd === 0 ? M("今日まで", "due today", "今天截止", "vence hoy") : M("あと" + dd + "日", dd + " days left", "还剩 " + dd + " 天", "faltan " + dd + " días");
    return "・<b>" + md(e) + "</b>（" + (dd < 0 ? '<b style="color:var(--crit,#c62828)">' + tag + "</b>" : tag) + "）" + E(t.n) + "（" + E(t.st || "") + (t.who ? "・" + E(t.who) : "") + "）";
  }
  const usdNum = (s) => { const m = NK(s).replace(/,/g, "").match(/(?:US\$|\$)\s*(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : null; };
  // 今の商品の数量帯の単価 [{lab, p}]
  function tiers() {
    const d = DD(); if (!d || !Array.isArray(d.priceRows) || !d.priceRows.length) return [];
    const cols = d.priceCols || [];
    if (/数量|走行|帯/.test(String(cols[0] || ""))) return d.priceRows.map((r) => ({ lab: String(r[0] || ""), p: usdNum(r[1]) })).filter((x) => x.p != null);
    const row = d.priceRows.find((r) => d.sku && String(r[0]).indexOf(String(d.sku).split(" ")[0]) >= 0) || d.priceRows[0];
    const out = [];
    cols.forEach((c, i) => { if (i < 1) return; const p = usdNum(row[i]); if (p != null && !/MOQ/i.test(String(c))) out.push({ lab: String(c), p }); });
    return out;
  }
  V.tiers = tiers;
  const usd2 = (v) => "$" + (Math.round(v * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ════════════ F02 how：段取り・手順・期限・計算 ════════════ */
  const STEPRE = /段取り|手順|流れ|進め方|順番|ステップ|やり方|どうやって.{0,8}(?:輸出|送|進め)|何から|steps?\b|procedure|pasos|步骤|流程/i;
  const DUERE = /期限|いつまで|締め?切り?|期日|deadline|plazo|截止/i;
  const CALCRE = /計算|合計|全部で|何本|何個|何袋|何枚|何着|何脚|何台|かける|×|掛ける|総額|利益率|粗利|マージン|total|calcul/i;
  const LEADRE = /納期|リードタイム|lead ?time|何日で(?:出荷|届|作)/i;
  function stepsAns(q, inner) {
    const d = DD(); if (!d) return null;
    const L = [];
    let c = "";
    if (/サンプル|見本|sample|muestra/i.test(q)) {
      const T = tasksAll().filter((t) => /サンプル|見本/.test(String(t.n || ""))).sort((a, b) => String(a.s || "").localeCompare(String(b.s || "")));
      if (T.length) {
        L.push("<b>" + M("サンプルの段取り（登録のタスクの順）", "Sample steps (registered tasks, in order)", "样品的步骤（按登记的任务顺序）", "Pasos de la muestra (tareas registradas)") + "</b>");
        const t0 = today0();
        T.slice(0, 6).forEach((t, i) => L.push((i + 1) + ". " + E(t.n) + "（" + E(t.st || "") + (t.e ? "・" + M("期限 ", "due ", "期限 ", "vence ") + md(dOf(t.e) || t0) : "") + (t.who ? "・" + E(t.who) : "") + "）"));
        c = M("根拠：タスク（サンプル）", "Source: tasks (samples)", "依据：任务（样品）", "Fuente: tareas (muestras)") + " " + T.length + M("件", "", "件", "");
      } else {
        L.push(M("サンプルの作業は、登録のタスクにはまだありません。", "There are no sample tasks registered yet.", "尚未登记样品相关任务。", "Aún no hay tareas de muestras registradas."));
        L.push(M("送り方と費用は「物流」の画面（クーリエの見積）で確かめられます。", "Check how to send and the cost on the Logistics screen (courier quote).", "寄送方式和费用可在“物流”画面（快递报价）确认。", "Consulte el envío y el coste en Logística (cotización de mensajería)."));
      }
      return { a: L.join("<br>"), c: c || M("根拠：タスク 0件（サンプル）", "Source: tasks (0 for samples)", "依据：任务 0 件（样品）", "Fuente: 0 tareas de muestras") , v126: "steps" };
    }
    return null; // 全体の手順は 7つのステップの答え（下で inner に「何から始めればいい？」を聞く）
  }
  function dueAns(q) {
    const d = DD(); if (!d) return null;
    const t0 = today0();
    const all = tasksAll().filter(openT).filter((t) => dOf(t.e));
    const cs = ctysOf(q);
    const KW = (NK(q).match(/見積|PI|規制|ラベル|表示|サンプル|出荷|入金|書類|認証|契約|商談|展示会|資料|登録|申請/g) || []).filter((x, i, a) => a.indexOf(x) === i);
    const hit = (t) => { const n = String(t.n || ""); return (!cs.length || cs.some((c) => n.indexOf(c) >= 0)) && (!KW.length || KW.some((k) => n.indexOf(k) >= 0 || (k === "見積" && /PI|見積/.test(n)))); };
    let T = (cs.length || KW.length) ? all.filter(hit) : [];
    const L = [];
    const what = [].concat(cs, KW).join("・");
    if ((cs.length || KW.length) && !T.length) {
      L.push(M("「{w}」の期限は、登録のタスクにありません（分かりません）。", "No registered task has a deadline for “{w}” (unknown).", "登记的任务中没有「{w}」的期限（不明）。", "Ninguna tarea registrada tiene plazo para «{w}» (desconocido).").replace("{w}", E(what)));
      if (/見積|PI/.test(q)) L.push(M("見積書（PI）の有効期限は、「見積・契約」で見積書を作る時に決めます。", "A quote's (PI's) validity is set when you make it under “Quote & contract”.", "报价单（PI）的有效期在“报价・合同”中制作时设定。", "La validez de la cotización (PI) se fija al crearla en «Cotización y contrato»."));
      T = all;
      if (T.length) L.push(M("ほかの期限のある作業：", "Other tasks with deadlines:", "其他有期限的工作：", "Otras tareas con plazo:"));
    } else if (!T.length) T = all;
    if (!T.length) { L.push(M("期限のある作業は、登録のタスクにありません。", "No registered tasks have deadlines.", "登记的任务中没有带期限的工作。", "No hay tareas registradas con plazo.")); return { a: L.join("<br>"), c: M("根拠：タスク", "Source: tasks", "依据：任务", "Fuente: tareas"), v126: "due" }; }
    T = T.slice().sort((a, b) => (dOf(a.e) - dOf(b.e)));
    const over = T.filter((t) => dOf(t.e) < t0), next = T.filter((t) => dOf(t.e) >= t0);
    if (L.length === 0) L.push("<b>" + M("期限のある作業（登録のタスクから・今日 {d}）", "Tasks with deadlines (registered tasks; today {d})", "有期限的工作（来自登记的任务・今天 {d}）", "Tareas con plazo (tareas registradas; hoy {d})").replace("{d}", md(t0)) + "</b>");
    over.slice(0, 3).forEach((t) => L.push(dueLine(t, t0)));
    next.slice(0, Math.max(2, 5 - Math.min(3, over.length))).forEach((t) => L.push(dueLine(t, t0)));
    if (over.length) L.push(M("期限を過ぎた作業から先に進めてください。", "Start with the overdue tasks.", "请先处理已过期限的工作。", "Empiece por las tareas atrasadas."));
    if (LEADRE.test(q) && d.lead) L.push(M("納期（注文から出荷まで）：", "Lead time (order to shipment): ", "交货期（下单到出货）：", "Plazo de entrega (pedido a envío): ") + "<b>" + E(d.lead) + "</b>");
    cnt("due");
    return { a: L.join("<br>"), c: M("根拠：タスク（期限・状態・担当）・今日の日付", "Source: tasks (deadline, status, owner) and today's date", "依据：任务（期限・状态・负责人）・今天的日期", "Fuente: tareas (plazo, estado, responsable) y la fecha de hoy"), v126: "due" };
  }
  V.dueAns = dueAns;
  function leadAns() {
    const d = DD(); if (!d) return null;
    if (!d.lead) return { a: M("納期（リードタイム）は登録されていません（分かりません）。「商品情報を登録」で入れると答えられます。", "Lead time is not registered (unknown). Add it under product information.", "未登记交货期（不明）。在“登记商品信息”中填写后即可回答。", "El plazo no está registrado (desconocido). Añádalo en la información del producto."), c: M("根拠：商品マスタ（リードタイム 未登録）", "Source: product master (no lead time)", "依据：商品主数据（未登记交货期）", "Fuente: maestro (sin plazo)"), v126: "lead" };
    const L = [M("納期（注文から出荷まで）は <b>{l}</b> です（登録）。", "Lead time (order to shipment) is <b>{l}</b> (registered).", "交货期（下单到出货）为 <b>{l}</b>（登记）。", "El plazo (pedido a envío) es <b>{l}</b> (registrado).").replace("{l}", E(d.lead))];
    if (d.pol) L.push(M("出す港：", "Port: ", "出港：", "Puerto: ") + E(d.pol) + M("。船や飛行機の日数は「物流」の見積で確かめられます。", ". Check sea/air transit days in a logistics quote.", "。海运・空运天数可在“物流”报价中确认。", ". Consulte los días de tránsito en una cotización logística."));
    cnt("lead");
    return { a: L.join("<br>"), c: M("根拠：商品マスタ（リードタイム・仕出港）", "Source: product master (lead time, port)", "依据：商品主数据（交货期・出港）", "Fuente: maestro (plazo, puerto)"), v126: "lead" };
  }
  const NUMU = /(\d[\d,]*(?:\.\d+)?)\s*(本|個|袋|枚|着|脚|台|ケース|箱|カートン|cs|kg|g|L|mL|ml|セット|入り?)/g;
  // 数量 × 価格表の単価（商品代）の1行
  function goodsLine(q) {
    const N = []; let m; NUMU.lastIndex = 0; const s = NK(q);
    while ((m = NUMU.exec(s))) N.push({ v: parseFloat(m[1].replace(/,/g, "")), u: m[2] });
    const qn = N.length ? N[0].v : 0; const T = tiers();
    if (!T.length || !(qn > 0)) return "";
    const lab2n = (lab) => { const a = NK(lab).replace(/,/g, "").match(/(\d+)?\s*[〜~-]\s*(\d+)?/); if (!a) return null; return { lo: a[1] ? +a[1] : 0, hi: a[2] ? +a[2] : Infinity }; };
    const t = T.find((x) => { const r = lab2n(x.lab); return r && qn >= r.lo && qn <= r.hi; }) || T[0];
    return M("商品代：{q} × {p}（{l}）＝ <b>{t}</b>（価格表から）", "Goods: {q} × {p} ({l}) = <b>{t}</b> (price table)", "货款：{q} × {p}（{l}）＝ <b>{t}</b>（价格表）", "Mercancía: {q} × {p} ({l}) = <b>{t}</b> (tabla)").replace("{q}", qn.toLocaleString("en-US")).replace("{p}", usd2(t.p)).replace("{l}", E(t.lab)).replace("{t}", usd2(qn * t.p));
  }
  V.goodsLine = goodsLine;
  function calcAns(q, inner) {
    const d = DD(); if (!d) return null;
    const s = NK(q);
    // 利益率・粗利（原価が無いので売値は出せない。今の単価で利益率を守れる原価の上限なら計算できる）
    const pm = s.match(/(?:利益率|粗利(?:率)?|マージン)\s*(?:を)?\s*(\d+(?:\.\d+)?)\s*%/) || s.match(/(\d+(?:\.\d+)?)\s*%\s*(?:の)?(?:利益|粗利|マージン)/);
    if (pm) {
      const r = parseFloat(pm[1]) / 100; if (!(r > 0 && r < 1)) return null;
      const T = tiers();
      const L = [M("原価が登録に無いため、売値はここでは計算できません（分かりません）。", "Your cost is not registered, so the selling price cannot be calculated here (unknown).", "未登记成本，因此无法在此计算售价（不明）。", "El coste no está registrado; no se puede calcular el precio (desconocido).")];
      L.push(M("計算のしかた：売値 ＝ 原価 ÷（1 − {p}）", "Formula: price = cost ÷ (1 − {p})", "计算方法：售价 ＝ 成本 ÷（1 − {p}）", "Fórmula: precio = coste ÷ (1 − {p})").replace("{p}", String(Math.round(r * 1000) / 1000)));
      if (T.length) L.push(M("今の単価のままなら、原価が次の額以下で利益率 {pc}% 以上です：", "At your current prices, the margin is {pc}% or more if the cost is at most:", "按当前单价，成本不超过以下金额时利润率可达 {pc}% 以上：", "Con sus precios actuales, el margen es del {pc}% o más si el coste no supera:").replace("{pc}", String(Math.round(r * 1000) / 10)) + "<br>" + T.slice(0, 4).map((x) => "・" + E(x.lab) + "：" + usd2(x.p) + " → " + M("原価 ", "cost ", "成本 ", "coste ") + usd2(x.p * (1 - r))).join("<br>"));
      cnt("calcMargin");
      return { a: L.join("<br>"), c: M("根拠：価格表（数量帯の単価）・質問の利益率", "Source: price table and the margin in your question", "依据：价格表（数量段单价）・提问中的利润率", "Fuente: tabla de precios y el margen de la pregunta"), v126: "calc" };
    }
    // 数 × 数（例：1ケース24本で100ケース → 2,400本）
    const N = []; let m; NUMU.lastIndex = 0;
    while ((m = NUMU.exec(s))) N.push({ v: parseFloat(m[1].replace(/,/g, "")), u: m[2] });
    const N2 = N.filter((x) => x.v !== 1);
    if (N2.length === 2 && /合計|全部で|何本|何個|何袋|何枚|何着|何脚|何台|かける|掛ける|×|計算/.test(s) && !/いくら|円|\$|価格|値段|送料/.test(s)) {
      const inner1 = N2.find((x) => !/ケース|箱|カートン|cs/.test(x.u)) || N2[0], outer = N2.find((x) => x !== inner1) || N2[1];
      const tot = inner1.v * outer.v;
      cnt("calcMul");
      return { a: M("{a}{u} × {b}{v} ＝ <b>{t}{u}</b> です。", "{a}{u} × {b}{v} = <b>{t}{u}</b>.", "{a}{u} × {b}{v} ＝ <b>{t}{u}</b>。", "{a}{u} × {b}{v} = <b>{t}{u}</b>.").replace("{a}", inner1.v.toLocaleString("en-US")).replace(/\{u\}/g, E(inner1.u.replace(/入り?$/, ""))).replace("{b}", outer.v.toLocaleString("en-US")).replace("{v}", E(outer.u)).replace("{t}", tot.toLocaleString("en-US")) + (d.ctn ? "<br>" + M("登録の梱包：", "Registered packing: ", "登记的包装：", "Embalaje registrado: ") + E(d.ctn) : ""), c: M("根拠：質問の数の計算", "Source: calculation from your numbers", "依据：按提问中的数字计算", "Fuente: cálculo con sus números"), v126: "calc" };
    }
    // 数量 × 単価（＋送料）：商品代は価格表で計算、送料は登録の見積が無ければ分からない
    if (/送料|運賃|輸送費|物流費|込み|込で|込み?で/.test(s) && /いくら|計算|合計|総額/.test(s) && N.length >= 1) {
      const qn = N[0].v; const T = tiers();
      if (!T.length || !(qn > 0)) return null;
      const lab2n = (lab) => { const a = NK(lab).replace(/,/g, "").match(/(\d+)?\s*[〜~-]\s*(\d+)?/); if (!a) return null; return { lo: a[1] ? +a[1] : 0, hi: a[2] ? +a[2] : Infinity }; };
      const cs = ctysOf(q); const c = cs[0] || "";
      const gl = goodsLine(q); if (!gl) return null;
      const L = [gl];
      L.push(M("送料：{c}までの送料は、登録の見積が無いため分かりません。「物流」の画面で見積を取ると、商品代に足して合計が出せます。", "Freight{c2}: unknown (no registered quote). Get a quote on the Logistics screen to add it.", "运费{c2}：没有登记的报价，因此不明。在“物流”画面取得报价后即可加总。", "Flete{c2}: desconocido (sin cotización registrada). Pida una cotización en Logística.").replace("{c}", c ? E(c) : M("相手の国", "", "", "")).replace("{c2}", c ? " (" + E(c) + ")" : ""));
      cnt("calcGoods");
      return { a: L.join("<br>"), c: M("根拠：価格表（数量帯の単価）", "Source: price table (tier prices)", "依据：价格表（数量段单价）", "Fuente: tabla de precios"), v126: "calc" };
    }
    return null;
  }
  V.calcAns = calcAns;

  /* ════════════ F05 topic：値引き交渉・競合・相場 ════════════ */
  const NEGRE = /値引き|値下げ|ディスカウント|安くして|まけて|価格交渉|値段交渉|discount|descuento|折扣|降价/i;
  const COMPRE = /(?:競合|他社|ライバル|competitor|competencia|竞品)/i;
  const MKTRE = /相場|市況|値動き|価格の推移|価格動向|トレンド|market (?:price|trend)|precio de mercado|行情/i;
  function negoAns(q) {
    const d = DD(); if (!d) return null;
    const T = tiers();
    const L = ["<b>" + M("値引きの相談に使える登録データ", "Registered data you can use in a price negotiation", "可用于价格谈判的登记数据", "Datos registrados para negociar el precio") + "</b>"];
    const pm = NK(q).match(/(\d+(?:\.\d+)?)\s*[%％]/); const pc = pm ? parseFloat(pm[1]) / 100 : null;
    if (T.length) {
      if (pc && pc > 0 && pc < 1) L.push(M("{p}% 値引きすると：{a} → <b>{b}</b>（{l}）", "{p}% off: {a} → <b>{b}</b> ({l})", "降价 {p}%：{a} → <b>{b}</b>（{l}）", "{p}% de descuento: {a} → <b>{b}</b> ({l})").replace("{p}", String(Math.round(pc * 1000) / 10)).replace("{a}", usd2(T[0].p)).replace("{b}", usd2(T[0].p * (1 - pc))).replace("{l}", E(T[0].lab)));
      if (T.length >= 2) {
        const t1 = T[1]; const off = 1 - t1.p / T[0].p;
        L.push(M("価格表の数量帯：{l} なら {p}（{o}% 下がる）。値引きの代わりに「数量を {l} にすればこの単価」と返す案があります。", "Price tiers: at {l} the price is {p} ({o}% lower). Instead of a discount, you can offer this price for that quantity.", "价格表数量段：{l} 时为 {p}（低 {o}%）。可以用“数量达到 {l} 即此单价”来代替降价。", "Tramos: con {l} el precio es {p} ({o}% menos). En lugar de descontar, ofrezca ese precio por esa cantidad.").replace(/\{l\}/g, E(t1.lab)).replace("{p}", usd2(t1.p)).replace("{o}", String(Math.round(off * 1000) / 10)));
      }
    } else L.push(M("価格表が登録されていないため、値引き後の単価は分かりません。", "No price table is registered, so the discounted price is unknown.", "未登记价格表，因此不清楚降价后的单价。", "No hay tabla de precios; se desconoce el precio con descuento."));
    if (d.moq) L.push(M("最小ロット：", "MOQ: ", "最小起订量：", "Pedido mínimo: ") + E(d.moq));
    const FB = (d.fb || []).filter((f) => /価格|値段|高い|値引|単価|price/i.test([f.why, f.note, f.price, f.st].join(" "))).slice(0, 2);
    FB.forEach((f) => L.push(M("過去の記録：", "Past record: ", "过去的记录：", "Registro: ") + E([f.b, f.c].filter(Boolean).join("・")) + (f.price ? M("・提示した価格 ", ", offered ", "・报价 ", ", ofrecido ") + E(f.price) : "") + (f.why ? M("・理由 ", ", reason ", "・原因 ", ", motivo ") + E(f.why) : "")));
    L.push(M("値引きするかどうかと金額は、あなたが決めます。", "Whether and how much to discount is your decision.", "是否降价及金额由您决定。", "Usted decide si descuenta y cuánto."));
    cnt("nego");
    return { a: L.join("<br>"), c: M("根拠：価格表 ", "Source: price table ", "依据：价格表 ", "Fuente: tabla ") + (d.priceRows || []).length + M("行・商談記録 ", " rows, deal records ", " 行・商谈记录 ", " filas, registros ") + (d.fb || []).length + M("件", "", " 件", ""), v126: "nego" };
  }
  V.negoAns = negoAns;
  function marketAns(q) {
    const d = DD(); if (!d) return null;
    let S = null;
    try { if (typeof W.kbStats === "function" && d.hs) S = W.kbStats(d.hs, "X"); } catch (e) { err("mkt", e); S = null; }
    const L = ["<b>" + M("相場の変化（通関統計・日本からの輸出）", "Market trend (customs statistics, Japan's exports)", "行情变化（海关统计・日本出口）", "Tendencia (estadísticas aduaneras, exportaciones de Japón)") + "</b>" + (S && S.hs ? "　HS " + E(hsDot(S.hs)) : "")];
    const ser = S && Array.isArray(S.series) ? S.series.filter((x) => !x.partial) : [];
    if (ser.length >= 2) {
      const a = ser[ser.length - 2], b = ser[ser.length - 1];
      const fmt = (v) => (v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? "$" + Math.round(v / 1e3) + "K" : "$" + Math.round(v));
      const ch = (x, y) => { const r = y / x - 1; return (r >= 0 ? "+" : "") + (Math.round(r * 1000) / 10) + "%"; };
      L.push(M("輸出額：{y1} {a} → {y2} <b>{b}</b>（{c}）", "Exports: {y1} {a} → {y2} <b>{b}</b> ({c})", "出口额：{y1} {a} → {y2} <b>{b}</b>（{c}）", "Exportaciones: {y1} {a} → {y2} <b>{b}</b> ({c})").replace("{y1}", E(a.y)).replace("{a}", fmt(a.value)).replace("{y2}", E(b.y)).replace("{b}", fmt(b.value)).replace("{c}", ch(a.value, b.value)));
      if (a.upkg && b.upkg) L.push(M("平均単価：{y1} ${a}/kg → {y2} <b>${b}/kg</b>（{c}）", "Average price: {y1} ${a}/kg → {y2} <b>${b}/kg</b> ({c})", "平均单价：{y1} ${a}/kg → {y2} <b>${b}/kg</b>（{c}）", "Precio medio: {y1} ${a}/kg → {y2} <b>${b}/kg</b> ({c})").replace("{y1}", E(a.y)).replace("{a}", a.upkg.toFixed(2)).replace("{y2}", E(b.y)).replace("{b}", b.upkg.toFixed(2)).replace("{c}", ch(a.upkg, b.upkg)));
      L.push(M("同じ分類のほかの品も入った目安です。相手の国の店頭価格や競合の値動きは、登録データに無いため分かりません。", "This is a guide that includes other goods in the same class. Retail prices and competitors' moves abroad are not in your data (unknown).", "这是含同类其他商品的参考。对方国家的零售价和竞品价格变化不在登记数据中（不明）。", "Es una referencia que incluye otros bienes de la misma clase. Los precios minoristas y de la competencia no están en sus datos."));
    } else {
      L.push(M("この商品の HS の通関統計が足りないため、相場の変化は分かりません。", "Not enough customs statistics for this HS code, so the trend is unknown.", "该 HS 的海关统计不足，因此不清楚行情变化。", "No hay suficientes estadísticas para este HS; se desconoce la tendencia."));
      L.push(M("確かめ方：「分析」の画面の通関統計か、財務省の貿易統計で確かめてください。", "How to check: customs statistics on the Analysis screen, or Japan's trade statistics.", "确认方法：“分析”画面的海关统计，或日本财务省的贸易统计。", "Cómo comprobarlo: estadísticas en Análisis o las estadísticas comerciales de Japón."));
    }
    cnt("mkt");
    return { a: L.join("<br>"), c: M("根拠：通関統計（日本からの輸出・年ごと）", "Source: customs statistics (Japan's exports, by year)", "依据：海关统计（日本出口・按年）", "Fuente: estadísticas aduaneras (por año)"), v126: "mkt" };
  }
  V.marketAns = marketAns;
  const RISKRE = /リスク|注意点|気をつけ|危険|トラブル|risk|riesgo|风险/i;
  function riskAns(q) {
    const d = DD(); if (!d) return null;
    const c = ctysOf(q)[0] || premCty();
    const r = c ? (d.regs || {})[c] : null;
    const L = ["<b>" + M("{c}の注意点（登録データから）", "Points to watch for {c} (from your data)", "{c}的注意事项（来自登记数据）", "Puntos a vigilar en {c} (según sus datos)").replace(/\{c\}/g, E(c || M("この商品", "this product", "该商品", "este producto"))) + "</b>"];
    if (r && r.warn) L.push("・" + E(r.warn));
    if (r && r.duty) L.push("・" + M("関税 ", "Duty ", "关税 ", "Arancel ") + E(r.duty));
    const t0 = today0();
    const over = tasksAll().filter(openT).filter((t) => dOf(t.e) && dOf(t.e) < t0 && (!c || String(t.n || "").indexOf(c) >= 0 || !/[ァ-ヴー]{2,}|[一-龥]{2,}の規制/.test(""))).slice(0, 2);
    over.forEach((t) => L.push(dueLine(t, t0)));
    if (!r) L.push(M("{c}の規制は登録データにありません（分かりません）。「規制を調べる」で{c}を開くと分かります。", "{c}'s regulations are not in your data (unknown). Open {c} in “Check regulations”.", "登记数据中没有{c}的法规（不明）。在“查询法规”中打开{c}即可。", "La normativa de {c} no está en sus datos. Ábrala en «Normativa».").replace(/\{c\}/g, E(c || "")));
    L.push(M("分からない所：相手の会社の信用・為替の動きは、登録データでは分かりません（信用はバイヤーの記録、為替は「分析」で確かめる）。", "Unknown: the buyer's credit and currency moves are not in your data (check buyer records and the Analysis screen).", "不明：对方公司的信用和汇率变化不在登记数据中（信用看买家记录，汇率看“分析”）。", "Desconocido: el crédito del comprador y el tipo de cambio no están en sus datos (vea compradores y Análisis)."));
    cnt("risk");
    return { a: L.join("<br>"), c: M("根拠：規制調査（注意・関税）・タスク（期限）", "Source: regulation research and tasks", "依据：法规调查（注意・关税）・任务（期限）", "Fuente: normativa y tareas"), v126: "risk" };
  }
  V.riskAns = riskAns;

  /* ════════════ F03 easy：やさしく ════════════ */
  const EASYRE = /やさしく|易しく|優しく|簡単に|かんたんに|わかりやすく|分かりやすく|噛み砕いて|かみくだいて|難しい言葉を?使わず|専門用語を?使わず|むずかしい言葉を?使わず|初心者(?:にも|向け|でも)|素人|in plain|simply|simple words|sencill|简单|通俗/i;
  const isEasy = (V.isEasy = (q) => EASYRE.test(String(q || "")));
  const stripEasy = (q) => String(q || "").replace(/[、,]?\s*(?:を|で)?\s*(?:もっと)?(?:やさしく|易しく|優しく|簡単に|かんたんに|わかりやすく|分かりやすく|噛み砕いて|かみくだいて|難しい言葉を?使わずに?|専門用語を?使わずに?|むずかしい言葉を?使わずに?|初心者(?:にも|向け|でも)(?:わかるように|分かるように)?)\s*/g, "").trim();
  // 用語（用語集〔GL・22.20 v54 の言い直し〕）
  function glossKeys() {
    const out = [];
    try { if (typeof V54_TERM_MAP !== "undefined") Object.keys(V54_TERM_MAP).forEach((k) => out.push(k)); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    try { if (typeof GL !== "undefined") Object.keys(GL).forEach((k) => { if (out.indexOf(k) < 0) out.push(k); }); } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return out.sort((a, b) => b.length - a.length);
  }
  function glossOf(k) {
    try { if (typeof V54_TERM_MAP !== "undefined" && V54_TERM_MAP[k]) return { n: V54_TERM_MAP[k].n, t: V54_TERM_MAP[k].t }; } catch (e) { /* 次へ */ } // eslint-disable-line no-undef
    try { if (typeof GL !== "undefined" && GL[k]) return { n: k, t: GL[k] }; } catch (e) { /* 次へ */ } // eslint-disable-line no-undef
    return null;
  }
  function termsIn(q) {
    const s = NK(q); const hit = []; let rest = s;
    glossKeys().forEach((k) => {
      if (k.length < 2) return;
      const re = /^[A-Za-z/]+$/.test(k) ? new RegExp("(?<![A-Za-z])" + k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "(?![A-Za-z])", "i") : null;
      const ok = re ? re.test(rest) : rest.indexOf(k) >= 0;
      if (ok) { hit.push(k); rest = re ? rest.replace(re, " ") : rest.split(k).join(" "); }
    });
    return hit;
  }
  V.termsIn = termsIn;
  const EXPLRE = /とは|って何|ってなに|何ですか|なんですか|意味|違い|ちがい|教えて|説明|what is|difference|qué es|diferencia|是什么|区别/i;
  // 用語だけを聞く質問か（用語と助詞・聞き方を除くと、ほとんど何も残らない）
  function pureTerm(q, T) {
    let r = NK(stripEasy(q));
    T.forEach((k) => { r = r.split(k).join(" "); });
    r = r.replace(/教えて(?:ください|下さい)?|とは|何ですか|なんですか|って何|ってなに|意味|違い|ちがい|説明(?:して)?|ください|について|それぞれ|何|what is|the difference|difference|between|explain|qué es|diferencia|是什么|区别|[のとやをはがもってにでへ、,。？?！!\s]/gi, "");
    return Array.from(r).length <= 2;
  }
  V.pureTerm = pureTerm;
  function glossAns(q, easy) {
    const T = termsIn(q).slice(0, 4);
    if (!T.length || !EXPLRE.test(q) || !pureTerm(q, T)) return null;
    if (T.length < 2 && !easy) return null; // 1つの用語のふつうの質問は、今までの答え（用語集の窓）のまま
    const d = DD();
    const L = [];
    if (easy) L.push("<b>" + M("やさしい言葉で（用語集から）", "In plain words (from the glossary)", "用简单的话说（来自术语表）", "En palabras sencillas (del glosario)") + "</b>");
    T.forEach((k) => { const g = glossOf(k); if (g) L.push("・<b>" + E(g.n) + "</b>：" + E(g.t)); });
    if (T.length >= 2 && /違い|ちがい|比べ|difference|diferencia|区别/i.test(q)) L.push(M("違いは、上の「どこまで売り手が費用と責任を持つか」です。", "The difference is how far the seller pays and bears the risk (above).", "区别在于卖方承担费用和责任到哪里为止（见上）。", "La diferencia es hasta dónde paga y asume el riesgo el vendedor."));
    try { if (d && d.term && T.some((k) => /インコタームズ|FOB|CIF|CFR|EXW|DAP|DDP|建値/.test(k))) L.push(M("この商品の登録の取引条件：", "This product's registered terms: ", "本商品登记的交易条件：", "Condición registrada: ") + "<b>" + E(d.term) + "</b>"); } catch (e) { /* 無ければ書かない */ }
    if (L.length <= (easy ? 1 : 0)) return null;
    cnt("gloss");
    return { a: L.join("<br>"), c: M("根拠：用語集「", "Source: glossary “", "依据：术语表「", "Fuente: glosario «") + E(T.join("」「")) + M("」", "”", "」", "»"), v126: "gloss" };
  }
  V.glossAns = glossAns;
  // 答えの中の専門用語に短い説明（最初の1回だけ・日本語の時だけ）
  const PLAIN = [
    ["通関", "税関の手続き"], ["関税率", "輸入の時にかかる税の割合"], ["関税", "輸入の時にかかる税"], ["リードタイム", "注文から出荷までの日数"], ["MOQ", "いちばん少ない注文の数"],
    ["インボイス", "代金と中身を書いた送り状"], ["パッキングリスト", "箱の中身の明細"], ["原産地証明書", "日本で作ったと示す書類"], ["繁体字", "台湾・香港で使う漢字"],
    ["査験", "輸入の時の検査"], ["HSコード", "品目の番号"], ["T/T", "銀行振込"], ["L/C", "銀行が支払いを約束する書類"], ["デミニマス", "少額の荷物の免税"],
    ["FOB", "日本の港で船に積むまで売り手が持つ条件"], ["CIF", "相手の港までの運賃と保険を売り手が持つ条件"], ["DDP", "相手の指定の場所まで関税も売り手が持つ条件"], ["EXW", "自社で渡す条件"],
    ["輸入者", "相手の国で荷物を受け取る会社"], ["INCI", "化粧品の成分の国際的な名前"], ["HACCP", "食品の衛生管理のしくみ"], ["ライセンス", "許可"],
  ];
  function plainify(r) {
    if (!r || typeof r.a !== "string" || lang() !== "ja") return r;
    if (r.a.indexOf("v126aiq-easy") >= 0) return r;
    const done = new Set();
    const parts = r.a.split(/(<[^>]+>)/);
    let inA = 0;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.charAt(0) === "<") { if (/^<a[\s>]|^<button/i.test(p)) inA++; else if (/^<\/a>|^<\/button>/i.test(p)) inA = Math.max(0, inA - 1); continue; }
      if (inA || !p) continue;
      let t = p;
      PLAIN.forEach(([k, v]) => {
        if (done.has(k)) return;
        const re = /^[A-Za-z/]+$/.test(k) ? new RegExp("(?<![A-Za-z])" + k.replace(/[/]/g, "\\/") + "(?![A-Za-z（(])") : new RegExp(k + "(?![（(]|率)");
        const m = re.exec(t);
        if (m) { t = t.slice(0, m.index + k.length) + "（" + v + "）" + t.slice(m.index + k.length); done.add(k); if (k === "関税率") done.add("関税"); }
      });
      parts[i] = t;
    }
    if (!done.size) return r;
    cnt("plain");
    return Object.assign({}, r, { a: '<span class="v126aiq-easy"></span>' + parts.join(""), c: String(r.c || "") + M("（むずかしい言葉に説明をつけました）", "", "", "") });
  }
  V.plainify = plainify;

  /* ════════════ 質問の振り分け（今までの答えのすり替わりを止める所だけ） ════════════ */
  function kindOf(q) {
    const s = NK(q);
    const A = W.V125AIQ;
    const prc = A && typeof A.isPrc === "function" && A.isPrc(s), cty = A && typeof A.isCtyPrice === "function" && A.isCtyPrice(s);
    if (NEGRE.test(s)) return "nego";
    if (COMPRE.test(s) && /高い|安い|価格|値段|price|precio/.test(s)) return "comp";
    if (MKTRE.test(s) && !prc && !cty && !/運賃|送料|物流|輸送|フレート|freight|為替|レート/.test(s)) return "mkt";
    if (CALCRE.test(s) && /\d/.test(s)) return "calc";
    if (DUERE.test(s) && !/賞味期限|消費期限|使用期限|有効期限/.test(s)) return "due";
    if (STEPRE.test(s)) return "steps";
    if (LEADRE.test(s) && !/いくら|価格|単価/.test(s)) return "lead";
    if (RISKRE.test(s) && !/リスク(?:の)?(?:ある|が高い)?(?:国|バイヤー)/.test(s)) return "risk";
    return "";
  }
  V.kindOf = kindOf;
  // 自分の答え（同期）。null なら今までの答え
  function mine(q, inner, opts) {
    const k = kindOf(q);
    if (!k) return null;
    if (k === "nego" && on("topic")) return negoAns(q);
    if (k === "mkt" && on("topic")) return marketAns(q);
    if (k === "comp" && on("topic")) {
      const a = negoAns(q);
      let st = null;
      try { st = typeof W.ansStrength === "function" ? W.ansStrength() : (inner ? inner("強みは？") : null); } catch (e) { err("str", e); st = null; }
      return thenMap(st, (s) => {
        const L = [];
        if (s && !isNo(s)) L.push(String(s.a));
        if (a) { const T = tiers(); if (T.length >= 2) L.push(M("価格で返すなら：", "If you answer on price: ", "如果用价格回应：", "Si responde con el precio: ") + T.map((x) => E(x.lab) + " " + usd2(x.p)).join("／") + M("（数量で単価が下がる）", " (lower price for larger quantities)", "（数量越大单价越低）", " (más cantidad, menor precio)")); }
        if (!L.length) return null;
        cnt("comp");
        return { a: L.join("<br><br>"), c: M("根拠：強み（商品マスタ）・価格表", "Source: strengths and price table", "依据：优势（商品主数据）・价格表", "Fuente: puntos fuertes y tabla de precios"), v126: "comp" };
      });
    }
    if (!on("how")) return null;
    if (k === "calc") return calcAns(q, inner);
    if (k === "due") return dueAns(q);
    if (k === "lead") return leadAns();
    if (k === "steps") return stepsAns(q, inner);
    if (k === "risk" && on("multi")) return riskAns(q);
    return null;
  }
  V.mine = mine;
  // 全体の手順（何から始めればいい？の答え＝画面の7つのステップ）を「手順」の答えにする
  function stepsAll(r0, inner) {
    if (!inner) return r0;
    // 「何から始めればいい？」の答え（22.19 v119 の7つのステップ）は、いちばん外の brain が作る
    const q1 = M("何から始めればいい？", "Where should I start?", "从哪里开始？", "¿Por dónde empiezo?");
    let r;
    try { r = typeof W.brain === "function" ? W.brain(q1) : inner(q1); } catch (e) { err("stepsAll", e); r = inner(q1); }
    return thenMap(r, (x) => {
      if (!x || isNo(x)) return r0;
      cnt("stepsAll");
      return Object.assign({}, x, { a: "<b>" + M("輸出の手順は、画面の7つのステップの順です。", "The export steps follow the 7 steps on screen.", "出口步骤按画面上的 7 个步骤进行。", "Los pasos de exportación siguen los 7 pasos de la pantalla.") + "</b><br>" + String(x.a) });
    });
  }

  // AI が使えるか（使えない・上限・断った時は、登録データの答え＝内蔵エンジン）
  function aiOnline() {
    try { if (typeof v92aiOnline === "function") return !!v92aiOnline(); } catch (e) { /* 次へ */ } // eslint-disable-line no-undef
    try { return typeof W.ppReady === "function" && !!W.ppReady(); } catch (e) { return false; }
  }
  // AI の契約の上限（22.23 V123FIX.capQ・22.25 V125AIQ.capNow と同じ物差し）
  function capQ() {
    try { const A = W.V125AIQ; if (A && A !== false && typeof A.capNow === "function") return !!A.capNow(); } catch (e) { /* 次へ */ }
    try { const C = W.V123FIX; if (C && C !== false && C.sw !== false && typeof C.capQ === "function") return !!C.capQ(); } catch (e) { /* 次へ */ }
    try { const A = W.V118AIW; if (A && typeof A.qAll === "function") return !!A.qAll(); } catch (e) { /* 次へ */ }
    return false;
  }
  V.capQ = capQ;
  function offHas(k) { try { return typeof V92AI !== "undefined" && V92AI && V92AI.offQ && V92AI.offQ.has(k); } catch (e) { return false; } } // eslint-disable-line no-undef
  let depth = 0;
  // 入れ所：21.92 の登録データの答え（v92aiOffline が呼ぶ __v92aiBr）。AI が断った・上限・使えない時に、ここで答える。
  // AI が答える時（会話の欄・AI が使える）は通さない（F01 の登録の商品の HS だけは、AI が使える時も登録の表で答える）。
  function wrapOff() {
    try {
      if (typeof __v92aiBr !== "function") return false; // eslint-disable-line no-undef
      if (__v92aiBr.__v126aiq) return true; // eslint-disable-line no-undef
      const i0 = __v92aiBr; // eslint-disable-line no-undef
      const g = function (q, opts) {
        const self = this, args = arguments;
        if (!on() || typeof q !== "string" || depth > 2) return i0.apply(self, args);
        depth++;
        try {
          const k = String(q);
          const raw = String((opts && opts.raw) || k).split(/\n\n|\n=== /)[0].trim();
          const isOff = offHas(k);
          const builtin = isOff || !aiOnline();
          cnt(isOff ? "inOff" : builtin ? "inDown" : "inAI");
          const inner = (qq) => { try { if (typeof v92aiOffline === "function") return v92aiOffline(qq); } catch (e) { /* 次へ */ } return i0.call(self, qq, { raw: qq }); }; // eslint-disable-line no-undef
          // F01：別の商品の HS（登録の商品なら、AI が使える時も登録の表で）
          const h = hsOther(raw, { online: !builtin }); if (h) return h;
          if (!builtin) return i0.apply(self, args);
          // F03：やさしく
          if (on("easy") && isEasy(raw)) {
            const q2 = stripEasy(raw) || raw;
            const gl = glossAns(raw, true);
            if (gl) return gl;
            const r2 = mine(q2, inner, opts);
            const base = r2 != null ? r2 : (q2 !== raw ? g.call(self, q2, Object.assign({}, opts || {}, { raw: q2 })) : i0.apply(self, args));
            return thenMap(base, (x) => { try { return plainify(x); } catch (e) { err("plain", e); return x; } });
          }
          // F04：いくつもの用語の違い
          if (on("multi")) { const gl = glossAns(raw, false); if (gl) return gl; }
          // F04：いくつも聞く質問は 22.20 v70mkt（分け方を足した形）にまかせる
          if (on("multi")) { let P = null; try { P = typeof W.v70mktSplit === "function" ? W.v70mktSplit(raw) : null; } catch (e) { P = null; } if (P && P.length >= 2) { cnt("toV70"); return i0.apply(self, args); } }
          // F02・F05：すり替わる質問
          const m = mine(raw, inner, opts);
          if (m) return m;
          if (on("how") && kindOf(raw) === "steps" && !/^(?:何から始めればいい？|Where should I start\?)$/.test(raw)) {
            const r = i0.apply(self, args);
            return thenMap(r, (x) => (isNo(x) ? stepsAll(x, inner) : x));
          }
        } catch (e) { err("off", e); } finally { depth--; }
        return i0.apply(self, args);
      };
      g.__v126aiq = 1; g.__orig = i0;
      Object.keys(i0).forEach((kk) => { try { if (!(kk in g)) g[kk] = i0[kk]; } catch (e) { /* 印だけ */ } });
      __v92aiBr = g; // eslint-disable-line no-undef
      return true;
    } catch (e) { err("wrapOff", e); return false; }
  }
  V.wrapOff = wrapOff;
  // いちばん外の brain：22.13 v113 の「AI の答えに『国』が出てこなかったため…」で、足した答えが上の答えと同じ時だけ外す
  // （上限の時は、上の答えも足す答えも登録データの同じ答えになり、同じ文が2回出る）
  function dedupe(x) {
    try {
      if (!on("dup") || !x || typeof x.a !== "string" || x.a.indexOf("v113ai-more") < 0) return x;
      const box = DOC.createElement("div"); box.innerHTML = x.a;
      const more = box.querySelector(".v113ai-more"); if (!more) return x;
      more.remove();
      const main = (box.textContent || "").replace(/\s+/g, "");
      let n = 0;
      more.querySelectorAll(".v92ai-mc").forEach((mc) => {
        const c = mc.cloneNode(true); const h = c.querySelector("p"); if (h) h.remove();
        const t = (c.textContent || "").replace(/\s+/g, "");
        if (t && main.indexOf(t) >= 0) { mc.remove(); n++; }
      });
      if (!n) return x;
      cnt("dedupe", n);
      const box2 = DOC.createElement("div"); box2.innerHTML = x.a;
      const m2 = box2.querySelector(".v113ai-more");
      if (m2) { if (more.querySelector(".v92ai-mc")) m2.replaceWith(more); else m2.remove(); }
      return Object.assign({}, x, { a: box2.innerHTML });
    } catch (e) { err("dedupe", e); return x; }
  }
  V.dedupe = dedupe;
  function wrapBrain() {
    try {
      const b0 = W.brain;
      if (typeof b0 !== "function" || b0.__v126aiq) return;
      const g = function () {
        const r = b0.apply(this, arguments);
        if (!on("dup")) return r;
        try { return thenMap(r, dedupe); } catch (e) { err("brain", e); return r; }
      };
      g.__v126aiq = 1;
      Object.keys(b0).forEach((k) => { try { if (!(k in g)) g[k] = b0[k]; } catch (e) { /* 印だけ */ } });
      try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.brain !== g) W.brain = g;
    } catch (e) { err("wrapBrain", e); }
  }

  /* ════════════ F04 multi：「AとBとC」の分け方を足す（22.20 v70mkt の形で答える） ════════════ */
  const TOP = [
    { k: "price", re: /価格|値段|単価/ }, { k: "moq", re: /最小ロット|最低ロット|最小発注(?:数量)?|MOQ|ロット/i }, { k: "lead", re: /納期|リードタイム/ },
    { k: "duty", re: /関税/ }, { k: "docs", re: /必要書類|書類/ }, { k: "label", re: /ラベル表示|ラベル|表示/ }, { k: "due", re: /期限|締め?切り?|いつまで/ },
    { k: "risk", re: /リスク|注意点|気をつけること/ }, { k: "cert", re: /認証/ }, { k: "frt", re: /送料|運賃|物流費/ }, { k: "reg", re: /規制/ }, { k: "hs", re: /HSコード|HS/i },
  ];
  const TOPALT = "価格|値段|単価|最小ロット|最低ロット|最小発注数量|最小発注|MOQ|ロット|納期|リードタイム|関税|必要書類|書類|ラベル表示|ラベル|表示|期限|締め切り|締切|リスク|注意点|気をつけること|認証|送料|運賃|物流費|規制|HSコード";
  const LISTRE = new RegExp("((?:" + TOPALT + ")(?:の(?:注意点|決まり))?)((?:(?:と|や|、|および|及び)(?:" + TOPALT + ")(?:の(?:注意点|決まり))?)+)$", "i");
  function splitMore(q) {
    const s = NK(q).trim();
    if (s.length < 4 || s.length > 200) return null;
    const body = s.replace(/(?:を|は|って|について)?\s*(?:教えて(?:ください|下さい)?|知りたい(?:です)?|確認したい(?:です)?|お願いします|ですか|は？)?\s*[。？?！!]*$/, "").replace(/(?:を|は|って|について)$/, "");
    const m = LISTRE.exec(body);
    if (!m) return null;
    const pre = body.slice(0, m.index);
    if (/[。？?！!]/.test(pre)) return null;
    const list = (m[1] + m[2]).split(/と|や|、|および|及び/).map((x) => x.trim()).filter(Boolean);
    if (list.length < 2 || list.length > 5) return null;
    const ks = list.map((p) => { const t = TOP.find((x) => x.re.test(p)); return t ? t.k : ""; });
    if (ks.some((k) => !k) || new Set(ks).size < 2) return null;
    // 規制の表で1つに答えられる組（関税・書類・規制・表示・認証だけ）は分けない（今までの答えのまま）
    if (ks.every((k) => /^(?:duty|docs|reg|label|cert)$/.test(k))) return null;
    cnt("splitMore");
    return list.map((p) => pre + p);
  }
  V.splitMore = splitMore;
  const WHERE = {
    duty: ["「規制を調べる」でその国を開くと分かります", "Open the country in “Check regulations”"], docs: ["「規制を調べる」でその国を開くと分かります", "Open the country in “Check regulations”"],
    reg: ["「規制を調べる」でその国を開くと分かります", "Open the country in “Check regulations”"], label: ["「規制を調べる」の表示の決まりで確かめられます", "Check labeling rules in “Check regulations”"],
    cert: ["「規制を調べる」で確かめられます", "Check in “Check regulations”"], price: ["「商品情報 › 価格表」で入れると答えられます", "Add it under product information › price table"],
    moq: ["「商品情報を登録」で入れると答えられます", "Add it under product information"], lead: ["「商品情報を登録」で入れると答えられます", "Add it under product information"],
    frt: ["「物流」の画面で見積を取ると分かります", "Get a quote on the Logistics screen"], due: ["「タスク」の画面で期限を入れると答えられます", "Add deadlines on the Tasks screen"],
    risk: ["「規制を調べる」の注意点で確かめられます", "Check the notes in “Check regulations”"], hs: ["税関の事前教示で確かめてください", "Ask Japan Customs for an advance ruling"],
  };
  function whereOf(p) { const t = TOP.find((x) => x.re.test(p)); const w = t ? WHERE[t.k] : null; return w ? M("確かめ方：" + w[0], "How to check: " + w[1], "确认方法：" + w[1], "Cómo comprobarlo: " + w[1]) : M("確かめ方：AI が上限から戻ったら「もう一度 AI に聞く」で聞けます", "How to check: ask again when the AI is back", "确认方法：AI 恢复后可“再问一次 AI”", "Cómo comprobarlo: pregunte de nuevo cuando vuelva la IA"); }
  function wrapSplit() {
    try {
      const s0 = W.v70mktSplit;
      if (typeof s0 !== "function" || s0.__v126aiq) return;
      const g = function (q) {
        const r = s0.apply(this, arguments);
        if (r || !on("multi")) return r;
        try { if (isHsQ(q) && hsOther(q)) return r; return splitMore(q); } catch (e) { err("split", e); return r; }
      };
      g.__v126aiq = 1;
      try { v70mktSplit = g; } catch (e) { W.v70mktSplit = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v70mktSplit !== g) W.v70mktSplit = g;
    } catch (e) { err("wrapSplit", e); }
  }
  function wrapPart() {
    try {
      const p0 = W.v70mktPart;
      if (typeof p0 !== "function" || p0.__v126aiq) return;
      const g = async function (part, inner) {
        if (on("multi")) {
          try {
            const k = kindOf(part);
            let mm = null;
            if (k === "risk") mm = riskAns(part);
            else if (k === "lead") mm = leadAns();
            else if (k === "due") mm = dueAns(part);
            else if (k) mm = await Promise.resolve(mine(part, inner, null));
            if (mm && typeof mm.a === "string") { const t = txtOf(mm.a); cnt("part"); return { h: mm.a, t, unk: /分かりません/.test(t.slice(0, 60)) ? 1 : 0, keys: [] }; }
          } catch (e) { err("part", e); }
        }
        const r = await p0.apply(this, arguments);
        try {
          if (on("multi") && r && r.unk && typeof r.h === "string" && r.h.indexOf("v126aiq-where") < 0) {
            const w = whereOf(String(part));
            return Object.assign({}, r, { h: r.h + '<br><span class="v126aiq-where">' + E(w) + "</span>", t: String(r.t || "") + " " + w });
          }
        } catch (e) { err("partW", e); }
        return r;
      };
      g.__v126aiq = 1;
      try { v70mktPart = g; } catch (e) { W.v70mktPart = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.v70mktPart !== g) W.v70mktPart = g;
    } catch (e) { err("wrapPart", e); }
  }

  // 入れ所（2）：内蔵エンジンの中（detectIntent・ansFallback）。上限で AI が断った時、元の brain が自分で作る答え（21.x の __brainB4pplx）もここを通る
  function myCore(q) {
    if (!on() || typeof q !== "string") return null;
    const raw = String(q).split(/\n\n|\n=== /)[0].trim();
    if (!raw) return null;
    const h = hsOther(raw, { online: false }); if (h) return h;
    if (on("easy") && isEasy(raw)) {
      const gl = glossAns(raw, true); if (gl) return gl;
      const q2 = stripEasy(raw) || raw;
      const m2 = mine(q2, null, null);
      if (m2) return thenMap(m2, plainify);
      if (q2 !== raw && typeof __brainB4pplx === "function") return { lazy: () => { cnt("easyCore"); return thenMap(__brainB4pplx(q2), (x) => plainify(x)); } }; // eslint-disable-line no-undef
      return null;
    }
    if (on("multi")) { const gl = glossAns(raw, false); if (gl) return gl; }
    if (on("multi")) { let P = null; try { P = typeof W.v70mktSplit === "function" ? W.v70mktSplit(raw) : null; } catch (e) { P = null; } if (P && P.length >= 2) return null; }
    const m = mine(raw, null, null);
    if (m) return m;
    if (on("how") && kindOf(raw) === "steps" && !/^(?:何から始めればいい？|Where should I start\?)$/.test(raw)) return { lazy: () => stepsAll(null, (qq) => (typeof W.brain === "function" ? W.brain(qq) : null)) };
    return null;
  }
  V.myCore = myCore;
  let coreQ = null, coreA = null;
  function wrapCore() {
    try {
      const di = W.detectIntent;
      if (typeof di === "function" && !di.__v126aiq) {
        const g = function (q) {
          try {
            coreQ = null; coreA = null;
            const r = myCore(q);
            if (r) { coreQ = q; coreA = r; cnt("core"); return null; }
          } catch (e) { err("coreDi", e); }
          return di.apply(this, arguments);
        };
        g.__v126aiq = 1;
        try { detectIntent = g; } catch (e) { W.detectIntent = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.detectIntent !== g) W.detectIntent = g;
      }
      const fb = W.ansFallback;
      if (typeof fb === "function" && !fb.__v126aiq) {
        const g = function (q) {
          try {
            if (coreA && coreQ === q) { let r = coreA; coreQ = null; coreA = null; if (typeof r.lazy === "function") r = r.lazy(); const self = this; return thenMap(r, (x) => (x && typeof x.a === "string" ? x : fb.apply(self, [q]))); }
          } catch (e) { err("coreFb", e); }
          return fb.apply(this, arguments);
        };
        g.__v126aiq = 1;
        try { ansFallback = g; } catch (e) { W.ansFallback = g; } // eslint-disable-line no-global-assign, no-undef
        if (W.ansFallback !== g) W.ansFallback = g;
      }
    } catch (e) { err("wrapCore", e); }
  }

  // 22.0x の物流の登録レートの答え（shipRateAsk）：値引き・競合の質問に運賃の見積を返さない／送料込みの計算には商品代の1行を足す
  function wrapShip() {
    try {
      const s0 = W.shipRateAsk;
      if (typeof s0 !== "function" || s0.__v126aiq) return;
      const g = function (q) {
        let k = "";
        try { k = on() ? kindOf(String(q || "")) : ""; } catch (e) { k = ""; }
        if (on("topic") && (k === "nego" || k === "comp")) { cnt("shipSkip"); return null; }
        // 「この商品の相場」は物流の見積の比べ（22.0x fwdq）ではなく通関統計で答える（物流の言葉がある時は今までどおり）
        if (on("topic") && k === "mkt" && !/送料|運賃|物流|輸送|見積|RQ-|LCL|FCL|航空|海上|船|倉庫|freight|shipping|运费|物流|flete/i.test(String(q || ""))) { cnt("shipSkip"); return null; }
        const r = s0.apply(this, arguments);
        try {
          if (on("how") && k === "calc" && r && typeof r.a === "string" && r.a.indexOf("v126aiq-goods") < 0) {
            const gl = goodsLine(String(q));
            if (gl) { cnt("shipGoods"); return Object.assign({}, r, { a: '<p class="v126aiq-goods">' + gl + "<br>" + E(M("送料は、下の物流の登録レートの概算です（関税・現地の費用は別）。", "Freight: see the estimate from registered rates below (duties and local costs not included).", "运费见下方按登记费率的概算（不含关税和当地费用）。", "Flete: vea la estimación con tarifas registradas abajo (sin aranceles ni costes locales).")) + "</p>" + r.a }); }
          }
        } catch (e) { err("ship", e); }
        return r;
      };
      g.__v126aiq = 1;
      try { shipRateAsk = g; } catch (e) { W.shipRateAsk = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.shipRateAsk !== g) W.shipRateAsk = g;
    } catch (e) { err("wrapShip", e); }
  }
  // 22.11 全社知識プール（l211PoolAsk）：「この商品の相場」は通関統計の推移で答える（他社・全社と聞かれた時だけプール）
  //  （22.00 の poolAsk〔匿名ダイジェスト〕と 22.11 の l211PoolAsk の両方）
  const OTHERS = /(他社|全社|みんな|他の(会社|企業|ユーザー)|一般的|業界|全ユーザー|ベンチマーク|よくある)/;
  function wrapPool() {
    try {
      ["l211PoolAsk", "poolAsk"].forEach((nm) => {
        const p0 = W[nm];
        if (typeof p0 !== "function" || p0.__v126aiq) return;
        const g = function (q) {
          try { const s = String(q || ""); if (on("topic") && kindOf(s) === "mkt" && !OTHERS.test(s)) { cnt("poolSkip"); return null; } } catch (e) { err("pool", e); }
          return p0.apply(this, arguments);
        };
        g.__v126aiq = 1;
        if (nm === "l211PoolAsk") { try { l211PoolAsk = g; } catch (e) { W.l211PoolAsk = g; } } // eslint-disable-line no-global-assign, no-undef
        else { try { poolAsk = g; } catch (e) { W.poolAsk = g; } } // eslint-disable-line no-global-assign, no-undef
        if (W[nm] !== g) W[nm] = g;
      });
    } catch (e) { err("wrapPool", e); }
  }

  function install() {
    if (V.sw === false) return;
    wrapCore(); wrapShip(); wrapPool(); wrapOff(); wrapBrain(); wrapSplit(); wrapPart();
  }
  V.install = install;
  install();
  W.addEventListener("load", () => { setTimeout(install, 0); setTimeout(install, 2500); }, { once: true });
})();
