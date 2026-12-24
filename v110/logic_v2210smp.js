/* 22.10 smp：業種ごとの見本データの充実度をそろえる・家具の見本を足す（最上位 window.V110SMP・最後のエラーは V110SMP.err）
   UAT22 の比較レポート7章「見本商品は13件で家具に当たる商品が無い」「業種によるスコアの差は UI ではなく見本データの充実度の差」への対応。
   土台・ほかの層は書き換えない（足すだけ・前の関数を控えてから包む・印 __v110smp・何度通っても同じ結果）。
   (1) 家具の見本（架空の会社）：SAMPLES2.furn（株式会社キノメ家具製作所・無垢材ダイニングチェア ナラ（板座）・HS 9401.69）
       → 今の「サンプルで試す」の仕組みにそのまま乗る（商品の切り替え〔#psw の s2:furn〕・見本の窓の「生活用品」・ダッシュボードの商品の一覧）。13件 → 14件。
       業種の印（CATMETA.furn 🪑）・見本の窓の並び（V92_GROUPS の生活用品の smp に s2:furn）。
   (2) 家具の規制のひな形（RD2.furn）：アメリカ・台湾・シンガポール・香港。出どころで確かめた所だけ値・ほかは「要確認」。
       手続きの名前は土台の書類の表（V85DOC の ISPM15・LACEY）と同じ名前にする（訳・書類の画面とそろう）。種類（V54R_KIND）と説明（V54R_DESC）を足す。
       出どころ：関税＝日本の実行関税率表 第94類（2026-01-01）・USITC HTS 9401.69.60（General: Free）・シンガポール税関（課税は酒・たばこ・自動車・石油だけ）・香港税関（関税なし）。
       木材こん包材＝IPPC ISPM No.15・農林水産省 植物防疫所「木材こん包材」（アメリカ・台湾の国別のページ）。米国の TSCA Title VI＝EPA。レイシー法＝USDA APHIS（土台の V85DOC の LACEY と同じ）。
   (3) デモ（体験用コード）だけ：家具の見本にも、日用雑貨・中古車・アパレル・医療衛生と同じ v107buy の仕組み（V107BUY.SMP4）で見本のバイヤー5社・商談の記録5件を入れる（head "K"・MY-SMPK01〜05）。
   (4) デモ（体験用コード）だけ：見本の5業種（日用雑貨・中古車・アパレル・医療衛生・家具）の「見積提示」の相手に、商談の記録の条件から見積の下書き（TEN.v101q[相手の id]・印 v110smp）を入れる。
       商流は「直接貿易」（見本の決め）。送らない・同期サーバーへ書かない（この層は保存も同期も呼ばない）。
   (5) デモ（体験用コード）だけ：見本の商品に STANDAGE の担当（担当CS・FS・海外拠点）とお客様のタスク（いまやっていること3・最近終わったこと3・お客様3）を TEN.xtasks に（印 v110smp・1回だけ）。
       12/7 システム会議 A（ball がホームの上に「STANDAGE がいまやっていること」「最近終わったこと」を出す）。人の名前は入れない（役割だけ）。
   (6) デモ（体験用コード）だけ：家具の見本の会社は 3 商品（いす・カウンタースツール・ダイニングベンチ。どれも HS 9401.69）× 販売先 3 か国（アメリカ・台湾・シンガポール）。
       12/7 システム会議 G（調べものの既定は 3 商品 × 3 か国）。家具の見本を初めて開いたとき、土台の pushTen のあとに同じ会社の2商品を足す（保存は土台の saveTen）。
   切り替え：V110SMP.sw（＝.opt）の furn・regs・buy・quote・task・sib（false でその足しを外す＝足す前の動き。V110SMP.apply() で当て直す）。
   国の分析（STEP 02）・営業資料・契約書の確認は AI の結果なので、見本には作らない（架空の点数を作らない）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110SMP && W.V110SMP.__logic) return;
  const V = (W.V110SMP = W.V110SMP || {});
  V.__logic = 1;
  V.v = "22.10";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { furn: 0, regs: 0, buy: 0, q: 0, qTen: 0, task: 0, taskTen: 0, sib: 0, chk: 0, render: 0 };
  V.sw = Object.assign({ furn: true, regs: true, buy: true, quote: true, task: true, sib: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } };
  const smp2 = () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : null; } catch (e) { return null; } };
  const cmetaT = () => { try { return typeof CATMETA !== "undefined" && CATMETA ? CATMETA : null; } catch (e) { return null; } };
  const rd2 = () => { try { return typeof RD2 !== "undefined" && RD2 ? RD2 : null; } catch (e) { return null; } };
  const kindT = () => { try { return typeof V54R_KIND !== "undefined" && Array.isArray(V54R_KIND) ? V54R_KIND : null; } catch (e) { return null; } };
  const descT = () => { try { return typeof V54R_DESC !== "undefined" && Array.isArray(V54R_DESC) ? V54R_DESC : null; } catch (e) { return null; } };
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const demoAdm = () => { try { return typeof V57DEMO !== "undefined" && V57DEMO && !!V57DEMO.adm; } catch (e) { return false; } };
  /* eslint-enable no-undef */
  // デモ（体験用コード）だけ。初期状態の編集中（STANDAGE の管理者）は除く（v107buy と同じ）
  const trial = () => { const S = ses(); return !!(S && window.BCPUB && window.BCPUB.k(S.code) === "t" && !demoAdm()); };
  V.trial = trial;

  /* ═════════ (1) 家具の見本（架空の会社・架空の商品） ═════════ */
  const ISPM = "木材こん包材の消毒と表示（ISPM No.15）";          // 土台の V85DOC の ISPM15 と同じ名前
  const LACEY = "米国レイシー法の申告データ（木材・植物の製品）";  // 土台の V85DOC の LACEY と同じ名前
  V.ISPM = ISPM; V.LACEY = LACEY;
  const FURN = {
    key: "furn", cat: "家具", co: "株式会社キノメ家具製作所", coEn: "KINOME FURNITURE WORKS Co., Ltd.",
    city: "岐阜県高山市", item: "無垢材ダイニングチェア ナラ（板座）", itemEn: "Solid Oak Dining Chair (Wooden Seat)",
    sku: "KN-DC01", hs: "9401.69", file: "キノメ家具_輸出用商品資料.xlsx",
    tagline: "国産ナラ無垢材・ほぞ組み・植物オイル仕上げ・ノックダウン梱包",
    strengths: [["国産ナラの無垢材だけで作る（合板・MDF は使わない）", "樹種（ナラ・Quercus 属）と伐採国（日本）を書類で示せる。木材の申告を求める国の輸入者に渡しやすい"],
      ["ほぞ組み＋金具のノックダウン構造", "2脚を1箱に入れて運べる。組立ては六角レンチ1本で約10分（取扱説明は英語つき）"],
      ["植物オイル仕上げ（ウレタン塗装も選べる）", "木の手ざわりを残す仕上げ。飲食店向けには、汚れに強いウレタン塗装を選べる"],
      ["座高・色の別注は50脚から", "ホテル・レストランの改装に合わせて、座高（430〜460mm）と色（3色）を変えられる"],
      ["木製パレットは熱処理（HT）済み・IPPC マーク付き", "ISPM No.15 に合わせた木材こん包材で出荷する（パレットの消毒と表示）"]],
    priceCols: ["数量帯", "単価(FOB)", "備考"],
    priceRows: [["〜49脚", "US$185.00", "植物オイル仕上げ"], ["50〜199脚", "US$168.00", "色・座高の別注可"], ["200脚〜", "US$152.00", "ホテル・レストラン向け"]],
    dimCols: ["項目", "寸法", "重量"],
    dimRows: [["単品（組立て後）", "W450×D520×H780mm（座高430mm）", "5.8kg"], ["個装箱（ノックダウン・2脚入）", "880×520×300mm", "13.5kg"],
      ["パレット（HT 処理済み・ISPM No.15）", "1,100×1,100mm・個装箱10箱（20脚）", "約150kg"]],
    compTitle: "材質・仕様表", compCols: ["部位", "材質・仕上げ", "備考"],
    compRows: [["フレーム・脚", "ナラ（オーク）無垢材", "国産材"], ["座面", "ナラ無垢材の板座（張りなし）", "HS 9401.69（木製の枠・張りなし）"],
      ["接合", "ほぞ組み＋金具（ノックダウン）", "組立て約10分"], ["仕上げ", "植物オイル（ウレタン塗装も可）", ""],
      ["合板・MDF", "使っていない", "米国の TSCA Title VI の対象外か要確認"],
      ["木製梱包材（パレット）", "熱処理（HT）・IPPC のマーク", "ISPM No.15"], ["樹種・伐採国", "ナラ（Quercus 属）・日本", "レイシー法の申告に使う"]],
    moq: "20脚", lead: "受注後45日", ctn: "個装箱2脚入／パレット10箱（20脚）",
    cert: "木製パレットは HT 処理済み（ISPM No.15 の IPPC マーク）／樹種・伐採国の調達記録あり",
    shelf: "お届けから2年（構造部分）", term: "FOB", pay: "T/T 30日", pol: "名古屋港",
    targets: ["アメリカ", "台湾", "シンガポール"],   // 12/7 システム会議：調べもの（市場・規制）の既定は 3 商品 × 3 か国
  };
  V.FURN = FURN;
  function addFurn() {
    const S = smp2(); if (!S) return false;
    if (!V.sw.furn) { if (S.furn && S.furn.__v110smp) { delete S.furn; } dropGroup(); return false; }
    if (!S.furn) { const x = Object.assign({}, FURN); Object.defineProperty(x, "__v110smp", { value: 1, enumerable: false }); S.furn = x; V.n.furn++; }
    try { const C = cmetaT(); if (C && !C.furn) C.furn = { ic: "🪑", bg: "var(--bl-soft)", cl: "var(--bl)" }; } catch (e) { err("catmeta", e); }
    try { const G = Array.isArray(W.V92_GROUPS) ? W.V92_GROUPS : null; const g = G ? G.find((x) => x && x.k === "living") : null; if (g && Array.isArray(g.smp) && g.smp.indexOf("s2:furn") < 0) g.smp.push("s2:furn"); } catch (e) { err("group", e); }
    return true;
  }
  function dropGroup() {
    try { const G = Array.isArray(W.V92_GROUPS) ? W.V92_GROUPS : null; const g = G ? G.find((x) => x && x.k === "living") : null; if (g && Array.isArray(g.smp)) { const i = g.smp.indexOf("s2:furn"); if (i >= 0) g.smp.splice(i, 1); } } catch (e) { err("group-", e); }
  }

  /* ═════════ (2) 家具の規制のひな形（regsFor が TEN.catKey＝furn で読む） ═════════ */
  const RFURN = {
    base: ["インボイス", "パッキングリスト", "船荷証券（B/L）"],
    d: { アメリカ: "0%（HTS 9401.69 の基本の税率：いす .60・スツールとベンチ .80）", 台湾: "要確認", シンガポール: "0%", 香港: "0%" },
    x: { アメリカ: [ISPM, LACEY], 台湾: [ISPM] },
    w: {
      アメリカ: "合板・MDF・パーティクルボードを使う家具は、米国の TSCA Title VI（ホルムアルデヒドの基準）の表示が要ります。この見本は無垢材だけで作り、合板・MDF を使っていないため、対象にならない見込みです（輸入者と要確認）。レイシー法の申告は輸入者が行います。輸出者は樹種（属・種）と伐採国を渡します。",
      台湾: "台湾の関税率は確かめていません（要確認）。木製のパレット・木箱で出すときは、熱処理（HT）か臭化メチル（MB）で消毒し IPPC のマークが付いたもの（ISPM No.15）を使います。",
      シンガポール: "シンガポールで関税がかかるのは酒・たばこ・自動車・石油だけです（家具は0%）。木製の梱包材に ISPM No.15 を求めているかは確かめていません（要確認）。迷うときは、HT 済みで IPPC のマークが付いたパレットを使います。",
      香港: "香港は自由港で、輸入の関税はありません。木製の梱包材に ISPM No.15 を求めているかは確かめていません（要確認）。迷うときは、HT 済みで IPPC のマークが付いたパレットを使います。",
      _: "木製のパレット・木箱・ダンネージで出すときは、熱処理（HT）か臭化メチル（MB）で消毒し IPPC のマークが付いたもの（ISPM No.15）を使います。厚さ6mm以下の木や、合板などの加工した木材は対象外です。家具そのものに検疫が要るかは、国ごとに要確認です。",
    },
  };
  V.RFURN = RFURN;
  const KIND_ADD = [[/ISPM/, "ship"], [/レイシー法/, "importer"]];
  const DESC_ADD = [
    [/ISPM No\.15/, "木製のパレット・木箱・ダンネージを、熱処理（HT・木の中心56℃で30分以上）か臭化メチル（MB）で消毒し、IPPC のマーク（国の記号・事業者の番号・HT／MB）を付ける国際基準（ISPM No.15）です。家具そのものではなく、梱包材の決まりです。日本では登録した梱包業者が消毒とマークを行います。米国は、国の記号と事業者の番号をハイフンでつなぐ表示を 2026-01-01 から厳しく見ています（農林水産省 植物防疫所）。"],
    [/レイシー法/, "米国のレイシー法（Lacey Act）で、木材・植物を使った製品を輸入するときに、樹種の学名（属・種）・伐採した国・量を申告する決まりです。申告は米国の輸入者が行い、輸出者は樹種と伐採国の情報を渡します。家具（HS 9401・9403 など）は 2024-12-01 の第7段階から対象です。品目ごとの HTS 10桁が実施表に載るかは要確認です（USDA APHIS）。"],
  ];
  function addRegs() {
    const R = rd2(); if (!R) return false;
    if (!V.sw.regs) { if (R.furn && R.furn.__v110smp) delete R.furn; return false; }
    if (!R.furn) { const x = JSON.parse(JSON.stringify(RFURN)); Object.defineProperty(x, "__v110smp", { value: 1, enumerable: false }); R.furn = x; V.n.regs++; }
    try { const K = kindT(); if (K && !K.__v110smp) { KIND_ADD.slice().reverse().forEach((k) => K.unshift(k)); Object.defineProperty(K, "__v110smp", { value: 1, enumerable: false }); } } catch (e) { err("kind", e); }
    try { const D = descT(); if (D && !D.__v110smp) { DESC_ADD.forEach((k) => D.push(k)); Object.defineProperty(D, "__v110smp", { value: 1, enumerable: false }); } } catch (e) { err("desc", e); }
    return true;
  }

  /* ═════════ (3) デモだけ：家具の見本のバイヤー（v107buy の SMP4 と同じ形・d は「いちばん新しい商談から何日前か」） ═════════ */
  const SMPK = { head: "K", fb: [
    { ago: 0, b: "[見本] Redwood Bay Seating Supply", c: "アメリカ", ch: "輸入商社・卸", spec: "ナラ無垢・植物オイル仕上げ・ノックダウン（2脚入）", price: "US$168.00 / 脚", lot: "120脚", term: "FOB 名古屋港／T/T 30日", react: "高", st: "見積提示", note: "西海岸のレストラン向けに採用を検討。樹種と伐採国の情報（レイシー法の申告用）を輸入者が求めている。", owner: "米国拠点" },
    { ago: 6, b: "[見本] Taipei Linden Living Select", c: "台湾", ch: "専門店・セレクトショップ", spec: "座面の色（ナチュラル・ダーク）・繁体字の取扱説明", price: "US$185.00 / 脚", lot: "40脚（テスト販売）", term: "FOB 名古屋港／T/T 30日", react: "高", st: "サンプル発送", note: "サンプル2脚を送付（木製パレットは HT 処理・IPPC マーク付き）。座り心地を店頭で確かめたいとのこと。", owner: "台湾拠点" },
    { ago: 11, b: "[見本] Merlion Hotel Fit-out Works Pte.", c: "シンガポール", ch: "飲食・ホテル（HoReCa）", spec: "座高 450mm の別注・ウレタン塗装", price: "US$152.00 / 脚", lot: "200脚", term: "FOB 名古屋港", react: "中", st: "商談中", note: "ホテルのレストランの改装で検討中。別注（座高・塗装）の納期を気にしている。", owner: "—" },
    { ago: 19, b: "[見本] Kaohsiung Grain & Grove Interiors", c: "台湾", ch: "小売チェーン・量販", spec: "—", price: "—", lot: "—", term: "—", react: "中", st: "商談中", note: "家具の売り場で日本の木工の特集を検討。スツールとベンチもそろえたい。条件はこれから。", owner: "台湾拠点" },
    { ago: 29, b: "[見本] Lakeshore Chair Outlet Online", c: "アメリカ", ch: "EC・オンライン小売", spec: "—", price: "—", lot: "—", term: "—", react: "低", st: "失注", why: "価格（量販の価格帯を希望）", note: "量販の価格帯（1脚 US$80 前後）を希望。張り座の安い型があれば再提案の余地あり。", owner: "米国拠点" }] };
  V.SMPK = SMPK;
  function addBuy() {
    const B = W.V107BUY; if (!B || !B.SMP4) return false;
    if (!V.sw.buy) { if (B.SMP4.furn && B.SMP4.furn.__v110smp) delete B.SMP4.furn; return false; }
    if (!B.SMP4.furn) { const x = JSON.parse(JSON.stringify(SMPK)); Object.defineProperty(x, "__v110smp", { value: 1, enumerable: false }); B.SMP4.furn = x; V.n.buy++; }
    return true;
  }

  /* ═════════ (4) デモだけ：見本の「見積提示」の相手に見積の下書き ═════════ */
  const QCATS = ["daily", "car", "apparel", "medical", "furn"];
  V.QCATS = QCATS;
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const numStr = (s) => { const m = String(s == null ? "" : s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? m[1] : ""; };
  const curOf = (s) => { s = String(s || ""); return /US\$|USD|＄|\$/.test(s) ? "USD" : /円|¥|￥|JPY/.test(s) ? "JPY" : /€|EUR/.test(s) ? "EUR" : ""; };
  const codeOf = (s) => { const m = String(s || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/); return m ? m[1] : ""; };
  function payEnOf(DL, pay) {
    let e = ""; try { e = DL && typeof DL.payEn === "function" ? DL.payEn(pay) : ""; } catch (x) { e = ""; }
    if (e) return e;
    const m = String(pay || "").match(/T\/T\s*(\d+)\s*日/); return m ? "T/T " + m[1] + " days" : "";
  }
  // 商談の記録（fb）の条件から下書きを作る（分からない所は空のまま＝推し量らない）
  function draftOf(t, p, f, DL) {
    const price = numStr(f.price), unit = (String(f.price || "").split("/")[1] || "").trim();
    const lot = String(f.lot || ""), qty = numStr(lot);
    const tm = String(f.term || ""), parts = tm.split(/[／/]/).map((s) => s.trim());
    const term = codeOf(parts[0]) || codeOf(t.term) || "";
    const place = (parts[0] || "").replace(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/i, "").trim() || String(t.pol || "").trim();
    const pay = (parts[1] || "").trim() || String(t.pay || "").trim();
    let placeEn = ""; try { placeEn = DL && typeof DL.portEn === "function" ? DL.portEn(place) : ""; } catch (e) { placeEn = ""; }
    const v = new Date(); v.setDate(v.getDate() + 30);
    // 価格表の帯（中古車なら走行距離帯）を書き添える
    let band = "";
    try {
      const cols = Array.isArray(t.priceCols) ? t.priceCols : [], rows = Array.isArray(t.priceRows) ? t.priceRows : [];
      const r = rows.find((x) => Array.isArray(x) && x.some((c, i) => i > 0 && numStr(c) && +numStr(c) === +price));
      if (r && cols[0]) band = cols[0] + "：" + r[0];
    } catch (e) { band = ""; }
    const now = Date.now();
    const q = { pid: p.id, name: p.name || f.b || "", cty: p.cty || f.c || "", item: t.item || "", itemEn: t.itemEn || "",
      price, cur: curOf(f.price) || "USD", unit, qty, term, place, placeEn, valid: ymd(v), pay, payEn: payEnOf(DL, pay), route: "direct",
      note: "【見本（架空）】商談の記録（" + (f.d || "") + "・見積提示）の条件から作った下書きです" + (band ? "（" + band + "）" : "") + "。実在の会社・取引ではありません。送っていません。",
      at: now, upd: now };
    Object.defineProperty(q, "v110smp", { value: 1, enumerable: true, writable: true, configurable: true });
    return q;
  }
  function seedQ(t) {
    if (!V.sw.quote || !t || t.src !== "sample2" || QCATS.indexOf(t.catKey) < 0 || !trial()) return false;
    if (t.v110smpq) return false;                       // 1回だけ（利用者が消した下書きは入れ直さない）
    const B = W.V107BUY, DL = W.V101DEAL;
    if (!B || typeof B.isSmp2 !== "function" || !B.isSmp2(t) || !t.v107smp) return false; // v107buy の見本のバイヤーが入った見本の商品だけ
    if (!DL || typeof DL.partners !== "function") return false;
    const P = DL.partners(t) || [];
    const fbx = Array.isArray(t.fbx) ? t.fbx : [];
    const want = fbx.filter((f) => f && f.v107smp && /見積提示/.test(String(f.st || "")) && numStr(f.price));
    if (!want.length) return false;
    if (!t.v101q || typeof t.v101q !== "object") t.v101q = {};
    let n = 0;
    want.forEach((f) => {
      const p = P.find((x) => x && String(x.name || "").trim() === String(f.b || "").trim() && (!f.c || !x.cty || x.cty === f.c));
      if (!p || t.v101q[p.id]) return;
      t.v101q[p.id] = draftOf(t, p, f, DL); n++;
      // 相手ごとの商流（22.01.1 S5：TEN.v101route）にもそろえる（決めていなければ）
      try { if (!t.v101route || typeof t.v101route !== "object") t.v101route = {}; if (!t.v101route[p.id]) t.v101route[p.id] = "direct"; } catch (e) { err("route", e); }
    });
    t.v110smpq = { at: Date.now(), n };
    if (n) { V.n.q += n; V.n.qTen++; }
    return n > 0;
  }
  V.seedQ = seedQ;

  /* ═════════ (5) デモだけ：見本の商品に、STANDAGE の担当とお客様のタスク（いまやっていること・最近終わったこと） ═════════
     12/7 システム会議 A「STANDAGE の担当が今なにをしているか」→ ball がホームの上に出す（D.tasks の who で担い手を決める）。
     TEN.xtasks（土台のタスクの形：n・pri・s・e・st・who・ref・kids・id・at・by・cre・up・upBy）に、印 v110smp を付けて入れる。1回だけ（TEN.v110smpt）。
     名前は商品のデータ（販売先の国・HS・商談の記録の相手）から作る。担当は役割だけ（人の名前は入れない）。日付は入れた日から数える。 */
  const IND = {
    liquor: { s: "アメリカ向けの酒のラベルの決まりを輸入者と確かめる", c: "英語の商品説明（味・飲み方・温度）の原稿を出す" },
    daily: { s: "食品に触れる部分の試験成績書の英訳をそろえる", c: "名入れ（レーザー刻印）の版下を出す" },
    car: { s: "輸出抹消の書類と船積みの日程をそろえる", c: "車両の写真と整備の記録を出す" },
    apparel: { s: "アメリカ向けの品質表示（素材・原産国・洗濯）を確かめる", c: "サイズ表（英語）の原稿を出す" },
    medical: { s: "{c1}向けに登録が要るか（医療・衛生用品）を確かめる", c: "英語のラベル・添付文書の原稿を出す" },
    furn: { s: "アメリカ：レイシー法の申告データ（樹種・伐採国）を輸入者に渡す", c: "座高・色の別注の納期を工場と決める" },
  };
  V.IND = IND;
  const stripSmp = (s) => String(s || "").replace(/^\[見本\]\s*/, "").trim();
  const todayS = () => { try { if (typeof TODAYS === "string" && /^\d{4}-\d{2}-\d{2}$/.test(TODAYS)) return TODAYS; } catch (e) { /* 下へ */ } return ymd(new Date()); }; // eslint-disable-line no-undef
  const plusD = (s, n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return ymd(d); };
  const newId = () => { try { if (typeof v30Id === "function") return v30Id("k"); } catch (e) { /* 下へ */ } return "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }; // eslint-disable-line no-undef
  // 入れるタスクの案（st・d＝今日から何日後／前・who）
  function taskPlan(t) {
    const co = String(t.co || "").trim() || "貴社";
    const tg = (Array.isArray(t.targets) ? t.targets : []).filter(Boolean);
    const c1 = tg[0] || "販売先の国", c2 = tg[1] || c1;
    const fb = (Array.isArray(t.fbx) ? t.fbx : []).filter((f) => f && f.b);
    // 商談の記録の担当が STANDAGE の海外拠点のときだけ、その拠点を担当にする（「／」の後ろの人の名前は使わない・「貴社担当」などはお客様なので使わない）
    const own = (f) => { const o = String((f && f.owner) || "").split(/[／/]/)[0].trim(); return /拠点$/.test(o) ? "STANDAGE／" + o : ""; };
    // 受注を記録した相手（やりとりの状況が 取引中・受注）は、タスクの名前に会社名を書かない。
    // 土台は「相手の名前を含む、まだ終わっていないタスク」を案件の「次の行動」に出すので、名前を書くと
    // 案件一覧の「受注を記録した案件です。…」の注記（22.09）が消える（12/7 must の t_must で分かった）
    const won = new Set();
    try {
      const mb = Array.isArray(t.myBuyers) ? t.myBuyers : [];
      Object.values(t.dmThreads || {}).forEach((th) => {
        if (!th || !/^(取引中|受注)/.test(String(th.status || ""))) return;
        const b = mb.find((x) => x && x.id === th.id); if (b && b.co) won.add(stripSmp(b.co));
      });
    } catch (e) { /* 無視 */ }
    fb.forEach((f) => { if (/^(取引中|受注|成約)/.test(String(f.st || ""))) won.add(stripSmp(f.b)); });
    const isWon = (f) => won.has(stripSmp(f.b));
    const qb = fb.find((f) => /見積提示/.test(String(f.st || "")) && !isWon(f)), sb = fb.find((f) => /サンプル/.test(String(f.st || "")) && own(f) && !isWon(f));
    const wb = qb ? null : fb.find(isWon);               // 見積の返事待ちの相手がいない（受注した）ときは、受注のあとの仕事にする（会社名は書かない）
    const lotOk = (f) => !!(f && f.lot && f.lot !== "—");
    const nm = (f) => stripSmp(f.b) + "（" + (f.c || "") + "）";
    const I = IND[t.catKey] || {};
    const fill = (s) => String(s).replace(/\{c1\}/g, c1);
    const cu = co + "／輸出担当";
    return [
      // STANDAGE：いまやっていること
      { n: qb ? nm(qb) + "の見積の返事を確かめる" : wb ? "受注した注文（" + (wb.c || c1) + "）の入金の予定を確かめる" : c1 + "のバイヤー候補に連絡する", who: "STANDAGE／担当CS", st: "対応中", d: 4, pri: "高" },
      { n: fill(I.s || "{c1}に送る書類（インボイス・パッキングリスト）の形をそろえる"), who: "STANDAGE／FS", st: "対応中", d: 9, pri: "高" },
      { n: sb ? nm(sb) + "にサンプルの感想を聞く" : c2 + "のバイヤー候補を3社えらぶ", who: sb ? own(sb) : "STANDAGE／海外拠点", st: "未着手", d: 6, pri: "中" },
      // STANDAGE：最近終わったこと
      { n: t.hs ? "HS コード（" + t.hs + "）を確かめる" : "HS コードの候補をしぼる", who: "STANDAGE／FS", st: "完了", d: -2, pri: "高" },
      { n: "キックオフで進め方と販売先の候補（" + (tg.slice(0, 3).join("・") || c1) + "）を決める", who: "STANDAGE／担当CS", st: "完了", d: -6, pri: "高" },
      { n: sb ? nm(sb) + "にサンプルを送る" : c1 + "の売り場の価格帯を調べる", who: sb ? own(sb) : "STANDAGE／海外拠点", st: "完了", d: -9, pri: "中" },
      // お客様
      { n: I.c || "英語の商品説明の原稿を出す", who: cu, st: "対応中", d: 7, pri: "高" },
      { n: lotOk(qb) ? "見積の数量（" + qb.lot + "）で出荷の日程を決める" : lotOk(wb) ? "受注の数量（" + wb.lot + "）で出荷の日程を決める" : "初回の出荷の日程を決める", who: cu, st: "未着手", d: 12, pri: "中" },
      { n: "サンプルを用意して STANDAGE に渡す", who: cu, st: "完了", d: -11, pri: "中" },
    ];
  }
  V.taskPlan = taskPlan;
  function seedT(t) {
    if (!V.sw.task || !t || t.src !== "sample2" || !trial()) return false;
    if (t.v110smpt) return false;                       // 1回だけ（利用者が消したタスクは入れ直さない）
    const B = W.V107BUY;
    const isS = B && typeof B.isSmp2 === "function" ? !!B.isSmp2(t) : (() => { const S = smp2(); const x = S && S[t.catKey]; return !!(x && x.co === t.co && x.item === t.item); })();
    if (!isS) return false;                             // 見本の商品そのものだけ（同じ会社の2つ目・3つ目の商品は土台の規制調査のタスクだけ）
    // 見本のバイヤー（v107buy）が入ってから（タスクの名前に相手を使う）。すでに利用者の商談があって v107buy が入れないときは、6秒待ってから入れる
    if (B && B.SMP4 && B.SMP4[t.catKey] && !t.v107smp) {
      if (!t.__v110tw) Object.defineProperty(t, "__v110tw", { value: Date.now(), writable: true, configurable: true, enumerable: false });
      if (Date.now() - t.__v110tw < 6000) return false;
    }
    const td = todayS(), now = Date.now();
    if (!Array.isArray(t.xtasks)) t.xtasks = [];
    const have = new Set(t.xtasks.map((x) => (x ? String(x.n) : "")));
    let n = 0;
    taskPlan(t).forEach((p) => {
      if (have.has(p.n)) return;
      const done = p.st === "完了";
      const e = plusD(td, p.d), s = done ? plusD(e, -7) : plusD(td, -3);
      const x = { id: newId(), n: p.n, pri: p.pri, s, e, st: p.st, who: p.who, req: p.who, ref: "見本（架空のデータ）", kids: [], at: now, by: p.who, cre: s };
      if (done) { x.done = e; x.up = new Date(e + "T17:00:00").getTime(); x.upBy = p.who; }
      x.v110smp = 1;
      t.xtasks.push(x); n++;
    });
    t.v110smpt = { at: now, n };
    if (n) { V.n.task += n; V.n.taskTen++; }
    return n > 0;
  }
  V.seedT = seedT;

  /* ═════════ (6) デモだけ：家具の見本の会社は 3 商品（3 つの段）。いす・スツール・ベンチ（どれも HS 9401.69・販売先は 3 か国） ═════════
     家具の見本を初めて開いたとき（土台の pushTen で いす が入った直後）に、同じ会社の2商品を TENS の後ろに足す（表示はいすのまま）。
     保存は土台の adoptSample2 がこのあと呼ぶ saveTen に任せる（この層からは保存を呼ばない）。 */
  const COMP = (seat, join) => [["フレーム・脚", "ナラ（オーク）無垢材", "国産材"], ["座面", seat, "HS 9401.69（木製の枠・張りなし）"],
    ["接合", join, "組立て約10分"], ["仕上げ", "植物オイル（ウレタン塗装も可）", ""], ["合板・MDF", "使っていない", "米国の TSCA Title VI の対象外か要確認"],
    ["木製梱包材（パレット）", "熱処理（HT）・IPPC のマーク", "ISPM No.15"], ["樹種・伐採国", "ナラ（Quercus 属）・日本", "レイシー法の申告に使う"]];
  const S_WOOD = ["国産ナラの無垢材だけで作る（合板・MDF は使わない）", "樹種（ナラ・Quercus 属）と伐採国（日本）を書類で示せる。木材の申告を求める国の輸入者に渡しやすい"];
  const S_PAL = ["木製パレットは熱処理（HT）済み・IPPC マーク付き", "ISPM No.15 に合わせた木材こん包材で出荷する（パレットの消毒と表示）"];
  const SIBS = [
    { sku: "KN-CS65", item: "無垢材カウンタースツール ナラ（板座・座高650mm）", itemEn: "Solid Oak Counter Stool (Wooden Seat, 650 mm)",
      tagline: "国産ナラ無垢材・足置きの貫つき・ノックダウン梱包",
      strengths: [S_WOOD, ["足置きの貫つき・座高650mm", "カウンターのある店に合う高さ。座高の別注（600〜700mm）は50脚から"],
        ["ほぞ組み＋金具のノックダウン構造", "2脚を1箱に入れて運べる。組立ては六角レンチ1本で約10分"], S_PAL],
      priceRows: [["〜49脚", "US$142.00", "植物オイル仕上げ"], ["50〜199脚", "US$128.00", "色・座高の別注可"], ["200脚〜", "US$116.00", "カフェ・バー向け"]],
      dimRows: [["単品（組立て後）", "W380×D360×H650mm（座高650mm）", "4.2kg"], ["個装箱（ノックダウン・2脚入）", "700×400×260mm", "9.8kg"],
        ["パレット（HT 処理済み・ISPM No.15）", "1,100×1,100mm・個装箱12箱（24脚）", "約135kg"]],
      compRows: COMP("ナラ無垢材の板座（張りなし）", "ほぞ組み＋金具（ノックダウン）・足置きの貫"),
      moq: "20脚", ctn: "個装箱2脚入／パレット12箱（24脚）" },
    { sku: "KN-DB120", item: "無垢材ダイニングベンチ ナラ（板座・幅1200mm）", itemEn: "Solid Oak Dining Bench (Wooden Seat, 1,200 mm)",
      tagline: "国産ナラ無垢材・ダイニングチェアと同じ仕上げ・ノックダウン梱包",
      strengths: [S_WOOD, ["幅の別注は20脚から（900〜1,500mm）", "店の席の幅に合わせて作れる。ダイニングチェア（KN-DC01）と同じ仕上げ・色でそろえられる"],
        ["脚と座面をボルトで留めるノックダウン構造", "1脚を薄い箱（厚さ180mm）に入れて運べる"], S_PAL],
      priceRows: [["〜19脚", "US$298.00", "植物オイル仕上げ"], ["20〜79脚", "US$272.00", "幅の別注可（900〜1,500mm）"], ["80脚〜", "US$248.00", "レストラン向け"]],
      dimRows: [["単品（組立て後）", "W1200×D360×H430mm（座高430mm）", "9.5kg"], ["個装箱（ノックダウン・1脚入）", "1,250×400×180mm", "11.0kg"],
        ["パレット（HT 処理済み・ISPM No.15）", "1,300×1,100mm・個装箱12箱（12脚）", "約145kg"]],
      compRows: COMP("ナラ無垢材の板座（張りなし）", "脚と座面をボルトで留める（ノックダウン）"),
      moq: "10脚", ctn: "個装箱1脚入／パレット12箱（12脚）" },
  ];
  V.SIBS = SIBS;
  function addSibs(t0) {
    if (!V.sw.sib || !V.sw.furn || !trial()) return 0;
    if (!t0 || t0.src !== "sample2" || t0.catKey !== "furn" || t0.co !== FURN.co || t0.item !== FURN.item) return 0;
    const T = tens(); let n = 0;
    SIBS.forEach((s) => {
      if (T.some((x) => x && x.co === FURN.co && (x.sku === s.sku || x.item === s.item))) return;
      try { if (typeof tenCanAdd === "function" && !tenCanAdd(FURN.co)) return; } catch (e) { return; } // eslint-disable-line no-undef
      const x = Object.assign({}, FURN, s, { targets: FURN.targets.slice() });
      let nt = null;
      try { nt = typeof tenantFromSample2 === "function" ? tenantFromSample2(x) : null; } catch (e) { err("sib make", e); nt = null; } // eslint-disable-line no-undef
      if (!nt) return;
      nt.v110sib = 1;
      T.push(nt); n++;                                   // TIDX・TEN は動かさない（いすのまま）
    });
    if (n) V.n.sib += n;
    return n;
  }
  V.addSibs = addSibs;
  function wrapPush() {
    try {
      const o = W.pushTen;
      if (typeof o !== "function" || o.__v110smp) return false;
      const g = function (t) { const r = o.apply(this, arguments); try { addSibs(t); } catch (e) { err("sib", e); } return r; };
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v110smp = 1;
      W.pushTen = g;
      return true;
    } catch (e) { err("wrap pushTen", e); return false; }
  }

  let busy = 0, rq = 0;
  function check() {
    if (busy) return false; busy = 1;
    let ch = false;
    try {
      V.n.chk++;
      const S = ses(); if (!S || !S.code) return false;
      const T = ten();
      let chT = false;
      tens().forEach((t) => {
        try { if (seedQ(t) && t === T) ch = true; } catch (e) { err("seedQ", e); }
        try { if (seedT(t) && t === T) { ch = true; chT = true; } } catch (e) { err("seedT", e); }
      });
      // いま表示中の商品に入れたときだけ、1回描き直す（ジャーニーの STEP 06・商談の画面・ホームのタスクに出す）
      if (ch && !rq) {
        rq = setTimeout(() => {
          rq = 0;
          try {
            // タスクは D（要約）に入って見える → 表示中の商品なら要約を作り直す（土台の syncTenant・保存はしない）
            if (chT && typeof W.syncTenant === "function" && ten() === T) W.syncTenant();
            if (typeof W.render === "function" && !(document.body && document.body.classList.contains("locked"))) {
              const a = document.activeElement; if (!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) { V.n.render++; W.render(); }
            }
          } catch (e) { err("render", e); }
        }, 0);
      }
    } finally { busy = 0; }
    return ch;
  }
  V.check = check;

  /* ═════════ 当てる（読み込み時・何度通っても同じ） ═════════ */
  function apply() {
    try { addFurn(); } catch (e) { err("furn", e); }
    try { addRegs(); } catch (e) { err("regs", e); }
    try { addBuy(); } catch (e) { err("buy", e); }
  }
  V.apply = apply;
  apply();
  // v107buy（SMP4）・v101deal が後から読み込まれる版でも当たるように、読み込みの終わりにもう一度
  try { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply, { once: true }); W.addEventListener("load", apply, { once: true }); } catch (e) { err("load", e); }

  // 商品の切り替え・見本を開く・同期のあと：v107buy の見本のバイヤーが入ったあとに下書きを入れる（v107buy の包みの外側）
  function wrap(name) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v110smp) return false;
      const g = function () { const r = o.apply(this, arguments); try { check(); } catch (e) { err(name, e); } return r; };
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v110smp = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  ["switchTen", "adoptSample2", "syncReloadState"].forEach(wrap);
  wrapPush();
  // 描き直しのあと（v107buy は 1.5秒ごとの見回りで見本のバイヤーを入れて描き直す → その描き直しのあとに1回）
  function hookAfter() {
    try {
      const RD = W.RDX;
      if (RD && typeof RD.after === "function" && !RD.after.__v110smp) { const a0 = RD.after; RD.after = function () { const r = a0.apply(this, arguments); try { check(); } catch (e) { err("after", e); } return r; }; RD.after.__v110smp = 1; return true; }
    } catch (e) { err("hook", e); }
    return false;
  }
  if (!hookAfter()) { try { W.addEventListener("load", hookAfter, { once: true }); } catch (e) { err("hook load", e); } }

  /* ═════════ 試験用：いまの商品の見本の深さ ═════════ */
  V.depth = function (t) {
    t = t || ten() || {};
    let P = []; try { P = W.V101DEAL ? (W.V101DEAL.partners(t) || []) : []; } catch (e) { P = []; }
    const ths = Object.values(t.dmThreads || {}).filter((x) => x && Array.isArray(x.msgs) && x.msgs.length);
    const Q = t.v101q || {};
    return { cat: t.cat, catKey: t.catKey, co: t.co, src: t.src, fb: (t.fbx || []).length, th: ths.length, myb: (t.myBuyers || []).length, partners: P.length,
      q: Object.keys(Q).length, qSmp: Object.keys(Q).filter((k) => Q[k] && Q[k].v110smp).length, route: Object.keys(t.v101route || {}).length,
      tk: (t.xtasks || []).filter((x) => x && x.v110smp).length, nProd: tens().filter((x) => x && String(x.co || "").trim() === String(t.co || "").trim()).length,
      nCty: (t.targets || []).length };
  };
})();
