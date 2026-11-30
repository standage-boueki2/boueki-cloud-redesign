/* 22.05 prog：荷主の貿易ジャーニーの数（STEP 03・05・07）・規制の判定の入力・台湾の関税率。見せ方は rd_v105prog.js（window.V105PROG）。2026-11-30 第18回 UAT（22.04）の直し
   土台・前の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v105prog）。最後のエラーは window.V105PROG.err。切り替え window.V105PROG.sw（0 で直す前）。
   No.615・631・649（未解消）STEP03 は始めは 0/1、STEP02 確定後に実数（A7・B14…）に変わる。STEP07 の分母（A7・B8…）とも、書類一覧の点数とも違い、
           STEP07 の分母は見積の下書きの保存のあとに変わる（D 7→9 など）。STEP05 はリスト作成で 25% になり、選択・文面作成では進まない。
     原因：① STEP03 は国を確定する前、「先に販売先国を確定する」1項目だけで 0/1 と出していた（数えるものがまだ無いのに分母を出していた）。
           ② STEP03 の「書類の判断の表」の項目（22.04 prog の sepReq）は、商品の印を v85docFlagsAuto（品名の語だけ）で決め、
              書類をつくる（v85docFacts＝21.92 reg の包みで材質表・答えから直した印）と違う印で数えていた（例：トリガー式の B でもエアゾールの印）。
           ③ STEP07＝見積書（PI）1＋「この出荷（1つの国・1回）」に要る必須の書類。出荷の国は、見積の下書きを保存すると相手の国に替わる（22.04 deal の No.609 の直し）ので、
              必須の書類の数が変わる。書類一覧の「18点」は条件つき・確かめることも入れた数。STEP03 は確定した国（3か国）の規制の確かめ。数えるものが違うのに、
              どの画面にも「何を数えたか・なぜ変わったか」が無かった。
           ④ STEP05 の4項目（探す・送る・返事・記録）は、選ぶ・文面を作るを数えていなかった（送るまで 25% のまま）。
     直し：数え方を1つに（V105PROG.counts()：STEP03・05・07 をここだけで数え、現在地バー・規制の画面・書類の画面・バイヤー画面が同じ数を読む）。
           ① 確定前の STEP03 は「国の確定待ち（項目は国を確定すると決まります）」と出し、分母を出さない（rd）。
           ② STEP03 の印は書類をつくると同じ直し（21.92 reg の材質表・答えの判定）を通す（v85docFlagsAuto の包み）。
           ③ STEP07 の内訳（PI 1＋必須 N・出荷の国・建値）を出し、分母が変わったら、前の数・いまの数・変わった理由（出荷の国 台湾→香港〔見積の下書きの相手の国〕など）・
              増えた／減った書類を控えて出す。書類の画面に「STEP 07 の項目＝PI 1＋必須 N（この一覧の M点のうち必須だけ）」と STEP 03 との違いを出す（rd）。
           ④ STEP05 を6項目に：探す・連絡する相手を選ぶ・営業メールの文面を作る（送る前）・送る・返事・記録（送ったかどうかは今まで通り送った記録だけ）。
   No.620（確認できず）7/22 と 7/21：STEP04 が営業資料の画面の完成度（21項目）と違う数のまま出る経路が残っていないかを、現在地バーを描くたびに照らして直す（rd）。
   No.689 B の材質表は「エアゾールなし」なのに、AI 分析・書類の判断が加圧容器（エアゾール）前提
     原因：21.92 reg の v92regAero（材質表・答えからエアゾールかを決める）の打ち消しの言い方が「ノンエアゾール」「エアゾールではない」「ガスなし」だけで、
           「エアゾールなし」「エアゾール：なし」「非加圧」を打ち消しと読めず、残った「エアゾール」の語で「エアゾール（はい）」にしていた（入力と逆の判定）。
           その判定が書類の判断（商品の印）・STEP03・AI への事実の欄に入った。
     直し：打ち消しの言い方を広げて読む（v92regAero の包み）。入力（材質表・答え）が「なし」なら、品名の「スプレー」より入力を正とする。
   No.691 規制調査のひな形品目が別カテゴリー（B 魔法瓶・E 衛生材料・F 軸受・G デニム・H 茶）で、その品目の関税率が出ない
     原因：アプリの規制のひな形は商材カテゴリーごと（8つ）で、関税率はカテゴリーの代表の品目（魔法瓶 9617 など）の値。商品の HS と違うと「要確認」と出すだけで、
           台湾は表示中の商品の税率を出していなかった。見本の会社に足した商品は、カテゴリーが会社の見本の商品から入ることがあり、品目のずれが目立った。
     直し：表示中の商品の HS で、香港・シンガポール（関税なしの4区分の決まり）と台湾（財政部関務署の税表〔data.gov.tw 80871〕の第一欄・2026-11-30 確認）の
           関税率を出す（V105PROG.duty）。ひな形の品目の名前は出さず、「この商品（品名・HS）」と書く（rd）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V105PROG && W.V105PROG.__logic) return;
  const V = (W.V105PROG = W.V105PROG || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  // 切り替え（0 で直す前）：s3（確定待ち・印の直し）・s5（6項目）・s7（内訳・変わりの控え）・s4（STEP04＝完成度の照らし）・aero（エアゾールの打ち消し）・duty（関税率）・ev（根拠のダイアログのキー操作）・memo（根拠の全文）・lg（凡例）
  V.sw = Object.assign({ s3: 1, s5: 1, s7: 1, s4: 1, aero: 1, duty: 1, ev: 1, memo: 1, lg: 1 }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten;

  /* ══════════════ No.689 エアゾールの打ち消し（入力を正とする） ══════════════ */
  // 「エアゾールなし」「エアゾール：なし」「スプレー缶ではない」「非加圧」「加圧していない」「ガスは使っていない」など
  const ANEG = /(?:エアゾール|エアロゾール|エアロゾル|スプレー缶|加圧容器|加圧式|噴射剤|高圧ガス|ガス)(?:缶|容器|式)?\s*(?:は|：|:|・|－|-|\s)*(?:なし|無し|ナシ|不使用|使わない|使っていない|使用しない|使用していない|ではない|ではありません|でない|じゃない|非該当|該当しない|対象外|×|✕)|非\s*(?:エアゾール|加圧)|ノン\s*(?:エアゾール|ガス)|non-?aerosol|not\s+(?:an?\s+)?aerosol|no\s+(?:aerosol|propellant)|(?:加圧|圧力をかけ)(?:して|し|て)?(?:い)?(?:ない|ません)/gi;
  const APOS = /エアゾール|エアロゾール|エアロゾル|スプレー缶|噴射剤|高圧ガス|\bLPG\b|\bDME\b|ジメチルエーテル|ガス\s*(?:式|入り|充填)|\baerosol|propellant|spray\s*can|pressuri[sz]ed/i;
  V.ANEG = ANEG;
  function aeroInput(p) {
    try {
      const txt = fn("v92regText") ? W.v92regText(p) : String([p && p.item, JSON.stringify((p && p.compRows) || [])].join(" "));
      const qa = (Array.isArray(p && p.extraQA) ? p.extraQA : []).map((x) => (x && x.a) || "").join("\n");
      const all = String(txt) + "\n" + qa;
      const ng = []; let rest = all.replace(ANEG, (m) => { ng.push(m.trim()); return " "; });
      ANEG.lastIndex = 0;
      return { ng, pos: APOS.test(rest) ? (rest.match(APOS) || [""])[0] : "" };
    } catch (e) { err("aeroInput", e); return { ng: [], pos: "" }; }
  }
  V.aeroInput = aeroInput;
  if (fn("v92regAero") && !W.v92regAero.__v105prog) {
    try {
      const oA = W.v92regAero;
      const gA = function (p) {
        const r = oA.apply(this, arguments);
        try {
          if (!V.sw.aero || !r || r.v === "no") return r;
          // 答え（追加ヒアリング）で「はい」と言っていれば、それを正とする
          let qa = ""; try { qa = fn("v92regQAHit") ? W.v92regQAHit(p, /スプレー缶|エアゾール|加圧|ガス|aerosol/i) : ""; } catch (e) { qa = ""; }
          if (qa === "yes") return r;
          const A = aeroInput(p);
          if (A.ng.length && !A.pos) { cnt("aeroNo"); return { v: "no", why: M("登録に「" + A.ng[0] + "」：ガスの圧力で出すスプレー缶（エアゾール・加圧容器）ではありません（入力を正としています）", "Registration says “" + A.ng[0] + "”: not an aerosol / pressurised can (your input is used)", "登记为“" + A.ng[0] + "”：不是气雾剂（加压容器）（以您的输入为准）", "El registro dice «" + A.ng[0] + "»: no es un aerosol (se usa su dato)"), v105: 1 }; }
        } catch (e) { err("aero", e); }
        return r;
      };
      gA.__v105prog = 1; W.v92regAero = gA;
    } catch (e) { err("wrapAero", e); }
  }
  /* STEP03（22.04 prog の sepReq）が使う商品の印を、書類をつくる（v85docFacts）と同じ直しに（21.92 reg の判定：材質表・答え） */
  function adjFlags(o, d) {
    try {
      if (!o || typeof o !== "object") return o;
      if (typeof V92REG_FLAG === "undefined" || !fn("v92regP") || !fn("v92regAttrs")) return o; // eslint-disable-line no-undef
      const A = W.v92regAttrs(W.v92regP(d));
      if (!A) return o;
      Object.keys(V92REG_FLAG).forEach((k) => { // eslint-disable-line no-undef
        const f = V92REG_FLAG[k], a = A[k]; // eslint-disable-line no-undef
        if (!a) return;
        if (a.v === "yes") { if (!o[f]) o[f] = a.why || true; }
        else if (o[f]) { delete o[f]; cnt("flagDrop:" + f); }
      });
    } catch (e) { err("adjFlags", e); }
    return o;
  }
  V.adjFlags = adjFlags;
  if (fn("v85docFlagsAuto") && !W.v85docFlagsAuto.__v105prog) {
    try {
      const oFl = W.v85docFlagsAuto;
      const gFl = function (d) { const o = oFl.apply(this, arguments); try { if (V.sw.s3) adjFlags(o, d); } catch (e) { err("flags", e); } return o; };
      gFl.__v105prog = 1; W.v85docFlagsAuto = gFl;
    } catch (e) { err("wrapFlags", e); }
  }

  /* ══════════════ No.691 表示中の商品の HS の関税率（香港・シンガポール・台湾） ══════════════ */
  // 台湾：財政部関務署「海關進口稅則資料」（https://data.gov.tw/dataset/80871 の CSV）第一欄（日本は WTO 加盟国・第二欄の優遇なし）。2026-11-30 確認。
  //   改正の記録（財政部「海關進口稅則」https://law-out.mof.gov.tw/LawContentSearch.aspx?id=FL006328 の 2026-01-28 まで）で、下の行が変わっていないことを確かめた。
  const TW_SRC = { ja: "台湾 財政部関務署「海關進口稅則資料」（第一欄・2026-11-30 確認）", en: "Taiwan Customs Administration, Customs Import Tariff data (column 1, checked 2026-11-30)", u: "https://data.gov.tw/dataset/80871" };
  const TW = {
    "210390": { r: "12〜15%", code: "2103.90.90.90-5（12%）／2008.99.93.00-8 味噌（15%）", note: { ja: "台湾の税表では味噌は 2008.99.93（15%）に名指しの行があり、2103.90 の「その他」なら 12% です。どちらで扱うかは台湾の税関が決めます（要確認）", en: "Taiwan lists miso under 2008.99.93 (15%); under 2103.90 “other” it is 12%. Customs decides which applies (to be confirmed)." } },
    "380894": { r: "5%", code: "3808.94.20.00-1（消毒剤の製品）", note: { ja: "小売用の消毒剤として申告したときの税率です（原体は 2.5%）", en: "Rate for a retail disinfectant product (raw material: 2.5%)." } },
    "848210": { r: "9%", code: "8482.10.20.00-5（内径35mm未満）", note: { ja: "内径35mm以上は 5%（6204 は内径20mm）", en: "Inner diameter 35 mm or more: 5% (6204 has 20 mm)." } },
    "330499": { r: "0%", code: "3304.99.90.91-0（その他の美容・肌の手入れ用品）" },
    "630790": { r: "7.5%", code: "6307.90.50.39-3（その他の紡織材料製のマスク）" },
    "870830": { r: "15%", code: "8708.30.91.00-3（裏板付きのブレーキライニング）", note: { ja: "ブレーキ本体以外の部品は 5% の行もあります", en: "Some other brake parts are 5%." } },
    "950300": { r: "0%", code: "9503.00.81.00-6（パズル）" },
    "230910": { r: "2%", code: "2309.10.00.00-2（小売用の犬・猫の食品）" },
  };
  V.TW = TW;
  const HK_SRC = { ja: "香港税関『Cargo Clearance』（関税なし・物品税は酒類〔30%超〕・たばこ・炭化水素油・メチルアルコールの4種だけ・2026-11-30 確認）", en: "Hong Kong C&ED, Cargo Clearance (no customs tariff; excise only on 4 goods; checked 2026-11-30)", u: "https://www.customs.gov.hk/en/cargo_clearance/index.html" };
  const SG_SRC = { ja: "シンガポール税関『Duties and Dutiable Goods』（関税・物品税は酒類・たばこ・自動車・石油製品だけ・GST 9%・2026-11-30 確認）", en: "Singapore Customs, Duties and Dutiable Goods (only liquor, tobacco, motor vehicles, petroleum; GST 9%; checked 2026-11-30)", u: "https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/duties-and-dutiable-goods/duties-and-dutiable-goods-overview/" };
  const hs6 = (h) => String(h || "").replace(/\D/g, "").slice(0, 6);
  V.hs6 = hs6;
  // 関税率（この商品の HS から）。分からなければ null（推し量らない）
  V.duty = function (c, hs) {
    try {
      const h = hs6(hs); if (h.length < 6) return null;
      const L = (o) => (o ? (lang() === "ja" ? o.ja : (o.en || o.ja)) : "");
      if (/^(香港|Hong ?Kong|HK)$/i.test(c)) {
        if (/^(2203|2204|2205|2206|2207|2208|2402|2403|2710|2905)/.test(h)) return null; // 物品税の4種に当たりうる＝推し量らない
        return { r: "0%", code: "", note: "", src: L(HK_SRC), u: HK_SRC.u, c };
      }
      if (/^(シンガポール|Singapore|SG)$/i.test(c)) {
        if (/^(22|24|27|8702|8703|8706|8707|8711)/.test(h)) return null;
        return { r: "0%", code: "", note: M("GST 9% はかかります", "GST 9% applies"), src: L(SG_SRC), u: SG_SRC.u, c };
      }
      if (/^(台湾|Taiwan|TW)$/i.test(c)) {
        const x = TW[h]; if (!x) return null;
        return { r: x.r, code: x.code, note: L(x.note), src: L(TW_SRC), u: TW_SRC.u, c };
      }
    } catch (e) { err("duty", e); }
    return null;
  };

  /* ══════════════ 数え方を1つに（STEP03・05・07） ══════════════ */
  const isPend3 = (s3) => !!(s3 && Array.isArray(s3.it) && s3.it.length && s3.it[0] && s3.it[0].k === "conf");
  V.isPend3 = isPend3;
  /* ── STEP05：探す・選ぶ・文面を作る・送る・返事・記録 ── */
  function leadsOf(t) { const out = []; try { ((t && t.v71ob && t.v71ob.runs) || []).forEach((r) => (r && Array.isArray(r.leads) ? r.leads : []).forEach((l) => { if (l) out.push(l); })); } catch (e) { /* 無し */ } return out; }
  function s5info(t) {
    t = t || ten() || {};
    const L = leadsOf(t);
    let sel = 0; try { const S = (typeof V71OB !== "undefined" && V71OB && V71OB.sel) ? V71OB.sel : {}; sel = L.filter((l) => S[l.id]).length; } catch (e) { sel = 0; } // eslint-disable-line no-undef
    const ap = L.filter((l) => l.ap && Array.isArray(l.ap.seq) && l.ap.seq.length).length;
    let part = 0; try { const X = W.V101DEAL; if (X && typeof X.partners === "function") part = (X.partners(t) || []).length; } catch (e) { part = 0; }
    const my = Array.isArray(t.myBuyers) ? t.myBuyers.length : 0;
    return { runs: ((t.v71ob && t.v71ob.runs) || []).length, leads: L.length, sel, ap, part, my };
  }
  V.s5info = s5info;
  function fix5(s5) {
    try {
      if (!V.sw.s5 || !s5 || !Array.isArray(s5.it) || s5.v105) return s5;
      const t = ten() || {};
      const X = s5info(t);
      const fi = s5.it.findIndex((y) => y && (y.v101k === "find" || /^バイヤー候補を探/.test(String(y.t || ""))));
      const ci = s5.it.findIndex((y) => y && (y.v101k === "contact" || /^バイヤーに連絡/.test(String(y.t || ""))));
      if (fi < 0 || ci < 0) return s5;
      const sent = !!s5.it[ci].ok;
      const chose = X.sel + X.ap + X.part + X.my > 0 || sent;
      const drafted = X.ap > 0 || sent;
      const goDb = { k: "db", find: ["選んだ", "AIバイヤー開拓", "バイヤーを探す"] };
      const pick = { k: "pick", v105: 1, ok: chose, go: goDb,
        t: chose ? F(M("連絡する相手を選んだ（いま選んでいる {s}社・文面を作った {a}社・商談の相手 {p}社）", "Chose whom to contact ({s} selected, {a} drafted, {p} deal partners)", "已选择联系对象（当前选择 {s}家・已写文案 {a}家・商谈对象 {p}家）", "Contactos elegidos ({s} seleccionados, {a} con borrador, {p} socios)"), { s: X.sel, a: X.ap, p: X.part })
          : (X.leads ? F(M("連絡する相手を選ぶ（AIバイヤーリストの {n}社から・チェックを付ける）", "Choose whom to contact (tick from the {n} companies in the AI buyer list)", "选择联系对象（从 AI 买家名单的 {n}家中勾选）", "Elija a quién contactar (de las {n} empresas)"), { n: X.leads }) : M("連絡する相手を選ぶ（先に AIバイヤーリストを作る）", "Choose whom to contact (make the AI buyer list first)", "选择联系对象（请先生成 AI 买家名单）", "Elija a quién contactar (primero cree la lista)")) };
      const draft = { k: "draft", v105: 1, ok: drafted, go: { k: "db", find: ["文面を作る", "選んだ", "AIバイヤー開拓"] },
        t: drafted ? F(M("営業メールの文面を作った（{a}社分・まだ送っていません）", "Drafted the first e-mail ({a} — not sent yet)", "已写好营销邮件文案（{a}家・尚未发送）", "Borrador de correo hecho ({a}; sin enviar)"), { a: X.ap }) : M("営業メールの文面を作る（「✍ 選んだ社の文面を作る」・送る前）", "Draft the first e-mail (“✍ Draft for selected” — before sending)", "撰写营销邮件文案（发送前）", "Redacte el primer correo (antes de enviar)") };
      if (sent && !X.ap) draft.t = M("営業メールの文面（送った記録あり）", "First e-mail (sent)", "营销邮件（已有发送记录）", "Primer correo (enviado)");
      const rest = s5.it.filter((y) => !(y && y.v105));
      rest.splice(ci, 0, pick, draft);
      s5.it = rest;
      s5.n = s5.it.filter((y) => y.ok).length; s5.m = s5.it.length; s5.pct = s5.m ? Math.round((s5.n / s5.m) * 100) : 0;
      s5.v105 = 1; s5.v105x = X;
      s5.note = M("① バイヤー候補を探す（AIバイヤーリスト）② 連絡する相手を選ぶ ③ 営業メールの文面を作る（送る前）④ 送る ⑤ 返事が来る ⑥ 商談を記録する。選ぶ・文面を作るも数えます。送ったかどうかは、送った記録があるときだけ ✓ にします（下書きは「送った」に数えません）。",
        "(1) Find candidates (2) Choose whom to contact (3) Draft the e-mail (before sending) (4) Send (5) Get a reply (6) Record the deal. Choosing and drafting count; “sent” is checked only when a sending record exists.",
        "① 寻找买家候选 ② 选择联系对象 ③ 撰写营销邮件（发送前）④ 发送 ⑤ 收到回复 ⑥ 记录商谈。选择和写文案也计入；仅在有发送记录时才算“已发送”。",
        "(1) Buscar (2) Elegir (3) Redactar (4) Enviar (5) Respuesta (6) Registrar. Elegir y redactar cuentan; «enviado» solo con registro de envío.");
      cnt("s5");
    } catch (e) { err("fix5", e); }
    return s5;
  }
  V.fix5 = fix5;

  /* ── STEP07：PI 1＋この出荷の必須の書類。内訳と変わりの控え ── */
  function shipNow() { try { return fn("v85docShip") ? W.v85docShip() : null; } catch (e) { return null; } }
  function judge() {
    // rd_v94jny と同じ：判定のために作られる空の入れ物は元に戻す（データを書き換えない）
    const t = ten();
    const had = !!(t && t.v85docs); let key = "_"; try { key = W.v85docCaseKey(); } catch (e) { key = "_"; }
    const hadCase = had && !!(t.v85docs.cases && t.v85docs.cases[key]);
    let J = null; try { J = fn("v85docJudge") ? W.v85docJudge() : null; } catch (e) { J = null; }
    try { if (t) { if (!had) delete t.v85docs; else if (!hadCase && t.v85docs.cases) { const c = t.v85docs.cases[key]; if (c && !Object.keys(c.inp || {}).length && !Object.keys(c.st || {}).length && !Object.keys(c.skip || {}).length) delete t.v85docs.cases[key]; } } } catch (e) { /* 無視 */ }
    return J;
  }
  function s7info() {
    try {
      const S = shipNow();
      const J = judge();
      if (!J || !J.rows) return null;
      let skip = {}; try { skip = (fn("v85docCase") ? W.v85docCase() : {}).skip || {}; } catch (e) { skip = {}; }
      const rows = Object.keys(J.rows).map((k) => J.rows[k]).filter(Boolean);
      const req = rows.filter((r) => r.lv === "required" && !skip[r.k]);
      const cond = rows.filter((r) => r.lv === "conditional" && !skip[r.k]);
      const chk = rows.filter((r) => r.lv === "check" && !skip[r.k]);
      const FF = J.F || {};
      return {
        ship: !!S, cty: (S && S.country) || FF.destNm || "", no: (S && S.no) || "",
        mode: FF.mode || (S && S.mode) || "", term: String((S && (S.term || S.incoterm)) || FF.inc || ""), hs: hs6(FF.hs || (dd() || {}).hs || ""),
        req: req.map((r) => ({ k: r.k, ja: r.ja || r.k })), nReq: req.length, nCond: cond.length, nChk: chk.length, nAll: req.length + cond.length + chk.length,
        q: !!(S && S.v104q), qName: (S && S.v104q && S.v104q.name) || "", qCty: (S && S.v104q && S.v104q.cty) || "",
      };
    } catch (e) { err("s7info", e); return null; }
  }
  V.s7info = s7info;
  const LSK = "bc20_v105s7";
  const lsGet = () => { try { const o = JSON.parse(localStorage.getItem(LSK) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const lsPut = (o) => { try { const ks = Object.keys(o); if (ks.length > 60) ks.sort((a, b) => (+(o[a] && o[a].at) || 0) - (+(o[b] && o[b].at) || 0)).slice(0, ks.length - 60).forEach((k) => delete o[k]); localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) { /* 保存できない端末 */ } };
  let ready = false;
  try { const go = () => setTimeout(() => { ready = true; }, 3500); if (document.readyState === "complete") go(); else W.addEventListener("load", go); } catch (e) { ready = true; }
  const MEM7 = {}, PEND7 = {};
  function track7(s7, I) {
    try {
      const t = ten();
      if (!V.sw.s7 || !ready || !t || !t.item || !I || document.hidden) return;
      if (!I.cty || !I.req.length) return; // 案件・国が決まる前（読み込みの途中）は控えない（「— → 国」の変わりを作らない）
      const d = dd(); if (d && d !== t && d.item && String(d.item) !== String(t.item)) return;
      const uid = String(t.uid || t.item);
      const keys = I.req.map((r) => r.k).sort();
      const sig = s7.m + "|" + I.cty + "|" + I.term + "|" + I.mode + "|" + keys.join(",");
      if (MEM7[uid] === sig) return;
      const all = lsGet(); const last = all[uid];
      const lbs = {}; I.req.forEach((r) => { lbs[r.k] = r.ja; });
      const rec = { m: s7.m, cty: I.cty, term: I.term, mode: I.mode, hs: I.hs, keys, lbs, q: I.q ? (I.qName + "|" + I.qCty) : "", at: Date.now() };
      if (!last || !last.cty) { all[uid] = rec; lsPut(all); MEM7[uid] = sig; return; }
      if (last.m === s7.m && last.cty === I.cty && JSON.stringify(last.keys) === JSON.stringify(keys)) { all[uid] = Object.assign(last, { term: I.term, mode: I.mode, q: rec.q }); lsPut(all); MEM7[uid] = sig; return; }
      // 同じ新しい数を 1.2 秒以上あけて2回見たときだけ（読み込みの途中の数を拾わない）
      const p = PEND7[uid]; if (!p || p.sig !== sig) { PEND7[uid] = { sig, at: Date.now() }; return; }
      if (Date.now() - p.at < 1200) return;
      delete PEND7[uid];
      const why = [];
      if (last.cty !== I.cty) why.push(F(M("出荷の国 {a} → {b}", "shipment country {a} → {b}", "出货国家 {a} → {b}", "país del envío {a} → {b}"), { a: last.cty || "—", b: I.cty || "—" }) + (I.q && I.qCty === I.cty ? F(M("（見積・条件の下書きの相手〔{n}〕の国に合わせたため）", " (set to the country of the quote draft’s buyer, {n})", "（按报价草稿对象〔{n}〕的国家）", " (país del comprador del borrador, {n})"), { n: I.qName }) : ""));
      if (last.term !== I.term && (last.term || I.term)) why.push(F(M("建値 {a} → {b}", "Incoterms {a} → {b}", "贸易条件 {a} → {b}", "Incoterms {a} → {b}"), { a: last.term || "—", b: I.term || "—" }));
      if (last.mode !== I.mode && (last.mode || I.mode)) why.push(F(M("輸送 {a} → {b}", "transport {a} → {b}", "运输 {a} → {b}", "transporte {a} → {b}"), { a: last.mode || "—", b: I.mode || "—" }));
      if (last.hs !== I.hs && (last.hs || I.hs)) why.push(F(M("HS コード {a} → {b}", "HS code {a} → {b}", "HS 编码 {a} → {b}", "HS {a} → {b}"), { a: last.hs || "—", b: I.hs || "—" }));
      if (!why.length) why.push(M("この出荷に当たる必須の書類（書類の判断の表）", "the required documents that apply to this shipment", "本次出货适用的必需单证", "los documentos obligatorios del envío"));
      const k0 = new Set(last.keys || []), k1 = new Set(keys);
      const add = keys.filter((k) => !k0.has(k)).map((k) => lbs[k] || k);
      const rem = (last.keys || []).filter((k) => !k1.has(k)).map((k) => (last.lbs && last.lbs[k]) || k);
      rec.chg = last.m !== s7.m ? { from: last.m, to: s7.m, at: Date.now(), why, add, rem } : (last.chg || null);
      all[uid] = rec; lsPut(all); MEM7[uid] = sig; cnt("chg7");
    } catch (e) { err("track7", e); }
  }
  V.track7 = track7;
  V.chg7 = function (t) { try { t = t || ten(); if (!t) return null; const o = lsGet()[String(t.uid || t.item)]; const c = o && o.chg; if (!c || Date.now() - (+c.at || 0) > 7 * 864e5) return null; return c; } catch (e) { return null; } };
  V.chg7Line = function (c) {
    if (!c) return "";
    const d = new Date(+c.at); const md = (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    let s = F(M("{at} に STEP 07 の項目が {a} → {b} に変わりました（変わったこと：{w}）。", "On {at} STEP 07 changed from {a} to {b} items (because of: {w}).", "{at} STEP 07 的项目从 {a} 变为 {b}（原因：{w}）。", "El {at} el PASO 07 pasó de {a} a {b} (por: {w})."), { at: md, a: c.from, b: c.to, w: (c.why || []).join(M("・", ", ")) });
    if (c.add && c.add.length) s += F(M("増えた書類：{x}。", "Added: {x}. ", "新增单证：{x}。", "Añadidos: {x}. "), { x: c.add.join("／") });
    if (c.rem && c.rem.length) s += F(M("外れた書類：{x}。", "Removed: {x}. ", "移除单证：{x}。", "Quitados: {x}. "), { x: c.rem.join("／") });
    return s;
  };
  // STEP07 の「何を数えたか」の1行（書類の画面・現在地バーで同じ文）
  V.s7line = function (s7, I) {
    I = I || s7info();
    if (!s7 || !I) return "";
    const req = Math.max(0, (s7.m || 0) - 1);
    const where = [I.cty, I.mode === "air" ? M("航空", "air") : I.mode === "sea" ? M("海上", "sea") : "", I.term].filter(Boolean).join("・");
    return F(M("STEP 07 の項目 {m}＝見積書（PI）1＋この出荷（{w}）の必須の書類 {r}点。書類をつくるの一覧 {all}点のうち「必須」だけを数えます（条件つき {c}・確かめること {k} は数えません）。",
      "STEP 07 has {m} items = the PI (1) + {r} required documents for this shipment ({w}). Of the {all} documents in the list, only “required” ones count ({c} conditional and {k} to-check are not counted).",
      "STEP 07 的项目 {m}＝报价单（PI）1＋本次出货（{w}）的必需单证 {r}份。“制作单证”列表 {all}份中只计“必需”（有条件 {c}・需确认 {k} 不计）。",
      "El PASO 07 tiene {m} elementos = la PI (1) + {r} documentos obligatorios de este envío ({w}). De los {all} documentos, solo cuentan los obligatorios."), { m: s7.m, w: where || "—", r: req, all: I.nAll, c: I.nCond, k: I.nChk });
  };
  V.s3vs7 = function (s3, s7, I) {
    if (!s3 || !s7 || isPend3(s3)) return "";
    I = I || s7info();
    const nC = (s3.chosen || []).length || Object.keys(s3.per || {}).length;
    return F(M("STEP 03（{a}項目）は確定した {n}か国それぞれの規制の確かめ、STEP 07（{b}項目）は1回の出荷（{c}）の書類です。数えるものが違うので、数も違います。",
      "STEP 03 ({a}) counts regulation checks for each of the {n} confirmed countries; STEP 07 ({b}) counts documents for one shipment ({c}). They count different things.",
      "STEP 03（{a}项）是已确定的 {n}个国家各自的法规确认，STEP 07（{b}项）是一次出货（{c}）的单证。所计对象不同，数量也不同。",
      "El PASO 03 ({a}) cuenta las normas de los {n} países; el PASO 07 ({b}) los documentos de un envío ({c})."), { a: s3.m, n: nC || "—", b: s7.m, c: (I && I.cty) || "—" });
  };
  function fix7(s7) {
    try {
      if (!V.sw.s7 || !s7 || !Array.isArray(s7.it)) return s7;
      const I = s7info();
      s7.v105i = I;
      if (!I) return s7;
      const line = V.s7line(s7, I);
      const c = V.chg7();
      const add = [line, c ? V.chg7Line(c) : ""].filter(Boolean).join(" ");
      const base = String(s7.note || "").replace(/^分母 \d+＝見積書（PI）1＋この出荷に要る必須の書類 \d+点（[^）]*）。/, "").replace(/STEP 07 の項目 \d+＝[^。]*。[^。]*。/g, "").replace(/\S*?に STEP 07 の項目が [^。]*。(?:増えた書類：[^。]*。)?(?:外れた書類：[^。]*。)?/g, "");
      s7.note = add + " " + base.trim();
      track7(s7, I);
      cnt("s7");
    } catch (e) { err("fix7", e); }
    return s7;
  }
  V.fix7 = fix7;
  // 1つの数え方：現在地バー（RDX.jnyNow）を正とし、ここだけで STEP03・05・07 を直す（rd がバーに掛ける）
  V.counts = function () {
    try {
      const R = (W.RDX && typeof W.RDX.jnyNow === "function") ? W.RDX.jnyNow() : null;
      if (!R || !Array.isArray(R.S)) return null;
      const s3 = R.S[2], s4 = R.S[3], s5 = R.S[4], s7 = R.S[6];
      return {
        s3: { n: s3.n, m: s3.m, pct: s3.pct, pend: isPend3(s3), per: Object.keys(s3.per || {}).reduce((o, c) => { o[c] = { n: s3.per[c].n, m: s3.per[c].m }; return o; }, {}) },
        s4: { n: s4.n, m: s4.m, pct: s4.pct }, s5: { n: s5.n, m: s5.m, pct: s5.pct, it: s5.it.map((x) => (x.ok ? 1 : 0)) },
        s7: { n: s7.n, m: s7.m, pct: s7.pct, req: Math.max(0, s7.m - 1), info: s7.v105i || null },
      };
    } catch (e) { err("counts", e); return null; }
  };
})();
