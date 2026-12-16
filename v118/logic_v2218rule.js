/* 22.18 rule（2026-12-16 第27回 UAT〔22.17〕と三井版との比較の直し：規制・関税・書類・国）。見せ方は rd_v118rule.js（同じ window.V118RULE）
   土台・前の層（v116・v117 ほか）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v118rule）。最後のエラーは window.V118RULE.err。
   切り替え：読み込む前に window.V118RULE = false で入れない。window.V118RULE.sw = false で 22.17 と同じ。window.V118RULE.opt.<名前> = false でその直しだけ外す。
   opt：sds（SDS・GHS の相談の帯は化学品だけ）・fumi2（燻蒸証明書は木の梱包・植物や木の品・ブラジル向け・中古品〔車両を除く〕の時だけ）
        dest（推奨外の国〔輸入できない・開拓しない〕を、書類と規制の画面の前提の国にしない）
        out2（推奨外の国のカードの中の「推奨します」などを言い直す・rd）・cif（課税価格のラベルを中身に合わせる・rd）

   N5 業種に合わない案内（中古車に SDS/GHS の相談の帯・燻蒸証明書、タンブラーに燻蒸証明書）
     原因：① STANDAGE のサービスの層（xs）の rg_sds は「工業（ind）・電機（elec）の業種」か、商品の説明の全文に「電池・バッテリー・オイル・液体・接着・化学」の語が
             1つでもあれば出す。中古車（説明にバッテリー・オイル）・家具（オイル仕上げ）・抹茶（化学肥料不使用）・玉軸受（業種 ind）・爪とぎ（接着）にも当たる。
           ② 22.17 の燻蒸の絞り（V117RULE.fumiWhy）は「中古品」なら車も残し、梱包の文に「パレット」の語が1つあれば木の梱包とみなしていた（タンブラー・ガーゼ・サプリなど）。
     直し：① rg_sds は、化学品（HS 27〜29・31・32・34〜38・3301〜3303・3901〜3914・8506・8507）か、商品名に化学品の語（塗料・洗剤・溶剤・接着剤・潤滑油・電池・
             スプレー・肥料・農薬 など）がある、または書類の画面で「危険物」「スプレー缶」の印を入れた時だけ（車両 HS 87 は電池の印でも出さない）。
             XS.rank を包んで外す＝画面の1行・提案のカード・チャットの「いま合うサービス」がそろう。サービスは「ほかのサービス」からいつでも選べる。
           ② r175 だけで出た燻蒸証明書は、木の梱包を「木の」とはっきり書いた時（木箱・木枠・すかし箱・木製パレット・wooden pallet など／書類の画面の印「木製パレット・
             木箱など木材こん包材を使う」）・植物や木の品・ブラジル向け・中古品（車両 HS 87 を除く）の時だけ残す。ただの「パレット」は木とは限らないので外す。
             消したものは書類の画面の「書類を足す」でいつでも足せ、AI商社マンの提案（sug の nh7-wood「木の梱包を使うなら、燻蒸の要否を確かめますか？」）で確かめられる。
   N10 推奨外にした国（ケニア）が、書類の画面の前提の国のまま
     原因：書類の画面の前提の国（v85docDestAuto）は「案件の国 → 確定した販売先国 → 進出希望国」の順に先頭を取り、推奨外かを見ない（見本の案件 Mombasa＝ケニア）。
           規制の画面の国（v68regPrefC）も「確定した国 → 規制の表の先頭」で、推奨外かを見ない。
     直し：選んだ国が推奨外（V117RULE.outOf＝輸入・登録できない／開拓しない国）なら、確定した販売先国 → 推奨の国（総合点の上位3か国）→ 進出希望国の順に、推奨外でない国を前提にする。
           「前提を直す」で選んだ国（あなたが選んだ国）と、規制の画面で選んだ国はそのまま（推奨外でも選べる）。V118RULE.dest() で前提の国と、外した国・理由を返す（jny・aiq も読める）。
   R773 課税価格（CIF）のラベルと中身（FOB）が違う ／ R766 推奨外のカードの「推奨します」／ C6 点数の根拠 → rd_v118rule.js */
(function () {
  "use strict";
  const W = window;
  if (W.V118RULE === false) return;
  if (W.__v118rule) return;
  W.__v118rule = 1;
  const pre = W.V118RULE;
  const V = (W.V118RULE = pre && typeof pre === "object" ? pre : {});
  V.v = "22.18";
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.opt = Object.assign({ sds: true, fumi2: true, dest: true, out2: true, cif: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  // 日本語で作ったデータの文（書類の画面の「仕向国：…（〇〇）」の〇〇）は、英・中・西を辞書に入れる（土台は表示のときに辞書で訳す）
  const T4 = (ja, en, zh, es) => {
    try {
      const d = (typeof I18N !== "undefined" && I18N && I18N.dict) ? I18N.dict : null; // eslint-disable-line no-undef
      if (d) [["en", en], ["zh", zh || en], ["es", es || en]].forEach(([l, s]) => { if (s && d[l] && d[l][ja] !== s) d[l][ja] = s; });
    } catch (e) { /* 辞書の無い版 */ }
    return ja;
  };
  const hsD = (h) => String(h == null ? "" : h).replace(/\D/g, "");
  const dd = () => { try { const f = G("v85docD"); const d = f ? f() : null; return d || (typeof D !== "undefined" ? D : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const store = () => { try { const f = G("ctyStore"); return f ? f() : null; } catch (e) { return null; } };
  const rowsTxt = (rows) => (Array.isArray(rows) ? rows : []).map((r) => (Array.isArray(r) ? r.join(" ") : String(r || ""))).join(" ");

  /* ══════════════ N5 ①：SDS・GHS の相談の帯は化学品だけ（xs の rg_sds） ══════════════ */
  const CHEM_HS = /^(2[7-9]|3[12]|3[4-8]|330[1-3]|390\d|391[0-4]|850[67])/;
  const CHEM_NM = /化学品|化学薬品|薬品|試薬|塗料|ペンキ|インク|洗剤|除菌剤|消毒剤|漂白剤|溶剤|シンナー|接着剤|潤滑油|潤滑剤|グリース|アルコール製剤|電池|バッテリー|リチウム|スプレー|エアゾール|肥料|農薬|殺虫剤|燃料|chemical|reagent|paint|\bink\b|detergent|disinfectant|bleach|solvent|thinner|adhesive|glue|lubricant|grease|aerosol|spray|battery|batteries|fertili[sz]er|pesticide|insecticide|\bfuel\b/i;
  let chemMemo = { k: "", at: 0, v: null };
  function chemOf() {
    const d = dd() || {};
    let T = null; try { T = typeof TEN !== "undefined" ? TEN : null; } catch (e) { T = null; } // eslint-disable-line no-undef
    const hs = hsD(d.hs || (T && T.hs) || "");
    const nm = [d.item, d.itemEn, T && T.item].filter(Boolean).join(" ");
    const key = hs + "|" + nm;
    if (chemMemo.k === key && Date.now() - chemMemo.at < 2000) return chemMemo.v;
    let v = { on: false, why: "" };
    const veh = /^87/.test(hs);
    if (hs && CHEM_HS.test(hs)) v = { on: true, why: "hs" };
    else if (CHEM_NM.test(nm)) v = { on: true, why: "name" };
    else {
      // 書類の画面で入れた印（危険物・スプレー缶・電池）。車両（HS 87）は電池の印だけでは出さない
      try {
        const f = G("v85docFacts"); const F = f ? f() : null; const fl = (F && F.flags) || {};
        if (fl.dangerous_goods || fl.aerosol || (fl.lithium_battery && !veh)) v = { on: true, why: "flag" };
      } catch (e) { /* 書類の無い版 */ }
    }
    chemMemo = { k: key, at: Date.now(), v };
    return v;
  }
  V.chemOf = chemOf;
  function wrapXs() {
    const X = W.XS;
    if (!X || typeof X.rank !== "function") return false;
    if (X.rank.__v118rule) return true;
    const f = X.rank;
    const g = function () {
      const r = f.apply(this, arguments);
      try {
        if (!on("sds") || !r || !Array.isArray(r.list)) return r;
        if (!r.list.some((x) => x && x.m && x.m.id === "rg_sds")) return r;
        if (chemOf().on) return r;
        r.list = r.list.filter((x) => !(x && x.m && x.m.id === "rg_sds"));
        cnt("sdsOff");
      } catch (e) { err("xs", e); }
      return r;
    };
    g.__v118rule = 1; g.__orig = f;
    X.rank = g;
    return true;
  }

  /* ══════════════ N5 ②：燻蒸証明書は当たる時だけ（22.17 の絞りを、車両と「パレット」の語だけで残さない） ══════════════ */
  const WOOD_EXPL = /木箱|木枠|すかし箱|木製の?パレット|木の?パレット|木材の?(?:こん包|梱包)|木製の?(?:こん包|梱包|箱|ケース|クレート)|wood(?:en)?\s*(?:case|crate|box|pallet|packing|packaging|skid)/i;
  V.WOOD_EXPL = WOOD_EXPL;
  function woodText(F) {
    const d = dd() || {};
    return [F && F.item, F && F.itemEn, rowsTxt(d.compRows), rowsTxt(d.dimRows), String(d.ctn || "")].join(" ");
  }
  function wrapDoc() {
    const f = G("v85docJudge");
    if (!f) return false;
    if (f.__v118rule) return true;
    const g = function (F) {
      const J = f.apply(this, arguments);
      try {
        if (!on("fumi2") || !J || !J.rows || !J.rows.FUMI) return J;
        const row = J.rows.FUMI;
        if (row.added || row.skip || (row.why || []).some((x) => x && x.id && x.id !== "r175")) return J;
        const FF = J.F || F || {};
        const fl = FF.flags || {};
        if (fl.wood_packing) return J; // 書類の画面の印（木製パレット・木箱など）
        const k = J.v117fumi || "";
        const hs = hsD(FF.hs);
        let off = "";
        if (k === "used" && /^87/.test(hs)) off = "vehicle"; // 中古車：植物・木の品でも木の梱包でもない
        else if (k === "woodw" && !WOOD_EXPL.test(woodText(FF))) off = "pallet"; // 「パレット」だけ（木とは限らない）
        if (off) { delete J.rows.FUMI; J.v118fumi = off; cnt("fumiOff:" + off); }
      } catch (e) { err("doc", e); }
      return J;
    };
    g.__v118rule = 1; g.__orig = f;
    W.v85docJudge = g;
    return true;
  }

  /* ══════════════ N10：推奨外の国を、書類と規制の画面の前提にしない ══════════════ */
  const outOf = (nm) => { try { const R = W.V117RULE; return nm && R && typeof R.outOf === "function" ? R.outOf(nm) : null; } catch (e) { return null; } };
  V.outOf = outOf;
  const CC = (nm) => { try { const f = G("v85docCC"); return f ? f(nm) : ""; } catch (e) { return ""; } };
  function chosen() { try { const f = G("ctyChosen"); return (f ? f() : []) || []; } catch (e) { return []; } }
  function topOf() { const s = store(); return (s && Array.isArray(s.top) ? s.top : []).slice(0, 3); }
  // 進出希望国（商品の登録で選んだ国）：TEN.targets（無ければ D.targets）
  function targets() {
    let T = null; try { T = typeof TEN !== "undefined" ? TEN : null; } catch (e) { T = null; } // eslint-disable-line no-undef
    if (T && Array.isArray(T.targets) && T.targets.length) return T.targets;
    const d = dd() || {}; return Array.isArray(d.targets) ? d.targets : [];
  }
  // 推奨外でない国を、確定 → 推奨 → 進出希望 の順に1つ（has＝その国を使えるか）
  function altOf(bad, has) {
    const L = [["確定した販売先国", chosen()], ["推奨の国", topOf()], ["進出希望国", targets()]];
    for (const [from, a] of L) for (const n of a) { if (!n || n === bad || outOf(n)) continue; if (has && !has(n)) continue; return { n, from }; }
    return null;
  }
  const FROM = {
    "確定した販売先国": () => T4("確定した販売先国・案件の国は推奨外", "confirmed market; the deal's country is not recommended", "已确定的目标市场・案件国家不推荐", "mercado confirmado; el país del caso no es recomendado"),
    "推奨の国": () => T4("推奨の国・案件の国は推奨外", "recommended country; the deal's country is not recommended", "推荐国家・案件国家不推荐", "país recomendado; el país del caso no es recomendado"),
    "進出希望国": () => T4("進出希望国・案件の国は推奨外", "target market; the deal's country is not recommended", "目标市场・案件国家不推荐", "mercado objetivo; el país del caso no es recomendado"),
  };
  let lastDest = null;
  function wrapDest() {
    const f = G("v85docDestAuto");
    if (!f) return false;
    if (f.__v118rule) return true;
    const g = function () {
      const r = f.apply(this, arguments);
      try {
        lastDest = null;
        if (!on("dest") || !r || !r.c) return r;
        // いまの前提の国の名前（v85docDestAuto は国の符号を返す）：案件の国・確定・進出希望・推奨の中から同じ符号の名前
        let nm = "";
        try {
          const S = (G("v85docShip") || (() => null))();
          const L = [S && S.country ? String(S.country) : ""].concat(chosen(), targets(), topOf());
          nm = L.find((n) => n && CC(n) === r.c) || "";
        } catch (e) { nm = ""; }
        if (!nm || CC(nm) !== r.c) return r;
        const o = outOf(nm);
        if (!o) return r;
        const a = altOf(nm, (n) => !!CC(n));
        lastDest = { was: nm, wasC: r.c, wasFrom: r.from, k: o.k, why: o.why || "", alt: a ? a.n : "", altFrom: a ? a.from : "" };
        // 推奨外でない国が無い時は、前提の国を空ける（推奨外の国の書類を前提にしない・「前提を直す」で選べる）
        if (!a) { cnt("destNone"); return { c: "", from: "", v118: lastDest }; }
        cnt("destAlt");
        return { c: CC(a.n), from: FROM[a.from] ? FROM[a.from]() : r.from, v118: lastDest };
      } catch (e) { err("dest", e); }
      return r;
    };
    g.__v118rule = 1; g.__orig = f;
    W.v85docDestAuto = g;
    return true;
  }
  // 規制の画面の国（はじめに選ぶ国）
  function wrapRegC() {
    const f = G("v68regPrefC");
    if (!f) return false;
    if (f.__v118rule) return true;
    const g = function () {
      const r = f.apply(this, arguments);
      try {
        if (!on("dest") || !r || !outOf(r)) return r;
        const d = dd() || {};
        const L = Object.keys(d.regs || {});
        const a = altOf(r, (n) => L.indexOf(n) >= 0);
        if (a) { cnt("regAlt"); return a.n; }
      } catch (e) { err("regC", e); }
      return r;
    };
    g.__v118rule = 1; g.__orig = f;
    W.v68regPrefC = g;
    return true;
  }
  // 前提の国（jny・aiq・rd が読む1つの正）：{ c, name, from, was, why, k }（外した国が無ければ was は空）
  V.dest = function () {
    try {
      const f = G("v85docFacts"); const F = f ? f() : null;
      const x = lastDest;
      const nmOf = (c) => { try { const h = G("v85docCName"); return h ? h(c) : c; } catch (e) { return c; } };
      const mine = !!(F && F.destFrom === "あなたが選んだ国");
      return { c: F ? F.dest : "", name: F && F.dest ? nmOf(F.dest) : "", from: F ? F.destFrom : "", was: x && !mine ? x.was : "", none: !!(x && !x.alt && !mine), why: x ? x.why : "", k: x ? x.k : "" };
    } catch (e) { err("destApi", e); return null; }
  };
  V.lastDest = () => lastDest;

  /* ══════════════ 包む（読み込みの時・あとから来た層の後にも1回） ══════════════ */
  function wrapAll() {
    const r = { xs: wrapXs(), doc: wrapDoc(), dest: wrapDest(), regC: wrapRegC() };
    V.wrapped = r;
    return r;
  }
  V.wrapAll = wrapAll;
  wrapAll();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { try { wrapAll(); } catch (e) { err("wrap", e); } });
})();
