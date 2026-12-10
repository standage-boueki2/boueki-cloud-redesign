/* 22.12 nav（現在地と移動）：データと守り（12/9・第23回 UAT の N1・N2・N8・提案7・提案11・12）
   N1 商品の切り替えで「抹茶・チェアを選ぶと切り替わらず酒類に戻る」
     再現した形：選ぶ欄（上の帯の #rdjnyProd・会社のボタンの中の #psw・スマホの選び肢）に、選択肢に無い値（見える文字・その一部・描き直しで消えた値）が入ると、
       #psw が「選択なし（値が空）」になり、本体の change（PID="" → D=undefined）が TypeError で止まる。商品は前のまま・上の帯の欄は1つ目（酒類）を出す。
     守り：① 選ぶ欄の value に、値でなく見える文字が入ったら、同じ名前の選択肢の値に直す（文字の一部でも1つに決まれば）
           ② それでも選択肢に無い値で change が来たら、本体に渡さない（止める）・欄を表示中の商品に戻す・その場で「別の道」を出す（rd 側）
           ③ 選んだ商品を 12秒のあいだ見守る：利用者の操作なしに別の商品に変わったら1回だけ選んだ商品に戻す。戻らなければ「別の道」（rd 側）
   N2・N8・提案7 のためのデータ：全部の会社の全部の商品（自分の商品 TENS・デモ商材 PRODUCTS・業種サンプル SAMPLES2）を、会社ごと・いまの会社を先頭に。
   名前・会社・品番・業種・HS で探す（ひらがなとカタカナ・全角と半角・空白・「（見本）」の違いは同じに見る）。
   描き直しは画面の切り替えと押したときだけ（見張り・繰り返しのタイマーは作らない）。標準の確認窓は使わない。
   切り替え：window.V112NAV.sw = false（読み込む前に window.V112NAV = false でも）で直す前の動き。V112NAV.opt.<guard|keep|here|notice|pal|list|win|grp|stuck> = false で1つずつ。
   V112NAV.err＝最後のエラー・V112NAV.n＝数。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V112NAV && W.V112NAV.__v112nav) return;
  const pre = W.V112NAV;
  const OPT = { guard: true, keep: true, here: true, notice: true, pal: true, list: true, win: true, grp: true, stuck: true };
  const API = { ver: "22.12 nav", __v112nav: 1, err: null, errs: [], n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V112NAV = API;
  const err = (k, e) => { try { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); API.errs.push(API.err); if (API.errs.length > 20) API.errs.shift(); } catch (x) { /* 無視 */ } };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const on = (k) => API.sw !== false && W.V112NAV !== false && (!k || OPT[k] !== false);
  API.on = on; API.cnt = cnt; API.errf = err;

  /* ───── 今のアプリの値（グローバルの let・const は名前で読める） ───── */
  const g = {
    ses: () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    ten: () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    tens: () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }, // eslint-disable-line no-undef
    tidx: () => { try { return typeof TIDX !== "undefined" ? TIDX : -1; } catch (e) { return -1; } }, // eslint-disable-line no-undef
    pid: () => { try { return typeof PID !== "undefined" ? PID : null; } catch (e) { return null; } }, // eslint-disable-line no-undef
    prods: () => { try { return typeof PRODUCTS !== "undefined" && PRODUCTS ? PRODUCTS : {}; } catch (e) { return {}; } }, // eslint-disable-line no-undef
    s2: () => { try { return typeof SAMPLES2 !== "undefined" && SAMPLES2 ? SAMPLES2 : {}; } catch (e) { return {}; } }, // eslint-disable-line no-undef
    fwd: () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } }, // eslint-disable-line no-undef
  };
  API.g = g;
  const shipper = () => { const S = g.ses(); return !!(S && S.code && S.t !== "admin" && !g.fwd()); };
  API.shipper = shipper;
  const isSmpT = (t) => !!(t && (t.src === "sample" || t.src === "sample2"));
  const coOf = (t) => String((t && t.co) || "").trim() || "（会社名 未登録）";
  const nmOf = (t) => String((t && (t.item || t.file)) || "").trim() || "（商品名 未登録）";
  const same = (a, b) => !!a && !!b && coOf(a) === coOf(b) && nmOf(a) === nmOf(b);

  /* ───── 言葉（日英中西） ───── */
  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  API.M = M; API.lang = lang;

  /* ───── 探すための正規化（全角半角・ひらがな→カタカナ・空白・記号・「（見本）」） ───── */
  function norm(s) {
    let x = String(s == null ? "" : s);
    try { x = x.normalize("NFKC"); } catch (e) { /* 無視 */ }
    x = x.toLowerCase().replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
    return x.replace(/\(見本\)|（見本）|\(sample\)/g, "").replace(/[\s・･、,，。.／/｜|…⋯\-－ー_()（）［］[\]「」『』]+/g, "");
  }
  API.norm = norm;

  /* ───── 全部の商品（会社ごと） ───── */
  // v：#psw の値（t:N・PRODUCTS のキー・s2:キー）／kind：own（自分の商品）・smp（見本の会社の商品で開いたもの）・demo（デモ商材）・s2（業種サンプルでまだ開いていないもの）
  function all() {
    const out = [];
    const T = g.tens(), cur = curRef();
    const seen = new Set();
    T.forEach((t, i) => {
      if (!t) return;
      const e = { v: "t:" + i, co: coOf(t), item: nmOf(t), cat: String(t.cat || ""), sku: String(t.sku || ""), hs: String(t.hs || ""), kind: isSmpT(t) ? "smp" : "own", smp: isSmpT(t), i };
      e.cur = !!cur && cur.v === e.v;
      out.push(e); seen.add(e.co + "\u0001" + e.item);
    });
    const P = g.prods();
    Object.keys(P).forEach((k) => { const p = P[k]; if (!p) return; out.push({ v: k, co: coOf(p), item: nmOf(p), cat: String(p.cat || ""), sku: String(p.sku || ""), hs: String(p.hs || ""), kind: "demo", smp: true, cur: !!cur && cur.v === k }); });
    const S2 = g.s2();
    Object.keys(S2).forEach((k) => { const x = S2[k]; if (!x) return; const key = coOf(x) + "\u0001" + nmOf(x); if (seen.has(key)) return; out.push({ v: "s2:" + k, co: coOf(x), item: nmOf(x), cat: String(x.cat || ""), sku: String(x.sku || ""), hs: String(x.hs || ""), kind: "s2", smp: true, cur: false }); });
    return out;
  }
  // いま表示している商品（値・会社・名前）
  function curRef() {
    try {
      const pid = g.pid(), T = g.ten();
      if (!pid || !T) return null;
      if (pid === "custom") {
        const L = g.tens(); let i = g.tidx();
        if (L[i] !== T) i = L.indexOf(T);
        return { v: i >= 0 ? "t:" + i : "custom", co: coOf(T), item: nmOf(T), smp: isSmpT(T), kind: isSmpT(T) ? "smp" : "own" };
      }
      const P = g.prods()[pid];
      if (P) return { v: pid, co: coOf(T), item: nmOf(T), smp: true, kind: "demo" };
      return { v: String(pid), co: coOf(T), item: nmOf(T), smp: isSmpT(T), kind: "?" };
    } catch (e) { err("curRef", e); return null; }
  }
  API.all = all; API.cur = curRef;
  // 会社ごと：いまの会社 → 自分の会社 → 開いた見本の会社 → デモ商材 → 業種サンプル（まだ開いていない）
  function groups(list) {
    const L = list || all();
    const cur = curRef();
    const rank = (e) => (cur && e.co === cur.co ? 0 : e.kind === "own" ? 1 : e.kind === "smp" ? 2 : e.kind === "demo" ? 3 : 4);
    const by = new Map();
    L.forEach((e, ord) => {
      const k = e.co;
      if (!by.has(k)) by.set(k, { co: k, items: [], rank: 9, ord, smp: true, cur: false });
      const G = by.get(k);
      G.items.push(e); G.rank = Math.min(G.rank, rank(e)); if (!e.smp) G.smp = false; if (e.cur) G.cur = true;
      if (cur && e.co === cur.co) G.cur = true;
    });
    return [...by.values()].sort((a, b) => a.rank - b.rank || a.ord - b.ord);
  }
  API.groups = groups;
  // 探す（名前・会社・品番・業種・HS）
  function search(q, list) {
    const n = norm(q);
    const L = list || all();
    if (!n) return L;
    const hit = (e) => [e.item, e.co, e.sku, e.cat, e.hs].some((s) => norm(s).includes(n));
    return L.filter(hit);
  }
  API.search = search;
  // 値（または名前）から、いま使える #psw の値を決める（業種サンプルは開いた後なら t:N）
  function resolve(v) {
    try {
      v = String(v || "");
      const L = all();
      let e = L.find((x) => x.v === v);
      if (!e && /^s2:/.test(v)) { const x = g.s2()[v.slice(3)]; if (x) e = L.find((y) => y.co === coOf(x) && y.item === nmOf(x)); }
      if (!e && v) { const n = norm(v); const c = L.filter((x) => norm(x.item) === n); if (c.length === 1) e = c[0]; }
      return e || null;
    } catch (x) { err("resolve", x); return null; }
  }
  API.resolve = resolve;
  // 選べる値か（本体の change が止まらない値）
  function valid(v) {
    v = String(v == null ? "" : v);
    if (!v) return false;
    if (/^__/.test(v)) return true; // __new・__smp・__focus（今のアプリの窓）
    if (v === "custom") return !!g.ten();
    if (/^t:\d+$/.test(v)) return !!g.tens()[+v.slice(2)];
    if (/^s2:/.test(v)) return !!g.s2()[v.slice(3)];
    return !!g.prods()[v];
  }
  API.valid = valid;
  // 選択肢の中から、見える文字で1つに決まるものを探す（同じ名前→前の一致→含む。2つ以上なら決めない）
  function optByText(sel, str) {
    const n = norm(str);
    if (!n || n.length < 2) return null;
    const t = (o) => norm(o.textContent || o.label || "");
    const L = Array.from(sel.options || []).filter((o) => o.value && !/^__/.test(o.value) && t(o).length >= 2);
    const one = (arr) => (arr.length === 1 ? arr[0] : null);
    return one(L.filter((o) => t(o) === n)) || one(L.filter((o) => t(o).startsWith(n) || n.startsWith(t(o)))) || one(L.filter((o) => t(o).includes(n)));
  }
  API.optByText = optByText;

  /* ───── ① 選ぶ欄の value に見える文字が入ったら、その選択肢の値に直す ─────
     選ぶ欄は描き直しのたびに作り直されるので、欄ごとではなく「選ぶ欄の value」の入れ口で1か所だけ見る（切り替えの欄だけ・ほかの欄は何もしない）。
     ・選択肢に無い値：見える文字（「（見本）」なし・一部でも）で1つに決まれば、その値に直す
     ・選べる値（t:N・デモ商材・業種サンプル）なのに選択肢に無い（見本を隠している間など）：選択肢を1つ足してから入れる（今の v84SmpGo と同じ） */
  const SEL_IDS = ["psw", "rdjnyProd"];
  const isSwSel = (s) => !!s && s.tagName === "SELECT" && (SEL_IDS.indexOf(s.id) >= 0 || (!!s.classList && s.classList.contains("v110p-psw")));
  API.isSwSel = isSwSel;
  const VAL = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
  API.VAL = VAL;
  const rawSet = (s, v) => { try { VAL.set.call(s, v); } catch (e) { /* 無視 */ } };
  API.rawSet = rawSet;
  function fixVal(sel, v) {
    const str = String(v == null ? "" : v);
    if (!str || Array.from(sel.options).some((o) => o.value === str)) return str;
    if (valid(str) && sel.id === "psw" && !/^__/.test(str) && str !== "custom") {
      const e = resolve(str); const o = D.createElement("option"); o.value = str; o.textContent = e ? e.item : str; sel.appendChild(o);
      cnt("addOpt"); return str;
    }
    const o = optByText(sel, str);
    if (o) { cnt("textFix"); API.lastFix = { from: str.slice(0, 60), to: o.value }; return o.value; }
    cnt("noOpt");
    return str;
  }
  API.fixVal = fixVal;
  try {
    if (VAL && VAL.set && VAL.get && !HTMLSelectElement.prototype.__v112nav) {
      Object.defineProperty(HTMLSelectElement.prototype, "value", {
        configurable: true, enumerable: VAL.enumerable,
        get() { return VAL.get.call(this); },
        set(v) { if (isSwSel(this) && on("guard")) { try { v = fixVal(this, v); } catch (e) { err("fixVal", e); } } VAL.set.call(this, v); },
      });
      Object.defineProperty(HTMLSelectElement.prototype, "__v112nav", { value: 1, configurable: true });
    }
  } catch (e) { err("patchVal", e); }

  /* ───── 選んだ商品を見守る（③）・切り替える（窓・検索・一覧から） ───── */
  const WANT = { t: null };
  API.want = WANT;
  // 利用者が選んだ（#psw に正しい値で change が来た）
  function intent(v, src) {
    if ((!/^(t:\d+|s2:.+)$/.test(v) && !g.prods()[v]) || !shipper()) { WANT.t = null; return; }
    let co = "", item = "";
    if (/^t:/.test(v)) { const t = g.tens()[+v.slice(2)]; co = coOf(t); item = nmOf(t); }
    else if (/^s2:/.test(v)) { const x = g.s2()[v.slice(3)]; co = coOf(x); item = nmOf(x); }
    else { const p = g.prods()[v]; co = coOf(p); item = nmOf(p); }
    const old = WANT.t;
    // 見守りが戻した（keep）ときは、1回目の「選んだ前の商品」と数を引き継ぐ（何度も戻し合わない）
    const keep = src === "keep" && old && old.item === item && old.co === co;
    const prev = keep ? old.prev : curRef();
    WANT.t = { v, co, item, demo: !!g.prods()[v], at: keep ? old.at : Date.now(), tries: keep ? old.tries : 0, nT: g.tens().length, src: keep ? old.src : (src || ""), prev };
    cnt("intent");
    [1500, 5000, 12000].forEach((ms, k) => setTimeout(() => check(k === 2), ms));
  }
  API.intent = intent;
  function shows(w) {
    const c = curRef();
    if (!c) return false;
    if (w.demo) return g.pid() === w.v;
    return g.pid() === "custom" && c.co === w.co && c.item === w.item;
  }
  API.shows = shows;
  function check(last) {
    try {
      const w = WANT.t;
      if (!w || !on("keep")) return;
      if (Date.now() - w.at > 20000) { WANT.t = null; return; }
      if (shows(w)) { if (last) WANT.t = null; return; }
      // 商品が消された（削除）・ログアウト・物流会社の画面 → 見守りをやめる
      if (g.tens().length < w.nT || !shipper()) { WANT.t = null; return; }
      // 22.12 zz（12/10 回帰 buy107 Z1〜Z9）：戻すのは「切り替わらずに前の商品のまま」のときだけ（N1 の形）。
      //   選んだ商品でも前の商品でもない3つ目の商品に変わった＝ほかの処理（業種サンプルの取り込み・switchTen など）が意図して切り替えた → 戻さずに見守りをやめる
      const c0 = curRef(), p0 = w.prev;
      if (c0 && p0 && !(c0.co === p0.co && c0.item === p0.item)) { cnt("keepOther"); WANT.t = null; return; }
      if (w.tries < 1) {
        w.tries++; cnt("keepFix");
        const r = resolve(w.v) || resolve(w.item);
        if (r) { go(r.v, "keep"); if (typeof API.onKeep === "function") API.onKeep(w); return; }
      }
      cnt("keepFail");
      WANT.t = null;
      if (typeof API.onStuck === "function") API.onStuck("switch", w);
    } catch (e) { err("check", e); }
  }
  // 切り替える（今のアプリの #psw の change に渡す＝今の切り替えの道そのもの）
  function go(v, src) {
    try {
      const e = resolve(v);
      const s = D.getElementById("psw");
      if (!e || !s) { cnt("goMiss"); return false; }
      const val = e.v;
      if (!Array.from(s.options).some((o) => o.value === val)) { const o = D.createElement("option"); o.value = val; o.textContent = e.item; s.appendChild(o); }
      API.goSrc = src || "";
      s.value = val;
      s.dispatchEvent(new Event("change", { bubbles: true }));
      cnt("go");
      return true;
    } catch (x) { err("go", x); return false; }
  }
  API.go = go;

  /* ───── ② 選択肢に無い値の change を本体に渡さない（TypeError で止まり、酒類のまま残るのを防ぐ） ───── */
  D.addEventListener("change", (e) => {
    try {
      const s = e.target;
      if (!isSwSel(s) || !on("guard")) return;
      const v = s.value;
      if (valid(v)) {
        if (s.id === "psw") { if (/^__/.test(v) || v === "custom") WANT.t = null; else intent(v, API.goSrc || "psw"); API.goSrc = ""; }
        return;
      }
      // 選べない値：止めて、欄を表示中の商品に戻す
      e.stopImmediatePropagation();
      cnt("blocked");
      const c = curRef();
      const back = c && Array.from(s.options).some((o) => o.value === c.v) ? c.v : "";
      if (back) rawSet(s, back);
      const ps = D.getElementById("psw");
      if (ps && ps !== s && c && Array.from(ps.options).some((o) => o.value === c.v)) rawSet(ps, c.v);
      API.lastBlock = { id: s.id || s.className, v: String(v).slice(0, 40), at: Date.now() };
      if (typeof API.onStuck === "function") API.onStuck("badval", { item: "" });
    } catch (x) { err("guardChange", x); }
  }, true);
  // 利用者がほかの所を押した・打った → 見守りをやめる（利用者の操作で別の商品に移ったのを戻さない）
  const act = (e) => { try { const t = e.target; if (isSwSel(t) || (t && t.closest && t.closest("[data-v112nav],#uxpal"))) return; if (WANT.t && Date.now() - WANT.t.at > 600) { WANT.t = null; cnt("keepStopByUser"); } } catch (x) { /* 無視 */ } };
  D.addEventListener("pointerdown", act, true);
  D.addEventListener("keydown", act, true);
  // #tenant（会社の切り替え）・新しい商品の登録は、見守りをやめる
  D.addEventListener("change", (e) => { try { const t = e.target; if (t && t.id === "tenant") WANT.t = null; } catch (x) { /* 無視 */ } }, true);
})();
