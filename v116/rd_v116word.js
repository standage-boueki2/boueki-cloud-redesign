/* 22.16 word（2026-12-12）：第25回 UAT P0「専門用語の説明不足」＝文中の用語を押すと短い説明が出る形を、荷主・物流会社の全部の画面で1つにそろえる。
   ① 1つの形：用語の印（オレンジの点線＋「?」＝22.07 rd の .k-term・zt の .k7-term・今のアプリの .tm／.v54term と同じ見た目）を押す → 1〜2行の説明の窓（#w16-tp）。
      窓は「語（短い名前）・1行の意味・［用語集で見る］［AIに聞く］［× 閉じる］」。押せる所は 44px 以上。窓の外を押す・Esc・もう一度押す でも閉じる。
      今までの3つの窓（rd の #k-tp・zt の #k7-tp・22.12 の #w12-tp）は、この窓1つにまとめる（印を押した時・指を置いた時に、この層が先に受け取る）。
   ② 二重にしない：22.12 word の「最初の1回だけ短い日本語（本船渡し）」と 22.13 word の「数字の横に1行の意味」は、画面の文の中に出さない（窓の中身に入れる）。
      22.12 の添え字を作らない（V112WORD.opt.gloss = false）＝22.13 の見直しも動かない（22.12 の見直しの後に動く作りのため）＝描き直しの仕事が減る。
   ③ 印の無かった所にも印：22.12・22.13 の辞書の語（V112WORD_G・V113WORD_M・この層の V116WORD_X）が、印も括弧の日本語も無いまま出ている所に、
      同じ見た目の印（abbr.k-term.w16-t）を付ける。押せる行・押せる札（案件一覧の行・今日の1手の札）の中は、語を押した時だけ説明（ほかの所を押せば今まで通り）。
      付けない所：ボタン・リンク・入力欄・選ぶ欄・資料の見本（英語の帳票・PDF の元）・用語集そのもの・外国語の欄・英語だけの文・品番の中。
   ④ スマホ：指で押す時は、印の周り 44px の中なら印を押したことにする（見た目は変えない）。
   ⑤ 図（担当 zu）：data-w16term="FOB" の付いた要素は、同じ印の見た目で、押すと同じ窓。V116WORD.mark(要素) で、その中の語に印を付ける。
   いつ動くか：画面が描かれた後（RDX.after）の手が空いた時（1.8秒・3.6秒）と、押した後（1.2秒）に1回ずつ。見張り（MutationObserver）と繰り返しのタイマーは使わない。
   切り替え：V116WORD.sw = false で 22.15 のまま（22.12・22.13 の添え字が戻り、印を外す）。V116WORD.opt.inline（true で 22.13 の添え字も出す）／mark（③）／tp（①の窓）／
      touch（④）／hover（指を置いて開く）／ask（窓の［AIに聞く］）を false で1つずつ外す。最後のエラーは V116WORD.err。数は V116WORD.n。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V116WORD === false) return;
  const V = (W.V116WORD = W.V116WORD && typeof W.V116WORD === "object" ? W.V116WORD : {});
  if (V.__v116word) return;
  V.__v116word = 1;
  V.ver = "22.16 word";
  V.opt = Object.assign({ on: false, inline: false, mark: true, tp: true, touch: true, hover: true, ask: true }, V.opt || {});
  V.n = Object.assign({ pass: 0, mark: 0, open: 0, close: 0, touch: 0, hover: 0, ms: 0, msMax: 0, same: 0 }, V.n || {});
  V.err = V.err || null;
  let sw = V.sw == null ? V.opt.on === true : V.sw !== false; // 12/13 締切：言語・スマホ・物流会社の試験が済んでいないので既定は外す（V116WORD.sw = true か opt.on = true で入る）
  const err = (k, e) => { try { V.err = "rd " + k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const RD = W.RDX;
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));
  const lang = () => { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const LI = { ja: 0, en: 1, zh: 2, es: 3 };
  const T = (k, o) => { const a = (W.V116WORD_T || {})[k] || [k]; let s = a[LI[lang()]] || a[0]; if (o) Object.keys(o).forEach((x) => { s = s.split("{" + x + "}").join(o[x]); }); return s; };
  const ses = () => { try { return (RD && RD.G ? RD.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const locked = () => { try { return !!(RD && RD.locked && RD.locked()); } catch (e) { return true; } };
  const isAdm = () => { const S = ses(); return !!(S && S.t === "admin"); };
  const isFwd = () => { try { return !!(RD && RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shown = (e) => { try { return !!e && (e.checkVisibility ? e.checkVisibility() : e.getClientRects().length > 0); } catch (x) { return false; } };
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const on = () => sw && !locked() && !isAdm();

  /* ───────── 辞書（22.12 の短い名前・22.13 の1行の意味・この層の足し） ───────── */
  const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  let E = null, ALT = null, RX = null; const POST = new Map();
  function dict() {
    if (E) return E;
    E = new Map(); ALT = new Map();
    const get = (k) => { let x = E.get(k); if (!x) { x = { k, mean: null, short: null, ex: [], ctx: null, nb: null, na: null }; E.set(k, x); } return x; };
    const parts = [];
    const put = (x, a, pre0, post0) => {
      if (!a || ALT.has(a)) return;
      ALT.set(a, x);
      const head = /^[A-Za-z0-9]/.test(a);
      const pre = pre0 || (head ? "(?<![A-Za-z0-9\\-_/.])" : "");
      const post = post0 || (/[A-Za-z0-9®⁻⁰-⁹]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "");
      if (post0) POST.set(a, new RegExp("^" + ESC(a) + post0));
      parts.push({ len: a.length, src: pre + ESC(a) + post });
    };
    try {
      (W.V116WORD_X || []).forEach((y) => { const x = get(y.k); x.mean = { ja: y.ja, en: y.en, zh: y.zh, es: y.es }; if (y.s) x.short = { ja: y.s }; if (y.ctx) x.ctx = new RegExp(y.ctx); (y.m || [y.k]).forEach((a) => put(x, a)); });
      (W.V113WORD_M || []).forEach((y) => {
        const x = get(y.k);
        if (!x.mean) x.mean = { ja: y.ja, en: y.en, zh: y.zh, es: y.es };
        if (y.short && !x.short) x.short = y.short;
        if (y.ctx) x.ctx = new RegExp(y.ctx); if (y.nb) x.nb = new RegExp(y.nb); if (y.na) x.na = new RegExp(y.na);
        if (y.add) (y.m || []).forEach((a) => put(x, a));
      });
      (W.V112WORD_G || []).forEach((y) => {
        const x = get(y.same || y.k);
        if (!x.short) x.short = { ja: y.ja, zh: y.zh, es: y.es };
        x.ex = x.ex.concat(y.ex || []).concat(y.ja ? [y.ja] : []);
        (y.m || []).forEach((a) => put(x, a, y.pre, y.post));
      });
    } catch (e) { err("dict", e); }
    parts.sort((a, b) => b.len - a.len);
    RX = parts.length ? new RegExp(parts.map((p) => p.src).join("|"), "g") : /(?!)/g;
    return E;
  }
  // 語の見出しから辞書の項目（大文字小文字・空白の違いも）
  function entryOfKey(k) {
    dict();
    if (!k) return null;
    if (E.has(k)) return E.get(k);
    if (ALT.has(k)) return ALT.get(k);
    const n = k.replace(/\s/g, "").toLowerCase();
    for (const [a, x] of ALT) if (a.replace(/\s/g, "").toLowerCase() === n) return x;
    for (const [kk, x] of E) if (kk.replace(/\s/g, "").toLowerCase() === n) return x;
    return null;
  }

  /* ───────── 印の語の説明（どの印でも同じ窓） ───────── */
  const MARK = ".k-term:not(.k-termdemo),.k7-term,.tm,.v54term,abbr.w16-t,[data-w16term]";
  function ztTerms() { try { return W.V107ztAPI && W.V107ztAPI.terms ? W.V107ztAPI.terms() : W.V107ZT_TERMS || []; } catch (e) { return []; } }
  function infoOf(mk) {
    const l = lang();
    let k = "", zt = null, ztMark = false;
    const shownTxt = norm(mk.getAttribute("data-w16term") ? mk.getAttribute("data-w16term") : mk.classList.contains("w12-gl") ? mk.getAttribute("data-w12") : mk.textContent);
    if (mk.hasAttribute("data-w16term")) k = mk.getAttribute("data-w16term");
    else if (mk.classList.contains("w12-gl")) k = mk.getAttribute("data-w12") || "";
    else if (mk.classList.contains("k7-term")) { const t = ztTerms()[+mk.getAttribute("data-k7")]; if (t) { zt = t; k = t.k; ztMark = true; } }
    else k = mk.getAttribute("data-kterm") || mk.getAttribute("data-term") || shownTxt;
    if (/^HS\s?コード/.test(k)) k = "HSコード";
    const x = entryOfKey(k) || entryOfKey(shownTxt);
    if (!zt) { const al = [k, shownTxt]; zt = ztTerms().find((y) => y && (al.indexOf(y.k) >= 0 || (y.lat || []).some((a) => al.indexOf(a) >= 0) || (y.ja_al || []).some((a) => al.indexOf(a) >= 0))) || null; }
    let mean = "";
    // zt の印（22.07・22.12 が「押すと1〜2行の意味」として用意した文）はその文。ほかの印は 22.13 の1行の意味を先に
    if (ztMark && zt && zt.t && zt.t[l]) mean = zt.t[l];
    if (!mean && x && x.mean && x.mean[l]) mean = x.mean[l];
    if (!mean && zt && zt.t) mean = zt.t[l] || (l === "ja" ? zt.t.ja : "") || "";
    if (!mean && l === "ja") { try { const d = RD && RD.termDict ? RD.termDict() : null; const y = d && (d[k] || d[shownTxt]); if (y && y.s) mean = y.s; } catch (e) { /* 無視 */ } }
    if (!mean && l === "ja") mean = mk.getAttribute("data-def") || "";
    let short = x && x.short ? x.short[l] || "" : "";
    if (!mean && short) { mean = short; short = ""; }
    if (!mean && zt && zt.t) mean = zt.t.ja || "";
    mean = trim2(String(mean || ""));
    if (short && (mean.indexOf(short) >= 0 || short === shownTxt)) short = "";
    return { k: (x && x.k) || k || shownTxt, s: shownTxt || k, short, mean };
  }
  // 1〜2行に：長い説明は最初の文まで（畳む記号は使わない・続きは用語集）
  function trim2(s) {
    s = s.replace(/\s+/g, " ").trim();
    if (s.length <= 70) return s;
    const i = s.search(/[。．.!！](?=\s|[^0-9]|$)/);
    if (i > 8 && i < 90) return s.slice(0, i + 1);
    return s;
  }

  /* ───────── ① 説明の窓（1つ） ───────── */
  let tpFor = null, tpPin = false, tpT = 0;
  const tpEl = () => D.querySelector(".w16-tp");
  function tpClose() {
    $$(".w16-tp").forEach((d) => { d.remove(); V.n.close++; });
    if (tpFor) { tpFor.removeAttribute("aria-describedby"); tpFor.removeAttribute("aria-expanded"); }
    tpFor = null; tpPin = false;
  }
  V.close = tpClose;
  // 前の3つの窓（rd・zt・22.12）が残っていれば消す（この層の窓は残す）
  function othersClose() { ["k-tp", "k7-tp", "w12-tp"].forEach((id) => { const d = D.getElementById(id); if (d && !d.classList.contains("w16-tp")) d.remove(); }); }
  // 窓の id：前の窓と同じ id にする（見た目・中身・動きはこの層の1つの形。前の版の試験・ほかの層が「窓が開いているか」を id で見ているため）
  const idOf = (mk) => (mk.hasAttribute("data-w16term") ? "w16-tp" : mk.classList.contains("k7-term") ? "k7-tp" : mk.classList.contains("w12-gl") ? "w12-tp" : "k-tp");
  function btn(cls, txt) { const b = D.createElement("button"); b.type = "button"; b.className = cls; b.textContent = txt; return b; }
  const LBL = (k) => { const l = lang(); return l === "en" ? `See "${k}" in the glossary` : l === "zh" ? `在术语表中查看“${k}”` : l === "es" ? `Ver «${k}» en el glosario` : `用語集で「${k}」を見る`; }; // 22.12 と同じ言い方
  function tpOpen(mk, pin) {
    if (tpFor === mk && tpEl()) { if (pin) tpPin = true; return; }
    tpClose(); othersClose();
    const I = infoOf(mk);
    const id = idOf(mk);
    const d = D.createElement("div");
    d.id = id; d.className = "w16-tp"; d.setAttribute("data-w12", "1"); d.setAttribute("role", "dialog"); d.setAttribute("aria-label", T("lab", { k: I.s }));
    // 1行目：語・短い名前・［× 閉じる］（右上）
    const h = D.createElement("div"); h.className = "w16-tph";
    const hb = D.createElement("div"); hb.className = "w16-tpn";
    const b = D.createElement("b"); b.textContent = I.s; hb.appendChild(b);
    if (I.short) { const s = D.createElement("span"); s.className = "w16-tps"; s.textContent = I.short; hb.appendChild(s); }
    h.appendChild(hb);
    const x = btn("w16-x", "× " + T("close")); x.setAttribute("data-w16x", "1"); x.setAttribute("aria-label", T("close")); h.appendChild(x);
    d.appendChild(h);
    // 2行目：1行の意味（長い文は最初の文まで）
    if (I.mean) { const p = D.createElement("p"); p.className = "w16-tpm"; p.textContent = I.mean; d.appendChild(p); }
    // 下：用語集で見る（今の [data-kgloss]＝用語集を開く・22.12 の [data-w12go]＝その語の行を目立たせる）・AIに聞く（荷主だけ・今の rd の窓と同じ働き）
    const g = D.createElement("div"); g.className = "k-tpgo w16-tpgo";
    const gl = btn("k-link w12-go w16-go", LBL(I.s)); gl.setAttribute("data-kgloss", "1"); gl.setAttribute("data-w12go", I.k); if (I.s !== I.k) gl.setAttribute("data-w12s", I.s);
    g.appendChild(gl);
    if (V.opt.ask !== false && lang() === "ja" && !isFwd()) { const a = btn("k-link w16-ask", T("ask")); a.setAttribute("data-kaskterm", I.k); g.appendChild(a); }
    d.appendChild(g);
    D.body.appendChild(d);
    mk.setAttribute("aria-describedby", id); mk.setAttribute("aria-expanded", "true");
    place(d, mk);
    tpFor = mk; tpPin = !!pin; V.n.open++;
    V.last = { id, k: I.k, s: I.s, short: I.short, mean: I.mean };
  }
  V.open = (mk) => tpOpen(mk, true);
  function place(d, mk) {
    const r = mk.getBoundingClientRect(), Wd = Math.min(340, innerWidth - 24);
    d.style.width = Wd + "px";
    const left = Math.max(12, Math.min(r.left, innerWidth - Wd - 12));
    let top = r.bottom + 8;
    const h = d.offsetHeight;
    if (top + h > innerHeight - 8) top = r.top - h - 8 > 8 ? r.top - h - 8 : Math.max(8, innerHeight - 8 - h);
    d.style.left = Math.round(left) + "px"; d.style.top = Math.round(top) + "px";
  }
  // 押せる部品の中の今のアプリの印（.tm・.v54term）は、押した時は部品の働き（rd と同じ決まり）
  const CTL = "button,a,[data-onclick],[role=button],summary,[data-kact],label,select,input,textarea";
  function markAt(t, click) {
    if (!t || !t.closest) return null;
    const mk = t.closest(MARK) || (H.classList.contains("w16-nj") ? t.closest(".w12-gl:not(.w12-in)") : null);
    if (!mk) return null;
    if (mk.closest(".w16-tp")) return null;
    if (click && (mk.classList.contains("tm") || mk.classList.contains("v54term")) && mk.parentElement && mk.parentElement.closest(CTL)) return null;
    return mk;
  }
  const coarse = () => { try { return W.matchMedia && W.matchMedia("(pointer:coarse)").matches; } catch (e) { return false; } };
  // ④ 指で押した所の近く（印の周り 44px の中）の印
  function nearMark(e) {
    const t = e.target;
    if (!t || !t.closest || t.closest("input,select,textarea,button,a,label,summary,[role=tab],[role=switch],[role=checkbox],.w16-tp")) return null;
    const x = e.clientX, y = e.clientY;
    if (!(x || y)) return null;
    const box = t.closest(".c,.k-card,section,table,.rd-card,li,dd,#v110mob") || t.closest("#well");
    if (!box) return null;
    let best = null, bd = 1e9;
    const L = $$(".k-term:not(.k-termdemo),.k7-term,abbr.w16-t,[data-w16term]" + (H.classList.contains("w16-nj") ? ",.w12-gl:not(.w12-in)" : ""), box);
    for (let i = 0; i < L.length && i < 80; i++) {
      const r = L[i].getBoundingClientRect(); if (!r.width) continue;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const hw = Math.max(r.width / 2 + 4, 22), hh = Math.max(r.height / 2, 22);
      const dx = Math.abs(x - cx), dy = Math.abs(y - cy);
      if (dx <= hw && dy <= hh) { const dd = dx + dy; if (dd < bd) { bd = dd; best = L[i]; } }
    }
    return best;
  }
  // この層が先に受け取る（window の捕まえる段＝rd・zt・22.12 の document の処理より前）
  W.addEventListener("click", (e) => {
    try {
      if (!sw || V.opt.tp === false) return;
      const t = e.target;
      if (!t || !t.closest) return;
      const inTp = t.closest(".w16-tp");
      if (inTp) {
        if (t.closest("[data-w16x]")) { e.preventDefault(); e.stopImmediatePropagation(); tpClose(); return; }
        if (t.closest("[data-kgloss],[data-kaskterm]")) setTimeout(tpClose, 0); // 用語集・AI への道は今の処理に任せて、窓は閉じる
        return;
      }
      let mk = markAt(t, true);
      if (!mk && V.opt.touch !== false && (e.pointerType === "touch" || coarse())) { mk = nearMark(e); if (mk) V.n.touch++; }
      if (mk && on()) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (tpFor === mk && tpPin) tpClose(); else { clearTimeout(tpT); tpOpen(mk, true); }
        return;
      }
      if (tpEl()) tpClose();
      if (sw) soon(true);
    } catch (x) { err("click", x); }
  }, true);
  // 指を置いて開く（パソコン）：今の rd・zt の窓の代わりに、同じ窓を開く
  W.addEventListener("mouseover", (e) => {
    try {
      if (!sw || V.opt.tp === false) return;
      const t = e.target;
      if (t && t.closest && t.closest(".w16-tp")) { clearTimeout(tpT); return; }
      const mk = markAt(t, false); if (!mk) return;
      e.stopImmediatePropagation();
      if (V.opt.hover === false || !on() || coarse()) return;
      clearTimeout(tpT);
      tpT = setTimeout(() => { if (!tpPin || tpFor !== mk) { tpOpen(mk, false); V.n.hover++; } }, 200);
    } catch (x) { err("hover", x); }
  }, true);
  W.addEventListener("mouseout", (e) => {
    try {
      if (!sw || V.opt.tp === false) return;
      const t = e.target;
      const mk = markAt(t, false);
      const intoTp = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".w16-tp");
      if (mk) e.stopImmediatePropagation();
      if ((mk || (t && t.closest && t.closest(".w16-tp"))) && !tpPin && !intoTp) { clearTimeout(tpT); tpT = setTimeout(() => { if (!tpPin) tpClose(); }, 250); }
    } catch (x) { err("hout", x); }
  }, true);
  W.addEventListener("keydown", (e) => {
    try {
      if (!sw || V.opt.tp === false) return;
      if (e.key === "Escape" && tpEl()) { const f = tpFor; tpClose(); if (f && f.focus) f.focus(); return; }
      const mk = markAt(e.target, true);
      if (mk && on() && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopImmediatePropagation(); tpOpen(mk, true); const x = D.querySelector(".w16-tp [data-w16x]"); if (x) x.focus(); }
    } catch (x) { err("key", x); }
  }, true);
  W.addEventListener("scroll", () => { if (tpEl()) tpClose(); }, { passive: true, capture: true }); // 動かすと閉じる（前の3つの窓と同じ）

  /* ───────── ③ 印の無かった所に印 ───────── */
  // 付けない所（押せる小さな部品・入力欄・資料の見本・用語集・窓・外国語の欄・CSS の文字の部品・品番）
  const HARD = "script,style,textarea,input,select,option,button,a,label,summary,code,pre,svg,iframe,abbr,[contenteditable=''],[contenteditable='true'],[role=tab],[role=switch],[role=checkbox],[role=menuitem],[role=option],[lang]:not([lang^=ja]),"
    + "#k-tp,#k7-tp,#w12-tp,.w16-tp,.k-term,.k7-term,.tm,.v54term,.w16-t,.w12-gl,p.k-termhint,.k-termdemo,.v90gl,#v90gll,#k-gl,#k-gll,"
    + "#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,.v112pi-sv,.v112pi-ja,[data-v112pi-win],span.v90no,[data-z6],.z6-one,.zs-sum,.zs-fig,#rdjny,.v112s-bar,[data-w16no],"
    + ".m.u,.ci,.car,.spin"; // 自分が書いた質問・答えの出どころ・描いている途中の印
  V.HARD = HARD; // 確かめ用（試験が「なぜ付かないか」を見る）
  const JA = /[぀-ヿ一-鿿々]/;
  const BLOCK = ".c,.k-card,section,details,table,.rd-hero,.rd-card";
  const LINE = "p,li,td,th,dd,dt,div,section,h2,h3,h4,h5,h6";
  function around(node, s, e) {
    const pe = node.parentElement; const b = (pe && pe.closest(LINE)) || pe;
    let before = "", after = "", seen = false;
    const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    for (let t = tw.nextNode(); t; t = tw.nextNode()) {
      if (t === node) { before += t.data.slice(0, s); after += t.data.slice(e); seen = true; continue; }
      if (!seen) before += t.data; else { after += t.data; if (after.length > 40) break; }
    }
    return { before: before.slice(-40), after: after.slice(0, 40), line: b };
  }
  function explained(x, c) {
    const a = c.after, b = c.before;
    if (/^\s*[（(][^）)]{0,40}?[぀-ヿ一-鿿]/.test(a)) return true;
    if (/^\s*[＝=]\s*(?:[A-Za-z][A-Za-z&.\s]{0,14})?[぀-ヿ一-鿿]/.test(a)) return true;
    if (/[（(]\s*$/.test(b) && /^\s*[）)]/.test(a)) {
      const pre = b.replace(/[（(]\s*$/, "").slice(-16);
      if ((x.ex || []).some((w) => w && pre.indexOf(w) >= 0)) return true;
      if (JA.test(pre.slice(-1)) && !/(?:ます|ません|です|でした|ました|ない|ある|いる|する|れる|せん|った)$/.test(pre)) return true; // 「見積書（PI）」「船荷証券（B/L）」＝すぐ前の日本語が名前（「〜できません（KRA）」のような文の終わりの出どころは名前ではない）
    }
    if ((x.ex || []).some((w) => w && w.length >= 2 && b.slice(-10).indexOf(w) >= 0)) return true;
    return false;
  }
  let SEEN = new WeakSet(); // 見た文字（同じ文字を2回見ない）。印を外した時は作り直す
  let busy = false;
  function roots() {
    const out = [];
    const w = D.getElementById("well"); if (w) out.push(w);
    const m = D.getElementById("v110mob"); if (m && shown(m)) out.push(m);
    return out;
  }
  // 見直し（1回 10ms まで）。時間が来たら、続きの所（文字を辿る位置）を覚えて、手が空いた時に続きから（最初からやり直さない＝同じ所で止まり続けない）
  let cur = null;
  function pass() {
    if (busy || !sw || V.opt.mark === false || !on() || lang() !== "ja") return 0;
    busy = true;
    const t0 = performance.now(); let made = 0, more = false;
    try {
      dict();
      const todo = [];
      const rs = roots();
      let ri = 0, tw = null;
      if (cur && cur.rs.length === rs.length && cur.rs.every((r, i) => r === rs[i]) && cur.tw.currentNode && cur.tw.currentNode.isConnected) { ri = cur.ri; tw = cur.tw; }
      cur = null;
      for (; ri < rs.length && !more; ri++) {
        if (!tw) tw = D.createTreeWalker(rs[ri], NodeFilter.SHOW_TEXT);
        let n0 = 0;
        for (let t = tw.nextNode(); t; t = tw.nextNode()) {
          if ((++n0 & 31) === 0 && performance.now() - t0 > 10) { cur = { rs, ri, tw }; more = true; }
          if (SEEN.has(t)) { if (more) break; continue; }
          const v = t.data;
          if (!v || v.length < 2) { SEEN.add(t); if (more) break; continue; }
          RX.lastIndex = 0;
          if (!RX.test(v)) { SEEN.add(t); if (more) break; continue; }
          const pe = t.parentElement;
          if (!pe) { if (more) break; continue; }
          const hd = pe.closest(HARD);
          if (hd) { SEEN.add(t); if (more) break; continue; }
          if (!shown(pe)) { if (more) break; continue; } // 隠れている所（開いた後の見直しで付ける）
          RX.lastIndex = 0; let m, g = 0; const hits = [];
          while ((m = RX.exec(v)) && g++ < 20) {
            const x = ALT.get(m[0]); if (!x) continue;
            const c = around(t, m.index, m.index + m[0].length);
            const pr = POST.get(m[0]); if (pr && !pr.test(m[0] + c.after)) continue;
            if (x.ctx && !x.ctx.test(c.before.slice(-24) + " " + c.after.slice(0, 24))) continue;
            if (x.nb && x.nb.test(c.before)) continue;
            if (x.na && x.na.test(c.after)) continue;
            if (/[A-Za-z0-9\-_/.]$/.test(c.before) && /^[A-Za-z0-9]/.test(m[0])) continue; // 品番の中
            if (!JA.test((c.line && c.line.textContent) || "")) continue; // 英語だけの文（英語の名前・相手の英語のメール）
            if (explained(x, c)) continue;
            hits.push([m.index, m[0].length, x]);
          }
          SEEN.add(t);
          if (hits.length) todo.push([t, hits]);
          if (more) break;
        }
        if (!more) tw = null;
      }
      // 書く段：後ろから包む（前の位置がずれないように）。同じ塊の2回目からは「?」なし（点線だけ＝rd の k-t2 と同じ）
      for (const [node, hits] of todo) {
        for (let j = hits.length - 1; j >= 0; j--) {
          const [ix, len, x] = hits[j];
          if (!node.parentNode || ix + len > node.data.length) continue;
          const mid = node.splitText(ix); SEEN.add(mid.splitText(len));
          const ab = D.createElement("abbr");
          ab.className = "w16-t"; ab.tabIndex = 0; // rd の .k-term は付けない（一覧の読み上げのために rd の印を外す層〔22.01.2 v101 plainTerms〕に外されないように。見た目は同じ）
          ab.setAttribute("data-kterm", x.k); ab.setAttribute("data-w16k", x.k);
          ab.setAttribute("aria-description", T("tap"));
          mid.parentNode.replaceChild(ab, mid); ab.appendChild(mid);
          SEEN.add(mid);
          const blk = (ab.parentElement && ab.parentElement.closest(BLOCK)) || D.getElementById("well") || D.body;
          const same = $$(".k-term:not(.k-t2):not(.k-termdemo),abbr.w16-t:not(.w16-t2)", blk).some((y) => y !== ab && (y.getAttribute("data-kterm") || norm(y.textContent)) === x.k);
          if (same) { ab.classList.add("w16-t2"); V.n.same++; }
          made++;
        }
      }
      V.n.mark += made;
    } catch (e) { err("pass", e); } finally {
      busy = false; V.n.pass++;
      const dt = Math.round((performance.now() - t0) * 10) / 10; V.n.ms = dt; if (dt > V.n.msMax) V.n.msMax = dt;
    }
    if (more) { clearTimeout(tm); tm = setTimeout(() => idle(pass), 80); }
    return made;
  }
  V.pass = pass;
  // 確かめ用：文字の塊1つで、どの語がなぜ付かないか（試験・調べ物だけ。画面からは呼ばない）
  V.why = function (t) {
    dict(); const out = [{ seen: SEEN.has(t), busy, pass: V.n.pass }]; const v = t && t.data; if (!v) return out;
    const pe = t.parentElement; const hd = pe && pe.closest(HARD);
    if (hd) return [{ skip: "HARD", el: hd.tagName + "." + hd.className }];
    if (!shown(pe)) return [{ skip: "hidden" }];
    RX.lastIndex = 0; let m;
    while ((m = RX.exec(v))) {
      const x = ALT.get(m[0]); if (!x) { out.push({ s: m[0], skip: "noalt" }); continue; }
      const c = around(t, m.index, m.index + m[0].length); const pr = POST.get(m[0]);
      const r = pr && !pr.test(m[0] + c.after) ? "post" : x.ctx && !x.ctx.test(c.before.slice(-24) + " " + c.after.slice(0, 24)) ? "ctx" : x.nb && x.nb.test(c.before) ? "nb" : x.na && x.na.test(c.after) ? "na"
        : /[A-Za-z0-9\-_/.]$/.test(c.before) && /^[A-Za-z0-9]/.test(m[0]) ? "code" : !JA.test((c.line && c.line.textContent) || "") ? "noja" : explained(x, c) ? "explained" : "ok";
      out.push({ s: m[0], k: x.k, r, b: c.before.slice(-12), a: c.after.slice(0, 12) });
    }
    return out;
  };
  // ⑤ 図など（担当 zu）：渡された要素の中の語に印を付ける
  V.mark = function () { try { return pass(); } catch (e) { err("mark", e); return 0; } };
  function unmark() {
    const ps = new Set();
    $$("abbr.w16-t").forEach((ab) => { const p = ab.parentNode; if (!p) return; while (ab.firstChild) p.insertBefore(ab.firstChild, ab); ab.remove(); ps.add(p); });
    ps.forEach((p) => { try { p.normalize(); } catch (e) { /* 無視 */ } });
    SEEN = new WeakSet();
  }
  // いま画面にある印の一覧（試験・確かめ用）
  V.list = function () { const out = []; roots().forEach((w) => $$(MARK, w).forEach((m) => { if (shown(m)) out.push({ k: m.getAttribute("data-kterm") || m.getAttribute("data-w16term") || norm(m.textContent), mine: m.classList.contains("w16-t"), q: !m.classList.contains("k-t2") }); })); return out; };

  /* ───────── いつ動くか ───────── */
  const idle = (f) => { try { if (W.requestIdleCallback) { W.requestIdleCallback(() => { try { f(); } catch (e) { err("idle", e); } }, { timeout: 1000 }); return; } } catch (e) { /* 無い時はそのまま */ } f(); };
  // 画面が描かれた後：1.8・3.6・6.5・11秒の4回（後から描かれる表〔関税の表・物流の見積など〕も拾う。見た文字は飛ばすので2回目からは数ミリ秒）
  let t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, tm = 0, lastK = null;
  function soon(fast) {
    if (!sw) return;
    if (fast) { if (!t3) t3 = setTimeout(() => { t3 = 0; idle(pass); }, 1200); return; }
    const k = curKey();
    if (k !== lastK) { lastK = k; [t1, t2, t3, t4, t5, tm].forEach((x) => { if (x) clearTimeout(x); }); t1 = t2 = t3 = t4 = t5 = tm = 0; cur = null; tpClose(); }
    if (!t1) t1 = setTimeout(() => { t1 = 0; idle(pass); }, 1800);
    if (!t2) t2 = setTimeout(() => { t2 = 0; idle(pass); }, 3600);
    if (!t4) t4 = setTimeout(() => { t4 = 0; idle(pass); }, 6500);
    if (!t5) t5 = setTimeout(() => { t5 = 0; idle(pass); }, 11000);
  }
  V.soon = soon;

  /* ───────── 切り替え ───────── */
  let g0 = null; // 22.12 の opt.gloss の元の値
  // 日本語以外（中・西）：文字の塊を分けると訳せないので、この層は印を付けない。22.12 の添え字（文字の塊の外の空の印 span.w12-gl）を残し、
  // 中身の文字の代わりに同じ「?」の印にして、押すと同じ窓（html.w16-nj）。印の中の添え字（.w12-in）は出さない（印があるので二重）。
  function apply(l0) {
    try {
      const w12 = W.V112WORD && W.V112WORD.__v112word ? W.V112WORD : null;
      const one = sw && !V.opt.inline;
      const nj = (l0 || lang()) !== "ja";
      H.classList.toggle("w16", !!sw);
      H.classList.toggle("w16-one", !!one);
      H.classList.toggle("w16-nj", !!(one && nj));
      if (w12 && w12.opt) {
        if (one && !nj) { if (g0 === null) g0 = w12.opt.gloss; w12.opt.gloss = false; $$(".w12-gl").forEach((g) => { const p = g.parentNode; g.remove(); if (p) try { p.normalize(); } catch (e) { /* 無視 */ } }); }
        else if (g0 !== null) { w12.opt.gloss = g0; g0 = null; try { if (w12.soon) w12.soon(true); else if (w12.pass) setTimeout(() => { try { w12.pass(); } catch (e) { /* 無視 */ } }, 0); } catch (e) { /* 無視 */ } }
      }
      if (!sw) { tpClose(); unmark(); }
      else soon(true);
    } catch (e) { err("apply", e); }
  }
  try { Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } }); } catch (e) { err("sw", e); }
  V.apply = apply;
  try {
    if (RD && typeof RD.after === "function" && !RD.after.__v116word) {
      const a0 = RD.after;
      const g = function () { const r = a0.apply(this, arguments); try { if (sw) soon(false); } catch (x) { /* 無視 */ } return r; };
      g.__v116word = 1;
      RD.after = g;
    }
  } catch (e) { err("after", e); }
  // 言語の切り替え：日本語以外にする前に、この層の印を外す（訳す処理〔i18nApply〕は文字の塊ごとに訳すので、印で分かれた塊は訳せない）
  D.addEventListener("change", (e) => { try { const t = e.target; if (t && (t.id === "lang" || t.id === "lang2")) { tpClose(); if (!/^ja/.test(String(t.value || "ja"))) unmark(); setTimeout(() => idle(pass), 900); } } catch (x) { /* 無視 */ } }, true);
  try {
    const s0 = W.i18nSet;
    if (typeof s0 === "function" && !s0.__v116word) {
      const g = function (l) { try { if (l !== "ja") { tpClose(); unmark(); } if (sw) apply(l === "ja" || !l ? "ja" : l); } catch (x) { /* 無視 */ } return s0.apply(this, arguments); };
      g.__v116word = 1;
      W.i18nSet = g;
    }
  } catch (e) { err("i18nSet", e); }
  // AI商社マンの答え（typeOut が1文字ずつ描く・最長8秒）：描き終わった後に印を付ける（描いている間は付けない）。答え1つにつき1回きりの3つの時計（1.5・4.5・8.8秒）
  const typingNow = () => { try { return typeof typing !== "undefined" && !!typing; } catch (e) { return false; } }; // eslint-disable-line no-undef
  let aiT = [];
  function aiSoon() {
    aiT.forEach(clearTimeout); aiT = [];
    let done = false;
    [1500, 4500, 8800].forEach((ms) => aiT.push(setTimeout(() => { if (done || !sw) return; if (typingNow() && ms < 8800) return; done = true; idle(pass); }, ms)));
  }
  V.aiSoon = aiSoon;
  try {
    const t0 = W.typeOut;
    if (typeof t0 === "function" && !t0.__v116word) {
      const g = function () { const r = t0.apply(this, arguments); try { if (sw) aiSoon(); } catch (x) { /* 無視 */ } return r; };
      g.__v116word = 1;
      W.typeOut = g;
    }
  } catch (e) { err("typeOut", e); }
  apply();
})();
