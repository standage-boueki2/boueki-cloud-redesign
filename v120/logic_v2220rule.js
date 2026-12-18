/* 22.20 rule（2026-12-17 第29回 UAT〔22.19.2〕の直し：PI・書類の前提・PI の型番）。見せ方は rd_v120rule.js（同じ window.V120RULE）
   土台・前の層（22.19 rule を含む）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v120rule）。
   最後のエラーは window.V120RULE.err。切り替え window.V120RULE.sw（false で 22.19.2 の動き）・window.V120RULE.opt.<名前>（false でその直しだけ外す）
   opt：free（案件を選ばずに書類の画面を開いたら、PI は全体の前提の国の案件）・lbl（書類の画面に「この PI：香港（案件 〇〇）」・rd）
        model（PI の品名の行に、選んでいる商品の型番〔品番〕）・model3（請求書〔CI〕・梱包明細〔PL〕の品名の行にも同じ型番）

   R768（PI・書類の側）酒類：ダッシュボードの前提はシンガポールなのに、案件を開いて書類へ行くと PI が香港／アメリカになり、上の帯の前提まで香港に変わる
     原因：① 22.19 rule の R768d（vOps を包んだ maybeSwitch）が、案件を開いた後に書類の画面へ行くと、書類の案件（SHIPS／D.ship）をその案件に切り替える（ここまでは正しい）。
           ② 22.19 jny の前提（V119JNY.premise）は、書類の案件（v85docShip・v85docDestAuto）の国を「全体の前提」として上の帯に出す。
              → PI を案件に合わせて切り替えると、全体の前提も書き換わったように見える（22.19 rule と 22.19 jny が同じ D.ship を別の意味で使っていた）。
           ③ 書類の画面の「この書類の案件：番号｜相手（国）」は、その PI が全体の前提と別の国でも、それが分からない言い方だった。
     直し：・案件から開いた PI は、その案件の国のまま（22.19 の R768d はそのまま）。書類の画面の1行を「この PI：香港（案件 Jade Lantern …）」に（rd・lbl）。
           ・案件を選ばずに（案件を開かず・書類の画面で選ばず）書類の画面を開いたら、PI は全体の前提の国の案件にする（free）。
             全体の前提は jny の V120JNY.premise()（無いときは、この商品の最初の案件＝見本の案件の国）。前提の国の案件が無いときは今のまま（新しく作らない）。
             22.19 R768d の切り替えは、22.20 の控えで「案件の詳細を開いた後に初めて書類へ」と分かった時だけ動かす（free の間。それ以外の書類の描き直しでは V119RULE.opt.case をその1回だけ止めて戻す）。
           ・全体の前提の表示（上の帯）は jny（V120JNY.premise）が D.ship を読まない形にする（NOTE）。rule は全体の前提を書き換えない。
   R798（PI の側）PI に品番が出ない（商品詳細の品番〔例 TP-6204ZZ・MN-JD720〕が PI の Description に無い）
     原因：PI の明細の行は、案件の書類を作るとき（buildShip・shipCaseNew）に英文の商品名（itemEn || item）だけを入れる。品番（TEN.sku）を入れていない。
           見本の工業部品だけ、英文の商品名に型番が入っているので出ていた。
     直し：PI（と CI・PL）の表の Description の行に、型番が入っていなければ2行目に「Item No.: MN-JD720」（英文の帳票の言い方・訳さない）。データ（docRows）は書き換えない。
           印刷・PDF（poPrintDoc は #dO の中身をそのまま書き出す）にも同じ行が入る。型番は選んでいる商品の品番（D.sku → TEN.sku＝jny の V120JNY.premise().model と同じ元・その場で読む）。
           発注書から作った書類（複数の商品）は、その行の商品の品番（発注書の品番・登録の商品と結び付いたもの）だけ。分からない行には入れない。
   fix2 base（12/18・opt base）：見本の商品（食品・化粧品・工業部品＝PRODUCTS の見本）で、元の案件（SHIPS[0]）が開いていた案件に入れ替わる（/L-all 食品 3回中1回）
     原因：見本の商品の D は PRODUCTS[PID] そのもの（入れ物を共有）。案件を開いて書類へ行くと shipUse が D.ship をその案件にする。
           その案件を開いたまま商品が切り替わって戻ると（自分で切り替える・同期の読み込み）、本体の shipEnsure が SHIPS を作り直し（SHIPS._pid !== PID）、
           その時の D.ship（＝開いていた案件）を SHIPS[0]（元の案件）にする → 上の帯の前提（jny：SHIPS[0] の国）と、案件を選ばずに開いた書類の PI（free）が開いていた案件の国になる。
     直し：読み込みの時に見本の商品ごとの元の案件（PRODUCTS[k].ship）を控え、shipEnsure が作り直す直前に、D が見本の入れ物そのもので D.ship が元の案件と違えば、
           D.ship を元の案件に戻してから作り直す。開いていた案件のタブが作り直しで消えるのは 22.19.2 のまま（案件の一覧から開き直せる）。描き直しはしない。
   fix3 ord（12/18・opt ord）：受注・出荷の画面（22.07 ord の箱）で案件を進めた後、書類の画面へ行くと別の案件（前提の国の案件）の CI／PI になる（回帰 t_ord：CI の B/L・本船・ETD/ETA・Payment が別の案件）
     原因：free は「書類の画面を離れたら、前に選んだ案件を忘れる」。受注・出荷の画面（同じ D.ship を見せて進める画面）で案件に操作しても「選んだ」と数えないので、
           受注・出荷 → 書類（メニュー・［見積書（PI）を見る］・出荷のステップの［書類をつくる］どれでも）で前提の国の案件に切り替わり、受注・出荷の画面もその案件に変わる。
     直し：受注・出荷の箱のボタン（data-act="v107o.act"・今日の1手も）を押した時（BCACT の hook＝押した操作より先）に、その時の案件を「選んだ案件」として控える（pickNow("ord")）。
           ボタンを押さずに受注・出荷の画面を見ただけの時は今のまま（free の決まりどおり、案件を選ばずに開いた書類は前提の国）。
   描き直しはしない（rd が画面の切り替えの後と押したときだけ）。見張りのタイマー・MutationObserver は使わない。eval・new Function は使わない。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v120rule) return;
  W.__v120rule = 1;
  const pre = W.V120RULE;
  const V = (W.V120RULE = pre && typeof pre === "object" ? pre : {});
  V.v = "22.20";
  if (V.sw == null) V.sw = true;
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  V.opt = Object.assign({ free: true, lbl: true, model: true, model3: true, base: true, ord: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ships = () => { try { return typeof SHIPS !== "undefined" && Array.isArray(SHIPS) ? SHIPS : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const shipA = () => { try { return typeof SHIPA !== "undefined" ? SHIPA : -1; } catch (e) { return -1; } }; // eslint-disable-line no-undef
  const ship = () => { try { const f = G("v85docShip"); const S = f ? f() : null; if (S) return S; const d = dd(); return (d && d.ship) || null; } catch (e) { return null; } };
  const CC = (nm) => { try { const f = G("v85docCC"); return nm && f ? f(nm) || "" : ""; } catch (e) { return ""; } };
  const CN = (c) => { try { const f = G("v85docCName"); return f ? f(c) || c : c; } catch (e) { return c; } };
  const norm = (s) => String(s == null ? "" : s).normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
  const pidNow = () => { try { return typeof PID !== "undefined" ? String(PID) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const flags = (f, g) => { Object.keys(f || {}).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { g[k] = f[k]; }); }; // 前の層の「包み済み」の印を写す
  const R9 = () => (W.V119RULE && typeof W.V119RULE === "object" ? W.V119RULE : null);

  /* ══════════════ 全体の前提の国（jny の1つの正 → 無ければ、この商品の最初の案件＝見本の案件の国） ══════════════ */
  let ANCH = { pid: "", c: "", name: "" };
  function anchor() {
    // jny が無いとき（/L-rule.html）：この商品の書類の案件の1つ目（SHIPS[0]＝見本・最初の案件）の国。22.19.2 でログイン・商品を切り替えた直後の前提と同じ
    const pid = pidNow();
    try {
      const L = ships();
      if (L && L._pid === (typeof PID !== "undefined" ? PID : L._pid) && L[0] && L[0].ship && L[0].ship.country) { // eslint-disable-line no-undef
        const c = CC(L[0].ship.country);
        if (c) { ANCH = { pid, c, name: String(L[0].ship.country) }; return ANCH; }
      }
    } catch (e) { err("anchor", e); }
    if (ANCH.pid === pid && ANCH.c) return ANCH;
    const S = ship();
    const c = S && S.country ? CC(S.country) : "";
    ANCH = { pid, c, name: S ? String(S.country || "") : "" };
    return ANCH;
  }
  function global() {
    try {
      const J = W.V120JNY;
      if (J && typeof J === "object" && J.sw !== false && typeof J.premise === "function") {
        const P = J.premise();
        if (P && (P.c || P.cty)) return { c: String(P.c || CC(P.cty) || ""), name: String(P.cty || CN(P.c) || ""), src: "jny", model: String(P.model || "") };
        if (P) return { c: "", name: "", src: "jny", model: String(P.model || "") };
      }
    } catch (e) { err("global", e); }
    const a = anchor();
    return { c: a.c, name: a.name, src: "first", model: "" };
  }
  V.global = global;

  /* ══════════════ 選んだ案件（案件を開いた・書類の画面で選んだ・新しい案件）＝そのときは PI を動かさない ══════════════ */
  let PICK = null; // { pid, at, by, no, gc }
  let LEFT = 0, ONDOC = false; // 書類の画面を離れた時（書類の画面の中で選んだ案件は、次に書類の画面に来た時は使わない）
  V.noteKey = function (k) { try { const d = k === "ops:doc"; if (ONDOC && !d) LEFT = Date.now(); ONDOC = d; } catch (e) { err("noteKey", e); } };
  let AUTO = 0;
  const pickNow = (by) => { try { const S = ship(); PICK = { pid: pidNow(), at: Date.now(), by, no: S ? String(S.no || "") : "", gc: global().c }; cnt("pick:" + by); } catch (e) { err("pick", e); } };
  V.pick = () => PICK;
  V.clearPick = () => { PICK = null; };
  function pickValid() {
    if (!PICK || PICK.pid !== pidNow()) return false;
    if (PICK.at <= LEFT) return false;
    // 選んだ後に全体の前提の国が変わった（販売先国を確定し直したなど）ときは、選んだ案件より前提を先に
    const g = global();
    if (g.c && PICK.gc && g.c !== PICK.gc) return false;
    return true;
  }
  V.pickValid = pickValid;
  function wrapActivate() {
    const f = G("shipActivate");
    if (!f) return false;
    if (f.__v120rule) return true;
    const g = function () {
      const r = f.apply(this, arguments);
      try { if (!AUTO && r !== false) pickNow("ship"); } catch (e) { err("activate", e); }
      return r;
    };
    flags(f, g); g.__v120rule = 1; g.__orig = f;
    W.shipActivate = g;
    try { shipActivate = g; } catch (e) { /* 無い版 */ } // eslint-disable-line no-global-assign, no-undef
    return true;
  }

  /* ══════════════ free：案件を選ばずに書類の画面を開いたら、PI は全体の前提の国の案件 ══════════════ */
  let DOCSEEN = 0;
  let SELAT = 0; // 最後に案件の詳細を開いた時（22.19 rule の noteCase）
  function wrapNote() {
    const R = R9();
    if (!R || typeof R.noteCase !== "function") return false;
    if (R.noteCase.__v120rule) return true;
    const n0 = R.noteCase;
    const g = function (c) { const r = n0.apply(this, arguments); try { if (c && c.key) SELAT = Date.now(); } catch (e) { err("note", e); } return r; };
    g.__v120rule = 1; g.__orig = n0;
    R.noteCase = g;
    return true;
  }
  // その書類の案件の PI の国（書類の「前提を直す」でその案件に選んだ国 → 案件の国）
  function shipC(S) {
    try {
      if (!S) return "";
      const st = G("v85docStore") ? v85docStore() : null; // eslint-disable-line no-undef
      const k = S.no ? String(S.no) : "_";
      const I = st && st.cases && st.cases[k] && st.cases[k].inp;
      return (I && I.dest) || CC(S.country);
    } catch (e) { return CC(S && S.country); }
  }
  V.shipC = shipC;
  // 全体の前提の国の書類の案件を探す（見本＝SHIPS[0] → 最後に使った案件）。無ければ -1（新しく作らない）
  function findShip(c) {
    const L = ships();
    if (!L || !c) return -1;
    let best = -1, bestAt = -1;
    L.forEach((x, i) => {
      // タブを外した案件（4件を超えると古い順に外れる＝見本の元の案件も外れる）も選べる（shipUse がタブに戻す）。終わった案件は選ばない
      if (!x || !x.ship || (x.done && i !== 0)) return;
      if (shipC(x.ship) !== c) return;
      const at = (i === 0 ? 1e15 : +x.at || 0) + (x.open === false ? 0 : 1e12);
      if (at > bestAt) { best = i; bestAt = at; }
    });
    return best;
  }
  function align() {
    if (!on("free") || AUTO) return false;
    const g = global();
    V.lastAlign = { at: Date.now(), g: g.c, src: g.src, did: false };
    if (!g.c) return false;
    const S = ship();
    if (S && shipC(S) === g.c) return false;
    const i = findShip(g.c);
    if (i < 0) { V.lastAlign.none = 1; cnt("alignNone"); return false; }
    const f = G("shipUse");
    if (!f) return false;
    AUTO = 1;
    // 自分で選んでいない切り替えなので、タブが4件を超えた時の「…をタブから外しました」の知らせは出さない（この間だけ）
    const t0 = W.toast;
    try {
      if (typeof t0 === "function") W.toast = function () { cnt("toastHeld"); };
      const ok = f(i);
      V.lastAlign.did = !!ok; V.lastAlign.i = i; V.lastAlign.to = ships()[i].ship.no;
      cnt(ok ? "align" : "alignNg");
      return !!ok;
    } catch (e) { err("align", e); return false; } finally { AUTO = 0; if (typeof t0 === "function") W.toast = t0; }
  }
  V.align = align;
  V.dbg = () => ({ LEFT, ONDOC, SELAT, DOCSEEN, PICK, pv: pickValid() }); // 試験・調べ用（読むだけ）
  function wrapOps() {
    const f = G("vOps");
    if (!f) return false;
    if (f.__v120rule) return true;
    const g = function () {
      let hold = null; // 22.19 R768d の切り替えを、この1回だけ止める（「案件を開いた後」かどうかは 22.20 の控えで決める＝2つの控えが食い違っても動きは1つ）
      try {
        let tab = ""; try { tab = typeof opsTab !== "undefined" ? opsTab : ""; } catch (e) { tab = ""; } // eslint-disable-line no-undef
        if (tab !== "doc") V.noteKey("ops:" + tab);
        if (tab === "doc" && V.sw !== false) {
          // 案件の詳細を開いた後に初めて書類の画面に来た＝22.19 rule（R768d）がその案件に切り替える → 選んだ案件として控える
          const R = R9();
          const r9case = !!(R && R.sw !== false && (!R.opt || R.opt.case !== false));
          if (r9case && SELAT > DOCSEEN) pickNow("case");
          else {
            if (r9case && on("free") && R.opt) { hold = R.opt; hold.case = false; cnt("r9hold"); }
            if (!pickValid()) align();
          }
          DOCSEEN = Date.now();
          ONDOC = true;
        }
      } catch (e) { err("vOps", e); }
      try { return f.apply(this, arguments); } finally { if (hold) hold.case = true; }
    };
    flags(f, g); g.__v120rule = 1; g.__orig = f;
    W.vOps = g;
    return true;
  }

  /* ══════════════ この PI の前提（rd の1行・jny・aiw が読める） ══════════════ */
  // 相手の名前から、頭の「（想定）」「[見本]」と、終わりの「（ID US-5999）」を外す（括弧が二重にならないように）
  const stripB = (s) => String(s || "").replace(/^\s*(?:（想定）|\(想定\)|\[見本\]\s*|【見本】\s*)/, "").replace(/\s*[（(]ID[ :：]?[^（）()]*[）)]\s*$/, "").trim();
  V.piPremise = function () {
    try {
      const S = ship();
      if (!S) return null;
      let F = null; try { const f = G("v85docFacts"); F = f ? f() : null; } catch (e) { F = null; }
      const c = (F && F.dest) || shipC(S);
      const g = global();
      return {
        c, name: c ? CN(c) : String(S.country || ""), caseCty: String(S.country || ""), buyer: stripB(S.buyer), buyerRaw: String(S.buyer || ""), no: String(S.no || ""),
        // 見本・想定の相手は、その印を言葉で残す（実在の会社と取り違えないように）
        mark: /^\s*(?:\[見本\]|【見本】)/.test(String(S.buyer || "")) ? "sample" : /^\s*(?:（想定）|\(想定\))/.test(String(S.buyer || "")) ? "assumed" : "",
        from: PICK && pickValid() ? PICK.by : "premise", g: g.c, gName: g.name, same: !!(g.c && c && g.c === c),
      };
    } catch (e) { err("piPremise", e); return null; }
  };

  /* ══════════════ R798：PI の品名の行に型番（品番） ══════════════ */
  const keyOf = (s) => String(s || "").normalize("NFKC").replace(/[^0-9A-Za-z]/g, "").toUpperCase();
  function modelOf() {
    // 品番は jny の前提（V120JNY.premise().model）と同じ元＝商品のデータ（D.sku → TEN.sku）をその場で読む（前提は 0.8秒控えるので、直した直後の PI でも新しい品番に）
    const bad = (s) => !s || /^(—|-|未登録|未設定)$/.test(s);
    try {
      const d = dd(); const T = ten();
      if (d || T) { const s = String((d && d.sku) || (T && T.sku) || "").trim(); return bad(s) ? "" : s.slice(0, 40); } // 品番が空なら行を出さない
    } catch (e) { err("modelD", e); }
    try {
      const J = W.V120JNY;
      if (J && typeof J === "object" && J.sw !== false && typeof J.premise === "function") {
        const P = J.premise();
        const s = P && P.model ? String(P.model).trim() : "";
        if (!bad(s)) return s.slice(0, 40);
      }
    } catch (e) { err("modelJ", e); }
    return "";
  }
  V.modelOf = modelOf;
  // 行ごとの型番：発注書の書類は、その行の商品の品番だけ。そうでなければ、選んでいる商品の行（1行だけ・商品名が同じ行）
  function rowModels(S, descs) {
    const out = descs.map(() => "");
    try {
      const T = ten() || {};
      const own = modelOf();
      let items = [];
      let c = null;
      try { const f = G("v56docCaseOf"); c = f ? f(S) : null; } catch (e) { c = null; }
      if (S && S.poNo) {
        try { const f = G("v56docPoItems"); items = (f ? f(c) : []) || []; } catch (e) { items = []; }
        let prods = [];
        try { const f = G("v56docProds"); prods = (f ? f() : []) || []; } catch (e) { prods = []; }
        descs.forEach((d, i) => {
          const it = items[i] && norm(items[i].desc) === norm(d) ? items[i] : items.find((x) => x && norm(x.desc) === norm(d)) || null;
          let m = it && it.sku ? String(it.sku).trim() : "";
          if (!m) { try { const f = G("v56docMatchProd"); const t = f ? f(d, null, prods) : null; if (t && t.sku) m = String(t.sku).trim(); } catch (e) { m = ""; } }
          out[i] = m;
        });
        return out;
      }
      if (!own) return out;
      const names = [T.itemEn, T.item].filter(Boolean).map(norm);
      descs.forEach((d, i) => {
        if (descs.length === 1 || names.some((n) => n && norm(d).indexOf(n) >= 0)) out[i] = own;
      });
    } catch (e) { err("rowModels", e); }
    return out;
  }
  V.rowModels = rowModels;
  const DOCK = { pi: "model", ci: "model3", pl: "model3" };
  function kindOf(doc, k) {
    const h = norm(((doc.querySelector("h4") || {}).textContent) || "");
    if (/^proforma invoice/.test(h)) return "pi";
    if (/^commercial invoice/.test(h)) return "ci";
    if (/^packing list/.test(h)) return "pl";
    return /^(pi|ci|pl)$/.test(String(k || "")) ? String(k) : "";
  }
  // #dO の表の Description の行に「Item No.: …」を足す（同じなら触らない・データは変えない）
  function modelPass(k) {
    const o = document.getElementById("dO");
    const doc = o ? o.querySelector(":scope > .doc") || o.querySelector(".doc") : null;
    if (!doc) return 0;
    const kind = kindOf(doc, k);
    const tb = doc.querySelector("table");
    const drop = () => { if (tb) tb.querySelectorAll("span.v120rule-mdl, br.v120rule-mdl").forEach((e) => e.remove()); };
    if (!kind || !tb || !on(DOCK[kind])) { drop(); return 0; }
    const ths = Array.from(tb.querySelectorAll("thead th"));
    let di = ths.findIndex((th) => /^description/i.test(norm(th.textContent)));
    if (di < 0) di = 0;
    const trs = Array.from(tb.querySelectorAll("tbody > tr")).filter((tr) => { const td = tr.children[di]; return td && !td.hasAttribute("colspan") && !tr.querySelector("td[colspan]"); });
    const cells = trs.map((tr) => tr.children[di]);
    const base = (td) => Array.from(td.childNodes).filter((n) => !(n.nodeType === 1 && n.classList && n.classList.contains("v120rule-mdl"))).map((n) => n.textContent || "").join(" ");
    const descs = cells.map((td) => base(td).replace(/\s+/g, " ").trim());
    const S = ship();
    const ms = rowModels(S, descs);
    let n = 0;
    cells.forEach((td, i) => {
      const m = ms[i];
      const has = !!m && keyOf(descs[i]).indexOf(keyOf(m)) >= 0;
      let sp = td.querySelector(":scope > span.v120rule-mdl");
      const want = m && !has ? "Item No.: " + m : "";
      if (!want) { if (sp) { const br = sp.previousElementSibling; if (br && br.classList.contains("v120rule-mdl")) br.remove(); sp.remove(); } return; }
      if (!sp) {
        const br = document.createElement("br"); br.className = "v120rule-mdl";
        sp = document.createElement("span"); sp.className = "v120rule-mdl";
        sp.setAttribute("data-noi18n", "1"); sp.setAttribute("data-noterm", "1"); sp.setAttribute("data-zskeep", "1"); sp.setAttribute("lang", "en");
        td.appendChild(br); td.appendChild(sp);
      }
      if (sp.textContent !== want) sp.textContent = want;
      n++;
    });
    if (n) cnt("model:" + kind);
    return n;
  }
  V.modelPass = modelPass;
  function wrapDoc() {
    const f = G("rDoc");
    if (!f) return false;
    if (f.__v120rule) return true;
    const g = function (k) {
      const r = f.apply(this, arguments);
      try { modelPass(k); } catch (e) { err("model", e); }
      return r;
    };
    flags(f, g); g.__v120rule = 1; g.__orig = f;
    W.rDoc = g;
    try { rDoc = g; } catch (e) { /* 無い版 */ } // eslint-disable-line no-global-assign, no-undef
    return true;
  }

  /* ══════════════ fix2 base：見本の商品の元の案件（SHIPS[0]）を、商品を切り替えて戻っても入れ替えない ══════════════ */
  const BASE = {};
  function snapBase() {
    try {
      const P = typeof PRODUCTS !== "undefined" ? PRODUCTS : null; // eslint-disable-line no-undef
      if (!P) return 0;
      let n = 0;
      Object.keys(P).forEach((k) => { const d = P[k]; if (d && d.ship && !BASE[k]) { BASE[k] = d.ship; n++; } });
      return n;
    } catch (e) { err("snapBase", e); return 0; }
  }
  snapBase();
  V.baseOf = (k) => BASE[k] || null;
  function fixBase() {
    if (!on("base")) return;
    try {
      const pid = pidNow();
      if (!pid || pid === "custom") return;
      const L = ships();
      if (L && L._pid === (typeof PID !== "undefined" ? PID : null)) return; // eslint-disable-line no-undef
      const d = dd(); const P = typeof PRODUCTS !== "undefined" ? PRODUCTS : null; // eslint-disable-line no-undef
      const b = BASE[pid];
      if (!d || !b || !P || P[pid] !== d || d.ship === b) return;
      d.ship = b; cnt("base");
    } catch (e) { err("base", e); }
  }
  V.fixBase = fixBase;
  function wrapEnsure() {
    const f = G("shipEnsure");
    if (!f) return false;
    if (f.__v120rule) return true;
    const g = function () { fixBase(); return f.apply(this, arguments); };
    flags(f, g); Object.keys(f).forEach((k) => { if (!(k in g)) { try { g[k] = f[k]; } catch (e) { /* 写せない印 */ } } });
    g.__v120rule = 1; g.__orig = f;
    W.shipEnsure = g;
    try { shipEnsure = g; } catch (e) { /* 無い版 */ } // eslint-disable-line no-global-assign, no-undef
    return true;
  }

  /* ══════════════ fix3 ord：受注・出荷の箱で案件に操作した＝その案件を選んだ（書類へ行っても前提の国の案件に戻さない） ══════════════ */
  let ORDHOOK = false;
  function hookOrd() {
    if (ORDHOOK) return true;
    const B = W.BCACT;
    if (!B || typeof B.hook !== "function") return false;
    B.hook(function (type, ev) { // BCACT の hook は押した操作（act）より先に呼ばれる＝act の中の書類への移動より先に控える
      try {
        if (type !== "click" || !on("ord") || !on("free")) return;
        const t = ev && ev.target;
        const el = t && (t.nodeType === 1 ? t : t.parentElement);
        const b = el && el.closest ? el.closest('[data-act="v107o.act"]') : null;
        if (!b || b.disabled || b.getAttribute("aria-disabled") === "true") return;
        pickNow("ord");
      } catch (e) { err("ord", e); }
    });
    ORDHOOK = true;
    return true;
  }

  /* ══════════════ 包む（読み込みの時・あとから来た層の後にも1回） ══════════════ */
  function wrapAll() {
    const r = { act: wrapActivate(), note: wrapNote(), ops: wrapOps(), doc: wrapDoc(), ens: wrapEnsure(), ord: hookOrd() };
    V.wrapped = r;
    return r;
  }
  V.wrapAll = wrapAll;
  wrapAll();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { try { wrapAll(); } catch (e) { err("wrap", e); } });
})();
