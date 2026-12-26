/* 22.10 cty（AI 国分析の信頼の続き）：中身。見せ方は rd_v110cty.js。最上位 window.V110CTY・二重に包まない印 __v110cty・.sw=false で直す前の動き・.opt で直しごとに外せる。最後のエラーは V110CTY.err
   ・No.731・732 古い分析の数を、再分析しなくても正しく：表示のたび（ctyStore）に、AI の文（総評・国ごとの理由・リスク・最初の一歩）の中の
       バイヤー数・総合点・観点の点・関税を、いまの値に置き換え、すぐ後に「（10/14 の分析では 42社）」と前の数を添える。
       元の文は s.ai.v110.o に控え、毎回元の文から作り直す（2回置き換えない・sw=false で元の文に戻る）。どの国の数かは 21.98 の文の分け方（V98CTY.clauses）で決める。
       v92 の「第4位と判断します」を消した崩れ「優先度はと判断します」も直す（v92raw の順位から「高め・中程度・低め」）。
   ・No.735 内訳の式を 50点の数え方に（V96CTY.bdHtml の「÷80 ※配点から外しています」→「競合 未評価→50×20 … ÷100」）。
   ・No.709 「この画面で試す」を 10分に（V109AI.trialStart のいちばん外を包む）。名前・置き場所は rd。
   土台・ほかの層は書き換えない（包むだけ）。インラインの onclick・style は使わない（CSP）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V110CTY === false || W.__v110cty) return;
  W.__v110cty = 1;
  const V = (W.V110CTY = W.V110CTY && typeof W.V110CTY === "object" ? W.V110CTY : {});
  V.v = "22.10"; V.err = null; V.errs = []; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ fresh: true, garble: true, formula: true, title: true, chunk: true, aspects: true, try709: true, tryMs: 600000 }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const err = (k, e) => { try { const m = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { const l = (typeof LANG !== "undefined" && LANG) || localStorage.getItem("bc20_lang") || "ja"; return /^(en|zh|es)/.test(l) ? l.slice(0, 2) : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  V.E = E;
  const X98 = () => W.V98CTY || null;
  const num = (v) => (v == null || v === "" || !isFinite(+v) ? null : +v);
  const AX = ["mkt", "reg", "comp", "base"];
  const WT = () => { try { return (typeof CTY_W !== "undefined" && CTY_W) || { reg: 25, mkt: 35, comp: 20, base: 20 }; } catch (e) { return { reg: 25, mkt: 35, comp: 20, base: 20 }; } }; // eslint-disable-line no-undef
  const AXN = { mkt: ["市場性", "market", "市场性", "mercado"], reg: ["規制", "regulation", "法规", "regulación"], comp: ["競合", "competition", "竞争", "competencia"], base: ["STANDAGE拠点", "STANDAGE base", "STANDAGE据点", "base STANDAGE"] };
  const axNm = (k) => M(AXN[k][0], AXN[k][1], AXN[k][2], AXN[k][3]);
  V.axNm = axNm;
  const unrated = (sc) => AX.filter((k) => !sc || num(sc[k]) == null);
  V.unrated = unrated;

  /* ══════════════ 日付（「10/14 の分析では」） ══════════════ */
  function md(at) { const m = String(at || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); return m ? (+m[2]) + "/" + (+m[3]) : ""; }
  function ageDays(at) { const t = Date.parse(String(at || "").replace(" ", "T")); if (!isFinite(t)) return null; return Math.max(0, Math.floor((Date.now() - t) / 86400000)); }
  V.ageDays = ageDays; V.md = md;
  // かっこ書き：古い分析（1日以上前）は日付、きょうの分析は「AI の文では」
  function was(at, v, part) {
    const d = md(at), old = (ageDays(at) || 0) >= 1 && d;
    const p = part ? M("＝内訳の一部", " = only part of it", "＝仅为其中一部分", " = solo una parte") : "";
    return old ? M("（" + d + " の分析では " + v + p + "）", " (" + v + " in the " + d + " analysis" + p + ")", "（" + d + " 的分析中为 " + v + p + "）", " (" + v + " en el análisis del " + d + p + ")")
      : M("（AI の文では " + v + p + "）", " (the AI wrote " + v + p + ")", "（AI 文中为 " + v + p + "）", " (la IA escribió " + v + p + ")");
  }
  V.was = was;

  /* ══════════════ No.731・732 文の中の古い数 ══════════════ */
  const RE_BUY = /(バイヤー(?:数)?|商談先|商談したバイヤー)\s*(?:は|が|：|:)?\s*(?:約)?\s*(\d[\d,]*(?:\s*[〜–~-]\s*\d[\d,]*)?)\s*(社|名)?/dg;
  const RE_TOT = /総合(?:スコア|点|得点)?\s*(?:は|が|：|:)?\s*(\d{1,3})(?![\d.,位%％])\s*(点)?/dg;
  const RE_AX = /(STANDAGE\s*拠点|規制|市場性|競合|拠点)\s*(?:スコア|の点数|の点|点数|点)?\s*(?:は|が|も|：|:)?\s*(\d{1,3})(\s*点)?(?![\d.,%％社か日つ件年月位倍万カ箇ヶ名])/dg;
  const AXK = (w) => (/拠点/.test(w) ? "base" : w === "規制" ? "reg" : w === "市場性" ? "mkt" : "comp");
  const ANCH = /(輸入関税率|輸入関税|追加関税|関税率|関税)/g;
  const TAXW = /VAT|GST|付加価値税|営業税|消費税|物品税|酒税|貨物税|sales tax|excise|增值税|消费税|impuesto/i;
  const OTHERW = /前年比|成長|伸び|増加|減少|増|減|シェア|割引|マージン|利益|手数料|運賃|為替|上昇|下落|growth|share|margin|discount/i;
  const QUAL = /通常|基本|一般|MFN|最恵国|協定|EPA|FTA|ECFA|特恵|追加|上乗せ|従量|base|normal|standard|general|additional|preferential/i;
  const PCT = /(\d+(?:\.\d+)?)\s*%/g;
  const BASEW = /(通常|基本|一般|MFN|最恵国|base|normal|standard|general)(?:の|\s)?$/i;
  const RANGE = /(\d+(?:\.\d+)?)\s*%?\s*(?:〜|-|から|to)\s*(\d+(?:\.\d+)?)\s*%/;
  const FREEW = /(関税\s*(?:は|が|も)?\s*(?:なし|無し|ゼロ|かからない|かかりません|免除|撤廃)|無関税|(?<!関税(?:は|が|も)?)無税|ゼロ関税)/g;
  const NEG_AFTER = /^\s*(?:は|が|も)?\s*(?:では(?:な|あり)|でな|とは限ら|にはなら|の?対象外|ありません|ない|なし|されない|されません|不可)/;
  const fmtP = (v) => (Math.round(v * 100) / 100).toString();
  function nowDuty(a) { if (!a || a.tbc) return null; if (a.free) return "0%"; return a.lo !== a.hi ? fmtP(a.lo) + "〜" + fmtP(a.hi) + "%" : fmtP(a.main) + "%"; }

  // 文を国ごとの部分に分け、元の文の中の位置を付ける（V98CTY の sents・clauses をそのまま使う＝照合と同じ分け方）
  function segMap(T, ctys, owner) {
    const X = X98(); if (!X || !X.sents || !X.clauses || !X.norm) return null;
    const N = X.norm(T);
    if (N.length !== T.length) return null; // 文字数が変わる字（㎏ など）があるときは触らない
    const out = [];
    let cur = 0;
    X.sents(T).forEach((sn) => {
      const i0 = N.indexOf(sn, cur); if (i0 < 0) return;
      cur = i0 + sn.length;
      const segs = X.clauses(sn, ctys, owner);
      const own = []; segs.forEach((g) => (g.owners || []).forEach((c) => { if (own.indexOf(c) < 0) own.push(c); }));
      let c2 = 0;
      segs.forEach((g, i) => {
        const j = sn.indexOf(g.txt, c2); if (j < 0) return;
        c2 = j + g.txt.length;
        let os = (g.owners || []).slice();
        if (owner) { if (!os.length) os = [owner]; } else if (own.length === 1) os = own.slice();
        else if (!os.length) { const nx = segs.slice(i + 1).find((h) => h.owners && h.owners.length); os = nx ? nx.owners.slice() : []; }
        out.push({ at: i0 + j, txt: g.txt, owners: os });
      });
    });
    return { N, segs: out };
  }
  V.segMap = segMap;

  // 1つの文の直し：edits＝[{i, j, rep}]（元の文の位置）を作る
  function editsOf(T, f, cx) {
    const sm = segMap(T, cx.ctys, f.c); if (!sm) return [];
    const ed = [];
    const recOf = (c) => cx.byC[c];
    const one = (os) => (os.length === 1 ? os[0] : null);
    sm.segs.forEach((g) => {
      const c = one(g.owners); const r = c ? recOf(c) : null;
      const s = g.txt;
      let m;
      if (r) {
        // バイヤー数
        RE_BUY.lastIndex = 0;
        while ((m = RE_BUY.exec(s))) {
          const v = parseInt(m[2].replace(/,/g, ""), 10); const now = num(r.facts && r.facts.buyers);
          if (now == null || v78Rg(v) === v78Rg(now)) continue;
          const pre = s.slice(Math.max(0, m.index - 8), m.index), post = s.slice(m.index + m[0].length, m.index + m[0].length + 8);
          // 「ネットワークのバイヤー」「バイヤー（全業種）」などは別の数（後ろの「、ネットワーク208社」は別の項目なので置き換える）
          if (/ネットワーク|全業種|合計|累計/.test(pre) || /^\s*[（(][^）)]{0,10}(全業種|ネットワーク|合計)/.test(post)) continue;
          const [a, b] = m.indices[2]; const u = m[3] || "";
          ed.push({ i: g.at + a, j: g.at + b, rep: v78Rg(now), add: g.at + m.index + m[0].length, note: was(cx.at, m[2] + u), c, k: "buyers", old: v, now });
        }
        // 総合点
        RE_TOT.lastIndex = 0;
        while ((m = RE_TOT.exec(s))) {
          const v = +m[1]; const now = num(r.sc && r.sc.total);
          if (now == null || v === now) continue;
          const [a, b] = m.indices[1]; const u = m[2] ? M("点", "", "分", "") : "";
          ed.push({ i: g.at + a, j: g.at + b, rep: String(now), add: g.at + m.index + m[0].length, note: was(cx.at, v + u), c, k: "total", old: v, now });
        }
        // 観点の点
        RE_AX.lastIndex = 0;
        while ((m = RE_AX.exec(s))) {
          const k = AXK(m[1].replace(/\s+/g, "")); const v = +m[2]; const now = r.sc ? num(r.sc[k]) : null;
          if (v === now) continue;
          if (now == null && !r.sc) continue;
          const [a, b] = m.indices[2];
          ed.push({ i: g.at + a, j: g.at + b, rep: now == null ? M("未評価", "not rated", "未评价", "sin evaluar") : String(now), add: g.at + m.index + m[0].length, note: was(cx.at, String(v)), c, k, old: v, now });
        }
      }
      // 関税（並べた国＝全部の国で同じ食い違いのときだけ）
      const os = g.owners.filter((x) => recOf(x));
      if (!os.length) return;
      const A = os.map((x) => cx.app(x));
      if (A.some((a) => !a || a.tbc)) return;
      const nowT = nowDuty(A[0]);
      if (A.some((a) => nowDuty(a) !== nowT)) return;
      const a0 = A[0];
      ANCH.lastIndex = 0;
      while ((m = ANCH.exec(s))) {
        const st = m.index + m[0].length;
        const after = s.slice(st);
        let end = Math.min(after.length, 24);
        const stop = after.search(/[。；;]|関税/); if (stop >= 0) end = Math.min(end, stop);
        const tx = after.search(TAXW); if (tx >= 0) end = Math.min(end, tx);
        const win = after.slice(0, end);
        const near = s.slice(Math.max(0, m.index - 8), m.index) + m[0] + win;
        // 「EPA 利用時」「追加関税」など、内訳と断っているものは読まない。
        // ただし「通常関税12%」のように基本の税率と言い、その数がいまの判定にも内訳にも無いときは直す（模擬の中古車・モンゴル：いまの判定 5%）
        let based = false;
        if (QUAL.test(near)) {
          based = BASEW.test(s.slice(Math.max(0, m.index - 6), m.index)) && !/追加|上乗せ|additional/i.test(m[0] + win.slice(0, 4));
          if (!based) continue;
        }
        const rg = win.match(RANGE);
        if (based && rg) continue;
        if (rg && !OTHERW.test(win.slice(0, rg.index))) {
          const lo = Math.min(+rg[1], +rg[2]), hi = Math.max(+rg[1], +rg[2]);
          if (!(hi < a0.lo - 0.05 || lo > a0.hi + 0.05)) continue;
          const e0 = g.at + st + rg.index + rg[0].length;
          ed.push({ i: e0, j: e0, rep: "", add: e0, note: M("（いまの判定は " + nowT + "）", " (now " + nowT + ")", "（现在的判定为 " + nowT + "）", " (ahora " + nowT + ")"), c: os.join("・"), k: "duty", old: fmtP(rg[1]) + "〜" + fmtP(rg[2]) + "%", now: nowT });
          continue;
        }
        PCT.lastIndex = 0;
        const p = PCT.exec(win);
        if (!p || OTHERW.test(win.slice(0, p.index))) continue;
        const v = +p[1];
        if ((v >= a0.lo - 0.05 && v <= a0.hi + 0.05) || Math.abs(v - (a0.main || 0)) <= 0.05) continue;
        const part = (a0.vals || []).some((z) => Math.abs(z - v) <= 0.05);
        if (based && part) continue; // 「通常関税3.4%」＝内訳の基本の税率そのもの
        const i = g.at + st + p.index, j = i + p[1].length;
        ed.push({ i, j, rep: nowT.replace(/%$/, ""), add: g.at + st + p.index + p[0].length, note: was(cx.at, fmtP(v) + "%", part), c: os.join("・"), k: "duty", old: fmtP(v) + "%", now: nowT });
      }
      // 「関税なし・無税」といまの判定（0% でない）
      if (!(a0.free || a0.lo === 0)) {
        FREEW.lastIndex = 0;
        while ((m = FREEW.exec(s))) {
          const rest = s.slice(m.index + m[0].length, m.index + m[0].length + 12);
          if (NEG_AFTER.test(rest)) continue;
          if (QUAL.test(s.slice(Math.max(0, m.index - 10), m.index))) continue;
          const e0 = g.at + m.index + m[0].length;
          ed.push({ i: e0, j: e0, rep: "", add: e0, note: M("（いまの判定は 関税 " + nowT + "）", " (now duty " + nowT + ")", "（现在的判定为 关税 " + nowT + "）", " (ahora arancel " + nowT + ")"), c: os.join("・"), k: "duty", old: M("関税なし", "no duty", "无关税", "sin arancel"), now: nowT });
        }
      }
    });
    return ed;
  }
  // edits を元の文に当てる（後ろから）。置き換えの所が重なるものは捨てる
  function apply(T, ed) {
    if (!ed.length) return T;
    const L = ed.slice().sort((x, y) => y.i - x.i || y.add - x.add);
    let out = T, lastI = Infinity;
    L.forEach((e) => {
      if (e.add > lastI) return; // 重なり
      out = out.slice(0, e.add) + e.note + out.slice(e.add);
      if (e.j > e.i || e.rep) out = out.slice(0, e.i) + e.rep + out.slice(e.j);
      lastI = e.i;
    });
    return out;
  }

  /* v92 の順位を消した崩れ「優先度はと判断します」 */
  const KAN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  const rankN = (x) => { const z = String(x).normalize("NFKC"); return KAN[z] || +z || 0; };
  const lvl = (n) => (n <= 3 ? "高め" : n <= 6 ? "中程度" : "低め");
  const RE_RANKTO = /(優先度|順位|位置づけ|位置付け)(は|が)\s*第\s*([1-9１-９一二三四五六七八九])\s*位\s*(?=と(?:判断|考え|見込|評価|位置))/g;
  const RE_GARB = /(優先度|順位|位置づけ|位置付け)?(は|が)\s*(?=と(?:判断|考え|見込|評価|位置))/g;
  function garbleFix(t, raw) {
    if (!on("garble") || !/(は|が)\s*と(?:判断|考え|見込|評価|位置)/.test(t)) return t;
    const ranks = []; if (typeof raw === "string") { RE_RANKTO.lastIndex = 0; let m; while ((m = RE_RANKTO.exec(raw))) ranks.push(rankN(m[3])); }
    let k = 0;
    return t.replace(RE_GARB, (m0, a, b) => { if (!a) return b + "候補"; const n = ranks[k++]; return a + b + (n ? lvl(n) : "中程度"); });
  }
  V.garbleFix = garbleFix;
  // これからの分析：v92 が消す前に「優先度は第4位と」→「優先度は中程度と」（崩れを作らない）
  if (typeof v92regRankText === "function") { // eslint-disable-line no-undef
    const o = v92regRankText; // eslint-disable-line no-undef
    const g = function (t) {
      try {
        if (on("garble") && typeof t === "string" && /第\s*[1-9１-９一二三四五六七八九]\s*位\s*と/.test(t)) {
          RE_RANKTO.lastIndex = 0;
          let k = 0;
          const a = Array.prototype.slice.call(arguments); a[0] = t.replace(RE_RANKTO, (m0, x, y, n) => { k++; return x + y + lvl(rankN(n)); });
          const r = o.apply(this, a);
          // v92 は「置き換えた数（n）」が 0 だと文を書き換えない。ここで直した数も足す（足さないと「第4位」が残る）
          if (k && r && typeof r === "object") { r.n = (+r.n || 0) + k; cnt("rankTo"); }
          return r;
        }
      } catch (e) { err("rank", e); }
      return o.apply(this, arguments);
    };
    g.__v110cty = 1;
    try { v92regRankText = g; } catch (e) { W.v92regRankText = g; } // eslint-disable-line no-global-assign
  }

  // 直す文の一覧（総評・国ごとの理由・リスク・最初の一歩。ai.per も）
  function fields(s) {
    const L = [];
    if (s.ai && typeof s.ai.summary === "string" && s.ai.summary) L.push({ o: s.ai, k: "summary", c: null, key: "summary" });
    (s.rec || []).forEach((r) => { if (r && r.c) ["why", "risk", "next"].forEach((k) => { if (typeof r[k] === "string" && r[k]) L.push({ o: r, k, c: r.c, key: "rec." + r.c + "." + k }); }); });
    const per = s.ai && s.ai.per;
    if (per && typeof per === "object") Object.keys(per).forEach((c) => { const p = per[c]; if (p && typeof p === "object") ["why", "risk", "next"].forEach((k) => { if (typeof p[k] === "string" && p[k]) L.push({ o: p, k, c, key: "per." + c + "." + k }); }); });
    return L;
  }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ":" + str.length; }
  function factSig(s) {
    return (s.rec || []).map((r) => { if (!r) return ""; const f = r.facts || {}, sc = r.sc || {}; return r.c + ":" + f.buyers + ":" + f.duty + ":" + sc.total + ":" + sc.mkt + ":" + sc.reg + ":" + sc.comp + ":" + sc.base; }).join("|");
  }
  let LAST = null;
  function restore(s) {
    const st = s && s.ai && s.ai.v110;
    if (!st || !st.o) return 0;
    let n = 0;
    fields(s).forEach((f) => { const e = st.o[f.key]; if (e && f.o[f.k] === e.out) { f.o[f.k] = e.src; n++; } });
    delete s.ai.v110; LAST = null;
    return n;
  }
  V.restore = restore;
  function freshAll(s) {
    if (!s || !s.ai || !Array.isArray(s.rec) || !s.rec.length) return;
    if (!on("fresh") && !on("garble")) { restore(s); return; }
    const F = fields(s);
    const now = Date.now();
    if (LAST && LAST.s === s && LAST.ai === s.ai && now - LAST.t < 1500 && F.length === LAST.n && F.every((f) => LAST.outs[f.key] === f.o[f.k])) return;
    const st0 = s.ai.v110 && typeof s.ai.v110 === "object" && s.ai.v110.o ? s.ai.v110 : null;
    const bases = F.map((f) => { const e = st0 && st0.o[f.key]; return e && f.o[f.k] === e.out ? e.src : f.o[f.k]; });
    const sig = lang() + "|" + (on("fresh") ? 1 : 0) + (on("garble") ? 1 : 0) + "|" + s.at + "|" + factSig(s) + "|" + hash(bases.join("\u0001"));
    const outs = {};
    if (st0 && st0.sig === sig) {
      F.forEach((f, i) => { const e = st0.o[f.key]; const t = e ? e.out : bases[i]; if (f.o[f.k] !== t) f.o[f.k] = t; outs[f.key] = t; });
      LAST = { s, ai: s.ai, t: now, n: F.length, outs };
      return;
    }
    const X = X98();
    const byC = {}; s.rec.forEach((r) => { if (r && r.c) byC[r.c] = r; });
    const APP = {};
    const cx = { ctys: Object.keys(byC), byC, at: s.at, app: (c) => { if (!(c in APP)) { try { APP[c] = X && X.appOf ? X.appOf(byC[c]) : null; } catch (e) { APP[c] = null; } } return APP[c]; } };
    const raw = s.ai.v92raw && typeof s.ai.v92raw === "object" ? s.ai.v92raw : {};
    const o = {}, info = [];
    F.forEach((f, i) => {
      const base = bases[i];
      let out = base;
      try {
        out = garbleFix(out, raw[f.key]);
        if (on("fresh") && X) {
          const ed = editsOf(out, f, cx);
          if (ed.length) {
            out = apply(out, ed);
            if (f.key.indexOf("per.") !== 0) ed.forEach((e) => info.push({ c: e.c, k: e.k, old: e.old, now: e.now, where: f.key }));
          }
        }
      } catch (e) { err("fresh " + f.key, e); out = base; }
      if (out !== base) o[f.key] = { src: base, out };
      if (f.o[f.k] !== out) f.o[f.k] = out;
      outs[f.key] = out;
    });
    s.ai.v110 = { o, sig, info, at: s.at };
    LAST = { s, ai: s.ai, t: now, n: F.length, outs };
    if (Object.keys(o).length) cnt("fresh");
  }
  V.freshAll = freshAll;
  V.info = (s) => (s && s.ai && s.ai.v110 && Array.isArray(s.ai.v110.info) ? s.ai.v110.info : []);
  if (typeof ctyStore === "function") { // eslint-disable-line no-undef
    const o = ctyStore; // eslint-disable-line no-undef
    const g = function () {
      const s = o.apply(this, arguments);
      try { if (s && !W.__ctyBusy) { if (V.sw === false) restore(s); else freshAll(s); } } catch (e) { err("store", e); }
      return s;
    };
    g.__v107cty = o.__v107cty; g.__v109cty = o.__v109cty; g.__v110cty = 1;
    try { ctyStore = g; } catch (e) { W.ctyStore = g; } // eslint-disable-line no-global-assign
  }

  /* ══════════════ No.735 内訳の式・見出し（50点の数え方） ══════════════ */
  function formula(r) {
    const sc = r.sc || {}, w = WT();
    const na = unrated(sc);
    const parts = AX.map((k) => { const v = num(sc[k]); return axNm(k) + " " + (v == null ? M("未評価→50", "not rated→50", "未评价→50", "sin evaluar→50") : v) + "×" + w[k]; });
    const sw = AX.reduce((a, k) => a + (+w[k] || 0), 0);
    return M("総合 " + sc.total + "点 ＝（" + parts.join(" ＋ ") + "）÷ " + sw, "Total " + sc.total + " = (" + parts.join(" + ") + ") ÷ " + sw, "总分 " + sc.total + " ＝（" + parts.join(" ＋ ") + "）÷ " + sw, "Total " + sc.total + " = (" + parts.join(" + ") + ") ÷ " + sw) +
      (na.length ? M("　※データの無い観点（" + na.map(axNm).join("・") + "）は、真ん中の50点で数えています", "  * Criteria without data (" + na.map(axNm).join(", ") + ") count as a neutral 50", "　※没有数据的维度（" + na.map(axNm).join("、") + "）按中间值50分计算", "  * Los criterios sin datos (" + na.map(axNm).join(", ") + ") cuentan como 50") : "");
  }
  V.formula = formula;
  const HEADS = [
    ["未評価（データが無いため配点から外す）", () => M("未評価（データが無いため、総合点では真ん中の50点で数える）", "not rated (no data; counted as a neutral 50 in the total)", "未评价（无数据，总分中按中间值50分计算）", "sin evaluar (sin datos; cuenta como 50 en el total)")],
    ["not rated (no data; left out)", () => M("未評価（データが無いため、総合点では真ん中の50点で数える）", "not rated (no data; counted as a neutral 50 in the total)", "未评价（无数据，总分中按中间值50分计算）", "sin evaluar (sin datos; cuenta como 50 en el total)")]
  ];
  function fixBd(h, r) {
    const na = unrated(r.sc);
    if (na.length) h = h.replace(/(<p class="v96cty-f">)([\s\S]*?)(<\/p>)/, (m0, a, b, c) => a + E(formula(r)) + c);
    HEADS.forEach(([a, f]) => { const ea = E(a); if (h.indexOf(ea) >= 0) h = h.split(ea).join(E(f())); });
    return h;
  }
  V.fixBd = fixBd;
  function wrapBd() {
    const V96 = W.V96CTY;
    if (!V96 || typeof V96.bdHtml !== "function") return false;
    if (V96.bdHtml.__v110cty) return true;
    const o = V96.bdHtml;
    const g = function (r) {
      const h = o.apply(this, arguments);
      try { if (on("formula") && typeof h === "string" && h && r && r.sc) { const h2 = fixBd(h, r); if (h2 !== h) cnt("formula"); return h2; } } catch (e) { err("bd", e); }
      return h;
    };
    Object.keys(o).forEach((k) => { if (!(k in g)) g[k] = o[k]; });
    g.__v110cty = 1; V96.bdHtml = g;
    return true;
  }
  V.wrapBd = wrapBd;
  if (!wrapBd()) { let k = 0; const t = setInterval(() => { if (wrapBd() || ++k > 40) clearInterval(t); }, 250); }
  // 一覧の表の「未評価」のマスの説明（v56 の ctyBar：「データが無いため、配点から外しています」）も 50点の数え方に
  if (typeof ctyBar === "function" && !ctyBar.__v110cty) { // eslint-disable-line no-undef
    const o = ctyBar; // eslint-disable-line no-undef
    const g = function (v) {
      try {
        if (v == null && on("formula")) {
          const lab = typeof v56priceCT === "function" ? v56priceCT("未評価") : M("未評価", "not rated", "未评价", "sin evaluar"); // eslint-disable-line no-undef
          cnt("bar");
          return '<span class="v56priceNa" title="' + E(M("データが無いため、総合点では真ん中の50点で数えています", "No data, so it counts as a neutral 50 in the total", "因无数据，总分中按中间值50分计算", "Sin datos; cuenta como 50 en el total")) + '">' + E(lab) + "</span>";
        }
      } catch (e) { err("bar", e); }
      return o.apply(this, arguments);
    };
    g.__v110cty = 1;
    try { ctyBar = g; } catch (e) { W.ctyBar = g; } // eslint-disable-line no-global-assign
  }

  /* ══════════════ No.709 「この画面で試す」を 10分に ══════════════ */
  function wrapTry() {
    const A = W.V109AI;
    if (!A || typeof A.trialStart !== "function") return false;
    if (A.trialStart.__v110cty) return true;
    const o = A.trialStart;
    const g = function () {
      const r = o.apply(this, arguments);
      try {
        if (r && on("try709") && A.trial) {
          clearTimeout(A.trial.tm);
          const ms = +V.opt.tryMs || 600000;
          A.trial.until = Date.now() + ms;
          A.trial.tm = setTimeout(() => { try { A.trialStop(); } catch (e) { /* 無視 */ } }, ms);
          cnt("try");
          V.tryAt = Date.now();
          try { if (typeof V.onTry === "function") setTimeout(V.onTry, 40); } catch (e) { /* rd の層が無いとき */ }
        }
      } catch (e) { err("try", e); }
      return r;
    };
    g.__v110cty = 1; A.trialStart = g;
    return true;
  }
  V.wrapTry = wrapTry;
  if (!wrapTry()) { let k = 0; const t = setInterval(() => { if (wrapTry() || ++k > 40) clearInterval(t); }, 250); }
})();
