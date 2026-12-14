/* 貿易クラウドAI商社マン 22.17 nav（移動と並び）：22.16 で既定で外した「左のメニューを1行に」を、既定で効く形にする
   原因（22.16 で特定）：rd_v92all.css の「日本語以外の画面のための折り返し」
       html.rd:not([lang|="ja"]) #rdside .rd-ni span, … .rd-here span{white-space:normal}
     が、<html> に lang が無いため日本語の画面でも効き、メニューの1行の決まり（nowrap）を折り返しに上書きしていた。
     （土台は日本語で開いたときだけ lang を付けない。英中西に切り替えて日本語に戻すと i18nSet が lang="ja" を付ける＝同じ画面が2つの形になっていた）
   直し（大森さんの決め・推奨の方）：
     lang  日本語の画面では <html lang="ja"> を付ける（英中西に切り替えたときは土台の i18nSet が en／zh-Hans／es を付ける＝そのまま）。
           付けたのが自分だけのとき、切り替え（sw=false）で外す＝22.16.2 と同じ。
     keep  lang="ja" を付けると Chrome は word-break:auto-phrase（文節での改行）を効かせる（lang が無いと効かない＝今までは効いていなかった）。
           p・li・.bb など多くの所に書いてあるので、付けただけでは画面じゅうの改行の位置が変わる → 今までの改行のまま（word-break:normal）に保つ。
           もともと lang="ja" の付いた入れ物の中（管理の画面・スマホ専用の画面）は今までどおり文節で改行（変えない）。
           opt.phrase=true にすると、土台の書いたとおり文節で改行（決め：今のままを推奨）。
     fit   メニューの項目を、その人の画面の字（字体・文字の大きさ）で1行に収める（rd_v117nav.js）。22.16 の段（V116NAV.opt.fit）の
           「入る幅」の測り方の穴（STEP の番号・💡 の札は ::before・::after なので数えていなかった）と、字が 11.5px より小さくなる穴を直した
           ＝ 22.16 の段は外したまま（V116NAV.opt.fit=false）、22.17 の段（V117NAV.fit）を効かせる。
     kbd   No.746（第26回の注記「選ぶ欄から直接選ぶと意図しない商品に切り替わった」）：商品の選ぶ欄（上の帯の #rdjnyProd・会社のボタンの中の #psw・
           スマホの .v110p-psw）を、閉じたまま矢印キー・文字で動かすと、Chrome（Windows）は1つ動くごとに change を出す
           → 途中の商品に1つずつ切り替わり（会社が変わると「元に戻す」の知らせ）、描き直しで欄が作り直されて欄から外れ、途中の商品で止まる。
           直し：その change は本体に渡さず、Enter・Tab・欄から離れた・キーを止めて 1.5秒 のどれかで、最後の値を1回だけ渡す（Esc は元の商品のまま）。
           開いた選び肢からマウス・Enter で選んだとき・スマホの選び肢はそのまま（1回の change）。
     note  12/14 aiw の知らせ：22.12 nav のお知らせ（#v112navNote「〜に切り替えました［元に戻す］」・9秒）が、幅 390 のパソコンの画面で
           AI商社マンの入力欄・［送る］・下のタブに重なり、［送る］を押すとお知らせを押したことになっていた（22.16.2 でも同じ）。
           直し：中身は変えず、置き場所だけ「22.12 の所 → 下にあるものの少し上 → 画面の上」の順で重ならない所に出す（rd_v117nav.js）。
     stick 12/14 まとめ役：幅 390 のパソコンの画面で、入力欄に文字を打つと土台（v16fSee＝scrollIntoView block:end）が入力欄を画面の下の端へ送り、
           ［送る］の下半分が下に固定されたタブ（#tabbar）の裏に入る（22.16.2 から）。直し：<html> の scroll-padding-bottom を「下のタブ
           （AI商社マンの画面では入力欄と横に重なる相談の丸も）の高さ＋8px」にして、土台の送り先をその分だけ上にする（rd_v117nav.js が高さを測る）。
   公開：window.V117NAV = { ver, __v117nav, err, n, sw（setter：その場で効く）, opt, set(k,v), on, ui, apply, langAdded }
   切り替え：V117NAV.sw=false で 22.16.2 と同じ（付けた lang を外す・改行の決まり・段を外す）。部分は V117NAV.set("lang"|"keep"|"fit"|"phrase"|"kbd"|"note"|"stick", v)。
   土台・ほかの層は書き換えない。包むのは i18nSet（言葉の切り替えのあとに付け直す）だけ。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V117NAV === false) return;
  const pre = W.V117NAV && typeof W.V117NAV === "object" ? W.V117NAV : {};
  if (pre.__v117navL) return;
  const V = (W.V117NAV = pre);
  V.__v117navL = 1;
  V.__v117nav = 1;
  V.ver = "22.17-nav";
  let SW = pre.sw == null ? true : pre.sw !== false;
  try { delete V.sw; } catch (e) { /* 無視 */ }
  V.opt = Object.assign({ lang: true, keep: true, fit: true, phrase: false, kbd: true, note: true, stick: true }, V.opt || {});
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v117nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => SW && (!k || V.opt[k] !== false);
  V.on = on;
  // いまの画面の言葉（#lang の値 → <html data-lang> → I18N.lang → ja）
  function ui() {
    try {
      const s = D.getElementById("lang");
      let v = (s && s.value) || H.getAttribute("data-lang") || "";
      if (!v) { try { v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ""; } catch (e) { v = ""; } } // eslint-disable-line no-undef
      v = String(v || "ja");
      return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja";
    } catch (e) { return "ja"; }
  }
  V.ui = ui;
  const tog = (c, v) => { if (H.classList.contains(c) !== !!v) H.classList.toggle(c, !!v); };
  let ADDED = false; // <html lang="ja"> を付けたのがこの層か（土台が付けたものは外さない）
  V.langAdded = () => ADDED;
  const hooks = []; // rd_v117nav.js が「言葉・切り替えが変わった」ときに呼ぶもの
  V._onApply = (f) => { if (typeof f === "function") hooks.push(f); };
  function apply(why) {
    try {
      const ja = ui() === "ja";
      const cur = H.getAttribute("lang");
      if (on("lang") && ja) {
        if (!cur) { H.setAttribute("lang", "ja"); ADDED = true; cnt("langAdd"); }
      } else if (ADDED && cur === "ja") { H.removeAttribute("lang"); ADDED = false; cnt("langDel"); }
      if (H.getAttribute("lang") !== "ja") ADDED = false;
      const hasJa = /^ja/i.test(H.getAttribute("lang") || "");
      // 改行の決まりを今のまま（文節で改行しない）。lang="ja" のときだけ要る
      tog("v117nw", on("keep") && !V.opt.phrase && hasJa && ja);
      tog("v117nl", on("lang") && hasJa && ja);
      tog("v117nn", on("note")); // お知らせの置き場所（rd_v117nav.js）・言葉に関係なく
      tog("v117nk", on("stick")); // 土台の送り先を下のタブの上に（rd_v117nav.js が --v117n-sb を書く）
      hooks.forEach((f) => { try { f(why || ""); } catch (e) { err("hook", e); } });
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => SW, set: (v) => { const n = v !== false; if (n === SW) return; SW = n; apply("sw"); } });
  V.set = (k, v) => { if (k === "sw") { V.sw = v; return; } V.opt[k] = v; apply("opt:" + k); };
  // 言葉の切り替え（土台の i18nSet）のあとに付け直す
  function wrapI18n() {
    try {
      if (typeof i18nSet !== "function") return false; // eslint-disable-line no-undef
      if (i18nSet.__v117nav) return true; // eslint-disable-line no-undef
      const o = i18nSet; // eslint-disable-line no-undef
      const f = function () {
        const r = o.apply(this, arguments);
        ADDED = false; // 土台が lang を付け直した（日本語でも "ja"）
        try { apply("i18n"); } catch (e) { err("i18n", e); }
        return r;
      };
      Object.keys(o).forEach((k) => { try { f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v117nav = 1;
      i18nSet = f; // eslint-disable-line no-func-assign, no-global-assign
      cnt("i18nWrap");
      return true;
    } catch (e) { err("wrapI18n", e); return false; }
  }
  V.wrapI18n = wrapI18n;
  /* ───── kbd：商品の選ぶ欄を閉じたまま矢印・文字で動かしたときは、決めたとき（Enter・Tab・離れた・1.5秒）に1回だけ切り替える ───── */
  const isSw = (t) => !!t && t.tagName === "SELECT" && (t.id === "psw" || t.id === "rdjnyProd" || (!!t.classList && t.classList.contains("v110p-psw")));
  const NAVK = /^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Home|End|PageUp|PageDown)$/;
  let LK = null; // 最後に押したキー（欄・時刻）
  let PEND = null; // 止めている値 { el, id, v0, v, tm }
  let PASS = false;
  V.kbdPending = () => (PEND ? { id: PEND.id, v0: PEND.v0, v: PEND.v } : null);
  function refocus(id) {
    // 切り替えのあと、上の帯は作り直される（欄から外れる）→ キーで選んだ人は同じ欄に戻す（画面は動かさない）
    [1100, 1700].forEach((ms) => setTimeout(() => {
      try { const a = D.activeElement; if (a && a !== D.body && a.isConnected) return; const n = D.getElementById(id); if (n && n.getClientRects().length) n.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
    }, ms));
  }
  function commit(why) {
    const P = PEND; PEND = null;
    if (!P) return;
    clearTimeout(P.tm);
    try {
      let el = P.el;
      if (!el.isConnected) el = (P.id && D.getElementById(P.id)) || null;
      if (!el) { cnt("kbdLost"); return; }
      if (el.value !== P.v) el.value = P.v;
      if (el.value !== P.v) { cnt("kbdNoOpt"); return; }
      const ev = new Event("change", { bubbles: true });
      PASS = true;
      try { el.dispatchEvent(ev); } finally { PASS = false; }
      cnt("kbdCommit"); V.kbdLast = { why, id: P.id, v: P.v, v0: P.v0 };
      if (P.id && why !== "blur") refocus(P.id);
    } catch (e) { err("kbdCommit", e); }
  }
  V.kbdCommit = commit;
  D.addEventListener("keydown", (e) => {
    try {
      const t = e.target;
      if (!isSw(t)) return;
      // 動かす前の値（キーが値を変える前）＝いま表示している商品
      LK = { k: e.key, t: performance.now(), el: t, alt: e.altKey || e.ctrlKey || e.metaKey, v0: PEND && PEND.el === t ? PEND.v0 : t.value };
      if (!PEND || PEND.el !== t) return;
      if (e.key === "Enter" || e.key === "Tab") commit(e.key);
      else if (e.key === "Escape") { const P = PEND; PEND = null; clearTimeout(P.tm); try { t.value = P.v0; } catch (x) { /* 無視 */ } cnt("kbdEsc"); }
    } catch (x) { err("kbdKey", x); }
  }, true);
  // 文字で選ぶ（keypress だけが来る道具・入力のしかたもある）
  D.addEventListener("keypress", (e) => { try { const t = e.target; if (isSw(t) && (!LK || LK.el !== t || performance.now() - LK.t > 50)) LK = { k: e.key, t: performance.now(), el: t, alt: e.altKey || e.ctrlKey || e.metaKey, v0: PEND && PEND.el === t ? PEND.v0 : t.value }; } catch (x) { /* 無視 */ } }, true);
  D.addEventListener("change", (e) => {
    try {
      if (PASS) return;
      const t = e.target;
      if (!isSw(t) || !e.isTrusted || !on("kbd")) return;
      const k = LK && LK.el === t && performance.now() - LK.t < 400 ? LK.k : "";
      const browse = !!k && !LK.alt && (NAVK.test(k) || k.length === 1);
      if (!browse) { if (PEND && PEND.el === t) { clearTimeout(PEND.tm); PEND = null; } return; }
      e.stopImmediatePropagation();
      if (PEND && PEND.el !== t) commit("other");
      if (!PEND) {
        PEND = { el: t, id: t.id || "", v0: LK.v0 || "", v: t.value, tm: 0 };
      }
      PEND.v = t.value;
      clearTimeout(PEND.tm);
      PEND.tm = setTimeout(() => commit("idle"), 1500);
      cnt("kbdHold");
    } catch (x) { err("kbdChange", x); }
  }, true);
  D.addEventListener("input", (e) => { try { if (PEND && e.target === PEND.el && e.isTrusted && !PASS) e.stopImmediatePropagation(); } catch (x) { /* 無視 */ } }, true);
  D.addEventListener("focusout", (e) => { try { if (PEND && e.target === PEND.el) commit("blur"); } catch (x) { err("kbdBlur", x); } }, true);

  // 22.16 の段（字の幅の測り方に穴がある）は外したまま。22.17 の段（V117NAV.fit）を使う
  try { if (W.V116NAV && W.V116NAV.opt) W.V116NAV.opt.fit = false; } catch (e) { err("v116", e); }
  wrapI18n();
  apply("load");
  if (D.readyState !== "complete") W.addEventListener("load", () => { wrapI18n(); apply("winload"); }, { once: true });
})();
