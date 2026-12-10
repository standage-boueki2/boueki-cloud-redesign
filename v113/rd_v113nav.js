/* 22.13 nav（2026-12-10）：現在地と移動（画面）。データと決まりは logic_v2213nav.js（window.V113NAV）
   R1（N8）商品一覧（dash:prod）：いま見ている会社の商品を先頭に「〈会社〉の商品（n）」、ほかの会社の商品はその下に「ほかの会社の商品（m）」。
           カードは作り直さず・動かさない（22.09 prd の探す・並べる・件数、22.12 nav の「ほかの会社・見本の商品」はそのまま効く）。
           並びは CSS の order だけ（.k-plgrid の中）。探す文字が入っている間は分けない（探した結果をそのまま見せる）。
   P9      選ぶ欄の「（見本）」：上の帯の #rdjnyProd（描くたびに作り直される＝RDX._jny に入った後に1回）と、スマホ専用の画面の .v110p-psw（V110MOB_LOGIC.product を包む）。
           見本の商品（見本の会社・デモ商材・業種サンプル）には全部「（見本）」、お客様の商品には付けない。22.07 buy の「（会社）」の添え字はそのまま。
   P6      左のメニューの幅：<html> に v113nw（CSS は rd_v113nav.css）。
   W3      すべての機能の並び：RDX.NAV_S を同じ配列のまま並べ替える（名前・中身・隠しの項目は変えない）。STEP の番号：<html> に v113ns と data-v113now（いまの STEP）。
   描き直しは、画面の切り替えと押したとき（RDX.after の後に1回）だけ。見張り・タイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V113NAV;
  if (!V || !V.__v113nav || V.__rd) return;
  V.__rd = 1;
  const err = V.errAt, cnt = V.cnt, M = V.M;
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const RD = () => W.RDX || null;
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const ten = () => { try { const R = RD(); return (R && R.G ? R.G("TEN") : null) || null; } catch (e) { return null; } };
  const ses = () => { try { const R = RD(); return R && R.G ? R.G("SES") : null; } catch (e) { return null; } };
  const shipper = () => { const S = ses(); return !!S && S.t !== "admin" && !(RD() && RD().isFwd && RD().isFwd()); };
  const curKey = () => { try { const R = RD(); return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  const setTx = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const tog = (el, c, on) => { if (el && el.classList.contains(c) !== !!on) el.classList.toggle(c, !!on); };

  /* ═════ P6・W3（STEP の番号）：<html> の印 ═════ */
  function htmlMarks() {
    const h = D.documentElement;
    tog(h, "v113nw", V.on("width"));
    tog(h, "v113ns", V.on("step") && shipper());
    let now = "";
    try { const J = RD() && RD()._jny; if (J && J.S && J.S[J.now]) now = String(J.S[J.now].no || J.now + 1); } catch (e) { now = ""; }
    if (!V.on("step")) now = "";
    if ((h.getAttribute("data-v113now") || "") !== now) { if (now) h.setAttribute("data-v113now", now); else h.removeAttribute("data-v113now"); }
  }
  V.htmlMarks = htmlMarks;

  /* ═════ W3：すべての機能の並び ═════ */
  let navSig = "";
  function order() {
    try {
      const R = RD(); if (!R) return false;
      const A = R.NAV_S; if (!Array.isArray(A)) return false;
      // はじめて見た時の並び（直す前に戻すため）。あとから足された項目は、その時の位置
      A.forEach((g, i) => { if (g && g.__v113o == null) Object.defineProperty(g, "__v113o", { value: i, writable: true }); (g.items || []).forEach((it, j) => { if (it && it.__v113o == null) Object.defineProperty(it, "__v113o", { value: j, writable: true }); }); });
      const on = V.on("order");
      const gr = (g) => { const i = on ? V.GORDER.indexOf(g.g) : -1; return i >= 0 ? i : 50 + g.__v113o; };
      const ir = (it) => { const i = on ? V.IORDER.indexOf(it[0]) : -1; return i >= 0 ? i : 100 + it.__v113o; };
      const sig = (on ? "1" : "0") + A.map((g) => g.g + ":" + (g.items || []).map((it) => it[0]).join(",")).join("|");
      if (sig === navSig) return false;
      const before = A.map((g) => g.g + ":" + (g.items || []).map((it) => it[0]).join(",")).join("|");
      A.sort((a, b) => gr(a) - gr(b));
      A.forEach((g) => { if (Array.isArray(g.items)) g.items.sort((a, b) => ir(a) - ir(b)); });
      const after = A.map((g) => g.g + ":" + (g.items || []).map((it) => it[0]).join(",")).join("|");
      navSig = (on ? "1" : "0") + after;
      if (after !== before) { cnt("order"); return true; }
      return false;
    } catch (e) { err("order", e); return false; }
  }
  V.order = order;
  function side() {
    if (order()) { try { const R = RD(); if (R && typeof R.buildSide === "function") R.buildSide(); cnt("side"); } catch (e) { err("side", e); } }
  }
  V.side = side;

  /* ═════ R1：商品一覧の主の一覧＝いま見ている会社の商品 ═════ */
  function split() {
    try {
      const w = D.getElementById("well");
      if (!w || curKey() !== "dash:prod") return;
      const box = w.querySelector(":scope > .k-pl[data-kpl]");
      const grid = box && box.querySelector(".k-plgrid");
      if (!grid) return;
      const cards = $$(":scope > .k-pc", grid);
      const T = tens(), t0 = ten();
      const co0 = V.coOf(t0);
      const qi = box.querySelector(".v109p-qi");
      const q = qi ? String(qi.value || "").trim() : "";
      let mine = 0, oth = 0;
      const own = [];
      cards.forEach((card, o) => {
        const a = card.getAttribute("data-v109pi");
        const i = a == null ? (T.length ? o : -1) : +a;
        const t = i >= 0 ? T[i] : t0;
        const m = !!t && (t === t0 || V.coOf(t) === co0);
        own.push([card, m]);
        if (!card.hidden) { if (m) mine++; else oth++; }
      });
      const on = V.on("list") && shipper() && !!co0 && !q && oth > 0 && mine > 0;
      own.forEach(([card, m]) => { tog(card, "v113n-mine", on && m); tog(card, "v113n-oth", on && !m); });
      tog(grid, "v113n-split", on);
      let h1 = grid.querySelector(":scope > .v113n-gm"), h2 = grid.querySelector(":scope > .v113n-go");
      if (!on) { if (h1) h1.remove(); if (h2) h2.remove(); return; }
      const mk = (c, id) => { const x = D.createElement("h2"); x.className = "v113n-gh " + c; x.id = id; x.setAttribute("data-noi18n", "1"); grid.prepend(x); return x; };
      if (!h2) h2 = mk("v113n-go", "v113navOth");
      if (!h1) h1 = mk("v113n-gm", "v113navMine");
      setTx(h1, V.T.mine(co0, mine));
      setTx(h2, V.T.others(oth));
      cnt("split");
    } catch (e) { err("split", e); }
  }
  V.split = split;
  function hookProd() {
    const R = RD(); if (!R || !R.page) return false;
    const p0 = R.page["dash:prod"];
    if (!p0) return false;
    if (p0.__v113nav) return true;
    const f = function () { const r = p0.apply(this, arguments); try { split(); } catch (e) { err("prod", e); } return r; };
    f.__v113nav = 1;
    // 22.09 prd などが付けた印を写す（包んだ後も「もう包んだ」が分かるように）
    Object.keys(p0).forEach((k) => { try { f[k] = p0[k]; } catch (e) { /* 無視 */ } });
    R.page["dash:prod"] = f;
    return true;
  }
  // 探す・並べる・条件を消す（22.09 prd の後に続けて）
  D.addEventListener("input", (e) => { if (e.target && e.target.closest && e.target.closest(".v109p-qi")) split(); });
  D.addEventListener("change", (e) => { if (e.target && e.target.closest && e.target.closest(".v109p-so")) split(); });
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest(".v109p-clear")) split(); });

  /* ═════ P9：選ぶ欄の「（見本）」 ═════ */
  // 値 → { item, co, smp }（22.12 nav の全部の商品の一覧）。
  // 帯を描くたびに呼ばれるので、商品の一覧（TENS の名前・会社・種類）が変わらない間は前の結果を使う（デモ商材・業種サンプルは変わらない）
  let eSig = "", eMap = null;
  function entries() {
    let sig = "";
    try { sig = tens().map((t) => (t ? String(t.item || t.file || "") + "\u0001" + String(t.co || "") + "\u0001" + String(t.src || "") + "\u0001" + String(t.kind || "") : "")).join("\u0002"); } catch (e) { sig = ""; }
    if (eMap && sig && sig === eSig) return eMap;
    const out = new Map();
    try { const N = W.V112NAV; if (N && typeof N.all === "function") N.all().forEach((e) => out.set(e.v, e)); } catch (e) { err("entries", e); }
    eSig = sig; eMap = out; cnt("entries");
    return out;
  }
  function smpOf(v, E) {
    const e = E.get(v);
    if (e) return { item: e.item, co: e.co, smp: !!e.smp };
    if (/^t:\d+$/.test(v)) { const t = tens()[+v.slice(2)]; if (t) return { item: String(t.item || t.file || ""), co: V.coOf(t), smp: t.src === "sample" || t.src === "sample2" || t.src === "demo" || t.kind === "demo" }; }
    return null;
  }
  function markJny() {
    try {
      const s = D.getElementById("rdjnyProd");
      if (!s || !V.on("mark") || !shipper()) return;
      const E = entries();
      const sfx = V.smpSfx();
      /* 12/11 まとめ役：22.07 buy（No.723）の「同じ名前が2つ以上なら（会社名）を添える」は、「（見本）」を付けた後の名前で数えるため、
         見本とお客様の同じ名前の商品で会社名が消えていた → 「（見本）」を外した名前で数え、同じ名前が2つ以上なら buy と同じ形
         「名前（見本）（会社名）」で添える（data-v107t は buy と同じく会社名の前まで＝buy がまた描いても同じ文字・取り合わない）。
         V107BUY.sw.co=false（buy の会社名を外した時）は添えない。 */
      const coOn = !(W.V107BUY && W.V107BUY.sw && W.V107BUY.sw.co === false);
      const shortCo = (c) => String(c || "").replace(/^(株式会社|有限会社|合同会社)\s*/, "").replace(/\s*(株式会社|有限会社|合同会社)$/, "");
      const rows = [];
      const dup = {};
      Array.from(s.options).forEach((o) => {
        const v = o.value || "";
        if (!v || /^__/.test(v)) return;
        const x = smpOf(v, E);
        if (!x) return;
        const b7 = o.getAttribute("data-v107t");
        const base = V.stripSmp(b7 != null ? b7 : o.textContent) || x.item;
        rows.push({ o, x, b7, base });
        dup[base] = (dup[base] || 0) + 1;
      });
      rows.forEach(({ o, x, b7, base }) => {
        const want = base + (x.smp ? sfx : "");
        const co = coOn && dup[base] > 1 && /^t:\d+$/.test(o.value || "") ? shortCo(x.co) : "";
        if (co) {
          const tx = want + "（" + co + "）";
          if (b7 !== want) o.setAttribute("data-v107t", want);
          if (o.textContent !== tx) { o.textContent = tx; cnt("markJny"); }
        } else if (b7 != null) {
          if (b7 !== want) { const tx = o.textContent || ""; const tail = tx.indexOf(b7) === 0 ? tx.slice(b7.length) : ""; o.setAttribute("data-v107t", want); o.textContent = want + tail; cnt("markJny"); }
        } else if (o.textContent !== want) { o.textContent = want; cnt("markJny"); }
      });
    } catch (e) { err("markJny", e); }
  }
  V.markJny = markJny;
  let jq = false;
  const markLater = () => { if (jq) return; jq = true; Promise.resolve().then(() => { jq = false; markJny(); htmlMarks(); }); };
  function hookJny() {
    try {
      const R = RD(); if (!R) return false;
      if (R.__v113navJny) return true;
      const d0 = Object.getOwnPropertyDescriptor(R, "_jny");
      if (d0 && !d0.configurable) return true;
      let cur = d0 && "value" in d0 ? d0.value : undefined;
      Object.defineProperty(R, "_jny", {
        configurable: true, enumerable: true,
        get() { return d0 && d0.get ? d0.get.call(R) : cur; },
        set(v) { if (d0 && d0.set) d0.set.call(R, v); else cur = v; markLater(); },
      });
      R.__v113navJny = 1;
      return true;
    } catch (e) { err("hookJny", e); return true; }
  }
  // スマホ専用の画面（22.10 mob）：選び肢の文字は #psw の文字の写し → 写す時に「商品名（見本） ｜ 会社」の1つの形に
  function hookMob() {
    try {
      const L = W.V110MOB_LOGIC;
      if (!L || typeof L.product !== "function") return false;
      if (L.product.__v113nav) return true;
      const p0 = L.product;
      const f = function () {
        const P = p0.apply(this, arguments);
        try {
          if (!P || !Array.isArray(P.opts) || !V.on("mark") || !shipper()) return P;
          const E = entries(); const sfx = V.smpSfx();
          P.opts = P.opts.map((o) => {
            if (!o || !o.v || /^__/.test(o.v)) return o;
            const x = smpOf(o.v, E); if (!x || !x.item) return o;
            return Object.assign({}, o, { t: x.item + (x.smp ? sfx : "") + (x.co ? " ｜ " + x.co : "") });
          });
          cnt("markMob");
        } catch (e) { err("markMob", e); }
        return P;
      };
      f.__v113nav = 1;
      L.product = f;
      return true;
    } catch (e) { err("hookMob", e); return true; }
  }

  /* ═════ いつ描くか ═════ */
  function after() {
    try { htmlMarks(); side(); split(); markJny(); } catch (e) { err("after", e); }
  }
  V.after = after;
  function install() {
    const R = RD();
    if (!R) return false;
    hookJny(); hookProd(); hookMob();
    if (typeof R.after === "function" && !R.after.__v113nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      f.__v113nav = 1;
      R.after = f;
    }
    after();
    return true;
  }
  V.install = install;
  // 言葉を切り替えた時（見本の印・見出しの言葉）
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") setTimeout(after, 1000); }, false);
  if (!install()) W.addEventListener("load", install, { once: true });
  // ほかの層が load の後で包み直しても効くように（1回だけ）
  W.addEventListener("load", () => { setTimeout(() => { hookProd(); hookMob(); hookJny(); after(); }, 1800); }, { once: true });
})();
