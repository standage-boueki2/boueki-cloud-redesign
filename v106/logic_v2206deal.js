/* 22.06 deal（2026-11-30 第19回 UAT〔22.05／22.05.1〕の「改善どまり」を解消）：見積・PI・書類の中身。見せ方は rd_v106deal.js（window.V106DEAL）
   土台・22.05 までの層は書き換えず、前の関数を控えてから包む（印 __v106deal・何度通っても同じ結果）。最後のエラーは window.V106DEAL.err。
   切り替え：window.V106DEAL.sw.{note, reread, d90, air, place, xc, seller}（false でその直しを外す＝直す前の動き）

   No.684（高）既存の PI に「見積書の日付から30日」の説明が残る
     原因：22.05 deal は注記（v92docValidNote）の why＝quote（下書き）・30・30-set だけを書き直した。見積の下書きから作っていない PI（前に作った案件・
           見本の案件など）は why＝price-def（運賃を含まない建値は価格の有効期限にそろえる・22.00 flow）で、注記は 22.00 の文のまま
           「（商品の価格の有効期限にそろえています…）。見積書の日付 … から30日なら … です。」＝有効期限は 2027-02-28 なのに「30日」の日付の説明が残った。
           送る前の点検（v33CkQuote・21.92 doc）も why が price でなければ「見積書の日付から30日」と書いていた（下書き・価格の有効期限にそろえた PI でも）。
           また、保存した案件の有効期限の控え（S.v92valid）は、作った時の決め方のまま残ることがある（書類をつくるは無いときだけ作り直す）。
     直し：① 注記を why によらず「有効期限は U までです（見積書の日付 D から N日・出どころ）」の1つの形に（price-def・price-set・price も）。
           ② 点検の1行も同じ出どころの言い方に。③ PI を開くたびに有効期限の控えを今のデータ（下書き・価格の有効期限・PI の画面で選んだ決め方）で読み直す
              （手で入れた Validity は変えない）。切り替え sw.note・sw.reread
   No.679 価格の有効期限で 2027-02-27 自体を選べない
     原因：「すぐ決める」は 1か月後・3か月後（暦の月＝2027-02-28）・年度末…だけ。日付の欄はカレンダーの欄（type=date）で、読み上げで操作する人・
           キーボードで打つ人には分かりにくく、選べないと受け取られた。
     直し：① 日付の欄を「2027-02-27」「2027/2/27」「20270227」と打てる欄＋📅（rd）に。打った日を確かめて「→ 2027年2月27日までの価格（あと89日）」と出す。
           ② 「すぐ決める」に「90日後（2027/2/27）」を足す（3か月後の既定 2027-02-28 は変えない）。③「決める」で読む前に打った形を直す（v83pxAskSave）。
           選んだ日は価格の有効期限（TEN.v83px）に入り、見積・条件の下書きの既定（V101DEAL.qDefaults）→ PI（22.04 deal の quote）へそのまま流れる。切り替え sw.d90
   No.706 見積の文面の建値の場所（英語）が未入力のとき・空港から出す商品
     原因：① 仕出港も無いと、建値の場所は空のまま。下書きの1行（相手・単価・数量・建値…）は建値だけ「FOB」と出て、場所が無いことが分からなかった。
           ② 仕出港が空港（成田空港など）でも建値は FOB のまま（「FOB Narita Airport」）。FOB・FAS・CFR・CIF は海上・内陸水路の条件で、航空は FCA・CPT・CIP
              （Incoterms 2020・JETRO）。PI は「要確認」を出すだけで FOB のままだった。
     直し：① 空港から出す商品は FOB・FAS→FCA、CFR→CPT、CIF→CIP（下書きの既定・保存・文面・PI）。下書きの窓と PI に1行で知らせる（rd）。
           ② 場所が無いときは、下書きの1行・窓に「建値の場所 要入力（商品情報に仕出港が未登録）」と出す（rd）。文面は【…を入れてください】のまま（送る前の関所が止める）。
           切り替え sw.air・sw.place
   No.633 規制の画面の該非判定の記録が、書類の画面の「該非判定書」（未着手のまま）とつながらない
     原因：書類の画面の状態（v85docStatus）は書類の下書き・確認済みの印だけを見ていて、該非判定の記録（V103DEAL.xcState）と、
           受け取った書類（該非判定パラメータシート）を見ていなかった。
     直し：v85docStatus("GAIHI") を包み、記録があれば「確認済み（該非判定を記録：非該当・日付）」、受け取ったパラメータシートがあればその名前を出す
           （記録がまだなら「受け取り済み：…（判定の記録はまだ）」）。STEP07 の数え方も同じ状態を読む。切り替え sw.xc
   PI の売り手（Seller）の住所が未登録のとき：書類の Seller 欄の入れ方を、帳票の会社設定（🧾）からも開けるようにする（rd）。切り替え sw.seller */
(function () {
  "use strict";
  const W = window;
  if (W.V106DEAL && W.V106DEAL.__logic) return;
  const V = (W.V106DEAL = W.V106DEAL || {});
  V.__logic = 1; V.v = "22.06";
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.sw = Object.assign({ note: true, reread: true, d90: true, air: true, place: true, xc: true, seller: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten; V.dd = dd;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v106deal) return false;
      const f = mk(o); f.__v106deal = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f; return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function wrapIn(obj, name, mk) {
    try { if (!obj) return false; const o = obj[name]; if (typeof o !== "function" || o.__v106deal) return false; const f = mk(o); f.__v106deal = 1; obj[name] = f; return true; } catch (e) { err("wrapIn " + name, e); return false; }
  }
  const dayN = (a, b) => { try { const n = Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5); return isNaN(n) ? null : n; } catch (e) { return null; } };
  V.dayN = dayN;
  const codeOf = (s) => { const m = String(s || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/); return m ? m[1] : ""; };
  V.codeOf = codeOf;

  /* ══════════════ No.684 PI の有効期限の注記（既存の PI も） ══════════════ */
  const WHY = {
    "price-def": () => M("商品の価格の有効期限にそろえています", "aligned with the product’s price validity", "与商品价格有效期一致", "igual a la validez del precio"),
    "price-set": () => M("PI の画面で「価格の有効期限にそろえる」を選びました", "you chose “align with price validity” on this PI", "您在 PI 画面选择了“与价格有效期一致”", "eligió «igualar a la validez del precio»"),
    "price": () => M("商品の価格の有効期限です（30日より早いため）", "the product’s price validity (earlier than 30 days)", "商品价格有效期（早于30天）", "la validez del precio (antes de 30 días)"),
  };
  V.noteOf = function (X) {
    if (!X || !X.until || !WHY[X.why]) return "";
    const n = dayN(X.date, X.until);
    const nTxt = n != null ? F(M("見積書の日付 {d} から {n}日", "{n} days from the PI date {d}", "自报价单日期 {d} 起 {n}天", "{n} días desde la fecha de la PI {d}"), { d: E(X.date), n }) : "";
    let h = F(M("有効期限は <b>{u}</b> までです（{n}・{w}）。", "Valid until <b>{u}</b> ({n}; {w}).", "有效期至 <b>{u}</b>（{n}・{w}）。", "Válida hasta <b>{u}</b> ({n}; {w})."), { u: E(X.until), n: nTxt, w: WHY[X.why]() });
    const b = (how, t) => `<button type="button" class="btn g v100f-pib" data-v100pi="${how}">${E(t)}</button>`;
    let btn = "";
    if ((X.why === "price-def" || X.why === "price-set") && X.d30 && X.d30 !== X.until) btn = b("d30", M("30日（" + X.d30 + " まで）にする", "Use 30 days (until " + X.d30 + ")", "改为30天（至 " + X.d30 + "）", "Usar 30 días (hasta " + X.d30 + ")"));
    return `<span data-v100pinote="1" data-v106-deal-note="${E(X.why)}" data-zskeep="1">${h}</span> ${btn}`;
  };
  if (fn("v92docValidNote")) {
    wrap("v92docValidNote", (o) => function (S) {
      try {
        const X = S && S.v92valid;
        if (V.sw.note && X && WHY[X.why] && X.until) { cnt("note"); return V.noteOf(X); }
        const h = o.apply(this, arguments);
        // 22.05 deal の注記（quote・30・30-set）にも、要約に畳まれないよう印を付ける
        return V.sw.note ? String(h).replace(/<span data-v100pinote="1"(?![^>]*data-zskeep)/, '<span data-v100pinote="1" data-zskeep="1"') : h;
      } catch (e) { err("validNote", e); return o.apply(this, arguments); }
    });
  }
  // 点検の1行（送る前の点検・見積書）：出どころの言い方を注記とそろえる
  V.srcShort = function (X) {
    if (!X) return "";
    if (X.why === "quote") return M("見積・条件の下書きの有効期限", "the validity in the quote draft");
    if (X.why === "price" || X.why === "price-def" || X.why === "price-set") return M("商品の価格の有効期限", "the price validity");
    if (X.why === "30-set") return M("PI の画面で選んだ30日", "30 days chosen on the PI");
    return M("見積書の日付から30日", "30 days from the PI date");
  };
  if (fn("v33CkQuote")) {
    wrap("v33CkQuote", (o) => function () {
      const F0 = o.apply(this, arguments);
      try {
        if (!V.sw.note || !Array.isArray(F0)) return F0;
        const S = dd() && dd().ship; const X = S && S.v92valid;
        if (!X || !X.until) return F0;
        return F0.map((f) => (f && /^見積の有効期限：/.test(String(f.t || ""))) ? Object.assign({}, f, { t: F(M("見積の有効期限：{u} まで（{s}）を書いています", "Quote validity: until {u} ({s})"), { u: X.until, s: V.srcShort(X) }), how: X.pu ? F(M("商品の価格の有効期限は {p} です", "Price validity: {p}"), { p: X.pu }) : M("商品の価格の有効期限は未設定です", "No price validity set") }) : f);
      } catch (e) { err("ckQuote", e); return F0; }
    });
  }
  // 保存済みの案件の有効期限の控えを、今のデータで読み直す（手で入れた Validity の行はそのまま）
  V.reread = function (S, t) {
    try {
      if (!V.sw.reread || !S || S.poNo || !fn("v92docValid")) return false;
      t = t || ten(); if (!t || !(t.src === "upload" || t.src === "sample2")) return false;
      const old = S.v92valid || null;
      const X = W.v92docValid(S, t); if (!X) return false;
      if (old && old.until === X.until && old.why === X.why && old.en === X.en) return false;
      const R = S.docRows && Array.isArray(S.docRows.ex) ? S.docRows.ex : null;
      const row = R ? R.find((x) => x && x[0] === "Validity") : null;
      const cur = row ? String(row[1] || "").trim() : "";
      const auto = !cur || (old && cur === String(old.en || "").trim()) || /^30 days \(until |^Until \d{4}-\d{2}-\d{2} \((price list validity|as quoted)\)$|^\[To be confirmed\]/.test(cur);
      if (!auto) return false;
      S.v92valid = X;
      if (row) row[1] = X.en; else if (R) R.push(["Validity", X.en]);
      cnt("reread"); return true;
    } catch (e) { err("reread", e); return false; }
  };

  /* ══════════════ No.706 空港から出す商品の建値（FCA・CPT・CIP） ══════════════ */
  const AIR_RE = /空港|Airport|Air ?port|\bAIR\b/i;
  const AIRMAP = { FOB: "FCA", FAS: "FCA", CFR: "CPT", CIF: "CIP" };
  V.AIRMAP = AIRMAP;
  const isAir = (place, t) => { const s = String(place || "").trim(); if (s) return AIR_RE.test(s); try { return AIR_RE.test(String((t && t.pol) || "")); } catch (e) { return false; } };
  V.isAir = isAir;
  V.airTerm = function (term, place, t) { const c = codeOf(term); if (!V.sw.air || !c || !AIRMAP[c] || !isAir(place, t)) return null; return { from: c, to: AIRMAP[c] }; };
  function airQ(q, t) {
    try {
      if (!q) return q;
      const A = V.airTerm(q.term, q.place || q.placeEn, t);
      if (!A) return q;
      return Object.assign({}, q, { term: String(q.term).replace(new RegExp("\\b" + A.from + "\\b"), A.to), v106air: A.from });
    } catch (e) { err("airQ", e); return q; }
  }
  V.airQ = airQ;
  (function () {
    const X = W.V101DEAL; if (!X) return;
    wrapIn(X, "qDefaults", (o) => function (t) { const r = o.apply(this, arguments); try { const r2 = airQ(r, t || ten()); if (r2 !== r) { Object.assign(r, { term: r2.term, v106air: r2.v106air }); cnt("airDef"); } } catch (e) { err("qDefaults", e); } return r; });
    wrapIn(X, "qTextRaw", (o) => function (q, t) { const a = Array.prototype.slice.call(arguments); try { a[0] = airQ(q, t || ten()); } catch (e) { err("qTextRaw", e); } return o.apply(this, a); });
    wrapIn(X, "qMissing", (o) => function (q, t) { const a = Array.prototype.slice.call(arguments); try { a[0] = airQ(q, t || ten()); } catch (e) { err("qMissing", e); } return o.apply(this, a); });
    wrapIn(X, "qSave", (o) => function (t, pid, data) {
      const a = Array.prototype.slice.call(arguments);
      try { if (data && typeof data === "object") { const d2 = airQ(data, t || ten()); if (d2 !== data) { a[2] = Object.assign({}, data, { term: d2.term }); cnt("airSave"); } } } catch (e) { err("qSave", e); }
      return o.apply(this, a);
    });
  })();
  // PI（書類をつくる）：取引条件の港が空港で FOB など → FCA など（受注内容の Delivery の行も）
  V.airShip = function (S, t) {
    try {
      if (!V.sw.air || !S || S.poNo) return false;
      const pol = String(S.pol || (S.v92pol && S.v92pol.port) || "").trim();
      const air = (S.v92pol && S.v92pol.air) || isAir(pol, t);
      if (!air) return false;
      const c = codeOf(S.term); if (!c || !AIRMAP[c]) return false;
      const nt = String(S.term).replace(new RegExp("\\b" + c + "\\b"), AIRMAP[c]);
      if (fn("v56shipSetTerm")) W.v56shipSetTerm(S, nt); else S.term = nt;
      S.v106air = { from: c, to: AIRMAP[c], port: pol };
      cnt("airShip"); return true;
    } catch (e) { err("airShip", e); return false; }
  };

  /* ══════════════ PI を開く前：有効期限の読み直し・空港の建値 ══════════════ */
  if (fn("rDoc")) {
    wrap("rDoc", (o) => function (k) {
      try {
        const S = dd() && dd().ship;
        if (S && !S.poNo && (k === "pi" || k === "ci" || !k)) { V.airShip(S, ten()); if (k === "pi" || !k) V.reread(S, ten()); }
      } catch (e) { err("rDoc", e); }
      return o.apply(this, arguments);
    });
  }

  /* ══════════════ No.679 価格の有効期限：90日後・打った日付 ══════════════ */
  const addD = (ymd, n) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || "")); if (!m) return ""; return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n)).toISOString().slice(0, 10); };
  V.addD = addD;
  const today = () => { try { if (fn("v83pxToday")) return W.v83pxToday(); } catch (e) { /* 下へ */ } const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  V.today = today;
  if (fn("v92prodQuick")) {
    wrap("v92prodQuick", (o) => function () {
      const L = o.apply(this, arguments);
      try {
        if (!V.sw.d90 || !Array.isArray(L)) return L;
        const d = addD(today(), 90);
        if (d && !L.some((x) => x && x.d === d)) { L.push({ d, l: "90日後" }); L.sort((a, b) => (a.d < b.d ? -1 : 1)); }
      } catch (e) { err("quick", e); }
      return L;
    });
  }
  // 打った形（2027/2/27・20270227・全角）→ 2027-02-27。読めなければ ""
  V.ymd = function (s) {
    const x = String(s == null ? "" : s).replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[／．]/g, "/").trim().replace(/\s+/g, "");
    if (!x) return "";
    const m = /^(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})日?$/.exec(x) || /^(\d{4})(\d{2})(\d{2})$/.exec(x);
    if (!m) return "";
    const y = +m[1], mo = +m[2], d = +m[3];
    if (y < 1900 || y > 2099 || mo < 1 || mo > 12 || d < 1 || d > 31) return "";
    const t = new Date(Date.UTC(y, mo - 1, d));
    if (t.getUTCMonth() !== mo - 1) return "";
    return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  };
  if (fn("v83pxAskSave")) {
    wrap("v83pxAskSave", (o) => function (id) {
      try { const el = document.getElementById(id); if (el && V.sw.d90) { const v = V.ymd(el.value); if (v) el.value = v; } } catch (e) { err("askSave", e); }
      return o.apply(this, arguments);
    });
  }

  /* ══════════════ No.633 書類の画面の「該非判定書」 ══════════════ */
  const GAIHI_RE = /該非|パラメータシート|parameter ?sheet|export ?control|輸出管理/i;
  V.gaihiFiles = function (t) {
    const out = [];
    try {
      t = t || ten();
      (Array.isArray(t && t.xdocs) ? t.xdocs : []).forEach((x) => { const n = String((x && (x.name || x.n)) || ""); const k = String((x && (x.kind || x.k)) || ""); if (n && (GAIHI_RE.test(n) || /輸出管理/.test(k)) && out.indexOf(n) < 0) out.push(n); });
      const d = dd();
      (Array.isArray(d && d.docs) ? d.docs : []).forEach((x) => { const n = Array.isArray(x) ? String(x[0] || "") : String((x && (x.name || x.n)) || ""); const k = Array.isArray(x) ? String(x[1] || "") : ""; if (n && (GAIHI_RE.test(n) || /輸出管理/.test(k)) && !/Proforma|Invoice|PI_/i.test(n) && out.indexOf(n) < 0) out.push(n); });
    } catch (e) { err("gaihiFiles", e); }
    return out;
  };
  const RES = { non: () => M("非該当", "not applicable", "非该当", "no aplica"), lic: () => M("該当（許可あり）", "applicable (licensed)", "该当（已许可）", "aplica (con licencia)"), need: () => M("該当（許可が要る）", "applicable (license needed)", "该当（需许可）", "aplica (licencia necesaria)") };
  const md = (s) => { const m = /(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); if (m) return +m[2] + "/" + +m[3]; const n = +s; if (n > 1e11) { const d = new Date(n); return (d.getMonth() + 1) + "/" + d.getDate(); } return ""; };
  V.gaihiState = function (t) {
    try {
      t = t || ten();
      const X3 = W.V103DEAL; const st = X3 && typeof X3.xcState === "function" ? X3.xcState(t) : { k: "none" };
      const files = V.gaihiFiles(t);
      const fTxt = files.length ? F(M("受け取った {f}", "received {f}", "已收到 {f}", "recibido {f}"), { f: files.slice(0, 2).join("・") }) : "";
      if (st.k === "res") { const r = RES[st.st] ? RES[st.st]() : st.st; const d = md(st.at); return ["ok", M("確認済み：該非判定を記録（", "Done: classification recorded (", "已确认：已记录判定（", "Hecho: clasificación registrada (") + r + (d ? "・" + d : "") + M("）", ")", "）", ")") + (fTxt ? M("・", "; ", "・", "; ") + fTxt : ""), files]; }
      if (st.k === "did") { const d = md(st.at); return ["ok", M("確認済み：規制の画面で該非判定をしました", "Done: classified on the regulations screen", "已确认：已在法规画面完成判定", "Hecho: clasificado en la pantalla de normativa") + (d ? "（" + d + "）" : "") + (fTxt ? M("・", "; ") + fTxt : ""), files]; }
      if (files.length) return ["draft", F(M("受け取り済み：{f}（判定の記録はまだ）", "Received: {f} (classification not recorded yet)", "已收到：{f}（尚未记录判定）", "Recibido: {f} (clasificación sin registrar)"), { f: files.slice(0, 2).join("・") }), files];
    } catch (e) { err("gaihiState", e); }
    return null;
  };
  if (fn("v85docStatus")) {
    wrap("v85docStatus", (o) => function (k) {
      const r = o.apply(this, arguments);
      try {
        if (!V.sw.xc || k !== "GAIHI" || !Array.isArray(r) || r[0] === "ok") return r;
        const s = V.gaihiState(); if (!s) return r;
        cnt("xc"); return [s[0], s[1]];
      } catch (e) { err("docStatus", e); return r; }
    });
  }
})();
