/* 22.21 nav（2026-12-18）：画面の側。決まりと切り替えは logic_v2221nav.js（window.V121NAV）
   foot  左のメニューのフッター（#sft・アプリの要素）の文字（トライアル環境／会社・残り◯日・Copyright）を、1行ずつ印の付いた span に包む（同じ文字の節をそのまま移す＝
         アプリの訳はそのまま効く）。見せるのは「残り◯日（◯/◯ まで）」の行だけ（CSS）。荷主の管理者（運営）の画面では何もしない。
         アプリが #sft を書き直す（buildNav／fwdNav）と包みが外れる → その直後（包んだ buildNav／fwdNav の後）と仕上げ（RDX.after）の後に包み直す。
   set   設定の画面（team／fteam）の .rd-p2 の頭に「文字の大きさ」「言語」「このアプリ」の3行。押すと上の帯の［Aa］・言葉の選ぶ欄と同じ動き。
   team  設定の画面の説明の文に印（.v121n-cut）を付ける（CSS で見せない）。押せる部品には付けない。外した文は V121NAV.cutLog に残す。
   いつ：読み込みの後・RDX.after（すぐ・0.5秒後・1.6秒後）・buildNav／fwdNav の後・言葉の切り替え・V121NAV.apply。見張り・繰り返しのタイマーは作らない。同じ値は書かない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V121NAV;
  if (!V || !V.__v121nav || V.__rd) return;
  V.__rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const curKey = () => { try { const R = W.RDX; return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } };
  const navOn = () => H.classList.contains("rd-nav") && !D.body.classList.contains("locked");
  const nz = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  const isAdmin = () => { try { return typeof SES !== "undefined" && !!SES && SES.t === "admin"; } catch (e) { return false; } }; // eslint-disable-line no-undef
  const isFwd = () => { try { const R = W.RDX; return !!(R && R.isFwd && R.isFwd()); } catch (e) { return false; } };
  const seen = (e) => { try { return !!e && (e.checkVisibility ? e.checkVisibility() : e.getClientRects().length > 0); } catch (x) { return false; } };
  const attr = (e, k, v) => { if (e.getAttribute(k) !== v) e.setAttribute(k, v); };
  const txt = (e, t) => { if (e.textContent !== t) e.textContent = t; };

  /* ───── foot ───── */
  const REST = /\d{1,2}\s*\/\s*\d{1,2}/; // 残り◯日（3/18 まで）の行＝日付のある行（言葉を切り替えても日付の形は同じ）
  function foot() {
    const sft = D.getElementById("sft");
    const want = on("foot") && !isAdmin();
    if (H.classList.contains("v121nft") !== want) H.classList.toggle("v121nft", want);
    if (!sft || !want) return;
    let n = 0;
    Array.from(sft.childNodes).forEach((x) => {
      if (x.nodeType !== 3 || !nz(x.nodeValue)) return;
      const s = D.createElement("span");
      s.className = "v121n-ft";
      sft.replaceChild(s, x);
      s.appendChild(x);
      n++;
    });
    sft.querySelectorAll(":scope > span.v121n-ft").forEach((s) => {
      const r = REST.test(s.textContent || "");
      if (s.classList.contains("v121n-rest") !== r) s.classList.toggle("v121n-rest", r);
    });
    if (n) cnt("footWrap");
  }
  V.foot = foot;

  /* ───── set：設定の画面の3行 ───── */
  function densGet() { try { return typeof ux32DensGet === "function" ? ux32DensGet() : "std"; } catch (e) { return "std"; } } // eslint-disable-line no-undef
  function densSet(v) {
    try { if (typeof ux32DensSet === "function") ux32DensSet(v); } catch (e) { err("dens", e); } // eslint-disable-line no-undef
    cnt("dens");
    paintSet();
  }
  function langSet(v) {
    try {
      const s = D.getElementById("lang");
      if (!s || s.value === v) return;
      if (![...s.options].some((o) => o.value === v)) return;
      s.value = v;
      s.dispatchEvent(new Event("change", { bubbles: true }));
      cnt("lang");
    } catch (e) { err("lang", e); }
  }
  function verText() {
    try {
      if (typeof v90docVer === "function") { const x = v90docVer(); if (x && (x.v || x.b)) return "版 " + (x.v || "—") + (x.b ? "（build " + x.b + "）" : ""); } // eslint-disable-line no-undef
    } catch (e) { /* 無視 */ }
    const e = D.getElementById("v90ver");
    return e ? nz(e.textContent) : "";
  }
  const VERL = ["版", "Version", "版本", "Versión"];
  function mkBtn(k, label, pressed, act) {
    const b = D.createElement("button");
    b.type = "button";
    b.setAttribute("data-v121n", act + ":" + k);
    b.setAttribute("data-noi18n", "1");
    b.textContent = label;
    b.setAttribute("aria-pressed", String(pressed));
    return b;
  }
  function row(cls, label, kids) {
    const r = D.createElement("div");
    r.className = "v121n-row " + cls;
    const b = D.createElement("b");
    b.textContent = label;
    r.appendChild(b);
    const g = D.createElement("div");
    g.className = "v121n-seg";
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", label);
    kids.forEach((k) => g.appendChild(k));
    r.appendChild(g);
    return r;
  }
  function buildCard() {
    const c = D.createElement("section");
    c.className = "v121n-set";
    c.setAttribute("data-noi18n", "1");
    c.setAttribute("data-v121n", "set");
    c.appendChild(row("v121n-dens", "", ["comfy", "std", "compact"].map((k) => mkBtn(k, "", false, "dens"))));
    c.appendChild(row("v121n-lang", "", ["ja", "en", "zh", "es"].map((k) => mkBtn(k, V.T.langL[k], false, "lang"))));
    const p = D.createElement("p");
    p.className = "v121n-app";
    p.appendChild(D.createElement("b"));
    p.appendChild(D.createElement("span"));
    c.appendChild(p);
    c.addEventListener("click", (e) => {
      try {
        const b = e.target && e.target.closest ? e.target.closest("button[data-v121n]") : null;
        if (!b) return;
        const [a, k] = (b.getAttribute("data-v121n") || "").split(":");
        if (a === "dens") densSet(k);
        else if (a === "lang") langSet(k);
      } catch (x) { err("click", x); }
    });
    cnt("cardNew");
    return c;
  }
  let card = null;
  function paintSet() {
    if (!card) return;
    try {
      const d = densGet(), l = V.lang();
      const rd = card.querySelector(".v121n-dens"), rl = card.querySelector(".v121n-lang");
      txt(rd.querySelector("b"), M(V.T.dens));
      attr(rd.querySelector(".v121n-seg"), "aria-label", M(V.T.dens));
      rd.querySelectorAll("button[data-v121n]").forEach((b) => {
        const k = b.getAttribute("data-v121n").split(":")[1];
        txt(b, M(V.T.densL[k]));
        attr(b, "aria-pressed", String(k === d));
      });
      txt(rl.querySelector("b"), M(V.T.lang));
      attr(rl.querySelector(".v121n-seg"), "aria-label", M(V.T.lang));
      const ls = D.getElementById("lang");
      const has = (k) => !!(ls && [...ls.options].some((o) => o.value === k));
      rl.querySelectorAll("button[data-v121n]").forEach((b) => {
        const k = b.getAttribute("data-v121n").split(":")[1];
        attr(b, "aria-pressed", String(k === l));
        if (b.hidden !== !has(k)) b.hidden = !has(k);
      });
      // このアプリ：荷主向け／物流会社向け・版（build）・Copyright・［今の版を開く］（左のメニューの下から移した物）
      const p = card.querySelector(".v121n-app");
      txt(p.querySelector("b"), M(V.T.app));
      const mode = isFwd() ? M(["物流会社向け", "For forwarders", "物流公司版", "Para transitarios"]) : M(["荷主向け", "For shippers", "货主版", "Para exportadores"]);
      let ver = verText();
      if (ver && l !== "ja") ver = ver.replace(/^版 /, M(VERL) + " ");
      txt(p.querySelector("span"), [mode, ver, "Copyright © 2026, STANDAGE, Inc."].filter(Boolean).join("・"));
      const old = D.querySelector("#sft a.v118n-old");
      let a = p.querySelector("a");
      if (old) {
        if (!a) { a = D.createElement("a"); a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-v121n", "old"); p.appendChild(D.createTextNode(" ")); p.appendChild(a); }
        attr(a, "href", old.getAttribute("href") || "current.html");
        txt(a, M(V.T.old));
      } else if (a) { if (a.previousSibling && a.previousSibling.nodeType === 3) a.previousSibling.remove(); a.remove(); }
    } catch (e) { err("paintSet", e); }
  }
  function setCard() {
    const k = curKey();
    const w = D.getElementById("well");
    const want = on("set") && (k === "team" || k === "fteam") && navOn() && !!w && !isAdmin();
    D.querySelectorAll('section[data-v121n="set"]').forEach((x) => { if (!want || x !== card || !w.contains(x)) { x.remove(); cnt("cardOff"); } });
    if (!want) return;
    const p2 = w.querySelector(":scope > .rd-p2");
    const hero = w.querySelector(":scope > [data-rdhero]");
    if (!p2 && !hero) return;
    if (!card) card = buildCard();
    if (p2) { if (card.parentElement !== p2 || p2.firstElementChild !== card) { p2.insertBefore(card, p2.firstElementChild); cnt("cardPut"); } }
    else if (card.previousElementSibling !== hero) { hero.after(card); cnt("cardPut"); }
    paintSet();
  }
  V.setCard = setCard;

  /* ───── team：説明の文に印 ───── */
  V.cutLog = V.cutLog || {};
  function tilesSame(w, tc) {
    // .tm-cnt（参加中 n・招待中 n・停止中 n）と、上の「チームの概要」の札の数が同じか
    if (tc.querySelector(".v61cntc")) return false;
    const t = nz(tc.textContent);
    const m = t.match(/参加中\s*(\d+).*招待中\s*(\d+).*停止中\s*(\d+)/);
    if (!m) return false;
    const tile = (re) => { const x = [...w.querySelectorAll(".rd-p2 .k-tile")].find((e) => re.test(nz((e.querySelector(".k-tl") || {}).textContent))); const n = x && x.querySelector(".k-tn"); return n ? (nz(n.firstChild && n.firstChild.nodeType === 3 ? n.firstChild.nodeValue : n.textContent).match(/\d+/) || [""])[0] : null; };
    const a = tile(/^(参加中のメンバー|参加中)$/), b = tile(/^招待中$/), c = tile(/^停止中$/);
    return a === m[1] && b === m[2] && c === m[3];
  }
  // 22.13 のログインとセキュリティの欄（#v80sec）は、アプリが言葉ごとの文を自分で書く（訳の元の文を持たない）＝その辞書（V80ADM_T）の4つの言葉の頭で見分ける
  function v80(key) {
    try {
      const T = typeof V80ADM_T !== "undefined" ? V80ADM_T : null; // eslint-disable-line no-undef
      const x = T && T[key];
      return x ? ["ja", "en", "zh", "es"].map((l) => nz(String(x[l] || "").split("{")[0]).slice(0, 24)).filter((y) => y.length >= 4) : [];
    } catch (e) { return []; }
  }
  const hasPre = (t, key) => !!key && v80(key).some((y) => t.indexOf(y) === 0);
  const m2 = (re, key, t) => (re && re.test(t)) || hasPre(t, key);
  function ok(r, e, w) {
    const t = nz(I18Norig(e));
    if ((r.re || r.dk) && !m2(r.re, r.dk, t)) return false;
    if (r.head || r.hk) { const b = e.querySelector(":scope > b"); if (!b || !m2(r.head, r.hk, nz(I18Norig(b)))) return false; }
    if (r.body || r.bk) { const p = e.querySelector(":scope > p"); if (!p || !m2(r.body, r.bk, nz(I18Norig(p)))) return false; }
    if (r.btn) { const b = w.querySelector(r.btn); if (!b || !seen(b)) return false; }
    if (r.tiles && !tilesSame(w, e)) return false;
    if (e.matches("button, a, input, select, textarea") || e.querySelector("button, a[href], input, select, textarea")) return false; // 押せる物は外さない
    return true;
  }
  // 言葉を切り替えた後も、元の日本語の文で見分ける（アプリの訳は文字の節の元の文を I18N.orig に持つ）
  function I18Norig(e) {
    try {
      const I = typeof I18N !== "undefined" ? I18N : null; // eslint-disable-line no-undef
      if (!I || !I.orig || I.lang === "ja") return e.textContent;
      let s = "";
      const tw = D.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) s += I.orig.has(n) ? I.orig.get(n) : n.nodeValue;
      return s;
    } catch (x) { return e.textContent; }
  }
  function cut() {
    const k = curKey();
    const w = D.getElementById("well");
    if (!w || !(k === "team" || k === "fteam") || !navOn() || isAdmin()) return;
    if (!on("team")) return; // 印は残してよい（CSS は <html> の v121ntm で効く）
    const hit = {};
    V.CUT.forEach((r) => {
      if (!new RegExp("^(" + r.k + ")$").test(k)) return;
      if (r.withId) return;
      w.querySelectorAll(r.sel).forEach((e) => {
        if (e.closest('section[data-v121n="set"]')) return;
        if (!ok(r, e, w)) return;
        hit[r.id] = 1;
        if (!e.classList.contains("v121n-cut")) { e.classList.add("v121n-cut"); cnt("cut"); }
        if (!V.cutLog[k + "|" + r.id]) V.cutLog[k + "|" + r.id] = { id: r.id, k, cls: r.cls, dest: r.dest, text: nz(I18Norig(e)).slice(0, 300) };
      });
    });
    // 外した文に付いていた区切り（縦の線）
    V.CUT.filter((r) => r.withId && hit[r.withId] && new RegExp("^(" + r.k + ")$").test(k)).forEach((r) => {
      w.querySelectorAll(r.sel).forEach((e) => { if (!e.classList.contains("v121n-cut")) { e.classList.add("v121n-cut"); cnt("cut"); } });
    });
  }
  V.cut = cut;

  function pass(why) {
    try { foot(); setCard(); cut(); cnt("pass"); V.passLast = why || ""; } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tT = 0, tL1 = 0, tL2 = 0;
  const soon = (why) => { if (tT) return; tT = setTimeout(() => { tT = 0; pass(why); }, 0); };
  const late = () => {
    if (!tL1) tL1 = setTimeout(() => { tL1 = 0; pass("late"); }, 500);
    if (!tL2) tL2 = setTimeout(() => { tL2 = 0; pass("late2"); }, 1600);
  };
  V._onApply((why) => pass("apply:" + why));

  // アプリが #sft を書き直す関数の後に包み直す（22.20 の包みの外側＝ログアウトを置いた後）
  const wrapG = (name) => {
    try {
      const f = W[name];
      if (typeof f !== "function" || f.__v121nav) return false;
      const g = function () { const r = f.apply(this, arguments); try { foot(); } catch (e) { err(name, e); } return r; };
      Object.keys(f).forEach((x) => { if (/^__/.test(x) && !(x in g)) g[x] = f[x]; }); // ほかの層の「包んだ」印を引き継ぐ
      g.__v121nav = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  };
  ["buildNav", "fwdNav"].forEach(wrapG);
  const hookRD = () => {
    const R = W.RDX;
    if (!R || typeof R.after !== "function") return false;
    if (!R.after.__v121nav) {
      const a0 = R.after;
      const f = function () { const r = a0.apply(this, arguments); try { foot(); soon("after"); late(); } catch (e) { err("after", e); } return r; };
      Object.keys(a0).forEach((x) => { if (/^__/.test(x) && !(x in f)) f[x] = a0[x]; });
      f.__v121nav = 1;
      R.after = f;
    }
    return true;
  };
  if (!hookRD()) D.addEventListener("DOMContentLoaded", () => { hookRD(); soon("dcl"); }, { once: true });
  // 言葉の切り替え（上の帯の選ぶ欄・この画面のボタン）の後
  D.addEventListener("change", (e) => { try { if (e.target && e.target.id === "lang") { soon("lang"); late(); } } catch (x) { err("lang", x); } }, true);
  if (D.readyState !== "loading") soon("load"); else D.addEventListener("DOMContentLoaded", () => soon("load"), { once: true });
})();
