/* 22.18 jny（12/16 大森さん：第27回 UAT と三井版との比較の直し＋引き算）：現在地と「次にやること」・上の帯の「1つの正」。
   ・R759d・N9：STEP02 が未確定なのに STEP05・06 が進み、現在地が STEP06 になる（見本の商品の見本の商談〔見積提示〕が先のステップの「核の一歩」を済みにするため）。
     直し（opt.order）：いまここ＝「核の一歩が済んだいちばん先のステップ」（22.17 までと同じ）。ただし、それより前に核の一歩がまだのステップがあれば、そこより先には進めない。
       ＝7段の意味（済み・抜け・いまここ・この先）は変えない。決め方だけ「順番を飛ばさない」に。数え（％・項目）は今の商品のデータのまま（変えない）。
     作り：RDX.jnyNow と RDX._jny（入る時）をいちばん外で包み、22.17 までの層（v100〜v110）が数え直した後で now・gap・次の一手だけを決め直す。
   ・1つの正：V118JNY.state() → { pid, item, cur, curName, steps:[{no,name,pct|null,st,who}], missing:[{no,label,key}], next:{label,key,no} }
     画面の7段・今日の1手・次にやること・足りない項目・AI の頼み（aiq）は、これから描く／作る。形と例は tmp\qa118\jny\STATE.md
   切り替え：読み込む前に window.V118JNY = false で入れない。V118JNY.sw = false で 22.17 と同じ。V118JNY.opt.<order|band|cont|due|slim> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V118JNY === false) return;
  const V = W.V118JNY = Object.assign({ ver: "22.18" }, (W.V118JNY && typeof W.V118JNY === "object") ? W.V118JNY : {});
  if (V.__v118jnyL) return;
  V.__v118jnyL = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ order: true, band: true, cont: true, due: true, slim: true, setup: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const pidOf = () => { try { return typeof PID !== "undefined" ? String(PID) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const lang = () => { try { const l = document.getElementById("lang"); return (l && l.value) || "ja"; } catch (e) { return "ja"; } };
  const M = V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };

  /* ───── 1. 現在地の決め方（順番を飛ばさない） ───── */
  function order(R) {
    if (!R || !Array.isArray(R.S) || R.S.length < 7) return R;
    try {
      R.__v118T = ten();
      if (!on("order")) return R;
      const S = R.S;
      let now = 0;
      S.forEach((s, i) => { if (s && s.core) now = i; });
      if (S[now].core && (+S[now].pct || 0) >= 100 && now < S.length - 1) now++;
      const first = S.findIndex((s) => !s || !s.core); // 核の一歩がまだの、いちばん前のステップ
      const was = R.now;
      if (first >= 0 && first < now) { now = first; cnt("held"); }
      if (was === now && R.__v118o === now) return R;
      S.forEach((s, i) => { s.now = i === now; s.gap = i < now && (+s.pct || 0) < 100; s.left = (s.it || []).filter((x) => x && !x.ok).length; });
      R.now = now;
      R.all = Math.round(S.reduce((a, s) => a + (+s.pct || 0), 0) / S.length);
      R.gaps = S.filter((s) => s.gap);
      // 次の一手：前の層が決めたもの（いまここまでのステップの項目）はそのまま。いまここより先のステップのものなら決め直す
      const ns = R.nextStep, ni = R.nextItem;
      const nsi = ns ? S.indexOf(ns) : -1;
      if (!(ns && ni && !ni.ok && nsi >= 0 && nsi <= now && (ns.it || []).indexOf(ni) >= 0)) {
        R.nextStep = R.gaps[0] || ((+S[now].pct || 0) < 100 ? S[now] : S.slice(now + 1).find((s) => (+s.pct || 0) < 100)) || null;
        R.nextItem = R.nextStep ? (R.nextStep.it || []).find((x) => x && !x.ok) || null : null;
        if (was !== now) cnt("reNext");
      }
      R.__v118o = now;
      if (was !== now) cnt("moved");
    } catch (e) { err("order", e); }
    return R;
  }
  V.order = order;
  const FLAGS = (f) => Object.keys(f || {}).filter((k) => /^__/.test(k));
  function wrap() {
    const RD = W.RDX; if (!RD) return false;
    let did = false;
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (!(d0 && d0.set && d0.set.__v118jny) && (!d0 || d0.configurable)) {
        let cur = d0 && "value" in d0 ? d0.value : undefined;
        const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; order(v); };
        if (d0 && d0.set) FLAGS(d0.set).forEach((k) => { set[k] = d0.set[k]; }); // 前の層が「包み済み」と分かるように印を写す（外から包み直させない）
        set.__v118jny = 1;
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
        cnt("wrapSet"); did = true;
      }
    } catch (e) { err("wrapSet", e); }
    try {
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v118jny) {
        const j0 = RD.jnyNow;
        const f = function () { return order(j0.apply(this, arguments)); };
        FLAGS(j0).forEach((k) => { f[k] = j0[k]; });
        f.__v118jny = 1; f.__v118orig = j0;
        RD.jnyNow = f; cnt("wrapNow"); did = true;
      }
    } catch (e) { err("wrapNow", e); }
    return did;
  }
  V.wrap = wrap;
  wrap();

  /* ───── 2. 1つの正：state() ───── */
  // 画面のキーと STEP（その画面で次にやることを、そのステップの足りない項目から出す）
  V.SCR = { up: 1, item: 1, "dash:prod": 1, cty: 2, "ops:reg": 3, deck: 4, db: 5, msg: 5, deal: 6, legal: 6, "dash:case": 6, "ops:doc": 7, "ops:ship": 7, "ops:ord": 7 };
  const cutTail = (t) => { let s = String(t || "").trim(); for (let k = 0; k < 2; k++) { const m = s.match(/^(.*\S)\s*[（(〔][^（）()〔〕]*(?:[（(][^（）()]*[）)][^（）()〔〕]*)*[）)〕]\s*$/); if (m && m[1].length >= 4) s = m[1]; else break; } return s; };
  V.cutTail = cutTail;
  const keyOfGo = (g) => { if (!g) return ""; const k = g.k === "case" ? "dash:case" : g.k; return String(k || ""); };
  let MEMO = { T: null, at: 0, R: null };
  function curR() {
    const RD = W.RDX; if (!RD) return null;
    const T = ten();
    try {
      const R = RD._jny;
      if (R && Array.isArray(R.S) && R.S.length >= 7 && R.__v118T === T && (!R.__v110T || R.__v110T === T)) return R;
    } catch (e) { /* 下へ */ }
    if (MEMO.R && MEMO.T === T && Date.now() - MEMO.at < 600) return MEMO.R;
    let R = null;
    try { R = typeof RD.jnyNow === "function" ? RD.jnyNow() : null; } catch (e) { err("jnyNow", e); R = null; }
    if (R && Array.isArray(R.S) && R.S.length >= 7) { MEMO = { T, at: Date.now(), R }; return R; }
    return null;
  }
  V.R = curR;
  const BALL = () => (W.V110BALL && typeof W.V110BALL === "object" ? W.V110BALL : null);
  function whoOf(R) {
    const B = BALL();
    let sides = [];
    try { sides = B && typeof B.stepSides === "function" ? B.stepSides(R) || [] : []; } catch (e) { err("sides", e); sides = []; }
    return R.S.map((s, i) => {
      const x = sides[i];
      if (x && x.mark === "stg") return "stg";
      if (x && x.mark === "cust") return "you";
      try { return B && typeof B.ruleSide === "function" && B.ruleSide(i, "") === "stg" ? "stg" : "you"; } catch (e) { return "you"; }
    });
  }
  function itemOf(R, s, x, who) {
    return { no: s.no, label: cutTail(x.t), full: String(x.t || ""), key: keyOfGo(x.go), who: who || "", go: x.go || null, i: s.it.indexOf(x) };
  }
  // 今日の1手（あなたの番）：22.10 ball の「あなたの番」の先頭（ホームの今日の1手と同じ）。無ければジャーニーの次の一手
  function nextOf(R, who) {
    const B = BALL();
    let c = null;
    try { const nw = B && typeof B.now === "function" ? B.now() : null; c = nw && nw.cust; } catch (e) { err("ballNow", e); c = null; }
    if (c) {
      let key = "", it = null;
      const a = c.act;
      if (c.kind === "jny" && a && typeof a === "object" && "jny" in a) { const s = R.S[a.jny]; it = s && (a.i >= 0 ? s.it[a.i] : s.it.find((y) => y && !y.ok && cutTail(y.t) === cutTail(c.label))); key = it ? keyOfGo(it.go) : ""; }
      else if (a && typeof a === "object" && a.k) key = a.k === "case" ? "dash:case" : a.k === "task" ? "today" : a.k === "inbox" ? "dash:home" : String(a.k);
      return { label: cutTail(c.label), full: String(c.label || ""), key, no: +c.step || 0, who: c.side === "stg" ? "stg" : "you", kind: c.kind || "", due: c.due || "", ball: c };
    }
    if (R.nextStep && R.nextItem) { const i = R.S.indexOf(R.nextStep); return Object.assign(itemOf(R, R.nextStep, R.nextItem, who[i]), { kind: "jny" }); }
    return null;
  }
  function state(o) {
    o = o || {};
    const R = curR();
    const T = ten();
    const out = { pid: pidOf(), item: (T && T.item) || "", co: (T && T.co) || "", cur: 0, curName: "", steps: [], missing: [], next: null, stg: null, ok: !!R, v: V.ver };
    if (!R) return out;
    try {
      const who = whoOf(R);
      const now = typeof R.now === "number" ? R.now : R.S.findIndex((s) => s.now);
      out.cur = now + 1;
      out.curName = (R.S[now] && R.S[now].nm) || "";
      out.steps = R.S.map((s, i) => ({
        no: s.no || i + 1, name: s.nm || "", pct: i < 4 ? (+s.pct || 0) : null,
        st: s.now ? "now" : (+s.pct || 0) >= 100 ? "done" : s.gap ? "gap" : "todo",
        who: (+s.pct || 0) >= 100 && !s.now ? "" : who[i], left: (s.it || []).filter((x) => x && !x.ok).length,
      }));
      // 足りない項目：抜けのステップ → いまここのステップの順（あなたの番を先に・各ステップの中は前の層の並び）
      const L = [];
      R.S.forEach((s, i) => { if (!(s.gap || s.now)) return; (s.it || []).forEach((x) => { if (x && !x.ok) L.push(itemOf(R, s, x, who[i])); }); });
      out.missing = L.slice(0, o.max || 12);
      out.next = nextOf(R, who);
      try { const B = BALL(); const nw = B && typeof B.now === "function" ? B.now() : null; if (nw && nw.stg) out.stg = { label: cutTail(nw.stg.label), no: +nw.stg.step || 0, who: "stg" }; } catch (e) { /* 無し */ }
      // その画面で次にやること（o.scr＝画面のキー）
      if (o.scr != null) out.scr = scrOf(R, who, o.scr);
    } catch (e) { err("state", e); }
    return out;
  }
  function scrOf(R, who, key) {
    const no = V.SCR[key] || 0;
    if (!no) return { key, no: 0, missing: [], main: null };
    const s = R.S[no - 1];
    const miss = (s.it || []).filter((x) => x && !x.ok).map((x) => itemOf(R, s, x, who[no - 1]));
    // その画面の中で埋められる項目（行き先がこの画面）を先に
    const here = miss.filter((x) => x.key === key || (key === "dash:case" && x.key === "deal"));
    const rest = miss.filter((x) => here.indexOf(x) < 0);
    const L = here.concat(rest);
    return { key, no, name: s.nm || "", pct: no <= 4 ? (+s.pct || 0) : null, st: s.now ? "now" : (+s.pct || 0) >= 100 ? "done" : s.gap ? "gap" : "todo", missing: L, main: L[0] || null };
  }
  V.state = state;

  /* ───── 3. 画面から外した文字のうち、役に立つもの（Nice to Have）は AI商社マンの提案へ（22.16 sug の EXTRA） ───── */
  V.NICE = [
    { id: "jny:setup", ph: 1, scr: "item", tip: "はじめの設定の残りを、順に案内しますか？", ask: "はじめの設定（商品・販売先国・規制・営業資料・バイヤー・会社の情報）のうち、まだのものを1つずつ、押す画面と一緒に案内して",
      en: { tip: "Guide me through the rest of the first setup?", ask: "Guide me one by one through the first-setup items not done yet (product, target countries, regulations, sales deck, buyers, company info), with the screen to press for each" },
      zh: { tip: "要按顺序引导剩下的初始设置吗？", ask: "请把初始设置（商品・目标国家・法规・营业资料・买家・公司信息）中还没完成的项目，逐一和要点击的画面一起告诉我" },
      es: { tip: "¿Te guío por lo que falta de la configuración inicial?", ask: "Guíame uno por uno por lo que falta de la configuración inicial (producto, países, normativa, presentación, compradores, datos de la empresa), con la pantalla que debo pulsar" } },
    { id: "jny:gaps", ph: 0, scr: "dash:home", tip: "7つのステップで抜けている項目を、まとめて見ますか？", ask: "7つのステップのうち、いまここより前で抜けている項目を全部、押す画面と一緒に並べて",
      en: { tip: "See all missing items in the 7 steps at once?", ask: "List every missing item in the steps before \"You are here\", with the screen to press for each" },
      zh: { tip: "要一次查看7个步骤中缺少的项目吗？", ask: "请把7个步骤中、当前位置之前缺少的项目全部列出来，并附上要点击的画面" },
      es: { tip: "¿Ver juntos los datos que faltan en los 7 pasos?", ask: "Enumera todos los datos que faltan en los pasos anteriores a «Está aquí», con la pantalla que debo pulsar" } },
  ];
  try { const S = W.V116SUG; if (S && Array.isArray(S.EXTRA)) V.NICE.forEach((x) => { if (!S.EXTRA.some((y) => y && y.id === x.id)) S.EXTRA.push(x); }); } catch (e) { err("nice", e); }
  V.scr = (key) => { const R = curR(); return R ? scrOf(R, whoOf(R), key) : null; };
})();
