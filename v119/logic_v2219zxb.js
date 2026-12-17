/* 22.19 zxb（2026-12-17 2回目の担当：1回目の各担当が「自分の外」として残した不具合）。見せ方の直しは同じファイルの中（rd は作らない・css だけ rd_v119zxb.css）
   土台・前の層・ほかの v119 の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・印は __v119zxb）。
   最後のエラーは window.V119ZXB.err。切り替え window.V119ZXB.sw（false で 1回目の 22.19 のまま）・window.V119ZXB.opt.<組>（false でその組だけ外す・既定 true）
   opt：reg（案件の画面の［〈国〉の規制］）・ship（書類の案件が見本の案件に戻る）・step（英西の7段の名前）・req（中西の STEP07 の「必須の書類」）
        ball（7段の担当の札が言語で逆）・wide（英 1200 の書類の画面の横スクロール）

   reg  案件の詳細の［〈国〉の規制］／「規制を調べる」（rd_v92all.js の opsRegC = c.cty; goKey("ops:reg")）
     原因：21.68 の V68REG が規制の画面を描く前に、国の並びの印（v68regSig）が前と違うと opsRegC を進出希望国の先頭（v68regPrefC）に置き換える。
           商品を切り替えた後・ログインの後に初めて規制の画面へ行くと、押した国でなく先頭の国（酒類＝シンガポール・食品＝香港）が開く。
           同じ形の aiq の答えのボタン・v5322GoReg は V68REG.force = 1 を立てて止めている。案件の画面のボタンは立てていなかった（rule の層は推奨外の1行と
           文字で見分けたボタンだけ）。
     直し：押した時（捕まえる段階）に、案件の詳細の盾のアイコンのボタン・書類の箱の「規制を調べる」なら V68REG.force = 1（言語によらず・rule の層が無くても）。
   ship 書類の画面の案件が、少し後に見本の案件（中古品なら Mombasa）に戻る（rule の「西だけ」の残り）
     原因：45秒おきの LINE／WhatsApp の取り込み（lwPull → lwPersist → syncTenant）など、syncTenant が D（商品の写し）を作り直すと、D.ship が見本の案件に戻る。
           選んだ案件（SHIPS[SHIPA]）はそのままなので、次に shipEnsure が呼ばれるまで「選んだ案件」と D.ship が別になる。言語ではなく時刻の重なり
           （西は言語の切り替えの分だけ試験が遅れ、Dar を押した直後に 45秒目が来た）。日本語でも lwPersist を呼ぶと同じになる。
     直し：syncTenant を包み、同じ商品の写しを作り直しただけのとき（前の D がこの層の控えた D・TEN が同じ・選んだ案件が自分の案件〔custom〕で前の D.ship だった）
           だけ、新しい D.ship を選んだ案件に戻す（次の描画の shipEnsure と同じ値）。商品の切り替え（switchTen など）は SHIPS が消えるので何もしない。
   step 英・西で上の帯の7段の STEP01〜05 の名前が日本語（rd_v94jny の nm・sh。06・07 は辞書にある）
     直し：画面の言葉の辞書（I18N.dict）に無い時だけ、7段の名前の訳を足す（22.18 aiq の SN・22.16 sug の PH と同じ言葉）。sw・opt を外すと足した分を消す。
           欄の見出し「STEP 07 書類・出荷・入金」も文の形（I18N.pat）で同じ訳に。
   req  英中西で STEP07 を開いた欄に「必須の書類 確認済み n/m。」など日本語
     原因：22.17 num の docFix が欄の説明（s7.note）の頭に日本語だけで足す。同じ欄の「STEP 07 書類・出荷・入金」「15%（2/13項目）」
           「できている項目（2）」「〇〇（下書きあり）」も、文の形の訳（I18N.pat）が無い。
     直し：I18N.pat に4つの形を足す（後ろの文はもう画面の言語なので触らない・名前は辞書の訳を使う）。sw・opt を外すと null を返し、元のまま。
   ball 7段の担当の札（あなた／STANDAGE）が日本語と英中西で逆（食品 STEP06・07）
     原因：22.10 must の担い手（whoOfBase）が日本語の言葉（商流・契約書／受注を記録・入金を記録・出荷の準備）で決める。STEP06・07 の項目の文は画面の言語で
           作られるので、英中西では言葉が当たらず既定（06 あなた・07 STANDAGE）になる。
     直し：V110MUST_LOGIC.items を包み、英中西の項目で既定のままのものだけ、同じ決まりを4言語の言葉で当て直す（22.10 ball はこの items を読む）。
   wide 英 1200px の書類の画面の横スクロール（1259px）
     原因：書類の1行（22.03 v5320DocRows）の札（.p＝折り返さない）が英語で長く、行の中身（flex の子・min-width:auto）が縮まない。
     直し：rd_v119zxb.css（英中西の時だけ html に v119zxb-wide。行の中身を縮められるようにし、札を折り返す）。
   描き直しはしない（押した時・syncTenant の後・items を読む時だけ）。見張りのタイマー・MutationObserver は使わない。eval・new Function は使わない。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.__v119zxb) return;
  W.__v119zxb = 1;
  const pre = W.V119ZXB;
  const V = (W.V119ZXB = pre && typeof pre === "object" ? pre : {});
  V.v = "22.19";
  V.err = V.err || null;
  if (V.sw !== false) V.sw = true;
  V.opt = Object.assign({ reg: true, ship: true, step: true, req: true, ball: true, wide: true }, (pre && pre.opt) || {});
  V.n = Object.assign({ regForce: 0, shipKeep: 0, shipSkip: 0, dict: 0, ball: 0, ballFix: 0 }, (pre && pre.n) || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const err = (w, e) => { V.err = w + ": " + String((e && e.message) || e).slice(0, 200); };
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  V.lang = lang;
  const RDX = () => W.RDX || null;
  // 画面の切り替えの印（css が言語・組ごとに当たるように）
  function cls() {
    try {
      const H = Dc.documentElement;
      const want = on("wide") && lang() !== "ja";
      if (H.classList.contains("v119zxb-wide") !== want) H.classList.toggle("v119zxb-wide", want);
    } catch (e) { err("cls", e); }
  }
  V.cls = cls;

  /* ══════════════ reg：案件の詳細の［〈国〉の規制］は押した国のまま開く ══════════════ */
  const SHIELD = 'path[d^="M12 3 4 6v6"]';
  function isRegBtn(b) {
    if (!b || b.hasAttribute("data-kbc")) return false;
    if (!b.closest("#well .k-cd")) return false;
    // 上の行のボタン：盾のアイコン（言語によらない）
    if (b.closest(".k-cdacts") && b.querySelector(SHIELD)) return true;
    // 書類の箱の「規制を調べる」（まだ調べていない国）
    if (b.classList.contains("k-link") && b.closest(".k-empty")) return true;
    return false;
  }
  V.isRegBtn = isRegBtn;
  let regT = 0;
  V.regC = "";
  Dc.addEventListener("click", (e) => {
    try {
      if (!on("reg")) return;
      const b = e.target && e.target.closest ? e.target.closest("button") : null;
      if (!isRegBtn(b)) return;
      if (typeof V68REG === "undefined" || !V68REG) return; // eslint-disable-line no-undef
      V68REG.force = 1; // eslint-disable-line no-undef
      try { const c = RDX() && RDX()._case0; V.regC = c && c.cty ? String(c.cty) : ""; } catch (x) { V.regC = ""; }
      V.n.regForce++;
      // 押した先で使われなかった時だけ戻す（ほかの道で規制の画面へ行く時に残らないように）
      clearTimeout(regT);
      regT = setTimeout(() => { try { if (V68REG.force === 1 && !(RDX() && RDX().curKey && RDX().curKey() === "ops:reg")) V68REG.force = 0; } catch (x) { /* 無視 */ } }, 2500); // eslint-disable-line no-undef
    } catch (x) { err("reg", x); }
  }, true);
  // 押した国が規制の画面の国の選択肢（進出希望国・出荷の案件の国・ひな形の国）に無い（例：酒類のインドの商社）と、選ぶ欄の先頭の国が開く（rReg が #rC の値を読む）。
  //   押した国だけ「出荷の案件の国」の組に足す（同じ見出し・新しい言葉なし）。画面はその国の「進出希望国に入っていません・ひな形はまだありません」の案内になる
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function wrapOpts() {
    if (typeof W.v5322Opts !== "function" || W.v5322Opts.__v119zxb) return;
    const o0 = W.v5322Opts;
    const f = function () {
      const h = o0.apply(this, arguments);
      try {
        const c = V.regC;
        let cur = ""; try { cur = opsRegC; } catch (x) { cur = ""; } // eslint-disable-line no-undef
        if (!on("reg") || !c || cur !== c || typeof h !== "string") return h;
        if (h.indexOf('value="' + escA(c) + '"') >= 0) return h;
        const opt = `<option value="${escA(c)}" selected>${escA(c)}</option>`;
        const h2 = h.replace('<option value="" selected>', '<option value="">');
        let lb = "出荷の案件の国"; try { if (typeof v5322T === "function") lb = v5322T(lb); } catch (x) { /* 無視 */ } // eslint-disable-line no-undef
        V.n.regOpt = (V.n.regOpt || 0) + 1;
        return /<optgroup/.test(h2) ? h2 + `<optgroup label="${escA(lb)}">${opt}</optgroup>` : h2 + opt;
      } catch (e) { err("opts", e); return h; }
    };
    f.__v119zxb = 1; f.__v119orig = o0;
    W.v5322Opts = f;
    try { v5322Opts = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef, no-global-assign
  }
  V.wrapOpts = wrapOpts;
  wrapOpts();

  /* ══════════════ ship：D を作り直しても、選んだ案件（SHIPS[SHIPA]）の D.ship を保つ ══════════════ */
  const LAST = { D: null, TEN: null };
  /* eslint-disable no-undef */
  function curD() { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }
  function curTEN() { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }
  function active() {
    try {
      if (typeof SHIPS === "undefined" || !SHIPS || typeof PID === "undefined" || SHIPS._pid !== PID) return null;
      const c = SHIPS[SHIPA];
      return c && c.custom && c.ship ? c : null;
    } catch (e) { return null; }
  }
  function wrapSync() {
    if (typeof W.syncTenant !== "function" || W.syncTenant.__v119zxb) return !!(W.syncTenant && W.syncTenant.__v119zxb);
    const s0 = W.syncTenant;
    const f = function () {
      const d0 = curD(), t0 = curTEN();
      const c = on("ship") ? active() : null;
      const keep = !!(c && d0 && d0 === LAST.D && t0 && t0 === LAST.TEN && d0.ship === c.ship);
      const r = s0.apply(this, arguments);
      try {
        const d1 = curD();
        if (keep && d1 && d1 !== d0 && curTEN() === t0 && d1.ship && d1.ship !== c.ship) {
          d1.ship = c.ship;
          V.n.shipKeep++;
        } else if (c && d1 && d1.ship !== c.ship) V.n.shipSkip++;
        LAST.D = d1; LAST.TEN = curTEN();
      } catch (e) { err("sync", e); }
      return r;
    };
    f.__v119zxb = 1; f.__v119orig = s0;
    W.syncTenant = f;
    try { syncTenant = f; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign
    return true;
  }
  /* eslint-enable no-undef */
  V.wrapSync = wrapSync;
  // 控え：今の D と TEN（この層より先に作られた D も「この商品の写し」として扱う）
  function note() { const d = curD(), t = curTEN(); if (d && t && (LAST.TEN !== t || !LAST.D)) { LAST.D = d; LAST.TEN = t; } else if (d && LAST.TEN === t && LAST.D !== d) { LAST.D = d; } }
  V.noteD = note;
  wrapSync();

  /* ══════════════ step・req：英中西の辞書に無い言葉を足す（ある時は触らない） ══════════════ */
  // [日本語, 英, 中, 西]。7段の名前は 22.18 aiq の SN・22.16 sug の PH と同じ言葉（短い名前は 22.16 sug の PH）
  const ROWS = [
    ["商品を整える", "Product", "商品", "Producto"],
    ["売る国を決める", "Target countries", "目标国家", "Países objetivo"],
    ["規制を確かめる", "Regulations", "法规", "Normativa"],
    ["資料をつくる", "Sales deck", "产品介绍资料", "Presentación comercial"],
    ["相手を探して商談", "Finding buyers", "开拓销路", "Búsqueda de compradores"],
    ["見積・契約", "Quote & contract", "报价・合同", "Cotización y contrato"],
    ["書類・出荷・入金", "Documents, shipping & payment", "单证・出货・收款", "Documentos, envío y cobro"],
  ];
  V.ROWS = ROWS;
  V.EXTRA = V.EXTRA || []; // 試験で見つけた言葉（下の addRows で足す）
  const ADDED = []; // この層が足した [言語, 日本語, 訳]（外したときに消す）
  function addRows(rows) {
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return 0; // eslint-disable-line no-undef
      let n = 0;
      (rows || []).forEach((r) => {
        ["en", "zh", "es"].forEach((l, i) => {
          const d = I18N.dict[l]; // eslint-disable-line no-undef
          if (!d || !r[i + 1]) return;
          if (!d[r[0]]) { d[r[0]] = r[i + 1]; ADDED.push([l, r[0], r[i + 1]]); n++; }
        });
      });
      V.n.dict += n;
      return n;
    } catch (e) { err("dict", e); return 0; }
  }
  V.addRows = addRows;
  function dropRows() {
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return; // eslint-disable-line no-undef
      while (ADDED.length) { const [l, k, v] = ADDED.pop(); const d = I18N.dict[l]; if (d && d[k] === v) delete d[k]; } // eslint-disable-line no-undef
    } catch (e) { err("drop", e); }
  }
  // 文の形で訳す（I18N.pat：画面の言葉の辞書の後に当たる）。
  //   ① 7段の欄の見出し「STEP 07 書類・出荷・入金」：名前の訳が辞書にあれば「STEP 07 Documents, …」
  //   ② STEP07 の欄の説明の頭「必須の書類 確認済み 1/8。」（22.17 num が日本語だけで足す）：英中西の頭に（後ろの文はそのまま＝もう画面の言語）
  const REQ = {
    en: (n, m) => "Required documents confirmed " + n + "/" + m + ".",
    zh: (n, m) => "必需单证 已确认 " + n + "/" + m + "。",
    es: (n, m) => "Documentos obligatorios confirmados " + n + "/" + m + ".",
  };
  const rest = (s, d) => { s = String(s || ""); if (!s) return ""; try { const t = typeof i18nStr === "function" ? i18nStr(s, d) : null; return " " + (t == null ? s : t); } catch (e) { return " " + s; } }; // eslint-disable-line no-undef
  const PATS = [
    { k: "step", re: /^STEP (\d{2}) ([^\s：:（(][^：:（(]*)$/, f: (l) => (m, d) => (d && d[m[2]] ? "STEP " + m[1] + " " + d[m[2]] : null) },
    { k: "req", re: /^必須の書類 確認済み (\d+)\/(\d+)。\s?([\s\S]*)$/, f: (l) => (m, d) => REQ[l](m[1], m[2]) + rest(m[3], d) },
    // ③ 同じ欄の「15%（2/13項目）」（「%（2/13項目）」だけの形は 22.0x にある）・「できている項目（2）」・「商業送り状（インボイス）（下書きあり）」
    { k: "req", id: "pct", re: /^(\d+)%（(\d+)\/(\d+)項目）$/, f: (l) => (m) => ({ en: m[1] + "% (" + m[2] + "/" + m[3] + " items)", zh: m[1] + "%（" + m[2] + "/" + m[3] + "项）", es: m[1] + " % (" + m[2] + "/" + m[3] + " elementos)" })[l] },
    { k: "req", id: "done", re: /^できている項目（(\d+)）$/, f: (l) => (m) => ({ en: "Done (" + m[1] + ")", zh: "已完成的项目（" + m[1] + "）", es: "Hechos (" + m[1] + ")" })[l] },
    { k: "req", id: "draft", re: /^(.+?)（下書きあり）$/, f: (l) => (m, d) => (d && d[m[1]] ? d[m[1]] + ({ en: " (draft ready)", zh: "（已有草稿）", es: " (borrador listo)" })[l] : null) },
  ];
  function addPats() {
    try {
      if (typeof I18N === "undefined" || !I18N || !Array.isArray(I18N.pat)) return 0; // eslint-disable-line no-undef
      let n = 0;
      PATS.forEach((p) => {
        const id = p.k + ":" + (p.id || "");
        if (I18N.pat.some((x) => x && x.__v119zxb === id)) return; // eslint-disable-line no-undef
        // 外したとき（sw=false・opt=false）は null を返して次の形へ（辞書・ほかの形のまま）
        const o = { re: p.re, __v119zxb: id };
        ["en", "zh", "es"].forEach((l) => { const g = p.f(l); o[l] = (m, d) => (on(p.k) ? g(m, d) : null); });
        I18N.pat.push(o); // eslint-disable-line no-undef
        n++;
      });
      return n;
    } catch (e) { err("pat", e); return 0; }
  }
  V.addPats = addPats;
  function dict() { if (on("step")) addRows(ROWS); else dropRows(); addPats(); }
  V.dict = dict;

  /* ══════════════ ball：7段の担当の札（あなた／STANDAGE）を言語によらず同じに ══════════════
     22.10 must の items の担い手（who）は whoOfBase（日本語の言葉で判定：STEP06「商流・契約書」→STANDAGE、STEP07「受注を記録・入金を記録・出荷の準備」→あなた）。
     STEP06・07 の項目の文は 22.01 deal・22.03〜22.07 が画面の言語で作るので、英中西では言葉が当たらず既定（06 あなた・07 STANDAGE）になって逆になる。
     → V110MUST_LOGIC.items を包み、英中西の項目（src＝base）だけ、同じ決まりを4言語の言葉で当て直す（日本語の文はそのまま）。 */
  const JAQ = /[\u3040-\u30ff]/;
  // [ステップ, 当てる言葉（日・英・中・西）, 担い手]。whoOfBase（22.10 must）と同じ決まり・同じ順
  const WHO_ML = [
    [3, /成分|全成分|原材料|仕様書|SDS|ingredient|specification|配料|规格|ingrediente|especificaci/i, "cust"],
    [4, /ロゴ|写真|代表|連絡先|沿革|理念|会社概要|URL|実績|受賞|特許|\blogo|photo|representative|contact detail|history|philosophy|company profile|track record|award|patent|标志|照片|联系方式|公司简介|实绩|获奖|专利|foto|representante|datos de contacto|trayectoria|filosof|perfil de la empresa|premio|patente/i, "cust"],
    [5, /商談を記録|返事|商談に|record (the )?(talk|meeting)|log (the )?talk|repl(y|ies)|join .*meeting|记录.*商谈|回复|参加.*商谈|registrar (la )?reuni|respuesta|responder|asistir a reuniones/i, "cust"],
    [6, /商流|契約書|trade route|contract|合同|ruta comercial|contrato/i, "stg"],
    [7, /受注を記録|入金を記録|出荷の準備|record (the )?order|record (the )?payment|prepare (the )?shipment|记录订单|记录收款|准备出货|registrar (el )?pedido|registrar (el )?cobro|preparar el envío/i, "cust"],
  ];
  function whoML(step, t) {
    const s = String(t || "");
    for (const r of WHO_ML) { if (r[0] === step && r[1].test(s)) return r[2]; }
    return "";
  }
  V.whoML = whoML;
  function wrapMust() {
    const ML = W.V110MUST_LOGIC;
    if (!ML || typeof ML.items !== "function" || ML.items.__v119zxb) return !!(ML && ML.items && ML.items.__v119zxb);
    const i0 = ML.items, w0 = typeof ML.who === "function" ? ML.who : null;
    const f = function (T, step) {
      const r = i0.apply(this, arguments);
      try {
        if (!on("ball") || lang() === "ja" || !Array.isArray(r) || !w0) return r;
        const st = +step || 0;
        return r.map((x) => {
          if (!x || x.src !== "base" || JAQ.test(String(x.label || ""))) return x;
          const def = w0(st, ""); // 言葉が当たらないときの既定
          if (x.who !== def) return x; // 既定でない＝言葉で決まった（言語によらない）
          const w = whoML(st, x.label);
          if (!w || w === x.who) return x;
          V.n.ballFix++;
          return Object.assign({}, x, { who: w, v119zxb: 1 });
        });
      } catch (e) { err("must", e); return r; }
    };
    f.__v119zxb = 1; f.__v119orig = i0;
    ML.items = f;
    V.n.ball++;
    return true;
  }
  V.wrapMust = wrapMust;

  /* ══════════════ 読み込み・描いた後 ══════════════ */
  function all() { wrapSync(); wrapOpts(); wrapMust(); dict(); cls(); note(); }
  V.all = all;
  function hook() {
    const R = RDX();
    if (!R || typeof R.after !== "function" || R.after.__v119zxb) return !!(R && R.after && R.after.__v119zxb);
    const a0 = R.after;
    const fn = function () { const r = a0.apply(this, arguments); try { all(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).filter((k) => /^__v1\d\d/.test(k) || k === "__cnt118").forEach((k) => { fn[k] = a0[k]; });
    fn.__v119zxb = 1;
    R.after = fn;
    return true;
  }
  V.hook = hook;
  Dc.addEventListener("change", (e) => { try { if (e.target && e.target.id === "lang") setTimeout(() => { try { all(); } catch (x) { err("lang", x); } }, 0); } catch (x) { err("langc", x); } }, true);
  const boot = () => { try { all(); hook(); } catch (e) { err("boot", e); } };
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", boot); else boot();
  setTimeout(boot, 1500); // rd の層（RDX）が後から作られる版のために1回だけ
})();
