/* 22.06 prog（deal 担当が受け持つ・2026-11-30 第19回 UAT〔22.05／22.05.1〕の直し）：規制を調べるの関税率。見せ方は rd_v106prog.js（window.V106PROG）
   No.691（改善どまり）家具（HS 9403.60）の関税率が香港 0% は出るが、アメリカは「要確認」のまま
     原因：22.05 prog の V105PROG.duty は香港・シンガポール・台湾だけを持ち、アメリカ（HTSUS）の税率を持っていなかった（null＝要確認）。
           台湾も 8カテゴリーの HS だけで、家具（9403.60）は要確認。要確認のときに理由と調べ先が出ていなかった。
     直し：V105PROG.duty を包み、アメリカの税率を USITC の HTS（2026 HTS Revision 23・2026-11-10 公開）で確かめた値で出す（確かめた HS だけ）。
           日本の産品には一般税率（第1欄）のほかに追加の関税がある：第301条（HTS 9903.05.49・2026-07-24 から。一般税率が12.5%未満なら合計12.5%）、
           第301条の除外（U.S. note 52 (b)〜(f)・9903.05.86〜.90）に当たる品目は、その品目の措置で出す（自動車部品＝9903.94.43・台所の戸棚など＝9903.76.21・
           鉄鋼の派生品＝9903.82）。11/30 19時台 まとめ役の指摘で、品目ごとに note の本文で確かめ直した（下の US の上の説明）。
           確かめられない HS・国は今まで通り null（画面は「要確認」）＋ rd で理由と調べ先を1行。
   出どころ（2026-11-30 確認）：USITC HTS REST（https://hts.usitc.gov/reststop/search?keyword=…）の各行の General 欄。
     9403.60.80 Free（9403.60.40 曲げ木 Free）／2103.90.90 6.4%（味噌は 2008.99.91.10 に名指し・2008.99.91 6%）／3808.94.50 5%（芳香族の消毒剤 3808.94.10 6.5%）／
     8482.10.50 9%（軸付き 8482.10.10 2.4%）／3304.99.50 Free／6307.90.98 7%／8708.30.50 2.5%／9503.00.00 Free／2309.10.00 Free。
     9903.05.48・49（日本・U.S. note 52）・9903.05.85〜92（除外）・9903.76.21（日本の木製品 15%・note 37 (d)(f)）・9903.94.43（日本の乗用車の部品・note 33 (g)(l)(m)）・note 16(c)(vii)（鉄鋼の派生品）。
     Chapter 99 の PDF（https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099）で note 16・33・37・52 の本文を読んだ。
   切り替え window.V106PROG.sw.us（false で直す前＝アメリカは要確認） */
(function () {
  "use strict";
  const W = window;
  if (W.V106PROG && W.V106PROG.__logic) return;
  const V = (W.V106PROG = W.V106PROG || {});
  V.__logic = 1; V.v = "22.06";
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.sw = Object.assign({ us: true, why: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const P = () => W.V105PROG;
  const lang = () => { try { return P() && P().lang ? P().lang() : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en) => (lang() === "ja" ? ja : (en || ja));
  V.M = M;
  const hs6 = (h) => String(h || "").replace(/\D/g, "").slice(0, 6);
  V.CHECKED = "2026-11-30";
  const US_SRC = { ja: "USITC「Harmonized Tariff Schedule」2026 Revision 23（一般税率・第99類・2026-11-30 確認）", en: "USITC Harmonized Tariff Schedule, 2026 Revision 23 (general rate, Chapter 99; checked 2026-11-30)", u: "https://hts.usitc.gov/" };
  V.US_SRC = US_SRC;
  // mfn：一般税率（第1欄 General）。add：追加の関税の決まり（s301＝合計12.5%・auto＝合計15%）。also：当たるかは品目しだいの追加（要確認と書く）
  // 2026-11-30 19時台 まとめ役の指摘で確かめ直した（USITC HTS 2026 Rev.23 の Chapter 99 の U.S. notes 16・33・37・52 の本文）：
  //   ・第301条（9903.05.49・note 52）の除外：(b) 品目の一覧（2008.99.91 味噌など）・(e) 医薬の用途・(f) 9903.05.90＝鉄鋼の派生品（note 16＝9903.82）・
  //     乗用車の部品（9903.94.43・.55 など）・木製品は「9903.76.01〜.03・.20〜.24 の品」だけ（note 37 (d) 布張りの木製の椅子 9401.61.40/60・(f) 台所の戸棚・洗面台 9403.40.9060・9403.60.8093・9403.91.0080）。
  //   ・食卓（9403.60.8040）は note 37 に無い → 9903.76.21 は当たらず、第301条の除外にも当たらない（合計12.5%）。戸棚・洗面台は 9903.76.21（15%）で第301条は除外。
  //   ・ブレーキパッド（8708.30.50.40 裏板付きのブレーキライニング）は note 33(g) の一覧に 8708.30 があり、日本の品は 9903.94.43（note 33(l)(m)・一般税率が15%未満なら15%）。
  //     9903.94.55（note 33(r)）は (r)(ii) で (g) の品を外しているので当たらない。第301条は除外（9903.05.90）。
  //   ・玉軸受 8482.10.50 は note 16(c)(vii) の鉄鋼の派生品に載る → 9903.82 の関税（率は要確認）・第301条は除外。
  //   ・HTS の本文には「第232条」の名前が無いので、note 16・33・37 の措置は見出しの番号で書く（第301条の名前は CBP CSMS #69326983・USTR の発表で確かめた）。
  const S301 = () => M("日本の産品は 2026-07-24 から第301条で、一般税率が12.5%未満なら合計12.5%（HTS 9903.05.49）", "Products of Japan: Section 301 from 2026-07-24, 12.5% in total if the general rate is under 12.5% (HTS 9903.05.49)");
  const NOX = () => M("第301条の除外（U.S. note 52 (b)〜(f)）に、この番号は無いことを確かめました", "this line is not in the Section 301 exclusions (U.S. note 52 (b)–(f))");
  const US = {
    "940360": (item) => {
      const nm = String(item || "");
      if (/キッチン|台所|戸棚|洗面|cabinet|vanit/i.test(nm)) return { mfn: 0, code: "9403.60.8093（Free）", r: M("15%（一般 0%＋9903.76.21）", "15% (general 0% + 9903.76.21)"), note: M("台所の戸棚・洗面台は、日本の木製品（U.S. note 37(f)）として HTS 9903.76.21（15%）。第301条は除外です（9903.05.90）", "Kitchen cabinets/vanities: wood products of Japan (U.S. note 37(f)), HTS 9903.76.21 (15%); Section 301 excluded (9903.05.90)") };
      if (V.opt.wood301 === false) return { mfn: 0, code: "9403.60.80（Free）", r: M("一般 0%（追加の関税は要確認）", "general 0% (additional duties to be confirmed)"), note: M("日本産の木製品の追加の関税（9903.76.21・15%）・第301条（9903.05.49）の対象かは要確認", "whether 9903.76.21 (15%) or Section 301 (9903.05.49) applies is to be confirmed") };
      if (/テーブル|table|机|デスク|desk/i.test(nm)) return { mfn: 0, code: "9403.60.8040（食卓・Free）", r: M("12.5%（一般 0%＋第301条）", "12.5% (general 0% + Sec. 301)"), note: S301() + M("。食卓は U.S. note 37 の木製品（布張りの椅子・台所の戸棚など）に入らないので 9903.76.21（15%）は当たらず、第301条の除外にも当たりません", ". Dining tables are not U.S. note 37 wood products, so 9903.76.21 does not apply and Section 301 is not excluded") };
      return { mfn: 0, code: "9403.60.80（Free）", r: M("12.5% か 15%（品目で変わる・要確認）", "12.5% or 15% (depends on the item)"), note: M("台所の戸棚・洗面台（9403.60.8093）は 9903.76.21（15%・第301条は除外）、それ以外の木製家具は第301条で合計12.5%（9903.05.49）", "Kitchen cabinets/vanities (9403.60.8093): 9903.76.21 (15%); other wooden furniture: Section 301, 12.5% in total") };
    },
    "210390": () => ({ mfn: 6.4, code: "2103.90.90（6.4%）", r: M("6〜12.5%（分類で変わる・要確認）", "6–12.5% (depends on classification)"), note: M("2103.90.90（6.4%）なら第301条で合計12.5%（9903.05.49）。味噌の名指しの行 2008.99.91（6%）は第301条の除外（U.S. note 52(b)・9903.05.86）で 6%。どちらかは米国税関が決めます", "Under 2103.90.90 (6.4%): Section 301, 12.5% in total. Miso is named under 2008.99.91 (6%), which is excluded from Section 301 (note 52(b)). CBP decides which applies") }),
    "380894": () => ({ mfn: 5, code: "3808.94.50（5%）", r: M("12.5%（一般 5%＋第301条）", "12.5% (general 5% + Sec. 301)"), note: S301() + M("。医薬の用途の品だけは除外（U.S. note 52(e)・9903.05.89）。芳香族の消毒剤を含むと 3808.94.10（6.5%）", ". Only pharmaceutical-use goods are excluded (note 52(e)). With an aromatic disinfectant: 3808.94.10 (6.5%)") }),
    "848210": () => ({ mfn: 9, code: "8482.10.50（9%）", r: M("一般 9%＋鉄鋼の派生品の関税（要確認）", "general 9% + steel-derivative duty (to be confirmed)"), note: M("8482.10.50 は鉄鋼の派生品（U.S. note 16(c)(vii)）に載り、9903.82 の関税がかかります（率と計算は要確認）。第301条は除外（9903.05.90）", "8482.10.50 is a derivative steel article (U.S. note 16(c)(vii)): 9903.82 duties apply (rate to be confirmed); Section 301 excluded (9903.05.90)") }),
    "330499": () => ({ mfn: 0, code: "3304.99.50（Free）", r: M("12.5%（一般 0%＋第301条）", "12.5% (general 0% + Sec. 301)"), note: S301() + M("。", ". ") + NOX() }),
    "630790": () => ({ mfn: 7, code: "6307.90.98（7%）", r: M("12.5%（一般 7%＋第301条）", "12.5% (general 7% + Sec. 301)"), note: S301() + M("。", ". ") + NOX() }),
    "870830": () => ({ mfn: 2.5, code: "8708.30.50.40（裏板付きのブレーキライニング・2.5%）", r: M("15%（一般 2.5%＋9903.94.43）", "15% (general 2.5% + 9903.94.43)"), note: M("乗用車・小型トラックの部品（U.S. note 33(g) の一覧に 8708.30）で、日本の品は HTS 9903.94.43（一般税率が15%未満なら合計15%）。第301条は除外（9903.05.90）。乗用車・小型トラック用でないときは要確認", "Passenger-vehicle/light-truck parts (8708.30 is listed in U.S. note 33(g)); products of Japan: HTS 9903.94.43 (15% in total if the general rate is under 15%); Section 301 excluded (9903.05.90)") }),
    "950300": () => ({ mfn: 0, code: "9503.00.00（Free）", r: M("12.5%（一般 0%＋第301条）", "12.5% (general 0% + Sec. 301)"), note: S301() + M("。", ". ") + NOX() }),
    "230910": () => ({ mfn: 0, code: "2309.10.00（Free）", r: M("12.5%（一般 0%＋第301条）", "12.5% (general 0% + Sec. 301)"), note: S301() + M("。", ". ") + NOX() }),
  };
  V.US = US;
  V.opt = Object.assign({ wood301: true }, V.opt || {});
  function usDuty(hs, item) {
    const f = US[hs6(hs)]; if (!f) return null;
    if (item == null) { try { item = (typeof TEN !== "undefined" && TEN) ? TEN.item : ""; } catch (e) { item = ""; } } // eslint-disable-line no-undef
    const x = f(item);
    return { r: x.r, code: "HTS " + x.code, note: x.note, src: lang() === "ja" ? US_SRC.ja : US_SRC.en, u: US_SRC.u, c: "アメリカ", mfn: x.mfn, us: 1 };
  }
  V.usDuty = usDuty;
  const isUS = (c) => /^(アメリカ|米国|アメリカ合衆国|USA?|United States|美国|Estados Unidos)$/i.test(String(c || "").trim());
  V.isUS = isUS;
  function wrapDuty() {
    const X = P(); if (!X || typeof X.duty !== "function" || X.duty.__v106prog) return !!(X && X.duty && X.duty.__v106prog);
    const o = X.duty;
    const g = function (c, hs) {
      try { if (V.sw.us && isUS(c)) { const r = usDuty(hs); if (r) { V.n.us = (V.n.us || 0) + 1; return r; } } } catch (e) { err("duty", e); }
      return o.apply(this, arguments);
    };
    g.__v106prog = 1; X.duty = g;
    return true;
  }
  V.wrapDuty = wrapDuty;
  if (!wrapDuty()) { let k = 0; const t = setInterval(() => { if (wrapDuty() || ++k > 40) clearInterval(t); }, 250); }
  // 要確認のときの理由と調べ先（rd が1行で出す）
  V.why = function (c, hs) {
    const h = hs6(hs);
    const hF = h.length >= 6 ? h.slice(0, 4) + "." + h.slice(4, 6) : (h || "—");
    if (h.length < 6) return { t: M("要確認：商品の HS コードが未登録です（商品情報で入れると税率を出せます）", "To confirm: no HS code yet (add it in the product info)"), u: "", src: "" };
    let src = "", u = "";
    if (isUS(c)) { src = M("USITC の HTS 検索", "USITC HTS search"); u = "https://hts.usitc.gov/"; }
    else if (/^(台湾|Taiwan)$/i.test(c)) { src = M("台湾 財政部関務署の税表（data.gov.tw 80871）", "Taiwan Customs tariff data (data.gov.tw 80871)"); u = "https://data.gov.tw/dataset/80871"; }
    else if (/^(香港|Hong ?Kong)$/i.test(c)) { src = M("香港税関（物品税の4種）", "Hong Kong C&ED (4 dutiable commodities)"); u = "https://www.customs.gov.hk/en/cargo_clearance/index.html"; }
    else if (/^(シンガポール|Singapore)$/i.test(c)) { src = M("シンガポール税関（関税・物品税の品目）", "Singapore Customs (dutiable goods)"); u = "https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/duties-and-dutiable-goods/duties-and-dutiable-goods-overview/"; }
    const t = /^(香港|Hong ?Kong|シンガポール|Singapore)$/i.test(c)
      ? M(`要確認：HS ${hF} は物品税（酒・たばこ・燃料など）に当たりうる品目です。`, `To confirm: HS ${hF} may be a dutiable (excise) item.`)
      : M(`要確認：HS ${hF} の${c}の税率は、まだ公的な税表で確かめていません。`, `To confirm: the ${c} rate for HS ${hF} has not been checked in the official tariff yet.`);
    return { t, src, u };
  };
})();
