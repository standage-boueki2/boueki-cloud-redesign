/* 22.17 nav（2026-12-13）：左のメニューの項目を1行に収める段（画面）。決まりと切り替えは logic_v2217nav.js（window.V117NAV）
   <html lang="ja"> を付けると、メニューの名前は土台の決まりどおり1行（nowrap）になる。幅の広い字体（MS Gothic・BIZ UDGothic・Meiryo など）では
   入りきらない名前が「…」で切れるので、入りきらない項目だけ、字間 → 字の大きさ（11.5px より小さくしない）→ 絵と字の間・右の余白 の順に少しずつ詰める。
   22.16 の段（V116NAV.fit）から直したこと：
     ・入る幅は「項目の幅から子の要素を引いた値」でなく、字の入れ物（span）の実際の幅で測る（STEP の番号・💡 の札は ::before・::after で、22.16 は引いていなかった
       → 「AIバイヤー開拓・拠点」が入ると見て段を付けず、2行に折れていた）。
     ・見積もりでなく、段を付けた形で測り直して、まだ入らない項目だけ1段ずつ上げる（その場で最大 12 回・同じ字体・大きさのあいだは段を下げない＝行ったり来たりしない）。
     ・字は 11.5px より小さくしない（22.16 は 11.31px まで下げていた）。
     ・いちばん下の段でも入らないとき：「いま：〇〇」は「いま：」だけを隠す（全文は title・data-kfull）。それでも入らない項目は「…」で切らずに折り返す。
   日本語の画面で <html lang="ja"> のときだけ（英中西は土台の「折り返してよい」決まりのまま）。
   測るのは、画面の切り替え（RDX.after の後）・押したとき・字の読み込み・幅の変更・文字の大きさ・言葉の切り替えのときだけ。見張り・繰り返しのタイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V117NAV;
  if (!V || !V.__v117nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on;
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const RD = () => W.RDX || null;
  const vis = (el) => !!el && el.getClientRects().length > 0;
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const cssq = (s) => '"' + String(s).replace(/["\\]/g, "\\$&") + '"';
  const tog = (el, c, v) => { if (el && el.classList.contains(c) !== !!v) el.classList.toggle(c, !!v); };

  // 段：fs＝そのふだんの字の大きさに対する倍率（11.5px より下げない）・ls＝字間（em）・palt＝かなを詰める・gap／pr＝絵と字の間・右の余白（px・今より狭いときだけ）
  const FLOOR = 11.5;
  const LV = [{ fs: 1, ls: 0 },
    { fs: 1, ls: -0.02, palt: 1 }, { fs: 0.97, ls: -0.03, palt: 1 }, { fs: 0.94, ls: -0.03, palt: 1 }, { fs: 0.91, ls: -0.04, palt: 1 },
    { fs: 0.88, ls: -0.04, palt: 1 }, { fs: 0.85, ls: -0.05, palt: 1 }, { fs: 0.85, ls: -0.05, palt: 1, gap: 5, pr: 4 }, { fs: 0.85, ls: -0.06, palt: 1, gap: 3, pr: 2 }];
  V.LV = LV; V.FLOOR = FLOOR;
  const FIT = new Map(); // 項目の鍵 → { lv, px（ふだんの字の大きさ）, gap0, pr0, t（字）, wrap（折り返しに任せる） }
  let fitEl = null, fitTxt = null, FSIG = "", SHORT = "", FONTN = 0;
  const fitOn = () => on("fit") && on("lang") && V.ui() === "ja" && /^ja/i.test(H.getAttribute("lang") || "");
  V.fitOn = fitOn;
  function keyOf(a) {
    if (a.classList.contains("rd-here")) return ".rd-here"; // すべての機能を閉じているときの「いま：〇〇」
    const k = a.getAttribute("data-rdk"), act = a.getAttribute("data-rdact");
    const at = k != null && k !== "" ? `[data-rdk=${cssq(k)}]` : act ? `[data-rdact=${cssq(act)}]` : "";
    if (!at) return "";
    return ".rd-ni" + (a.classList.contains("rd-main") ? ".rd-main" : ":not(.rd-main)") + at;
  }
  const pxOf = (x, L) => Math.max(FLOOR, Math.min(x.px, x.px * L.fs));
  function writeFit() {
    const out = [];
    FIT.forEach((x, key) => {
      if (x.wrap) { out.push(`html.v117nf #rdside ${key} > span{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.25;overflow-wrap:anywhere}`, `html.v117nf #rdside ${key}{height:auto}`); return; }
      const L = LV[x.lv]; if (!L || !x.lv) return;
      out.push(`html.v117nf #rdside ${key} > span{white-space:nowrap;font-size:${pxOf(x, L).toFixed(2)}px;letter-spacing:${L.ls}em${L.palt ? ';font-feature-settings:"palt" 1' : ""}}`);
      if (L.gap != null && (x.gap0 > L.gap || x.pr0 > L.pr)) out.push(`html.v117nf #rdside ${key}{gap:${Math.min(x.gap0, L.gap)}px;padding-right:${Math.min(x.pr0, L.pr)}px}`);
    });
    const t = out.join("\n");
    if (t === fitTxt && fitEl && fitEl.isConnected) return;
    if (!fitEl || !fitEl.isConnected) {
      fitEl = D.getElementById("v117navFit");
      if (!fitEl) { fitEl = D.createElement("style"); fitEl.id = "v117navFit"; fitEl.setAttribute("data-v117nav", "fit"); }
      (D.head || H).appendChild(fitEl);
    }
    fitEl.textContent = t; fitTxt = t;
    cnt("fitWrite");
  }
  // 「いま：〇〇」の「いま：」を隠す／戻す（メニューは描き直しで中身が入れ替わるので、そのたびに付け直す）
  function hereShort(a, v) {
    if (!a) return;
    const sp = a.querySelector(":scope > span"); if (!sp) return;
    if (v && !sp.querySelector(".v117n-ima")) {
      const t = sp.textContent || "", m = /^(いま：)([\s\S]+)$/.exec(t);
      if (!m) { tog(a, "v117n-short", false); return; }
      const s1 = D.createElement("span"); s1.className = "v117n-ima"; s1.textContent = m[1];
      sp.textContent = ""; sp.appendChild(s1); sp.appendChild(D.createTextNode(m[2]));
      a.setAttribute("title", t); a.setAttribute("data-kfull", t);
    }
    tog(a, "v117n-short", !!v);
  }
  // 測る：字の本当の長さ（Range・小数）と、字の入れ物の実際の幅。どちらも画面の px（メニューの zoom ごと・比べるだけ）
  function measure(rs, items) {
    rs.classList.add("v117n-meas");
    try {
      return items.map((a) => {
        const sp = a.querySelector(":scope > span"); if (!sp || !vis(sp)) return null;
        const key = keyOf(a); if (!key) return null;
        const rg = D.createRange(); rg.selectNodeContents(sp);
        const tw = rg.getBoundingClientRect().width, sw = sp.getBoundingClientRect().width;
        // 0.5px のはみ出しでも「…」になる（12/13 Meiryo の「AI商社マン」74.2>73.7）＝少しでもはみ出したら入らない扱い。整数の幅（scrollWidth）も見る
        return { a, sp, key, t: norm(sp.textContent), tw, sw, over: tw > sw + 0.05 || sp.scrollWidth > sp.clientWidth };
      }).filter(Boolean);
    } finally { rs.classList.remove("v117n-meas"); }
  }
  function clear() {
    if (FIT.size || fitTxt) { FIT.clear(); writeFit(); }
    SHORT = "";
    const rs = D.getElementById("rdside");
    if (rs) $$(".rd-here.v117n-short", rs).forEach((a) => hereShort(a, false));
  }
  function fit(why) {
    try {
      const ok = fitOn();
      tog(H, "v117nf", ok);
      if (!ok) { clear(); return; }
      const rs = D.getElementById("rdside");
      if (!rs || !vis(rs)) return;
      const items = $$(".rd-ni, .rd-here", rs).filter(vis);
      if (!items.length) return;
      // 文字の大きさ（ゆったり／標準／コンパクト）・言葉・メニューの幅・字体・字の読み込みが変わったら、段は全部やり直す
      const sp0 = items[0].querySelector(":scope > span");
      const ff = sp0 ? getComputedStyle(sp0).fontFamily : "";
      const sig = [(D.body && D.body.className.match(/dens-\w+/g)) || "", V.ui(), Math.round(rs.getBoundingClientRect().width), W.devicePixelRatio || 1, ff, FONTN].join("|");
      if (sig !== FSIG) { FSIG = sig; FIT.clear(); SHORT = ""; writeFit(); cnt("fitReset"); }
      const here = items.find((a) => a.classList.contains("rd-here"));
      if (here) { const sp = here.querySelector(":scope > span"); const full = here.getAttribute("data-kfull") || (sp ? sp.textContent : ""); hereShort(here, !!SHORT && SHORT === full); }
      let R = [];
      for (let pass = 0; pass < 12; pass++) {
        R = measure(rs, items);
        let ch = false;
        R.forEach((r) => {
          let x = FIT.get(r.key);
          // 同じ鍵で字が変わった（言葉・名前の切り替え）→ その項目はやり直し
          if (x && x.t !== r.t && !(r.key === ".rd-here" && SHORT)) { FIT.delete(r.key); x = null; ch = true; }
          if (!x) {
            const cs = getComputedStyle(r.sp), ca = getComputedStyle(r.a);
            x = { lv: 0, px: parseFloat(cs.fontSize) || 13.5, gap0: parseFloat(ca.columnGap) || 0, pr0: parseFloat(ca.paddingRight) || 0, t: r.t, wrap: false };
            FIT.set(r.key, x);
          }
          if (!r.over || x.wrap) return;
          if (x.lv < LV.length - 1) { x.lv++; ch = true; return; }
          // いちばん下の段でも入らない
          if (r.key === ".rd-here" && !SHORT && /^いま：/.test(r.t)) { SHORT = r.a.getAttribute("data-kfull") || r.sp.textContent || r.t; hereShort(r.a, true); x.t = norm(r.sp.textContent); ch = true; cnt("fitShort"); return; }
          x.wrap = true; ch = true; cnt("fitWrap");
        });
        if (!ch) break;
        writeFit(); cnt("fitPass");
      }
      V.fitLast = { why: why || "", n: R.length, over: R.filter((r) => r.over).map((r) => r.t + " " + r.tw.toFixed(1) + ">" + r.sw.toFixed(1)), wrap: [...FIT].filter((x) => x[1].wrap).map((x) => x[0]), short: SHORT };
      cnt("fit");
    } catch (e) { err("fit", e); }
  }
  V.fit = fit;
  V.fitMap = () => [...FIT.entries()].filter((x) => x[1].lv || x[1].wrap).map(([k, x]) => [k, x.wrap ? "wrap" : x.lv, x.wrap ? x.px : +pxOf(x, LV[x.lv]).toFixed(2)]);
  let fT = 0;
  function fitSoon(ms, why) { clearTimeout(fT); fT = setTimeout(() => { fT = 0; fit(why); }, ms); }
  V.fitSoon = fitSoon;
  V._onApply((why) => { fit("apply:" + why); fitSoon(400, "apply2"); });

  /* ═════ note（12/14 aiw の知らせ）：22.12 nav のお知らせ（#v112navNote「〜に切り替えました［元に戻す］」・9秒）の置き場所 ═════
     22.12 の置き場所（画面の下の真ん中・狭い幅は下から 16px）は、幅 390 のパソコンの画面で AI商社マンの入力欄・［送る］・下のタブに重なり、
     ［送る］を押すとお知らせを押したことになっていた（22.16.2 でも同じ）。中身・大きさ・9秒はそのまま、置き場所だけを次の順で選ぶ：
       A 22.12 の置き場所（どれにも重ならなければ今までどおり＝広い画面のふだんは変わらない）
       B そこから上へ：重なったものの上の端より 8px 上（入力欄・［送る］・［あとで知らせて］・下のタブ・相談の丸・スマホの入力とタブ・仕上げの札）
       C 画面の上：上から 8px（右上の知らせ・スマホの頭が出ていれば、その下）から下へ
     どこも重なるときは、重なりのいちばん小さい所。B は下の端、C は上の端を決める（中身が変わっても重なる側へ伸びない）。
     置き直すのは、お知らせが出た時（CSS の 1ms の animation の animationstart。動きを減らす設定の人は、商品の切り替えの 1秒・2.6秒後）・
     画面の切り替え（RDX.after）・幅の変更・お知らせが出ている間の画面の送り（出ている間だけ受け取る・1フレームに1回）・
     右上の知らせが出た時（transitionrun／end）・AI の待つ吹き出しが出た時（v92aiWaitOn の後）だけ。見張り・繰り返しのタイマーは作らない。 */
  const NAV_AV = ["#aisend", ".aistick", "#aiq", "#tabbar", "#askfab", ".v112spd-tail", ".v116aiw-card.on", ".v116aiw-lb", "#v110mob .v110p-foot", "#v110mob .v110p-tabs", "#v110mob .v110p-hd"];
  V.NOTE_AV = NAV_AV;
  const NG = 8;
  let npRaf = 0, npScr = false;
  const noteEl = () => { const n = D.getElementById("v112navNote"); return n && !n.hidden && n.classList.contains("on") && vis(n) ? n : null; };
  function npClear(n) {
    if (!n) return;
    if (n.style.top || n.style.bottom) { n.style.removeProperty("top"); n.style.removeProperty("bottom"); }
    if (n.hasAttribute("data-v117np")) n.removeAttribute("data-v117np");
  }
  function npRects(vw, vh) {
    const out = [];
    NAV_AV.forEach((sel) => {
      $$(sel).forEach((el) => {
        if (!vis(el) || el.closest("#v112navNote")) return;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return;
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) return;
        out.push({ s: sel, l: r.left, r: r.right, t: r.top, b: r.bottom });
      });
    });
    return out;
  }
  const npIx = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
  function npScroll(on1) {
    if (on1 === npScr) return;
    npScr = on1;
    if (on1) D.addEventListener("scroll", npOnScroll, { capture: true, passive: true });
    else D.removeEventListener("scroll", npOnScroll, { capture: true, passive: true });
  }
  function npOnScroll() { if (!npRaf) npRaf = W.requestAnimationFrame(() => { npRaf = 0; placeNote("scroll"); }); }
  function placeNote(why) {
    try {
      const n = D.getElementById("v112navNote");
      if (!n) { npScroll(false); return; }
      if (!on("note")) { npClear(n); npScroll(false); return; }
      if (!noteEl()) { npScroll(false); return; }
      npScroll(true);
      const vw = W.innerWidth, vh = W.innerHeight;
      const t0 = n.style.top, b0 = n.style.bottom, k0 = n.getAttribute("data-v117np");
      if (t0 || b0) { n.style.removeProperty("top"); n.style.removeProperty("bottom"); }
      const r0 = n.getBoundingClientRect();
      const h = r0.height, L = r0.left, R = r0.right;
      const av = npRects(vw, vh);
      const box = (t) => ({ l: L, r: R, t, b: t + h });
      const hits = (b) => av.filter((a) => npIx(a, b) > 0.5);
      const ok = (t) => t >= NG - 0.5 && t + h <= vh - NG + 0.5;
      const cand = [];
      // A：22.12 の置き場所
      cand.push({ k: "A", t: r0.top });
      // B：重なったものの上へずらしていく
      let t = r0.top;
      for (let i = 0; i < 10; i++) { const x = hits(box(t)); if (!x.length) break; t = Math.min(...x.map((a) => a.t)) - NG - h; if (t < NG) break; }
      cand.push({ k: "B", t });
      // C：画面の上から下へずらしていく
      t = NG;
      for (let i = 0; i < 10; i++) { const x = hits(box(t)); if (!x.length) break; t = Math.max(...x.map((a) => a.b)) + NG; if (t + h > vh - NG) break; }
      cand.push({ k: "C", t });
      cand.forEach((c) => { c.ok = ok(c.t); c.ov = av.reduce((s, a) => s + npIx(a, box(c.t)), 0); });
      let pick = cand.find((c) => c.ok && c.ov < 0.5);
      if (!pick) { const v = cand.filter((c) => c.ok); pick = (v.length ? v : [cand[0]]).reduce((m, c) => (c.ov < m.ov ? c : m)); cnt("npMin"); }
      const tt = Math.round(pick.t);
      if (pick.k === "A" || Math.abs(pick.t - r0.top) < 0.5) { if (k0) n.removeAttribute("data-v117np"); }
      else if (pick.k === "B") { n.style.top = "auto"; n.style.bottom = Math.max(0, Math.round(vh - (tt + h))) + "px"; }
      else { n.style.bottom = "auto"; n.style.top = Math.max(0, tt) + "px"; }
      const k = pick.k === "A" || Math.abs(pick.t - r0.top) < 0.5 ? "" : pick.k;
      if (k && n.getAttribute("data-v117np") !== k) n.setAttribute("data-v117np", k);
      if (k !== (k0 || "")) cnt("np" + (k || "A"));
      V.npLast = { why: why || "", k: k || "A", t: tt, h: Math.round(h), ov: Math.round(pick.ov), av: av.length };
    } catch (e) { err("note", e); }
  }
  V.placeNote = placeNote;
  const RM = W.matchMedia ? W.matchMedia("(prefers-reduced-motion: reduce)") : null;
  D.addEventListener("animationstart", (e) => { if (e.animationName === "v117nNoteIn") placeNote("show"); }, true);
  // 右上の知らせ（aiw）が出た・動き終わった
  const onCard = (e) => { const t = e.target; if (t && t.id === "v116aiw-card" && noteEl()) { if (!npRaf) npRaf = W.requestAnimationFrame(() => { npRaf = 0; placeNote("card"); }); } };
  D.addEventListener("transitionrun", onCard, true);
  D.addEventListener("transitionend", onCard, true);
  // 動きを減らす設定（animation が全部止まる）の人：お知らせは商品の切り替えの 0.9秒（見つからなければ 2.4秒）後に出る
  D.addEventListener("change", (e) => {
    const t = e.target;
    if (!RM || !RM.matches || !on("note") || !t || (t.id !== "psw" && t.id !== "rdjnyProd" && !(t.classList && t.classList.contains("v110p-psw")))) return;
    setTimeout(() => placeNote("rm1"), 1000); setTimeout(() => placeNote("rm2"), 2600);
  }, true);
  W.addEventListener("resize", () => { if (noteEl()) placeNote("resize"); });
  V._onApply(() => placeNote("apply"));
  function wrapWait() {
    try {
      if (typeof W.v92aiWaitOn !== "function" || W.v92aiWaitOn.__v117nav) return;
      const wo = W.v92aiWaitOn;
      const g = function () {
        const r = wo.apply(this, arguments);
        try { if (noteEl()) { W.requestAnimationFrame(() => placeNote("wait")); setTimeout(() => placeNote("wait2"), 760); } } catch (e) { err("wait", e); }
        try { const ctx = arguments[0]; if (KV && ctx && typeof ctx === "object" && !ctx.__v117kv) { ctx.__v117kv = 1; W.requestAnimationFrame(() => kvSee("wait")); setTimeout(() => kvSee("wait2"), 500); } } catch (e) { err("waitKv", e); }
        return r;
      };
      Object.keys(wo).forEach((k) => { try { g[k] = wo[k]; } catch (e) { /* 写せない印 */ } });
      g.__v117nav = 1;
      W.v92aiWaitOn = g;
    } catch (e) { err("wrapWait", e); }
  }

  /* ═════ stick（12/14 まとめ役）：土台の送り先（scrollIntoView の block:end）を、下に固定されたタブの上にする ═════
     幅 390 のパソコンの画面で、入力欄に文字を打つ（focus）と土台の v16fSee が入力欄（.aistick）を画面の下の端へ送り、［送る］の下半分が
     下のタブ（#tabbar・高さ 63px・z 40）の裏に入っていた（入力欄の sticky は、入れ物の上の端より上へは動けないので、AI の入れ物が画面の下の方に
     あるときは止まらない）。送った後・答えが届いた後の #chat の送り（block:end）も同じく下のタブを数えていなかった。
     直し：<html> の scroll-padding-bottom＝「下のタブの高さ＋8px」（AI商社マンの画面では、入力欄と横に重なる固定のボタン＝相談の丸なども数える）。
     下のタブも重なるボタンも無い幅（1200・1440 のふだん）とスマホ専用の画面は 0＝今までどおり。測るのは画面の切り替え（RDX.after）・幅の変更・
     下のタブを作り直した時（ux17Tabs の後）・切り替えの時だけ。 */
  let SB = "";
  function sbSet(why) {
    try {
      let v = 0;
      if (on("stick") && !H.classList.contains("v110sp")) {
        const vw = W.innerWidth, vh = W.innerHeight;
        // 入力欄の横の範囲（AI商社マンの画面）
        let L = -1, R = -1;
        ["aiq", "aisend"].forEach((id) => { const e = D.getElementById(id); if (!vis(e)) return; const r = e.getBoundingClientRect(); if (r.width < 1) return; L = L < 0 ? r.left : Math.min(L, r.left); R = Math.max(R, r.right); });
        const one = (el, all) => {
          if (!vis(el)) return;
          const cs = getComputedStyle(el);
          if (cs.position !== "fixed" || cs.visibility === "hidden" || +cs.opacity === 0) return;
          const r = el.getBoundingClientRect();
          if (r.height < 1 || r.bottom < vh - 24 || r.top < vh * 0.6) return; // 画面の下に付いているものだけ
          if (!all && (L < 0 || r.right <= L || r.left >= R)) return; // 入力欄と横に重なるものだけ
          v = Math.max(v, Math.ceil(vh - r.top));
        };
        one(D.getElementById("tabbar"), true);
        one(D.getElementById("askfab"), false);
        if (v > vh * 0.4) v = 0; // 念のため（大きすぎる値は書かない）
        if (v) v += 8;
        void vw;
      }
      const sv = v ? v + "px" : "";
      if (sv !== SB) { SB = sv; if (sv) H.style.setProperty("--v117n-sb", sv); else H.style.removeProperty("--v117n-sb"); cnt("sb"); }
      V.sbLast = { why: why || "", v };
    } catch (e) { err("sb", e); }
  }
  V.sbSet = sbSet;
  V._onApply(() => sbSet("apply"));
  W.addEventListener("resize", () => sbSet("resize"));
  function wrapTabs() {
    try {
      if (typeof W.ux17Tabs !== "function" || W.ux17Tabs.__v117nav) return;
      const t0 = W.ux17Tabs;
      const g = function () { const r = t0.apply(this, arguments); try { sbSet("tabs"); } catch (e) { err("tabs", e); } return r; };
      Object.keys(t0).forEach((k) => { try { g[k] = t0[k]; } catch (e) { /* 写せない印 */ } });
      g.__v117nav = 1;
      W.ux17Tabs = g;
    } catch (e) { err("wrapTabs", e); }
  }

  /* ═════ stick の2（12/14 まとめ役・1200・1440 など・スマホ幅の .aimob とスマホ専用の画面は土台が送るので除く）：
     1回目に送った時と答えが届いた時に、#chat が入力欄の上で伸びて、入力欄と［送る］が画面の下へ押し出され、見えなくなっていた（22.16.2 から）。
     直し：送った時に入力欄と［送る］が全部見えていて、その後に自分で画面を動かしていない（ホイール・指・ページのキー）ときだけ、
     送った 0.35・0.9・1.5秒後、待つ間の吹き出しが出た時（1回だけ）、答えが届いた時（0・0.45・1.2秒後）に、見えていなければ足りない分だけ送る（scrollBy・なめらか）。
     見張り・繰り返しのタイマーは作らない（手で動かしたかを知る受け取りは、送ってから答えが届くまでの間だけ）。 ═════ */
  let KV = null;
  const kvAimob = () => { const s = D.getElementById("aisend"); const c = s && s.closest(".c"); return !!(c && c.classList.contains("aimob")); };
  function compVis() {
    const a = D.getElementById("aiq"), b = D.getElementById("aisend");
    if (!vis(a) || !vis(b)) return false;
    const lim = W.innerHeight - (parseFloat(SB) || 0);
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return Math.min(ra.top, rb.top) >= -0.5 && Math.max(ra.bottom, rb.bottom) <= lim + 0.5;
  }
  V.compVis = compVis;
  const kvUser = () => { if (KV) KV.user = true; };
  const kvKey = (e) => { const t = e.target; if (/^(PageUp|PageDown|Home|End|ArrowUp|ArrowDown|Space| )$/.test(e.key) && !(t && /^(TEXTAREA|INPUT|SELECT)$/.test(t.tagName)) && !(t && t.isContentEditable)) kvUser(); };
  function kvOff() {
    if (!KV) return;
    KV = null;
    D.removeEventListener("wheel", kvUser, { capture: true, passive: true });
    D.removeEventListener("touchmove", kvUser, { capture: true, passive: true });
    D.removeEventListener("keydown", kvKey, true);
  }
  function kvSee(why) {
    try {
      if (!KV || KV.user || !on("stick") || Date.now() - KV.t > 600000) return;
      if (kvAimob() || H.classList.contains("v110sp") || compVis()) return;
      const a = D.getElementById("aiq"), b = D.getElementById("aisend");
      if (!vis(a) || !vis(b)) return;
      // 入力欄と［送る］の両方（［送る］が入れ物から少しはみ出ていても）が、下の端（下のタブ・固定のボタンの上）より 8px 上に入るだけ送る
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const lim = W.innerHeight - (parseFloat(SB) || 0) - 8;
      const top = Math.min(ra.top, rb.top), bot = Math.max(ra.bottom, rb.bottom);
      let dy = 0;
      if (bot > lim) dy = bot - lim;
      if (top - dy < 8) dy = top - 8; // 上の端が切れない方を先に
      if (Math.abs(dy) < 1) return;
      W.scrollBy({ top: Math.round(dy), behavior: "smooth" });
      cnt("kv"); V.kvLast = { why: why || "", dy: Math.round(dy), at: Date.now() };
    } catch (e) { err("kv", e); }
  }
  function kvArm(why) {
    try {
      if (!on("stick") || H.classList.contains("v110sp") || kvAimob()) return;
      const was = compVis();
      kvOff();
      if (!was) return;
      KV = { t: Date.now(), user: false, why };
      D.addEventListener("wheel", kvUser, { capture: true, passive: true });
      D.addEventListener("touchmove", kvUser, { capture: true, passive: true });
      D.addEventListener("keydown", kvKey, true);
      setTimeout(() => kvSee("sent1"), 350); setTimeout(() => kvSee("sent2"), 900); setTimeout(() => kvSee("sent3"), 1500);
    } catch (e) { err("kvArm", e); }
  }
  D.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#aisend")) kvArm("click"); }, true);
  D.addEventListener("keydown", (e) => { const t = e.target; if (e.key === "Enter" && !e.shiftKey && !e.isComposing && t && t.id === "aiq" && String(t.value || "").trim()) kvArm("enter"); }, true);
  function wrapOff() {
    try {
      if (typeof W.v92aiWaitOff !== "function" || W.v92aiWaitOff.__v117nav) return;
      const wo = W.v92aiWaitOff;
      const g = function () {
        const r = wo.apply(this, arguments);
        try { if (KV) { setTimeout(() => kvSee("ans0"), 0); setTimeout(() => kvSee("ans1"), 450); setTimeout(() => { kvSee("ans2"); kvOff(); }, 1200); } } catch (e) { err("waitOff", e); }
        return r;
      };
      Object.keys(wo).forEach((k) => { try { g[k] = wo[k]; } catch (e) { /* 写せない印 */ } });
      g.__v117nav = 1;
      W.v92aiWaitOff = g;
    } catch (e) { err("wrapOff", e); }
  }

  /* ═════ いつ測るか ═════ */
  function install() {
    const R = RD();
    if (!R) return false;
    wrapWait();
    wrapOff();
    wrapTabs();
    sbSet("install");
    if (typeof R.after === "function" && !R.after.__v117nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { fit("after"); } catch (e) { err("after", e); } try { sbSet("after"); if (noteEl()) { placeNote("after"); setTimeout(() => placeNote("after2"), 350); } } catch (e) { err("afterNote", e); } return r; };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v117nav = 1;
      R.after = f;
    }
    if (typeof W.ux32DensSet === "function" && !W.ux32DensSet.__v117nav) {
      const d0 = W.ux32DensSet;
      const g = function () { const r = d0.apply(this, arguments); fitSoon(60, "dens"); return r; };
      Object.keys(d0).forEach((k) => { try { g[k] = d0[k]; } catch (e) { /* 無視 */ } });
      g.__v117nav = 1;
      try { W.ux32DensSet = g; } catch (e) { /* 無視 */ }
    }
    fit("install");
    return true;
  }
  V.install = install;
  // 押したとき（メニューの開け閉め・すべての機能・文字の大きさのボタン）は、描き直しの後に測り直す
  D.addEventListener("click", () => { if (fitOn() || H.classList.contains("v117nf")) fitSoon(150, "click"); }, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "lang" || t.id === "lang2")) setTimeout(() => { V.apply("langsel"); }, 400); }, false);
  W.addEventListener("resize", () => fitSoon(250, "resize"));
  try {
    if (D.fonts) {
      D.fonts.addEventListener("loadingdone", () => { FONTN++; fitSoon(60, "font"); });
      if (D.fonts.ready) D.fonts.ready.then(() => fitSoon(0, "fontready")).catch(() => { /* 無視 */ });
    }
  } catch (e) { err("fonts", e); }
  if (!install()) W.addEventListener("load", install, { once: true });
  W.addEventListener("load", () => { setTimeout(() => { install(); fit("load"); }, 1900); }, { once: true });
})();
