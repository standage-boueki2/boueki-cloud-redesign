/* 22.19 jny（12/17 大森さん：第28回 UAT〔22.18.1〕の直し＋引き算）：7段の％と印の決め方を1つに・前提（会社・商品・国・取引条件）の1つの正。
   ・R759・D84・R789：同じ画面で STEP の％と印が食い違う（STEP02 0% なのに STEP03 67〜75%／STEP05 が「完了✓」なのに いまここ は STEP02／
     「何から始めれば」の6手順で STEP5・6 に ✅・STEP02 は未了／STEP の詳しい欄に STEP06 の 71%（5/7）〔22.14 の決め＝STEP05〜07 は％を出さない〕）。
     原因：①7段の札は「％が 100 なら済み✓」（rd_v94jny の stepHtml・22.10 ball の札）で、いまここより後ろ（この先）でも✓が付く
           ②STEP03 の％は、国が未確定でも業種の項目（ラベル・認証など）の数で 50〜75% になる（段の説明と詳しい欄は「国の確定待ち」と言っている）
           ③「何から始めれば」・ホームの「次は」・AI の「貴社のいまの準備」は、別の物差し＝はじめの設定（6つの手順・v92coreSteps〔ux32Setup〕）で、7段と別に✅を付ける
           ④詳しい欄（rd_v94jny detHtml）は STEP05〜07 にも「％（n/m）」を出す
     直し（決め方を1つに・V119JNY.judge）：
       済み＝いまここより前で 100%（✓）／抜け＝いまここより前で 100% でない／いまここ＝22.18 の決め（核の一歩・順番を飛ばさない）／この先＝いまここより後ろ（100% でも✓を付けない）。
       ％＝STEP01〜04 だけ（その段の項目の 済み÷全部）。STEP05〜07 は％を出さない（どの画面・答えでも）。STEP03 は国が未確定のあいだ％の代わりに「国の確定待ち」。
       はじめの設定（6つの手順）の✅・いまはここ・次は、7段の印から決める（opt.core6）。
   ・D86：前提（会社・商品・国・取引条件）の1つの正 V119JNY.premise()（＝書類の前提〔v85docDestAuto・書類の「前提を直す」〕と同じ国・建値）。上の帯に1行で出す（rd_v119jny）。
   ・1つの正：V119JNY.state() → V118JNY.state() と同じ形（steps の st・pct を上の決め方で）＋ premise・lines。V118JNY.state も上から包んで同じ値を返す（22.18 の層・aiq が読むため）。
   切り替え：読み込む前に window.V119JNY = false で入れない。V119JNY.sw = false で 22.18.1 と同じ。V119JNY.opt.<mark|pct|core6|prem|cont1|det|wrap8> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V119JNY === false) return;
  const V = W.V119JNY = Object.assign({ ver: "22.19" }, (W.V119JNY && typeof W.V119JNY === "object") ? W.V119JNY : {});
  if (V.__v119jnyL) return;
  V.__v119jnyL = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ mark: true, pct: true, core6: true, prem: true, cont1: true, det: true, wrap8: true, regok: true, next1: true, next1done: true, next1now: true, nostep: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const l = document.getElementById("lang"); return (l && l.value) || "ja"; } catch (e) { return "ja"; } };
  const M = V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  const J8 = () => (W.V118JNY && typeof W.V118JNY === "object" && typeof W.V118JNY.state === "function" ? W.V118JNY : null);
  const pad = (n) => String(n).padStart(2, "0");

  /* ───── 1. 決め方（7段・詳しい欄・AI・はじめの設定 で同じ） ───── */
  // R＝RDX.jnyNow()（22.18 jny の順番の決めの後）。返す：[{ st, pct, wait, n, m, left }]×7
  function judge(R) {
    if (!R || !Array.isArray(R.S) || R.S.length < 7) return null;
    const now = typeof R.now === "number" ? R.now : R.S.findIndex((s) => s && s.now);
    const c2 = !!(R.S[1] && R.S[1].core);
    return R.S.map((s, i) => {
      const p = +s.pct || 0;
      let st;
      if (on("mark")) st = i === now ? "now" : i < now ? (p >= 100 ? "done" : "gap") : "todo";
      else st = s.now ? "now" : p >= 100 ? "done" : s.gap ? "gap" : "todo"; // 22.18 と同じ
      let pct = i < 4 ? p : null, wait = "";
      if (on("pct") && i === 2 && !c2) { pct = null; wait = "cty"; } // 規制は国が決まってから
      return { st, pct, wait, n: +s.n || 0, m: +s.m || 0, left: (s.it || []).filter((x) => x && !x.ok).length };
    });
  }
  V.judge = judge;
  const WORD = {
    done: () => M("済み", "Done", "已完成", "Hecho"),
    gap: () => M("抜け", "Gap", "遗漏", "Pendiente"),
    now: () => M("いまここ", "You are here", "当前位置", "Está aquí"),
    todo: () => M("この先", "Ahead", "之后", "Más adelante"),
  };
  V.WORD = WORD;
  const MARK = { done: "✓", gap: "!", now: "★", todo: "" };

  /* ───── 2. 前提（会社・商品・国・取引条件）：書類の前提と同じ国・建値（データは書き換えない） ───── */
  const G = (n) => (typeof W[n] === "function" ? W[n] : null);
  const strip = (s) => String(s || "").replace(/\s*(港|空港|Port)$/i, "").trim();
  let PM = { T: null, at: 0, l: "", P: null };
  function premise() {
    const T = ten();
    if (!T) return null;
    if (PM.T === T && PM.l === lang() && Date.now() - PM.at < 800) return PM.P; // 上の帯の描き直しのたびに読むので 0.8秒だけ控える
    const P = premise0(T);
    PM = { T, at: Date.now(), l: lang(), P };
    return P;
  }
  function premise0(T) {
    try {
      let d = null, S = null;
      try { d = G("v85docD") ? W.v85docD() : null; } catch (e) { d = null; }
      try { S = G("v85docShip") ? W.v85docShip() : null; } catch (e) { S = null; }
      const key = S && S.no ? String(S.no) : "_";
      let I = {};
      try { const st = T.v85docs; const c = st && st.cases && st.cases[key]; I = (c && c.inp) || {}; } catch (e) { I = {}; } // 読むだけ（v85docCase は空の入れ物を作るので呼ばない）
      let auto = { c: "", from: "" };
      try { auto = (G("v85docDestAuto") ? W.v85docDestAuto() : null) || auto; } catch (e) { auto = { c: "", from: "" }; }
      const c = String(I.dest || auto.c || "");
      const from = I.dest ? "あなたが選んだ国" : String(auto.from || "");
      let name = c;
      try { if (c && G("v85docCName")) name = W.v85docCName(c) || c; } catch (e) { name = c; }
      const term = String((S && S.term) || (d && d.term) || T.term || "").split(/[／/]/)[0].trim();
      let inc = String(I.inc || "");
      if (!inc) { try { inc = G("v85docIncOf") ? String(W.v85docIncOf(term) || "") : ""; } catch (e) { inc = ""; } }
      if (!inc) { const m0 = term.match(/^(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/i); inc = m0 ? m0[1].toUpperCase() : ""; }
      let place = "";
      const m = term.match(/^([A-Z]{3})\s*(.+)$/i);
      if (m && inc && m[1].toUpperCase() === inc) place = strip(m[2]);
      if (!place && inc) place = /^(FOB|FCA|FAS|EXW)$/.test(inc) ? strip((S && S.pol) || (d && d.pol) || T.pol) : strip((S && S.pod) || "");
      const cond = [inc, place].filter(Boolean).join(" ");
      const out = { company: String(T.co || ""), item: String(T.item || ""), cty: String(name || ""), c, ctyFrom: from, inc, port: place, cond, mode: String(I.mode || ""),
        caseNo: S && S.no ? String(S.no) : "", buyer: String((S && S.buyer) || ""), caseCty: String((S && S.country) || "") };
      out.text = [out.cty || M("国は未定", "Country not set", "国家未定", "País sin definir"), out.cond].filter(Boolean).join(" · ");
      out.textJa = [out.cty || "国は未定", out.cond].filter(Boolean).join(" · ");
      // 英・中・西のときは、画面の言葉の置き換え（i18nStr）と同じ辞書で国・港を訳す（AI の答えや帯に日本語が混ざらない）
      try {
        const lg = lang();
        if (lg !== "ja" && typeof i18nStr === "function" && typeof I18N !== "undefined" && I18N.dict && I18N.dict[lg]) { // eslint-disable-line no-undef
          const tr = (x) => { try { return (x && i18nStr(x, I18N.dict[lg])) || x; } catch (e) { return x; } }; // eslint-disable-line no-undef
          const t = tr(out.text);
          const c2 = out.cty ? tr(out.cty) : "";
          out.ctyL = c2 || out.cty;
          // 文全体で訳せない時は、国と港を1つずつ訳して組み直す
          out.text = t !== out.text ? t : [c2 || M("国は未定", "Country not set", "国家未定", "País sin definir"), [inc, tr(place)].filter(Boolean).join(" ")].filter(Boolean).join(" · ");
        } else out.ctyL = out.cty;
      } catch (e) { out.ctyL = out.cty; }
      return out;
    } catch (e) { err("premise", e); return null; }
  }
  V.premise = premise;

  /* ───── 3. 1つの正：state()（V118JNY.state と同じ形＋premise・lines） ───── */
  let BASE8 = null; // 包む前の V118JNY.state
  function base8(o) { const J = J8(); if (!J) return null; const f = BASE8 || J.state; try { return f.call(J, o); } catch (e) { err("state8", e); return null; } }
  function curR() { const J = J8(); try { return J && typeof J.R === "function" ? J.R() : (W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null); } catch (e) { err("R", e); return null; } }
  V.R = curR;
  // 担当（7段の札と同じ 22.10 ball の stepSides）。この先で 100% の段は 22.18 では "" だったので、ここで出し直す
  function whoAll(R) {
    const B = W.V110BALL && typeof W.V110BALL === "object" ? W.V110BALL : null;
    let sides = [];
    try { sides = B && typeof B.stepSides === "function" ? B.stepSides(R) || [] : []; } catch (e) { sides = []; }
    return R.S.map((s, i) => {
      const x = sides[i];
      if (x && x.mark === "stg") return "stg";
      if (x && x.mark === "cust") return "you";
      try { return B && typeof B.ruleSide === "function" && B.ruleSide(i, "") === "stg" ? "stg" : "you"; } catch (e) { return "you"; }
    });
  }
  V.whoAll = whoAll;
  function fixSteps(steps, R) {
    const jd = judge(R);
    if (!jd || !Array.isArray(steps) || steps.length !== 7) return steps;
    let who = null;
    return steps.map((s, i) => {
      const x = jd[i];
      let w = s.who;
      if (x.st !== "done" && !w) { if (!who) who = whoAll(R); w = who[i]; }
      if (x.st === "done") w = "";
      if (x.wait === "cty") w = "you"; // 規制は国が決まるまで進まない＝国を決めるのはお客様（7段も「STANDAGE の番」を出さない）
      return Object.assign({}, s, { st: x.st, pct: x.pct, wait: x.wait, n: x.n, m: x.m, left: x.left, who: w, mark: MARK[x.st], word: WORD[x.st]() });
    });
  }
  function state(o) {
    const b = base8(o);
    if (!on()) return b || { ok: false, steps: [], missing: [], next: null };
    const out = Object.assign({ pid: "", item: "", co: "", cur: 0, curName: "", steps: [], missing: [], next: null, stg: null, ok: false }, b || {});
    out.v = V.ver;
    try {
      const R = curR();
      if (R && out.steps && out.steps.length === 7) {
        out.steps = fixSteps(out.steps, R);
        if (out.scr && out.scr.no) { const s = out.steps[out.scr.no - 1]; out.scr = Object.assign({}, out.scr, { st: s.st, pct: s.pct, wait: s.wait }); }
      }
    } catch (e) { err("state", e); }
    if (on("prem")) { try { out.premise = premise(); } catch (e) { err("prem", e); } }
    out.lines = lines(out);
    out.rule = on("mark") ? "v119" : "v118";
    return out;
  }
  V.state = state;
  // AI の答え（何から始めれば・いまどこ）に使う7行：画面の7段と同じ印・言葉・％
  function lines(S) {
    S = S || state();
    return (S.steps || []).map((s) => {
      const nm = s.name || "";
      const pc = s.wait === "cty" ? M("国の確定待ち", "awaiting country", "等待确定国家", "esperando el país") : s.pct != null ? s.pct + "%" : (s.st !== "done" && s.left ? M("あと " + s.left + " 項目", s.left + " left", "还差 " + s.left + " 项", "faltan " + s.left) : "");
      const text = "STEP " + pad(s.no) + " " + nm + "：" + [s.word, pc].filter(Boolean).join("・");
      return { no: s.no, name: nm, st: s.st, mark: s.mark, word: s.word, pct: s.pct, wait: s.wait || "", left: s.left, who: s.who || "", text };
    });
  }
  V.lines = (o) => lines(o ? state(o) : null);
  V.scr = (key) => { const S = state({ scr: key }); return S && S.scr ? S.scr : null; };

  // 22.18 の層（aiq・band・num）が読む V118JNY.state も同じ値に（上から包む。V118JNY.opt は変えない）
  function wrap8() {
    const J = J8();
    if (!J || !on("wrap8") || J.state.__v119jny) return !!(J && J.state.__v119jny);
    BASE8 = J.state;
    const f = function (o) { return on() && on("wrap8") ? state(o) : BASE8.call(J, o); };
    f.__v119jny = 1; f.__orig = BASE8;
    J.state = f;
    cnt("wrap8");
    return true;
  }
  V.wrap8 = wrap8;
  wrap8();

  /* ───── 4. はじめの設定（6つの手順・v92coreSteps）の✅・いまはここ・次は を7段の印から ───── */
  const MAP = { fill: 1, v101dims: 1, up: 1, cty: 2, reg: 3, deck: 4, buyer: 5, fb: 5 };
  const KMAP = { up: 1, item: 1, "v101:dims": 1, cty: 2, "ops:reg": 3, deck: 4, db: 5, deal: 5, msg: 5 };
  let IN = 0, CM = { T: null, at: 0, st: null };
  function core6(S) {
    if (!on("core6") || IN || !S || !Array.isArray(S.steps) || !S.steps.length) return S;
    IN = 1;
    try {
      // 続けて何度も読まれる（右上の「次は」・ホーム・AI の欄）：同じ商品なら 400ms だけ控える
      const T = ten();
      let st = CM.T === T && Date.now() - CM.at < 400 ? CM.st : null;
      if (!st) { st = state(); CM = { T, at: Date.now(), st }; }
      if (!st || !st.ok || !st.steps || st.steps.length !== 7) return S;
      const cur = st.cur || 0;
      S.steps.forEach((x) => {
        const no = MAP[x.id] || (x.v101dims ? 1 : 0) || KMAP[x.key] || 0;
        if (!no) return;
        const s = st.steps[no - 1];
        x.v119no = no; x.v119was = !!x.done;
        x.done = no === 5 ? (s.st === "done" || (!!x.done && s.st === "now")) : s.st === "done";
        x.now = false;
      });
      let nowI = cur && cur <= 5 ? S.steps.findIndex((x) => x.v119no === cur && !x.done) : -1;
      if (nowI >= 0) S.steps[nowI].now = true;
      const nn = st.next && st.next.no ? st.next.no : 0;
      let ni = nn ? S.steps.findIndex((x) => x.v119no === nn && !x.done) : -1;
      if (ni < 0) ni = nowI >= 0 ? nowI : S.steps.findIndex((x) => !x.done);
      S.next = ni >= 0 ? S.steps[ni] : null;
      S.idx = ni;
      S.done = S.steps.filter((x) => x.done).length;
      S.v119 = 1;
      cnt("core6");
    } catch (e) { err("core6", e); } finally { IN = 0; }
    return S;
  }
  V.core6 = core6;

  /* ───── 4b. 規制の画面の「表で確かめる」ボタンの書き合いを止める（opt.regok） ─────
     12/17 まとめ役（t_zub「記録した後、エンジンの見直しが回り続けない」6秒で 60〜80回）：
       core6 で「次は」が7段の印から決まると、規制を調べる が次でない時に 22.0x r8b のボタン（.k-r8b-regok）が出ず、
       代わりに 22.0x v95 のボタン（.k-v95-regok）が出る。v95（body の見張り→deco→fixBtn「✓ 表で確かめる（国）」）と
       22.00 flow（ボタンの見張り→fixOkBtn「表で確かめる（国）・まだ確かめていません」）が同じボタンに交互に書き、止まらない。
       22.18.1 でも、規制を調べる が次でない時に同じ画面を開くと起きる形。
     直し：flow が受け持つボタン（.v100f-ok）には、v95 の古い文と説明を書かない（見える文は flow のまま＝今と同じ）。 */
  const V95T = /^✓ (表で確かめる|Review the table|查看法规表|Revisar la tabla)/;
  const V95TT = /^(押すと、この国の「販売・出荷の前に必要な手続き」|「規制を調べる」の手順は済みです|Jumps to this country’s table of required|The step “Check regulations” is done|跳转到该国“销售|“查法规”步骤已完成|Va a la tabla de trámites de este país|El paso «Ver regulaciones» está hecho)/;
  function guardOk(b) {
    if (!b || b.__v119jok) return;
    b.__v119jok = 1;
    try {
      const tc = Object.getOwnPropertyDescriptor(Node.prototype, "textContent");
      const tt = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "title");
      const own = (el) => on("regok") && el.classList.contains("v100f-ok");
      Object.defineProperty(b, "textContent", { configurable: true, get() { return tc.get.call(this); }, set(v) { if (own(this) && V95T.test(String(v))) { cnt("regok-t"); return; } tc.set.call(this, v); } });
      Object.defineProperty(b, "title", { configurable: true, get() { return tt.get.call(this); }, set(v) { if (own(this) && V95TT.test(String(v))) { cnt("regok-tt"); return; } tt.set.call(this, v); } });
      cnt("regok");
    } catch (e) { err("regok", e); }
  }
  V.guardOk = guardOk;
  try {
    const ia = Element.prototype.insertAdjacentElement;
    if (!ia.__v119jny) {
      const g = function (pos, el) { try { if (el && el.nodeType === 1 && el.classList && el.classList.contains("k-v95-regok")) guardOk(el); } catch (e) { err("regokIns", e); } return ia.call(this, pos, el); };
      g.__v119jny = 1;
      Element.prototype.insertAdjacentElement = g;
    }
    document.querySelectorAll && document.querySelectorAll(".k-v95-regok").forEach(guardOk);
  } catch (e) { err("regokHook", e); }
  function wrapCore() {
    const f = W.v92coreSteps;
    if (typeof f !== "function" || f.__v119jny) return false;
    const g = function () { const S = f.apply(this, arguments); return on() ? core6(S) : S; };
    Object.keys(f).filter((k) => /^__/.test(k)).forEach((k) => { g[k] = f[k]; });
    g.__v119jny = 1; g.__v119orig = f;
    W.v92coreSteps = g;
    cnt("wrapCore");
    return true;
  }
  V.wrapCore = wrapCore;
  wrapCore();

  /* ───── 5. 7段の担当の札（22.10 ball の stepSides）：済み✓は「いまここより前で 100%」だけ。この先の 100% は担当の札にする ───── */
  function fixSides(L, R) {
    if (!on("mark") || !Array.isArray(L) || !L.length) return L;
    R = R || curR();
    const jd = judge(R);
    if (!jd) return L;
    const B = W.V110BALL;
    return L.map((x, i) => {
      if (!x || !jd[i]) return x;
      if (jd[i].st === "done" || x.mark !== "done") return x;
      let sd = "cust";
      try { sd = B && typeof B.ruleSide === "function" && B.ruleSide(i, "") === "stg" ? "stg" : "cust"; } catch (e) { sd = "cust"; }
      return Object.assign({}, x, { mark: sd, v119: 1 });
    });
  }
  V.fixSides = fixSides;
  function wrapSides() {
    let did = false;
    [W.V110BALL, W.V110BALL_LOGIC].forEach((o) => {
      if (!o || typeof o !== "object" || typeof o.stepSides !== "function" || o.stepSides.__v119jny) return;
      const f0 = o.stepSides;
      const f = function (R) { const L = f0.apply(this, arguments); if (!on()) return L; try { return fixSides(L, R); } catch (e) { err("sides", e); return L; } };
      f.__v119jny = 1; f.__v119orig = f0;
      o.stepSides = f;
      cnt("wrapSides"); did = true;
    });
    return did;
  }
  V.wrapSides = wrapSides;
  wrapSides();
  V.wrap = () => { const a = wrap8(), b = wrapCore(), c = wrapSides(); return a || b || c; };
})();
