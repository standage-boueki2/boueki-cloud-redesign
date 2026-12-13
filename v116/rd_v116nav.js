/* 22.16 nav（2026-12-12）：移動と並び（画面）。数えと決まりは logic_v2216nav.js（window.V116NAV）
   f       左のメニュー：項目ごとに、その人の画面の字で「1行のままの長さ」と「入る幅」を測り（#rdside に v116n-meas を一瞬だけ）、
           はみ出す項目だけ、字間 → 字の大きさを少しずつ詰める段を <style id="v116navFit"> に書く（項目の data-rdk ごと）。
           メニューは描き直し（innerHTML）が多いが、決まりは項目の鍵で書くので、描き直しても効いたまま。
           いちばん下の段（13.5px の 0.87 倍＋絵と字の間・右の余白を少し詰める）でも入らない項目は段を付けない＝今までどおり折り返す（字を切らない・「…」にしない）。
           測りは小数まで・付けたあと3回まで確かめて足りなければ1段上げる（同じ字・同じ大きさのあいだは下げない）。
           日本語の画面だけ（ほかの言葉は今の「折り返してよい」決まりのまま）。
   R-N8    商品一覧（dash:prod）：22.13 の「ほかの会社の商品（n）」のカードを、いまの商品に近い順（同じ業種 → 近い業種）に CSS の order で。
           並べ替え（22.09 prd）を選んだとき・探す文字があるときは、その並びのまま（近い順にしない）。見出しに「・業種の近い順」。
           一覧の下の「ほかの会社・見本の商品」（22.12 nav）の会社の並びも同じ近さで（いまの会社は先頭のまま）。
   U       ホームの「期限切れ・止まっていること」の「全部 n件をタスクの画面で」から来たとき、タスクの画面の上に同じ n件・同じ中身の箱（閉じられる）。
   描き直しは、画面の切り替えと押したとき（RDX.after の後に1回）・字の読み込み・幅の変更だけ。見張り・繰り返しのタイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V116NAV;
  if (!V || !V.__v116nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, M = V.M, F = V.F, on = V.on;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const RD = () => W.RDX || null;
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const ten = () => { try { const R = RD(); return (R && R.G ? R.G("TEN") : null) || null; } catch (e) { return null; } };
  const ses = () => { try { const R = RD(); return R && R.G ? R.G("SES") : null; } catch (e) { return null; } };
  const shipper = () => { const S = ses(); return !!S && S.t !== "admin" && !(RD() && RD().isFwd && RD().isFwd()); };
  const curKey = () => { try { const R = RD(); return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  const tog = (el, c, v) => { if (el && el.classList.contains(c) !== !!v) el.classList.toggle(c, !!v); };
  const vis = (el) => !!el && el.getClientRects().length > 0;
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cssq = (s) => '"' + String(s).replace(/["\\]/g, "\\$&") + '"';

  /* ═════ f：左のメニューを1行に ═════ */
  // 段：1＝字間だけ・2〜5＝字の大きさも（その項目のふだんの字の大きさに対する倍率・px で書く）・6〜7＝さらに絵と字の間と右の余白を少し詰める
  const LV = [null, { fs: 1, ls: -0.02 }, { fs: 0.96, ls: -0.02 }, { fs: 0.93, ls: -0.02 }, { fs: 0.9, ls: -0.03 }, { fs: 0.87, ls: -0.03 },
    { fs: 0.87, ls: -0.03, gap: 6, pr: 6 }, { fs: 0.87, ls: -0.04, gap: 4, pr: 3 }];
  V.LV = LV;
  const FIT = new Map(); // 項目の鍵 → { lv：段, px：ふだんの字の大きさ, t：字, tw：ふだんの字の長さ }
  const GIVE = new Map(); // いちばん下の段でも入らなかった項目（鍵 → 字|大きさ|長さ）。同じあいだは段を付けない（付けたり外したりしない）
  let fitEl = null, fitTxt = null, FSIG = "", HSHORT = ""; // HSHORT：「いま：〇〇」を〇〇だけにした字（全文）
  const fitOn = () => on("fit") && V.lang() === 0;
  function keyOf(a) {
    if (a.classList.contains("rd-here")) return ".rd-here"; // すべての機能を閉じているときの「いま：〇〇」
    const k = a.getAttribute("data-rdk"), act = a.getAttribute("data-rdact");
    const at = k != null && k !== "" ? `[data-rdk=${cssq(k)}]` : act ? `[data-rdact=${cssq(act)}]` : "";
    if (!at) return "";
    return ".rd-ni" + (a.classList.contains("rd-main") ? ".rd-main" : ":not(.rd-main)") + at;
  }
  // 字の長さ（小数まで）と、字に使える幅（項目の幅 − 余白 − 絵・数の札 − 間）。どちらも その要素の CSS の px（メニューの zoom に左右されない）
  function geo(a, sp) {
    const w0 = a.offsetWidth; if (!w0) return null;
    const sc = a.getBoundingClientRect().width / w0 || 1;
    const ca = getComputedStyle(a);
    const px = (v) => parseFloat(v) || 0;
    let used = px(ca.paddingLeft) + px(ca.paddingRight) + px(ca.borderLeftWidth) + px(ca.borderRightWidth);
    let nk = 0;
    for (const c of a.children) {
      const cc = getComputedStyle(c);
      if (cc.display === "none" || cc.position === "absolute" || cc.position === "fixed") continue;
      nk++;
      if (c !== sp) used += c.getBoundingClientRect().width / sc;
    }
    const gaps = Math.max(0, nk - 1), gap0 = px(ca.columnGap);
    const cs = getComputedStyle(sp);
    const rg = D.createRange(); rg.selectNodeContents(sp);
    return { tw: rg.getBoundingClientRect().width / sc, avail: w0 - used - gap0 * gaps - px(cs.paddingLeft) - px(cs.paddingRight), gaps, gap0, pr0: px(ca.paddingRight), fpx: px(cs.fontSize) || 14, ls0: px(cs.letterSpacing) };
  }
  // 「いま：〇〇」がいちばん下の段でも入らないときだけ、「いま：」を隠す（ピンの絵が「いま」の印。全文は title・data-kfull に残す）
  function hereShort(a, v) {
    if (!a) return;
    const sp = a.querySelector(":scope > span"); if (!sp) return;
    if (v && !sp.querySelector(".v116n-ima")) {
      const t = sp.textContent || "", m = /^(いま：)([\s\S]+)$/.exec(t);
      if (!m) return;
      const s1 = D.createElement("span"); s1.className = "v116n-ima"; s1.textContent = m[1];
      sp.textContent = ""; sp.appendChild(s1); sp.appendChild(D.createTextNode(m[2]));
      a.setAttribute("title", t); a.setAttribute("data-kfull", t);
    }
    tog(a, "v116n-short", !!v);
  }
  function writeFit() {
    const out = [];
    // 測るとき（#rdside.v116n-meas）は効かない＝ふだんの字のまま測れる
    FIT.forEach((x, key) => {
      const L = LV[x.lv]; if (!L) return;
      out.push(`html.rd.v116nf #rdside:not(.v116n-meas) ${key} > span{white-space:nowrap;overflow:hidden;text-overflow:clip;${L.fs !== 1 ? "font-size:" + (x.px * L.fs).toFixed(2) + "px;" : ""}letter-spacing:${L.ls}em}`);
      if (L.gap != null) out.push(`html.rd.v116nf #rdside:not(.v116n-meas) ${key}{gap:${L.gap}px;padding-right:${L.pr}px}`);
    });
    const t = out.join("\n");
    if (t === fitTxt && fitEl && fitEl.isConnected) return;
    if (!fitEl || !fitEl.isConnected) {
      fitEl = D.getElementById("v116navFit");
      if (!fitEl) { fitEl = D.createElement("style"); fitEl.id = "v116navFit"; fitEl.setAttribute("data-v116nav", "fit"); }
      (D.head || H).appendChild(fitEl);
    }
    fitEl.textContent = t; fitTxt = t;
    cnt("fitWrite");
  }
  const sameAs = (o, x) => !!o && o.px === x.px && o.t === x.t && Math.abs(o.tw - x.tw) < 0.6;
  function fit(why, again) {
    try {
      const ok = fitOn();
      tog(H, "v116nf", ok);
      const rs = D.getElementById("rdside");
      if (!ok) { if (FIT.size || fitTxt) { FIT.clear(); GIVE.clear(); writeFit(); } HSHORT = ""; if (rs) $$(".rd-here.v116n-short", rs).forEach((a) => hereShort(a, false)); return; }
      if (!rs || !vis(rs)) return;
      const items = $$(".rd-ni, .rd-here", rs).filter(vis);
      if (!items.length) return;
      // 文字の大きさ（ゆったり／標準／コンパクト）・言葉・メニューの幅が変わったら、前の段は全部捨てる（字体が変わったときは項目ごとに字の長さで分かる）
      const sig = [(D.body && D.body.className.match(/dens-\w+/g)) || "", V.lang(), Math.round(rs.getBoundingClientRect().width), W.devicePixelRatio || 1].join("|");
      if (sig !== FSIG) { FSIG = sig; FIT.clear(); GIVE.clear(); HSHORT = ""; }
      const here = items.find((a) => a.classList.contains("rd-here"));
      if (here) { const full = here.getAttribute("data-kfull") || (here.querySelector(":scope > span") || {}).textContent || ""; hereShort(here, !!HSHORT && HSHORT === full); }
      rs.classList.add("v116n-meas");
      let R = [];
      try {
        R = items.map((a) => {
          const sp = a.querySelector(":scope > span"); if (!sp) return null;
          const key = keyOf(a); if (!key) return null;
          const m = geo(a, sp); if (!m) return null;
          m.key = key; m.a = a; m.t = norm(sp.textContent); m.n = m.t.length;
          return m;
        }).filter(Boolean);
      } finally { rs.classList.remove("v116n-meas"); }
      const need = new Map();
      R.forEach((r) => {
        let lv = 0;
        if (r.tw > r.avail - 1) { // 1px の余裕（字の幅は小数・折れる直前で止めない）
          lv = -1;
          const g = r.tw - r.n * r.ls0; // 字の幅（字間を除く）は字の大きさに比例
          for (let i = 1; i < LV.length; i++) {
            const L = LV[i];
            const room = r.avail + (L.gap != null ? Math.max(0, r.gap0 - L.gap) * r.gaps + Math.max(0, r.pr0 - L.pr) : 0);
            const est = L.fs * (g + r.n * L.ls * r.fpx);
            if (est <= room - 1.5) { lv = i; break; }
          }
        }
        const p = need.get(r.key);
        const v = p == null ? lv : p.lv === -1 || lv === -1 ? -1 : Math.max(p.lv, lv);
        need.set(r.key, { lv: v, px: r.fpx, t: r.t, tw: r.tw, a: r.a });
      });
      // 「いま：〇〇」が入らない → 「いま：」を隠してもう一度（1回だけ）
      const nh = need.get(".rd-here");
      if (nh && nh.lv === -1 && here && !again && !here.classList.contains("v116n-short")) {
        HSHORT = here.getAttribute("data-kfull") || nh.t;
        hereShort(here, true);
        return fit(why, true);
      }
      let ch = false;
      need.forEach((x, key) => {
        const o = FIT.get(key);
        let v = x.lv > 0 ? x.lv : 0;
        // 確かめで上げた段は、同じ字・同じ長さのあいだは下げない（見積もりと実際の差で行ったり来たりしない）
        if (sameAs(o, x) && x.lv !== 0) v = Math.max(v, o.lv);
        if (v && GIVE.get(key) === x.t + "|" + x.px + "|" + Math.round(x.tw)) v = 0;
        if ((o ? o.lv : 0) !== v || (o && v && !sameAs(o, x))) { if (v) FIT.set(key, { lv: v, px: x.px, t: x.t, tw: x.tw }); else FIT.delete(key); ch = true; }
      });
      if (ch || fitTxt == null) writeFit();
      // 確かめ（その場で4回まで）：段を付けた項目がまだ入りきらないなら1段上げる。いちばん下の段でも入らないなら段を外す（折り返し＝字を切らない）
      for (let k = 0; k < 4 && FIT.size; k++) {
        let up = false;
        need.forEach((x, key) => {
          const o = FIT.get(key); if (!o || !x.a.isConnected) return;
          const sp = x.a.querySelector(":scope > span"); if (!sp) return;
          const m = geo(x.a, sp); if (!m) return;
          if (m.tw > m.avail - 0.5) { if (LV[o.lv + 1]) FIT.set(key, { lv: o.lv + 1, px: o.px, t: o.t, tw: o.tw }); else { FIT.delete(key); GIVE.set(key, o.t + "|" + o.px + "|" + Math.round(o.tw)); } up = true; }
        });
        if (!up) break;
        writeFit(); cnt("fitBump");
      }
      V.fitLast = { why: why || "", n: R.length, over: R.filter((r) => r.tw > r.avail - 1).map((r) => r.t + " " + r.tw.toFixed(1) + ">" + r.avail.toFixed(1)), wrap: [...need].filter((x) => x[1].lv === -1).map((x) => x[0]), short: HSHORT };
      cnt("fit");
    } catch (e) { err("fit", e); }
  }
  V.fit = fit;
  V.fitMap = () => [...FIT.entries()].map(([k, x]) => [k, x.lv, x.px]);
  let fT = 0;
  function fitSoon(ms, why) { clearTimeout(fT); fT = setTimeout(() => { fT = 0; fit(why); }, ms); }
  V.fitSoon = fitSoon;

  /* ═════ R-N8：「ほかの会社の商品」を近い順に ═════ */
  const soV = () => { const s = $("#well .v109p-so"); return s ? String(s.value || "") : ""; };
  const qV = () => { const q = $("#well .v109p-qi"); return q ? String(q.value || "").trim() : ""; };
  const nearOn = () => on("near") && shipper() && curKey() === "dash:prod" && !soV() && !qV();
  // 22.13 の見出し「ほかの会社の商品（n）」に「・業種の近い順」（並べ替え・探すときは付けない）
  function wrapT() {
    const N = W.V113NAV;
    if (!N || !N.T || typeof N.T.others !== "function" || N.T.others.__v116nav) return;
    const o = N.T.others;
    const f = function (n) { const s = o.apply(this, arguments); try { if (nearOn() && +n > 1) return s + M("・", " · ", "・", " · ") + V.nearTxt(); } catch (e) { err("T", e); } return s; };
    f.__v116nav = 1;
    N.T.others = f;
  }
  const clrO = (c) => { Array.from(c.classList).forEach((k) => { if (/^v116n-o/.test(k)) c.classList.remove(k); }); };
  function nearOrder() {
    try {
      const w = D.getElementById("well");
      const grid = w && curKey() === "dash:prod" ? $(":scope > .k-pl[data-kpl] .k-plgrid", w) : null;
      const act = !!grid && nearOn() && grid.classList.contains("v113n-split");
      tog(H, "v116nn", act);
      if (!grid) { V.nearLast = null; return; }
      const cards = $$(":scope > .k-pc", grid);
      if (!act) { cards.forEach(clrO); V.nearLast = null; return; }
      const T = tens(), t0 = ten();
      const L = [];
      cards.forEach((c, o) => {
        if (!c.classList.contains("v113n-oth")) { clrO(c); return; }
        const a = c.getAttribute("data-v109pi");
        const i = a == null ? (T.length ? o : -1) : +a;
        const t = i >= 0 ? T[i] : null;
        if (t) L.push({ c, t }); else clrO(c);
      });
      const S = V.near(t0, L);
      S.forEach((x, n) => {
        const want = n < 30 ? "v116n-o" + n : "v116n-oz";
        if (!x.c.classList.contains(want)) { clrO(x.c); x.c.classList.add(want); }
      });
      V.nearLast = S.map((x) => ({ item: String(x.t.item || ""), co: String(x.t.co || ""), rank: x.rank }));
      // 見出しの文字（22.13 の split が先に書いたもの）を、近い順の言い方にそろえる
      const h2 = $(":scope > .v113n-go", grid);
      const N = W.V113NAV;
      if (h2 && N && N.T && typeof N.T.others === "function") { const s = N.T.others(S.filter((x) => !x.c.hidden).length); if (h2.textContent !== s) h2.textContent = s; }
      cnt("near");
    } catch (e) { err("near", e); }
  }
  V.nearOrder = nearOrder;
  // 「ほかの会社・見本の商品」（22.12 nav の #v112navAll）の会社の並び
  function moreOrder() {
    try {
      const sec = D.getElementById("v112navAll");
      const cols = sec && $(":scope > .v112n-cols", sec);
      if (!cols) return;
      const gs = $$(":scope > .v112n-g", cols);
      gs.forEach((g, i) => { if (g.__v116o == null) g.__v116o = i; });
      let want;
      if (!(on("more") && shipper())) want = gs.slice().sort((a, b) => a.__v116o - b.__v116o);
      else {
        const N = W.V112NAV;
        const all = N && typeof N.all === "function" ? N.all() : [];
        const T = tens(), t0 = ten();
        const C = V.typeOf(t0);
        const co0 = String((t0 && t0.co) || "");
        const best = new Map();
        all.forEach((e) => {
          if (!e) return;
          const m = /^t:(\d+)$/.exec(String(e.v || ""));
          const t = m && T[+m[1]] ? T[+m[1]] : { item: e.item, cat: e.cat, hs: e.hs, co: e.co };
          const r = String(e.co || "") === co0 ? -1 : V.rank(C, V.typeOf(t));
          const k = String(e.co || "");
          if (!best.has(k) || r < best.get(k)) best.set(k, r);
        });
        const rk = (g) => { const k = g.getAttribute("aria-label") || ""; return best.has(k) ? best.get(k) : 99; };
        want = gs.slice().sort((a, b) => rk(a) - rk(b) || a.__v116o - b.__v116o);
        V.moreLast = want.map((g) => [g.getAttribute("aria-label") || "", rk(g)]);
      }
      if (want.some((g, i) => gs[i] !== g)) { want.forEach((g) => cols.appendChild(g)); cnt("more"); }
    } catch (e) { err("more", e); }
  }
  V.moreOrder = moreOrder;
  function hookProd() {
    const R = RD(); if (!R || !R.page) return false;
    const p0 = R.page["dash:prod"];
    if (!p0) return false;
    if (p0.__v116nav) return true;
    const f = function () { const r = p0.apply(this, arguments); try { nearOrder(); } catch (e) { err("prod", e); } return r; };
    Object.keys(p0).forEach((k) => { try { f[k] = p0[k]; } catch (e) { /* 無視 */ } });
    f.__v116nav = 1;
    R.page["dash:prod"] = f;
    return true;
  }
  // 探す・並べる・条件を消す（22.09 prd・22.13 nav の後に続けて）
  D.addEventListener("input", (e) => { if (e.target && e.target.closest && e.target.closest(".v109p-qi")) nearOrder(); });
  D.addEventListener("change", (e) => { if (e.target && e.target.closest && e.target.closest(".v109p-so")) nearOrder(); });

  /* ═════ U：ホームの「期限切れ・止まっていること」から来たとき、タスクの画面に同じ件数・中身 ═════ */
  let ARR = 0, LATE = [];
  function paintLate() {
    try {
      const w = D.getElementById("well");
      const old = $$('[data-v116nav="late"]');
      const k = curKey();
      if (k !== "task") ARR = 0;
      const Dh = W.V113DASH;
      const want = !!w && !!ARR && on("late") && k === "task" && !!Dh && typeof Dh.late === "function" && Dh.sw !== false;
      let R = null;
      if (want) { try { R = Dh.late(); } catch (e) { err("late", e); } }
      if (!R || !R.L || !R.L.length) { old.forEach((x) => x.remove()); LATE = []; return; }
      LATE = R.L;
      let el = old.find((x) => x.parentElement === w) || null;
      old.forEach((x) => { if (x !== el) x.remove(); });
      const what = (x) => (x.k === "over" ? F(M("{n}日過ぎ", "{n} days late", "已过 {n} 天", "{n} días tarde"), { n: x.days })
        : x.k === "stall" ? F(M("始める日から{n}日・未着手", "{n} days past start · not started", "开始日已过 {n} 天・未开始", "{n} días sin empezar"), { n: x.days })
          : F(M("{n}日 動きなし", "No activity {n} days", "{n} 天无进展", "{n} días sin actividad"), { n: x.days }));
      const who = (x) => (x.k === "case" ? (x.cty ? x.cty + "・" : "") + M("案件", "Case", "案件", "Caso") : x.side === "stg" ? "STANDAGE" + (x.who ? "（" + x.who + "）" : "") : M("あなた", "You", "您", "Usted"));
      const rows = R.L.map((x, i) => `<li><button type="button" class="v113d-lr ${esc(x.k)}" data-v116n="late" data-i="${i}"><span class="v113d-lt">${esc(x.t)}</span><span class="v113d-ls"><span class="v113d-ld ${esc(x.k)}">${esc(what(x))}</span> ・ ${esc(who(x))}</span><span class="v113d-arr" aria-hidden="true">→</span></button></li>`).join("");
      const ttl = M("期限切れ・止まっていること", "Overdue and stalled", "已逾期・停滞的事项", "Vencido y detenido");
      const html = `<div class="v113d-lh"><b>${esc(ttl)}</b><span class="v113d-ln">${esc(F(M("{n}件", "{n}", "{n} 件", "{n}"), { n: R.L.length }))}</span><span class="v116n-lsub">${esc(M("ホームと同じ", "Same as Home", "与首页相同", "Igual que en Inicio"))}</span><button type="button" class="v116n-x" data-v116n="x">${esc(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div><ul class="v113d-ll">${rows}</ul>`;
      if (!el) {
        el = D.createElement("section");
        el.className = "v113d-late v116n-late";
        el.setAttribute("data-v116nav", "late"); el.setAttribute("data-noi18n", "1"); el.setAttribute("data-noterm", "1"); el.setAttribute("data-zskeep", "1");
        cnt("late");
      }
      el.setAttribute("aria-label", ttl);
      const sig = html;
      if (el.__sig !== sig) { el.innerHTML = html; el.__sig = sig; }
      if (el.parentElement !== w) {
        let a = $(":scope > .rd-hero", w) || $(":scope > [data-rdhero]", w);
        while (a && a.nextElementSibling && a.nextElementSibling !== el && a.nextElementSibling.matches(".z6-one, .v107o-one")) a = a.nextElementSibling;
        if (a) a.after(el); else w.prepend(el);
      }
    } catch (e) { err("paintLate", e); }
  }
  V.paintLate = paintLate;
  V.lateList = () => LATE.slice();
  function flashTask(t) {
    const P = W.V109PRO2;
    if (P && typeof P.flash === "function") { try { P.flash(t); return; } catch (e) { err("flash", e); } }
    const n = norm(t);
    const tr = $$("#well tr").find((x) => !x.closest('[data-v116nav]') && norm(x.textContent).indexOf(n) >= 0);
    if (tr) { try { tr.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } tr.classList.add("k-jnyhit"); setTimeout(() => tr.classList.remove("k-jnyhit"), 2600); }
  }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('[data-v113d="lateall"]') && on("late")) { ARR = Date.now(); cnt("lateFrom"); }
  }, true);
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v116n]") : null;
    if (!b) return;
    const a = b.getAttribute("data-v116n");
    try {
      if (a === "x") { ARR = 0; paintLate(); cnt("lateClose"); }
      else if (a === "late") {
        const x = LATE[+b.getAttribute("data-i")]; if (!x) return;
        if (x.kind === "case" && x.key) { const R = RD(); if (R && typeof R.openCase === "function") R.openCase(x.key); }
        else flashTask(x.find || x.t);
        cnt("lateGo");
      }
    } catch (x) { err("click " + a, x); }
  });

  /* ═════ いつ描くか ═════ */
  function after() {
    try { wrapT(); } catch (e) { err("wrapT", e); }
    try { hookProd(); } catch (e) { err("hook", e); }
    try { nearOrder(); } catch (e) { err("near0", e); }
    try { moreOrder(); } catch (e) { err("more0", e); }
    try { paintLate(); } catch (e) { err("late0", e); }
    fit("after");
    fitSoon(450, "after2");
  }
  V.after = after;
  V.apply = after;
  function install() {
    const R = RD();
    if (!R) return false;
    if (typeof R.after === "function" && !R.after.__v116nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 無視 */ } });
      f.__v116nav = 1;
      R.after = f;
    }
    hookProd();
    wrapT();
    if (typeof W.ux32DensSet === "function" && !W.ux32DensSet.__v116nav) {
      const d0 = W.ux32DensSet;
      const g = function () { const r = d0.apply(this, arguments); fitSoon(60, "dens"); return r; };
      Object.keys(d0).forEach((k) => { try { g[k] = d0[k]; } catch (e) { /* 無視 */ } });
      g.__v116nav = 1;
      try { W.ux32DensSet = g; } catch (e) { /* 無視 */ }
    }
    after();
    return true;
  }
  // 押したとき（メニューの開け閉め・すべての機能・文字の大きさのボタン）は、描き直しの後に測り直す
  D.addEventListener("click", () => { if (fitOn()) fitSoon(150, "click"); }, true);
  D.addEventListener("change", (e) => { const t = e.target; if (t && t.id === "lang") { setTimeout(() => { nearOrder(); fit("lang"); }, 400); } }, false);
  W.addEventListener("resize", () => fitSoon(250, "resize"));
  try {
    if (D.fonts) {
      D.fonts.addEventListener("loadingdone", () => fitSoon(60, "font"));
      if (D.fonts.ready) D.fonts.ready.then(() => fitSoon(0, "fontready")).catch(() => { /* 無視 */ });
    }
  } catch (e) { err("fonts", e); }
  if (!install()) W.addEventListener("load", install, { once: true });
  W.addEventListener("load", () => { setTimeout(() => { install(); fit("load"); }, 1900); }, { once: true });
})();
