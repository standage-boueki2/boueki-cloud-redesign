/* 22.12 word（2026-12-09）：第23回 UAT 提案4・5・14・8。
   ① 略語に日本語を併記：画面ごとに、その略語が最初に出る1か所だけ、後ろに短い日本語を添える（例「FOB（本船渡し）」「T/T（銀行送金）」）。
      ・すぐ後ろか前に括弧の日本語がある所（「インコタームズ（取引条件）」「見積書（PI）」）は添えない（説明済み）。
      ・添える文字は空の印（span.w12-gl）の CSS（::before の content）で出す＝要素の文字（textContent・innerText）は変わらない。
        入力欄の値・選ぶ欄の値・PDF・英語の書類・AI への指示・コピーの文字・辞書のエンジン（22.07 zu）の文の照合・訳の照合・用語の印の判定に影響しない。
      ・添えない所：ボタン・リンク・入力欄・選ぶ欄・見出し（h1）・表の見出し（th）・ラベル・札・資料の見本（PI など）・AI の答え・やりとりの本文・外国語の欄・data-noterm・現在地バー・今日の1手・PI の札（pi の説明つき）・step の札。
      ・英語の画面では添えない。中国語・スペイン語の画面では、その言語の短い名前を添える。
   ② 押すと意味：用語の印（点線の語）の中に添えるので、添えた所を押しても今の説明の窓（1〜2行の意味）が出る。印の無い語は 22.07 zt の一覧に足した（logic_v2212word.js）。
   ③ 用語集へ1回で：説明の窓（#k-tp・#k7-tp）のボタンを「用語集で「FOB」を見る」にし、押すと用語集の画面（物流会社は用語集の窓）でその語を探した形で開き、その語の行を目立たせる。
      用語集に無い語（FCA・SWIFT/BIC・CE など）は用語集にも足す。
   ④ 文字の大きさの初期値：保存した好みの無い人だけ、画面の幅が 1320px 以上のとき「ゆったり」で始める（保存した好みは変えない・1319px 以下は 22.11 のまま）。メニューの「おすすめ」の書き方も合わせる。
   いつ動くか：画面を描いた後（RDX.after の 1.6秒後と 3秒後の1回ずつ。rd・zt の印が付いた後。画面が変わったら前の画面の分は取り消す）・押したとき・言語を変えたとき。見張り（MutationObserver）と繰り返しのタイマーは使わない。
   切り替え：V112WORD.sw = false で全部前のまま（添えた文字を外す・初期値は標準）。V112WORD.opt.gloss／link／font／menu = false で1つずつ外す。
     opt.max＝1画面の語の上限（0＝なし）・opt.inc = false で案件一覧・詳細の取引条件（pi の字面）には添えない・fontMinW＝ゆったりにする幅の下限。最後のエラーは V112WORD.err。数は V112WORD.n */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V112WORD === false) return;
  const V = (W.V112WORD = W.V112WORD && typeof W.V112WORD === "object" ? W.V112WORD : {});
  if (V.__v112word) return;
  V.__v112word = 1;
  V.opt = Object.assign({ gloss: true, link: true, font: true, terms: true, menu: true, max: 0, inc: true }, V.opt || {}); // max＝1画面に添える語の上限（0＝上限なし・画面の上から順）／inc＝案件一覧・案件の詳細の取引条件（「FOB 横浜（Yokohama）」）にも添える（UAT P1B の「案件一覧の FOB 横浜港」。字面〔textContent〕は変えない・false で pi の取引条件の字面には添えない）
  const INC = "[data-v109-inc],.v112pi-tpl";
  if (!V.fontDef) V.fontDef = "comfy";
  // ゆったり（.stage の zoom 1.12）を初期値にする画面の幅の下限。1200〜1319px は 22.11 の2段の段が狭くなり、表が段からはみ出す・見出しが細切れになる（chk_two 1200：はみ出し 0→52・細切れ 9→45）ので標準のまま。
  // 1199px 以下（1段・タブレット・スマホ）も 22.11 のまま（スマホ専用の画面は 17px で、この初期値と関係ない）。
  if (!V.fontMinW) V.fontMinW = 1320;
  V.n = Object.assign({ pass: 0, gl: 0, skipEx: 0, link: 0, go: 0, glAdd: 0, ms: 0, msMax: 0 }, V.n || {});
  V.err = V.err || null;
  let sw = V.sw == null ? true : V.sw !== false;
  const err = (k, e) => { try { V.err = "rd " + k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const RD = W.RDX;
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));

  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const L4 = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const ses = () => { try { return (RD && RD.G ? RD.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const locked = () => { try { return !!(RD && RD.locked && RD.locked()); } catch (e) { return true; } };
  const isAdm = () => { const S = ses(); return !!(S && S.t === "admin"); };
  const isFwd = () => { try { return !!(RD && RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };

  /* ───────── ① 併記 ───────── */
  const G = W.V112WORD_G || [];
  const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  let RX = null; const ALT = new Map(); const POST = new Map();
  function rx() {
    if (RX) return RX;
    const parts = [];
    G.forEach((x) => {
      (x.m || []).forEach((a) => {
        ALT.set(a, x);
        const ascii = /^[\x20-\x7E®⁻⁰-⁹]+$/.test(a);
        const head = /^[A-Za-z0-9]/.test(a);
        const pre = x.pre || (head ? "(?<![A-Za-z0-9\\-_/.＝=])" : "");
        const post = x.post || (/[A-Za-z0-9®⁻⁰-⁹]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "");
        if (post) POST.set(a, new RegExp("^" + ESC(a) + post));
        parts.push({ len: a.length, src: pre + ESC(a) + post, ascii });
      });
    });
    parts.sort((a, b) => b.len - a.len);
    RX = new RegExp(parts.map((p) => p.src).join("|"), "g");
    return RX;
  }
  const entryOf = (m) => ALT.get(m) || null;
  // 添えない所（22.07 zt の除外にそろえ、表の見出し・ラベル・押せる部品の中を足す。用語の印〔abbr〕の中は添える所）
  const SK = "script,style,textarea,input,select,option,button,a,code,pre,svg,summary,label,h1,th,thead,iframe,[contenteditable=''],[contenteditable='true'],[role=button],[role=tab],[role=status],[role=switch],[role=checkbox],[role=menuitem],.k-tag,.bb,.ci,[lang]:not([lang^=ja]),#k-tp,#k7-tp,#w12-tp,[data-z6],.z6-one,.zs-sum,.zs-fig,#rdjny,[data-noterm],.k-termhint,.k-termdemo,button[data-kact],a[data-kact],span[data-kact],div[data-kact],li[data-kact],"
    + ".v90gl,#v90gll,#k-gl,#k-gll," // 用語集そのもの（行ごとに説明がある）
    + ".v112pi-x,.v112pi-sv,.v112pi-ja,[data-v112pi-win],.v112s-bar," // pi の頼み（PI の札は pi の説明つき・見本の値の印・英語の住所・見本の PDF）と step の札
    + "#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,[role=log],[class*=msgbody],[class*=mbody],[class*=thread],[class*=dmsg],.msg,.growlog,.k-tl,.k-cdmsgs,[data-z7uo],[data-z7ud],[data-z7uph]";
  const MARK = ".k-term,.k7-term,.tm,.v54term";
  const JA = /[぀-ヿ一-鿿々]/;
  const shown = (e) => { try { return !!e && (e.checkVisibility ? e.checkVisibility() : e.getClientRects().length > 0); } catch (x) { return false; } };
  // テキストの前後の文字（同じ塊の中で、ノードをまたいで）
  function blockOf(n, w) { const pe = n.parentElement; const b = pe && pe.closest("p,li,td,dd,dt,div,section,h2,h3,h4,h5,h6,span.rd-chip"); return b && w.contains(b) ? b : w; }
  function around(node, s, e, w) {
    const b = blockOf(node, w);
    const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    let before = "", after = "", seen = false;
    for (let t = tw.nextNode(); t; t = tw.nextNode()) {
      if (t === node) { before += t.data.slice(0, s); after += t.data.slice(e); seen = true; continue; }
      if (!seen) before += t.data; else { after += t.data; if (after.length > 40) break; }
    }
    return { before: before.slice(-40), after: after.slice(0, 40) };
  }
  function explained(x, m, ctx) {
    const a = ctx.after, b = ctx.before;
    // 後ろに括弧の日本語（「B/L（船荷証券）」「インコタームズ（取引条件）」）
    if (/^\s*[（(][^）)]{0,40}?[぀-ヿ一-鿿]/.test(a)) return true;
    // 後ろに「＝日本語」「：日本語」
    if (/^\s*[＝=]\s*[぀-ヿ一-鿿]/.test(a)) return true;
    // 括弧の中にこの語だけで、すぐ前の日本語が説明（「見積書（PI）」「船荷証券（B/L）」）
    if (/[（(]\s*$/.test(b) && /^\s*[）)]/.test(a)) {
      const pre = b.replace(/[（(]\s*$/, "").slice(-16);
      if ((x.ex || []).concat([x.ja]).some((w) => w && pre.indexOf(w) >= 0)) return true;
      if (x.k === "PI" || x.k === "CI" || x.k === "S/I" || x.k === "B/L" || x.k === "COA" || x.k === "SDS" || x.k === "PIF" || x.k === "CPSR" || x.k === "MOQ" || x.k === "CFS" || x.k === "PL" || x.k === "AWB") return JA.test(pre.slice(-1)); // 書類の名前は日本語の名前の後ろの括弧なら説明済み
    }
    // すぐ前に説明の日本語（「本船渡し FOB」など）
    const pre2 = b.slice(-10);
    if ((x.ex || []).some((w) => w && w.length >= 2 && pre2.indexOf(w) >= 0)) return true;
    return false;
  }
  // 括弧の中にこの語だけのとき（「課税価格（CIF）」→「課税価格（CIF＝運賃保険料込み）」。括弧が重ならないように）
  function inParen(ctx) { return /[（(]\s*$/.test(ctx.before) && /^\s*[）)]/.test(ctx.after); }
  function glossText(x, l, inP) {
    const s = l === "zh" ? x.zh : l === "es" ? x.es : x.ja;
    if (!s) return "";
    if (l === "es") return inP ? " = " + s : " (" + s + ")";
    return inP ? "＝" + s : "（" + s + "）";
  }
  function removeAll(root) {
    const ps = new Set();
    $$(".w12-gl", root || D).forEach((g) => { if (g.parentNode) ps.add(g.parentNode); g.remove(); });
    ps.forEach((p) => { try { p.normalize(); } catch (e) { /* 無視 */ } });
  }
  let busy = false;
  function pass() {
    if (busy) return 0;
    const w = D.getElementById("well");
    if (!w) return 0;
    if (!sw || V.opt.gloss === false || locked() || isAdm() || lang() === "en") { if (D.querySelector(".w12-gl")) removeAll(); return 0; }
    busy = true;
    const t0 = performance.now(); let made = 0;
    try {
      const l = lang();
      // 先に、22.07 zt の「？」の残りを付けてもらう（印の中に添えるため。zt は付け済みの文字を覚えているので軽い）。
      // rd の点線の語（.k-term）は rd 自身の見直し（描いてから 0.7〜1.5秒）に任せ、この見直しはその後（1.6秒）にする（rd の見直しは毎回全文を見るので、ここからは呼ばない）
      try { if (W.V107ztAPI && W.V107ztAPI.termRun) W.V107ztAPI.termRun(); } catch (e) { /* 無視 */ }
      // 言語が変わった印は外して付け直す
      $$(".w12-gl", w).forEach((g) => { if (g.getAttribute("data-w12l") !== l) { const p = g.parentNode; g.remove(); if (p) p.normalize(); } });
      const done = new Set();
      $$(".w12-gl", w).forEach((g) => { if (shown(g.parentElement)) done.add(g.getAttribute("data-w12")); });
      // 説明済みと決めた語（この画面）
      const exd = new Set();
      const re = rx();
      const tw = D.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      const todo = [];
      for (let t = tw.nextNode(); t; t = tw.nextNode()) {
        const v = t.data;
        if (!v || v.length < 2) continue;
        re.lastIndex = 0;
        if (!re.test(v)) continue;
        const pe = t.parentElement; if (!pe) continue;
        const sk = pe.closest(SK) || (V.opt.inc === false ? pe.closest(INC) : null);
        if (sk && w.contains(sk)) continue;
        if (pe.closest(".w12-gl")) continue;
        if (l !== "ja" && /[぀-ヿ]/.test(v)) continue; // 訳される前の日本語の文（訳の照合を崩さない）
        re.lastIndex = 0; let m; const hits = []; let g = 0;
        while ((m = re.exec(v)) && g++ < 20) {
          const x = entryOf(m[0]); if (!x) continue;
          const key = x.same || x.k;
          if (done.has(key) || exd.has(key)) continue;
          hits.push([m.index, m[0], x, key]);
        }
        if (!hits.length) continue;
        if (!shown(pe)) continue; // 畳まれている・隠れている（開いたら付ける）
        for (const [ix, s, x, key] of hits) {
          if (done.has(key) || exd.has(key)) continue;
          const ctx = around(t, ix, ix + s.length, w);
          // 後ろの文字が別のノード（印の外）に続くときも、続いてはいけない文字を確かめる（「PI 966」＝航空の梱包の番号で、見積書ではない）
          const pr = POST.get(s); if (pr && !pr.test(s + ctx.after)) continue;
          if (explained(x, s, ctx)) { exd.add(key); V.n.skipEx++; continue; }
          if (V.opt.max > 0 && done.size >= V.opt.max) break;
          todo.push([t, ix, s, x, key, inParen(ctx)]);
          done.add(key);
        }
      }
      // 書く段：後ろから（同じノードの前の位置がずれないように）
      for (let i = todo.length - 1; i >= 0; i--) {
        const [t, ix, s, x, key, inP] = todo[i];
        if (!t.parentNode) continue;
        const txt = glossText(x, l, inP); if (!txt) continue;
        const sp = D.createElement("span");
        sp.className = "w12-gl"; sp.setAttribute("data-w12", key); sp.setAttribute("data-w12gl", txt); sp.setAttribute("data-w12l", l); if (s !== key) sp.setAttribute("data-w12s", s); // 画面に出ている書き方（英語・中国語・スペイン語の画面では「Incoterms」など）
        const mk = t.parentElement.closest(MARK);
        if (mk && w.contains(mk) && mk.textContent.trim() === t.data.trim() && ix === t.data.indexOf(s)) {
          mk.appendChild(sp); // 用語の印の中（押すと今の説明の窓）
          sp.classList.add("w12-in");
        } else {
          const end = ix + s.length;
          if (end < t.data.length) t.splitText(end);
          t.parentNode.insertBefore(sp, t.nextSibling);
        }
        made++;
      }
      V.n.gl += made;
    } catch (e) { err("pass", e); } finally {
      busy = false; V.n.pass++;
      const dt = Math.round((performance.now() - t0) * 10) / 10; V.n.ms = dt; if (dt > V.n.msMax) V.n.msMax = dt;
    }
    return made;
  }
  V.pass = pass;
  // いま画面に添えている語の一覧（試験・確かめ用）
  V.list = function () { return $$("#well .w12-gl").filter((g) => shown(g.parentElement)).map((g) => ({ k: g.getAttribute("data-w12"), t: g.getAttribute("data-w12gl"), inMark: g.classList.contains("w12-in") })); };
  // 印の無い所（表のマスなど）は、その次の見直しで印が付いたら印の中へ移す
  function settle() {
    try {
      $$("#well .w12-gl:not(.w12-in)").forEach((g) => {
        const p = g.previousSibling;
        if (p && p.nodeType === 1 && p.matches && p.matches(MARK) && !p.querySelector(".w12-gl")) { p.appendChild(g); g.classList.add("w12-in"); }
      });
    } catch (e) { err("settle", e); }
  }
  let t1 = 0, t2 = 0, t3 = 0, t4 = 0;
  let lastK = null;
  // 見直しは、ブラウザの手が空いた時に（押した直後の描き始め・入力の処理に重ねない。遅くても 1.2秒で動く）
  const idle = (f) => { try { if (W.requestIdleCallback) { W.requestIdleCallback(() => { try { f(); } catch (e) { err("idle", e); } }, { timeout: 1200 }); return; } } catch (e) { /* 無い時はそのまま */ } f(); };
  const run = () => idle(() => { pass(); settle(); });
  function soon(fast) {
    if (fast) { if (!t3) t3 = setTimeout(() => { t3 = 0; run(); }, 1000); if (!t4) t4 = setTimeout(() => { t4 = 0; idle(settle); }, 2600); return; }
    // 画面が変わったら、前の画面のための見直しは取り消して、新しい画面の時刻で数え直す
    //   （速さ：続けて画面を切り替えたとき、前の画面の見直しが次の画面の描き始めに重ならないように。同じ画面の描き直しでは延ばさない）
    const k = curKey();
    if (k !== lastK) { lastK = k; [t1, t2, t3, t4].forEach((x) => { if (x) clearTimeout(x); }); t1 = t2 = t3 = t4 = 0; }
    // rd・zt の印（描いてから 0.6〜1.5秒）の後に1回、遅れて描かれる所のためにもう1回
    if (!t1) t1 = setTimeout(() => { t1 = 0; run(); }, 1600);
    if (!t2) t2 = setTimeout(() => { t2 = 0; idle(() => { pass(); settle(); glossApply(); }); }, 3000);
    if (!t4) t4 = setTimeout(() => { t4 = 0; idle(settle); }, 4200);
  }
  V.soon = soon;

  /* ───────── ② ③ 説明の窓に「用語集で〇〇を見る」・押すと用語集のその語へ ───────── */
  const LBL = (k) => L4(`用語集で「${k}」を見る`, `See "${k}" in the glossary`, `在术语表中查看“${k}”`, `Ver «${k}» en el glosario`);
  // 窓の語の、画面に出ている書き方（日本語の画面は用語の名前・ほかの言語は印の文字）
  function shownOfTp(id, k) {
    if (lang() === "ja") return k;
    const ab = D.querySelector(`[aria-describedby="${id}"]`);
    const t = ab ? String(ab.textContent || "").trim() : "";
    return t && t.length <= 40 && !/[぀-ヿ]/.test(t) ? t : k;
  }
  function keyOfTp(id) {
    const ab = D.querySelector(`[aria-describedby="${id}"]`);
    if (!ab) return "";
    if (id === "k7-tp") {
      try { const T = W.V107ztAPI && W.V107ztAPI.terms ? W.V107ztAPI.terms() : W.V107ZT_TERMS || []; const x = T[+ab.getAttribute("data-k7")]; if (x) return x.k; } catch (e) { /* 無視 */ }
    }
    return String(ab.getAttribute("data-kterm") || ab.getAttribute("data-term") || ab.textContent || "").trim();
  }
  function tpLink() {
    if (!sw || V.opt.link === false) return;
    try {
      const a = D.getElementById("k-tp");
      if (a && !a.hasAttribute("data-w12")) {
        const k = keyOfTp("k-tp");
        const b = a.querySelector("[data-kgloss]");
        if (k && b) {
          a.setAttribute("data-w12", "1");
          b.setAttribute("data-w12go", k);
          const sk = shownOfTp("k-tp", k); if (sk !== k) b.setAttribute("data-w12s", sk);
          // 文字だけ差し替える（絵〔svg〕は残す）
          let tn = null; b.childNodes.forEach((c) => { if (c.nodeType === 3 && c.data.trim()) tn = c; });
          if (tn) tn.data = LBL(sk); else b.appendChild(D.createTextNode(LBL(sk)));
          V.n.link++;
        }
      }
      const z = D.getElementById("k7-tp");
      if (z && !z.hasAttribute("data-w12")) {
        const k = keyOfTp("k7-tp");
        if (k) {
          z.setAttribute("data-w12", "1");
          const d = D.createElement("div"); d.className = "k-tpgo w12-tpgo";
          const b = D.createElement("button"); b.type = "button"; b.className = "k-link w12-go"; b.setAttribute("data-kgloss", "1"); b.setAttribute("data-w12go", k);
          const sk = shownOfTp("k7-tp", k); if (sk !== k) b.setAttribute("data-w12s", sk);
          b.textContent = LBL(sk);
          d.appendChild(b); z.appendChild(d);
          // 窓が画面の下にはみ出すときは上へ（今の窓の置き方と同じ考え）
          const r = z.getBoundingClientRect();
          if (r.bottom > innerHeight - 8) z.style.top = Math.max(8, Math.round(innerHeight - 8 - r.height)) + "px";
          V.n.link++;
        }
      }
    } catch (e) { err("tpLink", e); }
  }
  V.tpLink = tpLink;
  // 用語集の行の名前（「FOB（本船渡し）」の FOB など）
  const nameOf = (li) => String(((li.querySelector("b") || {}).textContent) || "").trim();
  const sameName = (n, k) => { const a = n.replace(/\s/g, "").toLowerCase(), b = k.replace(/\s/g, "").toLowerCase(); return a === b || a.indexOf(b + "（") === 0 || a.indexOf(b + "(") === 0 || (b.length >= 3 && a.indexOf(b) === 0 && !/[a-z0-9]/.test(a.charAt(b.length))); };
  function aliasesOf(k) {
    const out = [k];
    const x = G.find((y) => y.k === k || (y.m || []).indexOf(k) >= 0);
    if (x) { out.push(x.k); (x.m || []).forEach((a) => out.push(a)); if (x.same) out.push(x.same); }
    try { (W.V107ZT_TERMS || []).forEach((z) => { if (z && (z.k === k || (z.lat || []).indexOf(k) >= 0)) { out.push(z.k); (z.lat || []).forEach((a) => out.push(a)); (z.ja_al || []).forEach((a) => out.push(a)); } }); } catch (e) { /* 無視 */ }
    return Array.from(new Set(out.filter(Boolean)));
  }
  // 用語集に無い語を足す（説明は zt の一覧〔この層で足した語を含む〕の日本語）
  function meanJa(x) {
    try {
      const Z = W.V107ZT_TERMS || [];
      const z = Z.find((y) => y && (y.k === x.k || (y.lat || []).some((a) => (x.m || []).indexOf(a) >= 0)));
      return z && z.t && z.t.ja ? String(z.t.ja) : "";
    } catch (e) { return ""; }
  }
  function glAdd(ul, head, fmt) {
    if (!ul || ul.hasAttribute("data-w12a")) return 0;
    ul.setAttribute("data-w12a", "1");
    const lis = () => $$(":scope > li", ul);
    const names = lis().map(nameOf);
    let n = 0;
    G.forEach((x) => {
      if (x.same) return;
      const al = aliasesOf(x.k);
      if (names.some((nm) => al.some((a) => sameName(nm, a)))) return;
      const s = meanJa(x); if (!s) return;
      const nm = x.k + "（" + x.ja + "）";
      const li = D.createElement("li");
      li.className = "w12-gladd";
      li.dataset.q = (nm + " " + al.join(" ") + " " + s).toLowerCase();
      const b = D.createElement("b"); b.textContent = nm;
      const p = D.createElement("p"); p.textContent = s;
      li.appendChild(b); li.appendChild(p);
      const next = lis().find((y) => nameOf(y).localeCompare(nm, "ja") > 0);
      ul.insertBefore(li, next || null);
      names.push(nm); n++;
    });
    if (n && head) head.textContent = head.textContent.replace(/（\d+語）/, `（${lis().length}語）`);
    V.n.glAdd += n;
    return n;
  }
  let pend = null;
  function glossApply() {
    try {
      if (!sw || V.opt.link === false) return false;
      // 用語集の画面（荷主）・用語集の窓（物流会社）に、無い語を足す
      const ul = D.getElementById("v90gll"), ulF = D.getElementById("k-gll");
      if (ul) glAdd(ul, D.getElementById("v90glt"));
      if (ulF) glAdd(ulF, D.querySelector("#k-gl .k-glhd p"));
      if (!pend) return false;
      if (Date.now() - pend.t > 8000) { pend = null; return false; }
      const box = ulF && shown(ulF) ? ulF : ul;
      const q = box === ulF ? D.getElementById("k-glq") : D.getElementById("v90glq");
      if (!box || !q) return false;
      const k = pend.k, sk = pend.s; pend = null;
      q.value = sk && lang() !== "ja" ? sk : k; // ほかの言語の画面では、画面に出ている書き方で探す
      q.dispatchEvent(new Event("input", { bubbles: true }));
      const al = aliasesOf(k);
      $$(".w12-hit", box).forEach((li) => li.classList.remove("w12-hit"));
      let li = $$(":scope > li", box).find((y) => al.some((a) => sameName(nameOf(y), a)));
      if (!li) li = $$(":scope > li", box).find((y) => !y.hidden);
      if (li) {
        li.hidden = false;
        li.classList.add("w12-hit");
        if (!li.hasAttribute("tabindex")) li.setAttribute("tabindex", "-1");
        const det = li.querySelector("details"); if (det) det.open = true;
        try { li.scrollIntoView({ block: "center" }); } catch (e) { li.scrollIntoView(); }
        try { li.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
        V.n.go++;
      }
      return true;
    } catch (e) { err("glossApply", e); return false; }
  }
  V.glossApply = glossApply;
  V.goGloss = function (k, s) { pend = { k, s: s || "", t: Date.now() }; try { if (RD && RD.goKey) RD.goKey("gloss"); } catch (e) { err("goGloss", e); } tryApply(); };
  let ta = 0, tn = 0;
  function tryApply() { // 用語集が描かれるまで待つ（最長 3秒・押した後の1回だけ）
    clearTimeout(ta); tn = 0;
    const step = () => { ta = 0; if (glossApply() || !pend || ++tn > 12) return; ta = setTimeout(step, 250); };
    ta = setTimeout(step, 150);
  }

  /* ───────── 印の無い所に添えた語を押したとき（印の外）＝小さな説明の窓 ───────── */
  function tpClose() { const d = D.getElementById("w12-tp"); if (d) d.remove(); }
  function meanOf(k, l) {
    try {
      const T = W.V107ztAPI && W.V107ztAPI.terms ? W.V107ztAPI.terms() : W.V107ZT_TERMS || [];
      const al = aliasesOf(k);
      const z = T.find((y) => y && (al.indexOf(y.k) >= 0 || (y.lat || []).some((a) => al.indexOf(a) >= 0)));
      if (z && z.t) return String(z.t[l] || z.t.ja || "");
      if (l === "ja" && RD && RD.termDict) { const d = RD.termDict(); for (const a of al) if (d[a] && d[a].s) return String(d[a].s); }
    } catch (e) { /* 無視 */ }
    return "";
  }
  function tpOpen(g) {
    tpClose();
    const k = g.getAttribute("data-w12"), l = lang();
    const s = meanOf(k, l);
    const d = D.createElement("div"); d.id = "w12-tp"; d.setAttribute("role", "tooltip");
    const sk = g.getAttribute("data-w12s") || k;
    const b = D.createElement("b"); b.textContent = sk + (g.getAttribute("data-w12gl") || "");
    d.appendChild(b);
    if (s) { const p = D.createElement("p"); p.textContent = s; d.appendChild(p); }
    const gd = D.createElement("div"); gd.className = "k-tpgo w12-tpgo";
    const bt = D.createElement("button"); bt.type = "button"; bt.className = "k-link w12-go"; bt.setAttribute("data-kgloss", "1"); bt.setAttribute("data-w12go", k); if (sk !== k) bt.setAttribute("data-w12s", sk); bt.textContent = LBL(sk);
    gd.appendChild(bt); d.appendChild(gd);
    D.body.appendChild(d);
    const r = g.getBoundingClientRect(), Wd = Math.min(340, innerWidth - 24);
    d.style.width = Wd + "px";
    const left = Math.max(12, Math.min(r.left, innerWidth - Wd - 12)); let top = r.bottom + 8;
    const h = d.offsetHeight; if (top + h > innerHeight - 8 && r.top - h - 8 > 8) top = r.top - h - 8;
    d.style.left = Math.round(left) + "px"; d.style.top = Math.round(top) + "px";
  }

  /* ───────── ④ 文字の大きさの初期値（保存した好みの無い人だけ） ───────── */
  function saved() {
    try {
      const who = typeof ux32Who === "function" ? ux32Who() : ""; // eslint-disable-line no-undef
      return !!(localStorage.getItem("bc20_dens_" + who) || localStorage.getItem("bc20_dens"));
    } catch (e) { return true; }
  }
  V.saved = saved;
  const wide = () => { try { return (W.innerWidth || D.documentElement.clientWidth || 0) >= V.fontMinW; } catch (e) { return false; } };
  V.wide = wide;
  try {
    if (typeof W.ux32DensGet === "function" && !W.ux32DensGet.__v112word) {
      const g0 = W.ux32DensGet;
      const g1 = function () {
        const v = g0.apply(this, arguments);
        try { if (sw && V.opt.font !== false && v === "std" && !saved() && wide() && /^(comfy|compact)$/.test(V.fontDef)) return V.fontDef; } catch (e) { /* 無視 */ }
        return v;
      };
      g1.__v112word = 1; g1.__orig = g0;
      W.ux32DensGet = g1;
      try { ux32DensGet = g1; } catch (e) { /* 宣言の無い版 */ } // eslint-disable-line no-undef
    }
  } catch (e) { err("dens", e); }
  function densNow() { try { if (typeof ux32DensApply === "function") ux32DensApply(); } catch (e) { err("densApply", e); } } // eslint-disable-line no-undef
  V.densNow = densNow;
  // メニュー（上の帯の「文字の大きさ」）の書き方：初期値が「ゆったり」のときは、「おすすめ」を「ゆったり」に移す
  function menuFix() {
    try {
      if (!sw || V.opt.menu === false || V.opt.font === false || V.fontDef !== "comfy" || saved() || !wide()) return;
      const m = D.getElementById("k-densm"); if (!m || m.hasAttribute("data-w12")) return;
      m.setAttribute("data-w12", "1");
      const c = m.querySelector('[data-kdens="comfy"] small'), s = m.querySelector('[data-kdens="std"] small');
      if (c) c.textContent = L4("おすすめ（最初はこれ）。文字と余白を大きく", "Recommended (default). Larger text and spacing", "推荐（默认）。文字和间距更大", "Recomendado (predeterminado). Texto y espacios más grandes");
      if (s) s.textContent = L4("文字を少し小さく、1画面に多めに表示", "Slightly smaller text, more on one screen", "文字稍小，一屏显示更多", "Texto un poco más pequeño, más contenido por pantalla");
    } catch (e) { err("menu", e); }
  }

  /* ───────── 切り替え ───────── */
  function apply() {
    try {
      D.documentElement.classList.toggle("w12-off", !sw);
      if (!sw) { removeAll(); tpClose(); }
      densNow();
      if (sw) soon(true);
    } catch (e) { err("apply", e); }
  }
  try { Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } }); } catch (e) { err("sw", e); }
  V.apply = apply;

  /* ───────── いつ動くか ───────── */
  try {
    if (RD && typeof RD.after === "function" && !RD.after.__v112word) {
      const a0 = RD.after;
      const g = function () { const r = a0.apply(this, arguments); try { if (sw) { soon(false); if (pend) tryApply(); } } catch (x) { /* 無視 */ } return r; };
      g.__v112word = 1;
      RD.after = g;
    }
  } catch (e) { err("after", e); }
  D.addEventListener("click", (e) => {
    try {
      const t = e.target;
      if (!t || !t.closest) return;
      // 用語集へ（今の [data-kgloss] の処理〔用語集を開く〕の後で、その語を探した形にする）
      const go = t.closest("[data-w12go]");
      if (go && sw) { pend = { k: go.getAttribute("data-w12go"), s: go.getAttribute("data-w12s") || "", t: Date.now() }; tpClose(); tryApply(); return; }
      // 印の外に添えた語を押した → 小さな説明の窓
      const g = t.closest(".w12-gl:not(.w12-in)");
      if (g && sw && !g.parentElement.closest("button,a,[role=button],[data-onclick],[data-kact],summary,label")) {
        e.preventDefault(); e.stopPropagation();
        const pv = g.previousSibling;
        if (pv && pv.nodeType === 1 && pv.matches(MARK)) { pv.appendChild(g); g.classList.add("w12-in"); pv.click(); return; } // 印のすぐ後ろ＝その印の窓
        tpOpen(g); return;
      }
      if (!t.closest("#w12-tp")) tpClose();
      // 文字の大きさのメニュー（ボタンの処理が泡を止めるので、捕まえる段で印を付け、メニューができた後に直す）
      if (t.closest(".bar .k-dens")) { setTimeout(menuFix, 0); return; }
      // 説明の窓が開いた後（今の窓は、この前の処理〔同じ捕まえる段〕で開く）
      if (t.closest(MARK)) { tpLink(); return; }
      if (sw) soon(true);
    } catch (x) { err("click", x); }
  }, true);
  // 指を置いて開く窓（0.16〜0.18秒後に開く）にも、少し後に1回
  let th = 0;
  D.addEventListener("mouseover", (e) => { try { const t = e.target; if (!t || !t.closest || !t.closest(MARK)) return; clearTimeout(th); th = setTimeout(tpLink, 320); } catch (x) { /* 無視 */ } });
  D.addEventListener("keydown", (e) => { if (e.key === "Escape") tpClose(); if (e.key === "Enter" || e.key === " ") { const t = e.target; if (t && t.closest && t.closest(MARK)) setTimeout(tpLink, 0); } });
  D.addEventListener("change", (e) => { try { const t = e.target; if (t && (t.id === "lang" || t.id === "lang2")) { setTimeout(() => { pass(); settle(); }, 900); } } catch (x) { /* 無視 */ } }, true);
  W.addEventListener("scroll", () => { tpClose(); }, { passive: true, capture: true });
  // 窓の幅を変えて境目（V.fontMinW）をまたいだら、保存の無い人だけ文字の大きさを付け直す（0.3秒の間引き・繰り返しのタイマーは使わない）
  let rz = 0, lastWide = null;
  W.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { try { const x = wide(); if (x !== lastWide) { lastWide = x; if (sw && V.opt.font !== false && !saved()) densNow(); } } catch (e) { err("resize", e); } }, 300); }, { passive: true });
  apply();
})();
