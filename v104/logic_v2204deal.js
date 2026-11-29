/* 22.04 deal（2026-11-29 第17回 UAT〔22.03.2／22.03.3〕の直し）：見積・PI・書類の中身。見せ方は rd_v104deal.js（window.V104DEAL）
   土台・22.03 までの層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果）。最後のエラーは window.V104DEAL.err、一覧は .errs。
   No.609（最優先・未解消）見積・条件の下書き（STEP06）の数量・単価・相手が、見積書（PI・STEP07）に引き継がれない。PI は MOQ の数量・単価「要確認」・金額「—」
     原因：① PI（出荷の案件 D.ship）は土台の buildShip が MOQ の数量で作り、変えられるのは「受注内容を編集」（TEN.shipEdit）だけ。
             見積・条件の下書き（TEN.v101q）は文面を作るだけで、案件には何も渡していなかった（窓にも「この下書きは見積書（PI）には入りません」と書いていた）。
             22.03 deal は相手（Buyer）だけを差し替えたが、数量・単価・建値・有効期限は渡していなかった。
           ② 案件の国は「販売先国の1つ目」（TEN.targets[0]）。選んだバイヤーが2つ目・3つ目の国（例：香港の相手・案件はシンガポール）だと、
             22.03 deal は「国が違う」として相手も見本のままにしていた。
           ③ 価格表の行が2つ以上で、表示中の商品の行が決まらないと（22.02 data の pxState）、PI の単価が「要確認」・金額「—」になる。
             見積の下書きは数量帯の単価を正しく決めていた（No.634 解消）のに、その単価が PI に来なかった。
     直し：案件を作る時（tenantToD の一番外の包み）、いちばん新しく保存した見積・条件の下書きを、「受注内容を編集」と同じ入れ方（TEN.shipEdit の形）で、
           作る間だけ案件に入れる（保存はしない・作り終わったら元に戻す）。数量・単価・合計・建値（＋場所）・支払・相手・有効期限が、PI・請求書・梱包明細・
           カートン数・AI商社マンの答えに、手で直したときと同じ道で入る。
           ・相手の国が販売先国のどれかなら、その国を案件の国にする（作る間だけ並べ替える・保存はしない）。販売先国に無い国の相手は入れず、理由を PI の上に出す。
           ・「受注内容を編集」で保存した値の方が新しければ、そちらを正とする（見積の下書きをあとで保存し直すと、下書きが入る）。
           ・単価：下書きの単価が数量帯の単価と同じなら帯の決め方のまま、手で入れた単価ならその値（推し量らない）。合計＝数量×単価（通貨の記号は下書きの通貨）。
           ・有効期限：PI の Validity に下書きの有効期限（「Until YYYY-MM-DD (as quoted)」）。PI の画面で有効期限を選び直したときは、そちらを正とする。
           ・分析の「受注」には、今まで通り数えない（見積の下書きは受注ではない）。
           切り替え V104DEAL.opt.q2pi＝false で直す前（下書きを PI に入れない）。
   No.678 PI 番号が 7カテゴリーで同じ NEW-PI-2611-01（C だけ 6204ZZ-2611-01）
     原因：案件の番号は「品番の先頭6文字＋登録の年月＋01」。品番の無い商品はどれも NEW-2611-01、同じ月に登録した商品は全部同じ番号になる。
           書類の番号は案件の番号の先頭の英字の後ろに PI・CI・PL を入れる（S.no.replace(/^([A-Z]+)-/…)）ため、品番が数字で始まる C（6204ZZ）は
           PI・CI・PL が全部「6204ZZ-2611-01」（書類の種類が入らない）・品番に「-」のある商品は「SH-PI-ACA-2611-01」になっていた。
     直し：会社の中で一意の連番に。案件の番号を「英字の略号-登録の年月-連番」（例 TM-2611-03）に1回だけ決めて商品に控える（TEN.v104no）。
           略号＝英文社名の頭文字（無ければ品番の先頭の英字・無ければ NEW）。連番は、同じ会社のほかの商品に付けた番号の次（重ならない）。
           書類の番号は今まで通り「略号-PI-年月-連番」（見本の MD-PI-2608-01 と同じ形）になり、PI・CI・PL・S/I・メールの件名がそろう。
           物流会社への見積依頼・追加の案件・発注書の案件で使った番号は変えない（相手と共有した番号のため）。書類の下書き・有効期限の記録は新しい番号へ移す。
   No.679 価格の有効期限「3か月後」が 2027/2/28 で、第16回の 2027-02-27 と1日差
     原因：「3か月後」の決め方が2つあった。商品情報の価格の有効期限の「3か月後」（v92prodQuick）は暦の月（11/29 → 2/29 が無いので 2/28）、
           「価格の期限を延ばす」の「＋3か月」（v83pxExtend）は 90日（11/29 → 2/27）。
     直し：暦の月に1つにする（今日〔延ばすときは今の期限〕の同じ日付の n か月後・その月に無い日は月末）。「＋1か月」「＋3か月」のボタンにも日付を出し、
           はじめの値（＋1か月）も暦の月に。決め方は画面に1行で書く（rd）。
   No.624 署名欄が空欄のまま・名前「大森」が英字にならない・見積の文面にプレースホルダーが残る
     原因：署名の名前は英字だけ入れる決め（22.01.2 S3）。ログインの名前が漢字だと署名に入らず【差出人の名前（英字）を入れてください】のまま、
           書類をつくるの書類の署名欄（Name / Title）は、いつも [To be confirmed]。見積の文面は、メール・住所が未登録だと【…】が残りコピーで止まる。
     直し：ローマ字の候補を作る（ふりがな〔かな〕ならヘボン式・漢字ならよくある姓・名の読みの表から。候補が作れない名前は今まで通り【…】）。
           候補は署名・見積の文面・書類の署名欄に入れ、画面に「ローマ字の候補（要確認）」と出す（✍ 署名で直せる・保存すると以後はその表記）。
           会社名は英文社名（無ければ同じ会社のほかの商品・書類の Seller 欄の英文社名）。見積の文面では、未登録のメール・住所の行は【…】を残さず省き、
           「入れると文面に入ります」と窓に1行（見積は1社あての文面のため。AIバイヤー開拓の営業メールの署名は今まで通り）。
   No.633 該非判定は「済み」なのに結果は「（結果を選ぶ）」のまま・C・F の PI が「DRAFT — not final（輸出管理の分類がまだ）」・G・H は該非判定の行が無い
     原因：規制の画面の「該非判定をしました（該非判定書あり）」は日付だけを記録し、結果（非該当・該当）は別の欄。済み（STEP03 の ✓）は日付だけで付いた。
           書類・PI は結果を見るため、「済み」と「分類がまだ」が同時に出た。G・H は規制の表に該非判定書が無いので、行そのものを出していなかった。
     直し：「該非判定をしました」を押したら、その場で結果を選ぶ（非該当／該当・許可あり／該当・許可まだ）。選ぶまで記録しない（日付と結果がいつも一緒）。
           STEP03 の「該非判定」は結果があるときだけ済み（前に日付だけ記録した商品は「結果を選ぶと済み」と出す）。結果は書類・PI に入る（22.03 deal の xcSetRes）。
           該非判定書を求めない商品（G・H など）も、規制の画面に「輸出管理（該非判定）」の行を出す（STEP03 の数には入れない・相手に求められたら非該当を記録できる）。
   No.630 PI を作った直後は STEP07 が 0%・受注内容を編集すると 14%／13%・分母が 7 と 8
     原因：STEP07 の「見積書（PI）を作る」（22.03 deal）は単価・合計が入った PI で ✓。自動で作った PI が「単価 要確認」（No.609 の③）だったため 0%。
           分母は「PI＋この出荷に要る必須の書類の数」で、商品・国で違う（B・C・D は必須が1つ多い）。どの数かの説明が無かった。
     直し：No.609 の直しで、見積の下書きがあれば PI を作った時点で単価・合計が入り ✓（14%）。下書きの無い PI も、価格表の帯で単価が決まれば ✓。
           STEP07 の説明に「分母＝見積書（PI）1＋この出荷に要る必須の書類 N点（書類をつくるの『必須』と同じ数・商品と国で変わる）」を足す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104DEAL && W.V104DEAL.__logic) return;
  const V = (W.V104DEAL = W.V104DEAL || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { q2pi: 0, q2piSkip: 0, no: 0, noKeep: 0, rom: 0, xc: 0, valid: 0 };
  V.opt = Object.assign({ q2pi: true, renum: true, rom: true, xcAtomic: true, xcInfo: true, cal: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;
  const NK = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.filter((x) => x && (x.src === "upload" || x.src === "sample2")) : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const userT = (t) => !!(t && (t.src === "upload" || t.src === "sample2"));
  const numOf = (s) => { const m = NK(s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : null; };
  V.numOf = numOf;
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const cnorm = (c) => { try { return typeof W.cnorm === "function" ? W.cnorm(String(c || "")) : String(c || "").trim(); } catch (e) { return String(c || "").trim(); } };
  let saveT = 0;
  const saveLater = () => { if (saveT) return; saveT = setTimeout(() => { saveT = 0; try { if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } }, 400); }; // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104deal) return false;
      const f = mk(o);
      f.__v104deal = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  const ymdOf = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  /* ══════════════ No.609 見積・条件の下書き → 見積書（PI） ══════════════ */
  const SYM = { USD: "US$", JPY: "¥", EUR: "€", HKD: "HK$", SGD: "S$", TWD: "NT$", CNY: "CNY ", GBP: "£", AUD: "A$", THB: "THB ", CAD: "C$", KRW: "₩" };
  const curOf = (s) => { s = String(s || ""); return /US\$|USD/.test(s) ? "USD" : /HK\$|HKD/.test(s) ? "HKD" : /(?<![A-Z])S\$|SGD/.test(s) ? "SGD" : /NT\$|TWD/.test(s) ? "TWD" : /(?<![A-Z])A\$|AUD/.test(s) ? "AUD" : /(?<![A-Z])C\$|CAD/.test(s) ? "CAD" : /＄|\$/.test(s) ? "USD" : /円|¥|￥|JPY/.test(s) ? "JPY" : /€|EUR/.test(s) ? "EUR" : /£|GBP/.test(s) ? "GBP" : /CNY|元|RMB/.test(s) ? "CNY" : /THB|バーツ/.test(s) ? "THB" : ""; };
  // 下書きの単価の文字（帯の単価と同じ値なら、価格表の書き方のまま）
  function priceStr(q) {
    const n = numOf(q.price); if (!(n > 0)) return "";
    try { const P = q.v103px; if (P && P.k === "band" && P.v && numOf(P.v) === n && (!q.cur || curOf(P.v) === q.cur)) return String(P.v); } catch (e) { /* 下へ */ }
    const c = q.cur || "USD";
    const sym = SYM[c] || (c + " ");
    const raw = String(q.price).replace(/[,，\s]/g, "").match(/\d+(?:\.\d+)?/);
    return sym + (raw ? raw[0] : String(n));
  }
  const money = (up, n) => {
    const p = numOf(up); if (!(p > 0) || !(n > 0)) return "";
    const c = curOf(up) || "USD";
    if ((c === "USD" || c === "JPY") && fn("v54docMoney")) { const m = W.v54docMoney(up, n); if (m) return m; }
    const v = Math.round(p * n * 100) / 100;
    return (SYM[c] || c + " ") + v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  };
  V.money = money;
  // 下書きの一覧（数量・単価が入っているもの）・いちばん新しく保存したもの
  function drafts(t) {
    try {
      const Q = t && t.v101q && typeof t.v101q === "object" ? t.v101q : {};
      return Object.keys(Q).map((k) => Q[k]).filter((q) => q && q.pid && numOf(q.qty) > 0 && numOf(q.price) > 0);
    } catch (e) { err("drafts", e); return []; }
  }
  V.drafts = drafts;
  const qAt = (q) => +(q && (q.upd || q.at)) || 0;
  V.latest = (t) => drafts(t).sort((a, b) => qAt(b) - qAt(a))[0] || null;
  // 「受注内容を編集」で保存した値（相手・数量・単価）が変わった時を控える（初めて見た時を、その時とみなす＝入力を正に）
  const edSig = (e) => { try { return JSON.stringify([String(e.buyer || ""), String(e.qty || ""), String(e.unitPrice || "")]); } catch (x) { return ""; } };
  function edAt(t) {
    const e = t && t.shipEdit;
    if (!e || typeof e !== "object" || e.v104virt) return 0;
    const sg = edSig(e);
    const R = t.v104ed && typeof t.v104ed === "object" ? t.v104ed : null;
    if (R && R.sig === sg) return +R.at || 0;
    t.v104ed = { sig: sg, at: Date.now() };
    saveLater();
    return t.v104ed.at;
  }
  V.edAt = edAt;
  // 下書きの数量の単位（下書き→MOQ→「個」）
  function unitOf(q, t) {
    let u = String(q.unit || "").trim();
    if (!u) { const m = NK(t.moq || "").match(/\d[\d,]*\s*([^\d\s（(、,.。/／]{1,4})/); if (m) u = m[1].replace(/以上|以下|〜|~/g, ""); }
    return u || "個";
  }
  const smpBuyer = (c) => "（想定）" + c + "の輸入商社";
  // この商品の PI に入れる下書きの決め（入れない理由も返す）
  function plan(t) {
    if (!V.opt.q2pi || !userT(t)) return null;
    // 作る間だけ入れた形が、途中の保存で残っていたら外す
    try { if (t.shipEdit && t.shipEdit.v104virt) delete t.shipEdit; } catch (e) { /* 無視 */ }
    const q = V.latest(t);
    if (!q) return null;
    const TG = Array.isArray(t.targets) ? t.targets.map(cnorm) : [];
    const qc = cnorm(q.cty || "");
    const at = qAt(q);
    const ea = edAt(t);
    if (ea && ea >= at) return { skip: "edit", q, at, ea };
    if (qc && TG.length && TG.indexOf(qc) < 0) return { skip: "cty", q, cty: qc, tg: TG.slice() };
    const n = numOf(q.qty);
    const up = priceStr(q);
    if (!(n > 0) || !up) return null;
    const u = unitOf(q, t);
    const tot = money(up, n);
    const band = !!(q.v103px && q.v103px.k === "band" && numOf(q.v103px.v) === numOf(q.price));
    const real = t.shipEdit && typeof t.shipEdit === "object" ? t.shipEdit : null;
    const term = [String(q.term || "").trim(), String(q.place || "").trim()].filter(Boolean).join(" ");
    const ed = Object.assign({}, real || {}, {
      buyer: String(q.name || "").replace(/（見本）$/, "").trim() || (real && real.buyer) || "",
      qty: n.toLocaleString("en-US") + u,
      unitPrice: up, total: tot || "—",
      v54: { manualPrice: !band, manualTotal: !(curOf(up) === "USD" || curOf(up) === "JPY") },
      v104virt: 1,
    });
    if (term) ed.term = term;
    if (String(q.pay || "").trim()) ed.pay = String(q.pay).trim();
    if (!ed.buyer) delete ed.buyer;
    let tg = null;
    if (qc && TG.length && TG[0] !== qc && Array.isArray(t.targets) && !t.targets.some((c) => /[・･、,\/／]/.test(String(c)))) {
      const i = TG.indexOf(qc);
      tg = [t.targets[i]].concat(t.targets.filter((x, j) => j !== i));
    }
    return { q, ed, tg, n, up, tot, u, band, at, real };
  }
  V.plan = plan;
  // 作り終わったあと：案件に印・一覧の行・有効期限
  function post(d, t, P) {
    const S = d && d.ship;
    if (!S || S.poNo) return;
    delete S.v104q; delete S.v104qSkip;
    if (!P) return;
    if (P.skip) { S.v104qSkip = { why: P.skip, name: String(P.q.name || ""), cty: P.cty || P.q.cty || "", at: qAt(P.q), tg: P.tg || null }; V.n.q2piSkip++; return; }
    const q = P.q;
    const was = smpBuyer(S.country || (t.targets && t.targets[0]) || "");
    S.v104q = { pid: q.pid, name: P.ed.buyer || "", cty: q.cty || "", at: qAt(q), qty: P.ed.qty, up: P.up, tot: S.total, valid: String(q.valid || ""), term: P.ed.term || "", band: P.band, was };
    try { if (Array.isArray(d.pipeline) && d.pipeline[0] && String(d.pipeline[0][0]) === String(S.no)) { d.pipeline[0][1] = S.buyer; d.pipeline[0][2] = S.country; d.pipeline[0][3] = String(S.qty || "").split("（")[0]; } } catch (e) { /* 一覧の行だけ */ }
    // 有効期限：下書きの有効期限（PI の画面で選び直したときはそちら）
    try { if (fn("v92docValidFix")) W.v92docValidFix(S, t); } catch (e) { err("validFix", e); }
    V.n.q2pi++;
  }
  V.post = post;
  // 案件を作る（一番外の包み）：下書きを、作る間だけ「受注内容の編集」の形で入れる
  function ttdWrap() {
    wrap("tenantToD", (o) => function (t) {
      let P = null;
      try { P = plan(t); } catch (e) { err("plan", e); P = null; }
      if (!P || P.skip) {
        const d = o.apply(this, arguments);
        try { post(d, t, P); renum(d, t); } catch (e) { err("ttd post0", e); }
        return d;
      }
      const hadEd = own(t, "shipEdit"), ed0 = t.shipEdit, tg0 = t.targets;
      let d;
      try {
        if (P.tg) t.targets = P.tg;
        t.shipEdit = P.ed;
        d = o.apply(this, arguments);
      } finally {
        try {
          const cur = t.shipEdit;
          if (cur === P.ed) {
            // 作る途中でほかの層が書いた印（v92r5a など）は、本当の「受注内容の編集」に残す（下書きの値は入れない）
            if (P.real) Object.keys(cur).forEach((k) => { if (!["buyer", "qty", "unitPrice", "total", "term", "pay", "v54", "v104virt"].includes(k) && cur[k] !== P.real[k]) P.real[k] = cur[k]; });
            if (hadEd) t.shipEdit = ed0; else delete t.shipEdit;
          }
          if (P.tg && t.targets === P.tg) t.targets = tg0;
        } catch (e) { err("ttd restore", e); }
      }
      try { post(d, t, P); renum(d, t); } catch (e) { err("ttd post", e); }
      return d;
    });
  }
  // 有効期限：下書きの有効期限で（PI の画面で選び直したときは、そちら＝22.00 flow の t.v100piValid）
  if (fn("v92docValid")) {
    wrap("v92docValid", (o) => function (S, t) {
      const X = o.apply(this, arguments);
      try {
        const Q = S && S.v104q;
        if (!X || !Q || !/^\d{4}-\d{2}-\d{2}$/.test(Q.valid) || X.why === "exp") return X;
        t = t || ten();
        const man = t && t.v100piValid && S.no && t.v100piValid[String(S.no)];
        if (man) return X;
        V.n.valid++;
        return Object.assign({}, X, { why: "quote", until: Q.valid, en: "Until " + Q.valid + " (as quoted)", v104q: 1 });
      } catch (e) { err("valid", e); return X; }
    });
  }
  // 分析の「受注」：見積の下書きから入れた相手（まだ受注ではない）は数えない（22.03 deal の v103buyer と同じ扱い）
  if (fn("dashOrders")) {
    wrap("dashOrders", (o) => function (us) {
      const back = [];
      try {
        const L = [];
        (Array.isArray(us) ? us : []).forEach((u) => { if (u && u.D && u.D.ship) L.push(u.D.ship); });
        try { const d = dd(); if (d && d.ship) L.push(d.ship); } catch (e) { /* 無い */ }
        L.forEach((S) => { if (S && S.v104q && S.v104q.was && S.buyer === S.v104q.name && back.indexOf(S) < 0) { back.push(S); S.buyer = S.v104q.was; } });
      } catch (e) { err("dashOrders pre", e); }
      try { return o.apply(this, arguments); } finally { back.forEach((S) => { try { S.buyer = S.v104q.name; } catch (e) { /* 無視 */ } }); }
    });
  }
  /* No.609 の③：行の名前に商品名・建値が付いた数量帯の表（例「おやつ 300袋以上 FOB」「おやつ 500袋以上 FOB」）も、1つの商品の帯の表として読む。
     22.02 data は「表示中の商品の行が分からない」として単価「要確認」にし、22.03 deal は行の名前が数量の言い方だけの表しか戻さなかった。
     条件：どの行も数量帯（v98pxShape の帯）・下限が重ならない・行の名前から数量・建値・記号を除いた残りが全部同じ（＝同じ商品の名前か空）。
     品番の行がある表・品番ごとに別の行の表（名前が違う）は 22.02 のまま（推し量らない）。 */
  const INC_RE = /\b(?:EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/gi;
  const QTY_RE = /(?:MOQ\s*)?\d[\d,，.]*\s*(?:個|本|袋|箱|ケース|カートン|瓶|缶|枚|パック|セット|台|着|足|組|冊|双|巻|ロール|kg|pcs|pc|pieces?|units?|ctns?|cartons?|cases?|boxes|box|bags?|bottles?|sets?|packs?)?/gi;
  const stemOf = (s) => NK(s).replace(INC_RE, "").replace(QTY_RE, "").replace(/以上|以下|未満|まで|から|より|or more|and above|and up/gi, "").replace(/[\s（）()\[\]【】・、,，:：\-–—〜~～＋+\/／]/g, "").toLowerCase();
  function oneProduct(t) {
    try {
      if (!t || !Array.isArray(t.priceRows)) return false;
      const R = t.priceRows.filter(Array.isArray);
      if (R.length < 2) return false;
      const X3 = W.V103DEAL;
      if (X3 && typeof X3.bandOnly === "function" && X3.bandOnly(t)) return false; // 22.03 deal が読む表
      const sku = NK(t.sku || "").trim().toLowerCase();
      if (sku && R.some((r) => NK(r[0]).trim().toLowerCase() === sku)) return false;
      const S = fn("v98pxShape") ? W.v98pxShape(t.priceCols, R) : null;
      if (!S || S.kind !== "bands" || !Array.isArray(S.bands) || S.bands.length !== R.length || (S.loose && S.loose.length)) return false;
      const lo = S.bands.map((b) => +b.lo);
      if (new Set(lo).size !== lo.length) return false;
      const st = R.map((r) => stemOf(r[S.qi || 0]));
      return st.every((x) => x === st[0]);
    } catch (e) { err("oneProduct", e); return false; }
  }
  V.oneProduct = oneProduct;
  const pxOk = (t) => { try { const X = W.V102DATA; return !(X && typeof X.pxState === "function") || !!X.pxState(t).ok; } catch (e) { return true; } };
  // 22.02 data の中の関数（表示中の商品の行を品番で探す）を通る間だけ、1行目の名前を品番として読ませる（22.03 deal の asOneProduct と同じ・終わったら戻す）
  function asOne(t, f) {
    if (!oneProduct(t)) return f();
    const had = own(t, "sku"), was = t.sku;
    let fake = ""; try { fake = String(t.priceRows.filter(Array.isArray)[0][0] || ""); } catch (e) { fake = ""; }
    if (!fake) return f();
    try { t.sku = fake; return f(); } finally { try { if (had) t.sku = was; else delete t.sku; } catch (e) { /* 無視 */ } }
  }
  (function () {
    const X = W.V102DATA;
    if (X && typeof X.pxState === "function" && !X.pxState.__v104deal) {
      const o = X.pxState;
      X.pxState = function (t) { try { if (oneProduct(t)) { const R = t.priceRows.filter(Array.isArray); return { ok: true, row: R[0], multi: false, v104one: 1 }; } } catch (e) { err("pxState", e); } return o.apply(this, arguments); };
      X.pxState.__v104deal = 1;
    }
    if (X && typeof X.fixShipNow === "function" && !X.fixShipNow.__v104deal) {
      const o = X.fixShipNow;
      // 表示中の案件の単価を「要確認」に戻す手当て：見積の下書きを入れた案件・1つの商品の帯の表では戻さない
      X.fixShipNow = function () { try { const d = dd(), t = ten(); if (d && d.ship && (d.ship.v104q || oneProduct(t))) return false; } catch (e) { err("fixShipNow", e); } return o.apply(this, arguments); };
      X.fixShipNow.__v104deal = 1;
    }
    if (!X || !X.__logic) return;
    ["v54docTierOf", "v54docLegacyPrice", "v56docOwnPrice", "v54docAnsStatic"].forEach((nm) => {
      wrap(nm, (o) => function (t) { const self = this, a = arguments; try { if (t && typeof t === "object" && !Array.isArray(t)) return asOne(t, () => o.apply(self, a)); } catch (e) { err(nm, e); } return o.apply(self, a); });
    });
    // 案件：22.02 が「要確認」にした単価を、数量帯の単価に戻す（案件の番号に使う品番は元のまま）
    wrap("buildShip", (o) => function (d, t) {
      const S = o.apply(this, arguments);
      try {
        if (S && t && !S.poNo && S.v102px === "none" && oneProduct(t)) {
          const q = numOf(S.qty) || numOf(t.moq) || 0;
          const tr = q && fn("v54docTierOf") ? W.v54docTierOf(t, q) : null;
          if (tr && tr.v && !tr.out) {
            S.unitPrice = tr.v;
            const m = money(tr.v, q);
            if (m) S.total = m;
            S.v54price = { k: "tier", label: tr.label, v: tr.v, q, out: false };
            (S.docRows && Array.isArray(S.docRows.pi) ? S.docRows.pi : []).forEach((r) => { if (Array.isArray(r)) { r[2] = String(S.unitPrice); r[3] = String(S.total); } });
            S.v102px = "v104one";
          }
        }
      } catch (e) { err("buildShip", e); }
      return S;
    });
  })();
  V.pxOk = pxOk;
  // 見積の下書きを消したら、表示中の案件を作り直す（保存は 22.03 deal が作り直す）
  (function () {
    const X = W.V101DEAL;
    if (!X || typeof X.qDel !== "function" || X.qDel.__v104deal) return;
    const o = X.qDel;
    X.qDel = function () { const r = o.apply(this, arguments); try { if (r && (arguments[0] || ten()) === ten() && typeof syncTenant === "function") syncTenant(); } catch (e) { err("qDel regen", e); } return r; }; // eslint-disable-line no-undef
    X.qDel.__v104deal = 1;
  })();

  /* ══════════════ No.678 案件・書類の番号（会社の中で一意の連番） ══════════════ */
  const STOP = /^(co|co\.|ltd|ltd\.|inc|inc\.|corp|corp\.|corporation|company|limited|kk|k\.k\.|llc|gk|yk|the|and|of|&|japan)$/i;
  function pfxOf(t) {
    let en = String(t.coEn || "").trim();
    try { if (!en && fn("dk3CoEn")) en = String(W.dk3CoEn(t) || "").trim(); } catch (e) { /* 下へ */ }
    if (en && !/[^\x00-\x7F]/.test(en)) {
      const w = en.split(/[\s,.&/()]+/).filter((x) => x && !STOP.test(x) && /^[A-Za-z]/.test(x));
      let p = w.length >= 2 ? w.slice(0, 3).map((x) => x[0]).join("") : w.length ? w[0].replace(/[^A-Za-z]/g, "").slice(0, 3) : "";
      p = p.toUpperCase().replace(/[^A-Z]/g, "");
      if (p.length >= 2) return p;
    }
    const m = String(t.sku || "").toUpperCase().match(/^([A-Z]{2,4})(?:[^A-Z]|$)/);
    if (m) return m[1];
    return "NEW";
  }
  V.pfxOf = pfxOf;
  function ymOf(t) {
    try { const b = t._born ? new Date(+t._born) : null; if (b && !isNaN(b.getTime())) return String(b.getFullYear()).slice(2) + String(b.getMonth() + 1).padStart(2, "0"); } catch (e) { /* 下へ */ }
    const d = new Date(); return String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0");
  }
  // 土台・21.92 が作る番号（この商品の自動の番号）
  function autoNos(t) {
    const pre = String(t.sku || "NEW").slice(0, 6).toUpperCase();
    const pre2 = pre.replace(/[^0-9A-Z]+$/, "").replace(/[^0-9A-Z]+/g, "-") || "NEW";
    const ym = ymOf(t);
    return [pre + "-2608-01", pre2 + "-" + ym + "-01", pre2 + "-2608-01"];
  }
  V.autoNos = autoNos;
  // 相手と共有した番号か（物流会社への見積依頼・追加の案件・発注書の案件）
  function shared(t, no) {
    try {
      if (JSON.stringify([t.shipCases || null, t.poCases || null]).indexOf(no) >= 0) return true;
      const R = typeof FWDB !== "undefined" && FWDB && Array.isArray(FWDB.reqs) ? FWDB.reqs : []; // eslint-disable-line no-undef
      return R.some((q) => q && q.caseNo === no && (!q.item || q.item === t.item || q.item === "—"));
    } catch (e) { return true; }
  }
  V.shared = shared;
  function taken(t) {
    const S = new Set();
    tens().forEach((T) => { if (T !== t && T.v104no) S.add(String(T.v104no)); });
    return S;
  }
  // 古い番号に付いていた控え（書類の下書き・PI の有効期限・追加の案件の元）を新しい番号へ
  function migrate(t, a, b) {
    try {
      if (t.shipSeed && t.shipSeed.no === a) t.shipSeed.no = b;
      if (t.v85docs && t.v85docs.cases && t.v85docs.cases[a] && !t.v85docs.cases[b]) { t.v85docs.cases[b] = t.v85docs.cases[a]; delete t.v85docs.cases[a]; }
      if (t.v100piValid && t.v100piValid[a] && !t.v100piValid[b]) { t.v100piValid[b] = t.v100piValid[a]; delete t.v100piValid[a]; }
      if (t.v92r3aShip === a) t.v92r3aShip = b;
      if (t === ten()) { try { if (typeof SHIPS !== "undefined" && Array.isArray(SHIPS)) SHIPS.forEach((c) => { if (c && c.seed && c.ship && c.ship.no === a) c.ship.no = b; }); } catch (e) { /* 無い */ } } // eslint-disable-line no-undef
    } catch (e) { err("migrate", e); }
  }
  function renum(d, t) {
    try {
      if (!V.opt.renum || !userT(t)) return;
      const S = d && d.ship; if (!S || S.poNo || typeof S.no !== "string") return;
      const A = autoNos(t);
      if (A.indexOf(S.no) < 0 && S.no !== t.v104no) return; // 自動の番号でない（発注書・追加の案件）
      const T = taken(t);
      let no = t.v104no ? String(t.v104no) : "";
      if (!no || T.has(no)) {
        if (shared(t, S.no) && !T.has(S.no)) { no = S.no; V.n.noKeep++; } // 相手と共有した番号は変えない
        else {
          const P = pfxOf(t), ym = ymOf(t), re = new RegExp("^" + P + "-" + ym + "-(\\d+)$");
          let mx = 0;
          T.forEach((x) => { const m = x.match(re); if (m) mx = Math.max(mx, +m[1]); });
          no = P + "-" + ym + "-" + String(mx + 1).padStart(2, "0");
          while (T.has(no)) { mx++; no = P + "-" + ym + "-" + String(mx + 1).padStart(2, "0"); }
        }
        t.v104no = no;
        saveLater();
        V.n.no++;
      }
      if (S.no !== no) {
        const a = S.no;
        A.forEach((x) => { if (x !== no) migrate(t, x, no); });
        S.no = no;
        try { if (Array.isArray(d.pipeline) && d.pipeline[0] && String(d.pipeline[0][0]) === a) d.pipeline[0][0] = no; } catch (e) { /* 一覧の行だけ */ }
      }
    } catch (e) { err("renum", e); }
  }
  V.renum = renum;
  // 書類の番号（どの画面も同じ決め方：略号の後ろに書類の種類）
  V.docNo = (S, k) => String((S && S.no) || "").replace(/^([A-Z]+)-/, "$1-" + k + "-");

  /* ══════════════ No.679 「n か月後」は暦の月（その月に無い日は月末） ══════════════ */
  function addM(ymd, mo) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || ""));
    if (!m) return "";
    try { if (fn("v92prodAddM")) { const r = W.v92prodAddM(ymd, mo); if (r) return r; } } catch (e) { /* 下へ */ }
    const y = +m[1], mm = +m[2] - 1 + mo, d = +m[3];
    const last = new Date(Date.UTC(y, mm + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, mm, Math.min(d, last))).toISOString().slice(0, 10);
  }
  V.addM = addM;
  const md = (ymd) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || "")); return m ? m[1] + "/" + +m[2] + "/" + +m[3] : String(ymd || ""); };
  V.md = md;
  V.calRule = (base) => F(M("「＋1か月」「3か月後」などは、{b} から数えた同じ日付です（その月に無い日は月末。例：11/29 の3か月後 → 2/28）。どの画面も同じ決め方です。", "“+1 month”, “in 3 months” etc. use the same day of the month counted from {b} (the last day if that month is shorter, e.g. Nov 29 + 3 months → Feb 28). Every screen uses this rule.", "“+1个月”“3个月后”等，是从 {b} 起算的同一日期（该月没有这一天时取月末，例：11/29 的3个月后 → 2/28）。所有画面规则相同。", "«+1 mes», «en 3 meses», etc. usan el mismo día contado desde {b} (o el último día del mes si no existe; p. ej., 29/11 + 3 meses → 28/2)."), { b: md(base) });
  if (fn("v83pxExtend")) {
    wrap("v83pxExtend", (o) => function () {
      const r = o.apply(this, arguments);
      try {
        if (!V.opt.cal) return r;
        const inp = document.getElementById("v83pxXd"); if (!inp) return r;
        const t = fn("v83pxCurTen") ? W.v83pxCurTen() : ten();
        const today = fn("v83pxToday") ? W.v83pxToday() : ymdOf(new Date());
        let base = today;
        try { const X = fn("v83pxState") ? W.v83pxState(t) : null; if (X && X.until && fn("v83pxDays") && W.v83pxDays(today, X.until) >= 0) base = X.until; } catch (e) { /* 今日 */ }
        const bs = Array.from(document.querySelectorAll("[data-v83add]"));
        bs.forEach((b) => {
          const mo = +b.getAttribute("data-v83add") >= 80 ? 3 : 1;
          const d = addM(base, mo);
          b.setAttribute("data-v104cal", String(mo));
          b.textContent = (mo === 3 ? M("＋3か月", "+3 months", "＋3个月", "+3 meses") : M("＋1か月", "+1 month", "＋1个月", "+1 mes")) + "（" + md(d) + "）";
          b.onclick = () => { inp.value = d; };
        });
        // はじめの値：＋1か月（暦の月）
        if (fn("v83pxAdd") && inp.value === W.v83pxAdd(base, 30)) inp.value = addM(base, 1);
        if (bs.length && !document.querySelector("[data-v104-deal-cal]")) {
          const p = document.createElement("p"); p.className = "nn v104d-cal"; p.setAttribute("data-v104-deal-cal", "1"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1");
          p.textContent = V.calRule(base);
          const row = bs[0].parentNode; if (row && row.parentNode) row.parentNode.insertBefore(p, row.nextSibling);
        }
      } catch (e) { err("extend", e); }
      return r;
    });
  }

  /* ══════════════ No.624 署名：ローマ字の候補 ══════════════ */
  const KANA = (() => {
    const T = {};
    const add = (s, r) => { const a = s.split(" "), b = r.split(" "); a.forEach((k, i) => { if (k) T[k] = b[i]; }); };
    add("あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の は ひ ふ へ ほ ま み む め も や ゆ よ ら り る れ ろ わ を ん", "a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n");
    add("が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ ゔ", "ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po vu");
    add("きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ", "kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo");
    add("ぁ ぃ ぅ ぇ ぉ", "a i u e o");
    return T;
  })();
  function kana2r(s) {
    const x = String(s || "").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/ー/g, "");
    if (!x || /[^ぁ-ゖ]/.test(x)) return "";
    let out = "", i = 0, dbl = false;
    while (i < x.length) {
      if (x[i] === "っ") { dbl = true; i++; continue; }
      let r = KANA[x.slice(i, i + 2)], n = 2;
      if (!r) { r = KANA[x[i]]; n = 1; }
      if (!r) return "";
      if (dbl) { r = (r[0] === "c" ? "t" : r[0]) + r; dbl = false; }
      out += r; i += n;
    }
    // 長音（ヘボン式・旅券と同じく記号を付けない）：ou・oo → o、uu → u
    out = out.replace(/ou/g, "o").replace(/oo/g, "o").replace(/uu/g, "u");
    return out ? out[0].toUpperCase() + out.slice(1) : "";
  }
  V.kana2r = kana2r;
  // よくある姓・名の読み（漢字の名前のローマ字の候補。表に無い名前は候補を作らない）
  const SEI = "佐藤 Sato|鈴木 Suzuki|高橋 Takahashi|田中 Tanaka|伊藤 Ito|渡辺 Watanabe|渡邊 Watanabe|渡部 Watanabe|山本 Yamamoto|中村 Nakamura|小林 Kobayashi|加藤 Kato|吉田 Yoshida|山田 Yamada|佐々木 Sasaki|山口 Yamaguchi|松本 Matsumoto|井上 Inoue|木村 Kimura|林 Hayashi|斎藤 Saito|斉藤 Saito|齋藤 Saito|清水 Shimizu|山崎 Yamazaki|森 Mori|池田 Ikeda|橋本 Hashimoto|阿部 Abe|石川 Ishikawa|山下 Yamashita|中島 Nakajima|石井 Ishii|小川 Ogawa|前田 Maeda|岡田 Okada|長谷川 Hasegawa|藤田 Fujita|後藤 Goto|近藤 Kondo|村上 Murakami|遠藤 Endo|青木 Aoki|坂本 Sakamoto|福田 Fukuda|太田 Ota|西村 Nishimura|藤井 Fujii|金子 Kaneko|岡本 Okamoto|藤原 Fujiwara|中野 Nakano|三浦 Miura|原田 Harada|中川 Nakagawa|松田 Matsuda|竹内 Takeuchi|小野 Ono|田村 Tamura|中山 Nakayama|和田 Wada|石田 Ishida|森田 Morita|上田 Ueda|原 Hara|内田 Uchida|柴田 Shibata|酒井 Sakai|宮崎 Miyazaki|横山 Yokoyama|高木 Takagi|安藤 Ando|宮本 Miyamoto|大野 Ono|小島 Kojima|谷口 Taniguchi|今井 Imai|工藤 Kudo|高田 Takada|増田 Masuda|丸山 Maruyama|杉山 Sugiyama|村田 Murata|大塚 Otsuka|新井 Arai|小山 Koyama|平野 Hirano|藤本 Fujimoto|河野 Kono|上野 Ueno|野口 Noguchi|武田 Takeda|松井 Matsui|千葉 Chiba|岩崎 Iwasaki|菅原 Sugawara|木下 Kinoshita|久保 Kubo|佐野 Sano|野村 Nomura|松尾 Matsuo|市川 Ichikawa|菊地 Kikuchi|菊池 Kikuchi|杉本 Sugimoto|古川 Furukawa|大西 Onishi|島田 Shimada|水野 Mizuno|桜井 Sakurai|櫻井 Sakurai|高野 Takano|吉川 Yoshikawa|山内 Yamauchi|西田 Nishida|飯田 Iida|菅野 Sugano|中西 Nakanishi|小松 Komatsu|北村 Kitamura|安田 Yasuda|五十嵐 Igarashi|川口 Kawaguchi|平田 Hirata|関 Seki|中田 Nakata|久保田 Kubota|服部 Hattori|東 Higashi|岩田 Iwata|土屋 Tsuchiya|川崎 Kawasaki|福島 Fukushima|本田 Honda|辻 Tsuji|樋口 Higuchi|秋山 Akiyama|田口 Taguchi|永井 Nagai|山中 Yamanaka|中井 Nakai|松岡 Matsuoka|浅野 Asano|大石 Oishi|吉村 Yoshimura|大森 Omori|星野 Hoshino|大橋 Ohashi|大川 Okawa|大島 Oshima|大久保 Okubo|大谷 Otani|大山 Oyama|大原 Ohara|大崎 Osaki|大村 Omura|小田 Oda|西川 Nishikawa|西山 Nishiyama|片山 Katayama|荒木 Araki|堀 Hori|宮田 Miyata|松下 Matsushita|野田 Noda|川上 Kawakami|田辺 Tanabe|北川 Kitagawa|今村 Imamura|須藤 Sudo|内藤 Naito|佐久間 Sakuma|宮下 Miyashita|高山 Takayama|森本 Morimoto|小池 Koike|早川 Hayakawa|松村 Matsumura|岡崎 Okazaki|榎本 Enomoto|石原 Ishihara|三宅 Miyake|堀内 Horiuchi|白石 Shiraishi|新田 Nitta|西 Nishi|南 Minami|北 Kita|上原 Uehara|富田 Tomita|吉岡 Yoshioka|植田 Ueda|竹田 Takeda|小西 Konishi|三上 Mikami|福井 Fukui|永田 Nagata|奥村 Okumura|土井 Doi|杉浦 Sugiura|松浦 Matsuura|岡 Oka|森川 Morikawa";
  const MEI = "太郎 Taro|次郎 Jiro|一郎 Ichiro|花子 Hanako|健太 Kenta|美咲 Misaki|翔 Sho|翔太 Shota|大輔 Daisuke|拓也 Takuya|直樹 Naoki|誠 Makoto|健 Ken|健一 Kenichi|浩 Hiroshi|博 Hiroshi|弘 Hiroshi|隆 Takashi|学 Manabu|優子 Yuko|裕子 Yuko|由美 Yumi|恵 Megumi|愛 Ai|陽子 Yoko|洋子 Yoko|明美 Akemi|和也 Kazuya|達也 Tatsuya|哲也 Tetsuya|修 Osamu|剛 Tsuyoshi|亮 Ryo|大樹 Daiki|悠斗 Yuto|陽菜 Hina|結衣 Yui|葵 Aoi|真由美 Mayumi|智子 Tomoko|久美子 Kumiko|京子 Kyoko|幸子 Sachiko|美穂 Miho|香織 Kaori|麻衣 Mai|彩 Aya|舞 Mai|美紀 Miki|雅人 Masato|正人 Masato|隆之 Takayuki|秀樹 Hideki|清 Kiyoshi|茂 Shigeru|勇 Isamu|豊 Yutaka|稔 Minoru|実 Minoru|進 Susumu|聡 Satoshi|悟 Satoru|大介 Daisuke|健二 Kenji|健太郎 Kentaro|浩二 Koji|浩一 Koichi|和夫 Kazuo|和子 Kazuko|直子 Naoko|純子 Junko|典子 Noriko|由紀 Yuki|由香 Yuka|美香 Mika|美樹 Miki|真一 Shinichi|信也 Shinya|勝 Masaru|昇 Noboru|淳 Jun|純 Jun|潤 Jun|輝 Hikaru|光 Hikaru|涼 Ryo|蓮 Ren|湊 Minato|陽翔 Haruto|大和 Yamato|颯太 Sota|結菜 Yuina|凛 Rin|咲 Saki|七海 Nanami|千尋 Chihiro|翼 Tsubasa|賢治 Kenji|雄一 Yuichi|英樹 Hideki|康介 Kosuke|恭子 Kyoko|理恵 Rie|奈緒 Nao|沙織 Saori|亜希子 Akiko|明子 Akiko|晴美 Harumi|啓介 Keisuke|圭 Kei|慎吾 Shingo|竜也 Tatsuya|拓海 Takumi";
  const DICT = (s) => { const o = {}; s.split("|").forEach((x) => { const a = x.split(" "); if (a[0] && a[1]) o[a[0]] = a[1]; }); return o; };
  const SEI_D = DICT(SEI), MEI_D = DICT(MEI);
  // 区切りの無い漢字の氏名（例「山田太郎」）：表の姓＋表の名に分けられるときだけ
  function splitKanji(p) {
    for (let i = Math.min(4, p.length - 1); i >= 1; i--) { const a = SEI_D[p.slice(0, i)], b = MEI_D[p.slice(i)]; if (a && b) return b + " " + a; }
    return "";
  }
  // 名前 → { cand（ローマ字・英語の並び＝名 姓）, src（kana／dict／latin）}。作れなければ null
  function romaji(name) {
    const s0 = NK(name).replace(/様$/, "").replace(/[（(][^）)]*[）)]/g, "").trim();
    if (!s0) return null;
    if (!/[^\x00-\x7F]/.test(s0)) return /[A-Za-z]{2,}/.test(s0) ? { cand: s0, src: "latin" } : null;
    const parts = s0.split(/[\s・]+/).filter(Boolean);
    const isKana = (p) => /^[ぁ-ゖァ-ヶー]+$/.test(p);
    const one = (p, i, n) => {
      if (isKana(p)) return kana2r(p);
      if (n === 1) return SEI_D[p] || MEI_D[p] || splitKanji(p);
      return (i === 0 ? SEI_D[p] || MEI_D[p] : MEI_D[p] || SEI_D[p]) || "";
    };
    const R = parts.map((p, i) => one(p, i, parts.length));
    if (!R.length || R.some((x) => !x)) return null;
    // 日本語の「姓 名」→ 英語の署名は「名 姓」
    const cand = R.length === 2 ? R[1] + " " + R[0] : R.join(" ");
    return { cand, src: parts.every(isKana) ? "kana" : "dict", ja: s0 };
  }
  V.romaji = romaji;
  const isLatin = (s) => !!String(s || "").trim() && !/[^\x00-\x7FÀ-ɏ’]/.test(String(s)) && /[A-Za-z]{2,}/.test(String(s));
  V.isLatin = isLatin;
  // 英文社名：この商品 → 同じ会社のほかの商品 → 書類の Seller 欄
  function coEnOf(t) {
    t = t || ten() || {};
    let c = String(t.coEn || "").trim();
    try { if (!isLatin(c) && fn("dk3CoEn")) c = String(W.dk3CoEn(t) || "").trim(); } catch (e) { /* 下へ */ }
    try { if (!isLatin(c)) { const o = tens().find((x) => isLatin(x.coEn)); if (o) c = String(o.coEn).trim(); } } catch (e) { /* 下へ */ }
    try { if (!isLatin(c) && fn("v54docSeller")) { const s = W.v54docSeller() || {}; c = String(s.name || (s.sug && s.sug.name) || "").trim(); } } catch (e) { /* 無い */ }
    return isLatin(c) ? c : "";
  }
  V.coEnOf = coEnOf;
  if (fn("v79obSig")) {
    wrap("v79obSig", (o) => function () {
      const s = o.apply(this, arguments) || {};
      try {
        delete s.v104rom;
        if (!V.opt.rom) return s;
        const nm = String(s.name || "").trim();
        if (nm && !isLatin(nm)) {
          const r = romaji(nm);
          if (r && r.cand && isLatin(r.cand)) { s.v104rom = { ja: nm, cand: r.cand, src: r.src }; s.name = r.cand; V.n.rom++; }
        }
        if (!isLatin(s.co)) { const c = coEnOf(); if (c) s.co = c; }
      } catch (e) { err("sig", e); }
      return s;
    });
  }
  V.sigRom = () => { try { const s = fn("v79obSig") ? W.v79obSig() : null; return s && s.v104rom ? s.v104rom : null; } catch (e) { return null; } };
  // 見積の文面（1社あて）の署名：未登録のメール・住所・電話の行は【…】を残さず省く（名前・会社名の【…】は残す＝無いと送れない）
  const OPT_BLANK = /^【[^】]*(?:メール|住所|電話|Web|email|e-mail|address|phone|website)[^】]*】$/i;
  if (typeof W.v101sigText === "function" && !W.v101sigText.__v104deal) {
    const o = W.v101sigText;
    W.v101sigText = function () {
      const s = o.apply(this, arguments);
      try {
        const L = String(s || "").split("\n");
        let drop = [];
        const keep = L.map((l) => l.split(" | ").filter((x) => { const b = OPT_BLANK.test(x.trim()); if (b) drop.push(x.trim()); return !b; }).join(" | ")).filter((l) => l.trim());
        V.sigDropped = drop;
        return keep.join("\n");
      } catch (e) { err("sigText", e); return s; }
    };
    W.v101sigText.__v104deal = 1;
  }
  // 書類をつくるの書類の署名欄（Name / Title）：署名の名前（ローマ字の候補は「要確認」の印）・役職・会社名
  V.signer = function (en) {
    try {
      const s = fn("v79obSig") ? W.v79obSig() || {} : {};
      const nm = String(s.name || "").trim();
      const name = en ? (isLatin(nm) ? nm : "") : (s.v104rom ? s.v104rom.ja : nm);
      if (!name) return null;
      const title = String(s.title || "").trim();
      const co = en ? coEnOf() : String((ten() || {}).co || "");
      return { txt: [name + (title && (!en || isLatin(title)) ? " / " + title : ""), co].filter(Boolean).join(", "), guess: !!(en && s.v104rom), rom: s.v104rom || null };
    } catch (e) { err("signer", e); return null; }
  };
  if (fn("v85docSpan")) {
    wrap("v85docSpan", (o) => function (K, key, v) {
      try {
        if (key === "sgn") {
          let saved = false;
          try { const cs = fn("v85docCase") ? W.v85docCase() : null; saved = !!(cs && cs.f && cs.f[K] && cs.f[K].sgn != null); } catch (e) { saved = false; }
          if (!saved && /\[To be confirmed\]|［要確認］|\[要確認\]/.test(String(v))) {
            const en = /\[To be confirmed\]/.test(String(v));
            const g = V.signer(en);
            if (g && g.txt) {
              let h = o.call(this, K, key, g.txt);
              if (g.guess) h = String(h).replace('class="v85doc-f', 'title="' + String(M("ローマ字の候補（要確認）：", "Romanized guess (please check): ") + g.rom.ja + " → " + g.rom.cand).replace(/[&"<>]/g, (c) => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[c]) + '" data-v104-deal-rom="1" class="v85doc-f v85doc-fq');
              return h;
            }
          }
        }
      } catch (e) { err("span", e); }
      return o.apply(this, arguments);
    });
  }

  /* ══════════════ No.633 該非判定：記録と結果を1つに ══════════════ */
  const EC_DONE = ["non", "lic", "need"];
  const ecRes = (t) => String((t && t.v56docec && t.v56docec.st) || "");
  V.ecRes = ecRes;
  V.EC_DONE = EC_DONE;
  // STEP03 の「該非判定」は、結果（非該当・該当）があるときだけ済み。前に日付だけを記録した商品は v104did（結果を選ぶと済み）
  function fixStep3(r) {
    try {
      if (!r || !Array.isArray(r.it) || r.v104xc) return r;
      const t = ten();
      const x = r.it.find((y) => y && y.k === "xc");
      if (x && x.ok && EC_DONE.indexOf(ecRes(t)) < 0) {
        x.ok = false; x.v104did = x.at || "1";
        r.n = r.it.filter((y) => y.ok).length;
        r.pct = r.m ? Math.round((r.n / r.m) * 100) : 0;
        V.n.xc++;
      }
      if (x && x.ok) x.v104res = ecRes(t);
      r.v104xc = 1;
    } catch (e) { err("step3", e); }
    return r;
  }
  V.fixStep3 = fixStep3;
  (function () {
    const F3 = W.V100FLOW;
    if (!F3 || typeof F3.step3 !== "function" || F3.step3.__v104deal) return;
    const o = F3.step3;
    F3.step3 = function () { const r = o.apply(this, arguments); return V.opt.xcAtomic ? fixStep3(r) : r; };
    F3.step3.__v104deal = 1;
  })();
  // 結果を選んで記録する（日付と結果を一緒に）。st＝""で取り消す
  V.xcRecord = function (st) {
    try {
      const F3 = W.V100FLOW, X = W.V103DEAL;
      if (!F3 || !F3.setRec) return false;
      if (!st) { F3.setRec("_all", "xc", false); if (X && X.xcSetRes) X.xcSetRes(""); return true; }
      if (EC_DONE.indexOf(st) < 0) return false;
      if (X && X.xcSetRes) X.xcSetRes(st);
      else { const t = ten(); if (t) t.v56docec = { st, note: "", at: ymdOf(new Date()), by: "", v103from: "reg" }; }
      F3.setRec("_all", "xc", true);
      return true;
    } catch (e) { err("xcRecord", e); return false; }
  };
  // 該非判定書を求めない商品か（STEP03 に「該非判定」の項目が無い・確定した国がある）
  V.xcInfo = function () {
    try {
      const F3 = W.V100FLOW; if (!F3 || !F3.step3) return null;
      const r = F3.step3();
      if (!r || !Array.isArray(r.chosen) || !r.chosen.length) return null;
      if (r.it.some((x) => x && x.k === "xc")) return null;
      return { res: ecRes(ten()) };
    } catch (e) { err("xcInfo", e); return null; }
  };

  /* ══════════════ No.630 STEP07 の分母の説明 ══════════════ */
  (function () {
    const X = W.V103DEAL;
    if (!X || typeof X.fixR !== "function" || X.fixR.__v104deal) return;
    const o = X.fixR;
    X.fixR = function (R) {
      const r = o.apply(this, arguments);
      try {
        const s7 = R && Array.isArray(R.S) && R.S[6];
        if (s7 && s7.v103 && !s7.v104) {
          const req = Math.max(0, (s7.m || 0) - 1);
          s7.note = F(M("分母 {m}＝見積書（PI）1＋この出荷に要る必須の書類 {r}点（書類をつくるの「必須」と同じ数。商品と国で変わります）。", "{m} items = the PI (1) + {r} required documents for this shipment (same as “Required” in Make documents; it depends on the product and country). ", "分母 {m}＝报价单（PI）1＋本次出货所需的必需单证 {r}份（与“制作单证”的“必需”数量相同，因商品和国家而异）。", "{m} elementos = la PI (1) + {r} documentos obligatorios (depende del producto y del país). "), { m: s7.m, r: req }) + String(s7.note || "");
          s7.v104 = 1;
        }
      } catch (e) { err("fixR", e); }
      return r;
    };
    X.fixR.__v104deal = 1;
  })();

  ttdWrap();
  // 読み込んだ時点の案件を作り直す（この層の決めを入れる）
  try { if (ten() && userT(ten()) && typeof syncTenant === "function") syncTenant(); } catch (e) { err("init", e); } // eslint-disable-line no-undef
})();
