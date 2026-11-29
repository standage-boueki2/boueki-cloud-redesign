/* ═══ v22.02 text（2026-11-22 改修一覧 No.559〜588 のうち「言葉・名前」）刷新版での見せ方の層（logic_v2202text.js・rd_v102text.css のあとに読む）
   No.559 はじめてガイド Ver.6.0（刷新版の画面で撮り直し）が guide/ に入ったので、「絵と道順は刷新前の配置です」の注記を外す（11/19 大森さんの決め D3）
          ・ログイン画面の「※ くわしい版の絵と道順は、刷新前の配置です」（rd_v92all.js r4c の fixHelp が足す small.k-r4c-gnote）
          ・困ったとき（ヘルプセンター）の「はじめてガイド（くわしい版）」の説明（同じ fixHelp が書き換えた small[data-r4c]）→ もとの「目次から、知りたいところだけ読めます（別のタブ）」
          ・「使い方を見る」で開くガイドの窓の下の帯（rd_v92all.js k92e の guideStrip の <small>「このガイドの絵と道順は、刷新前の配置で書かれています」）
   No.562 古い画面名を刷新版の名前に（表は logic_v2202text.js の v102textWords）。日本語の表示のときだけ、出た文字と title・aria-label を置き換える
   No.575 パスワードを作る窓の「0／128字」（logic_v2192misc の v92misc-cnt）を、ほかの注記（v65a-note）と同じ書式に（見た目は css）。字は「0／128文字」、英語などは訳す
   No.578・579 は No.562 と同じ表で置き換える
   No.581 メンバー・権限・セキュリティ：代表の「メール未登録」と長い注記を短く分かる言い方に／「登録している商品」の内訳の数え方と言い方
   No.569（大森さんの決め待ち）契約書関連の画面のいちばん上に「AI のレビューは法的助言ではありません…」を小さく1行。window.V102_569 = false で出さない
   インラインの onclick・style は書かない。書き換えは中身が変わったときだけ（同じ中身なら触らない）＝何度通っても同じ結果。 */
(function () {
  "use strict";
  if (window.__v102textRd) return;
  window.__v102textRd = 1;
  const V = window.V102TEXT || (window.V102TEXT = { v: "22.02", err: null, errs: [], n: {} });
  const err = (k, e) => { try { const m = "rd." + k + ": " + String((e && e.message) || e).slice(0, 180); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録できないときは何もしない */ } };
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || ja;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const setTxt = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const RD = window.RDX;
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const W = () => window.v102textWords;
  const ORIG = window.__v102textOrig || (window.__v102textOrig = new WeakMap());

  /* ───── No.559 「刷新前の配置」の注記を外す ───── */
  const GUIDE_SMALL = () => M("目次から、知りたいところだけ読めます（別のタブ）",
    "Read only what you need from the contents (new tab)",
    "可从目录中只阅读需要的部分（新标签页）",
    "Lea solo lo que necesite desde el índice (pestaña nueva)");
  const OLDNOTE = /刷新前の配置|previous layout|before the redesign|改版前的布局|diseño anterior/;
  function fix559() {
    try {
      // ログイン画面（と、ほかの所に出た同じ注記）
      $$(".k-r4c-gnote").forEach((n) => { n.remove(); cnt("559login"); });
      // ヘルプセンターの「はじめてガイド（くわしい版）」の説明
      $$('a[href^="guide"] small').forEach((s) => {
        if (!OLDNOTE.test(s.textContent || "")) return;
        s.setAttribute("data-noi18n", "1");
        setTxt(s, GUIDE_SMALL());
        cnt("559help");
      });
      // ガイドの窓の帯：注記の small を外す（帯の data-h はそのまま＝描き直しの合図にしない）
      const g = $("#v40gd .k92e-gd");
      if (g) {
        $$("small", g).forEach((s) => { if (OLDNOTE.test(s.textContent || "")) { s.remove(); cnt("559strip"); } });
        const b = $("b", g);
        if (b && /^刷新版での場所$/.test((b.textContent || "").trim())) b.textContent = "この画面の場所";
        if (b && /^刷新版の左メニュー$/.test((b.textContent || "").trim())) b.textContent = "左メニュー";
        const empty = !(g.textContent || "").trim();
        if (g.hidden !== empty) g.hidden = empty;
      }
    } catch (e) { err("559", e); }
  }

  /* ───── No.562・578・579 古い画面名の置き換え（日本語の表示のときだけ） ───── */
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|NOSCRIPT)$/;
  function renameNode(n) {
    const w = W(); if (!w) return;
    const v = n.nodeValue;
    if (!v || v.length < 4 || !w.HAS.test(v)) return;
    const p = n.parentNode;
    if (!p || SKIP.test(p.nodeName) || (p.isContentEditable)) return;
    const t = w.rename(v);
    if (t === v) return;
    if (!ORIG.has(n)) ORIG.set(n, v);
    n.nodeValue = t;
    cnt("562");
  }
  const ATTRS = ["title", "aria-label"];
  function renameAttrs(el) {
    const w = W(); if (!w || !el || el.nodeType !== 1) return;
    ATTRS.forEach((a) => {
      const v = el.getAttribute(a);
      if (!v || !w.HAS.test(v)) return;
      const t = w.rename(v);
      if (t !== v) { el.setAttribute(a, t); cnt("562attr"); }
    });
  }
  function renameTree(root) {
    if (!root || lang() !== "ja") return;
    try {
      if (root.nodeType === 3) { renameNode(root); return; }
      if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
      const w = W(); if (!w) return;
      if (root.nodeType === 1 && SKIP.test(root.nodeName)) return;
      // script・style の中（本体の大きなコード）は見ない
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: (x) => x.nodeType === 1 ? (SKIP.test(x.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT });
      let n; const L = [];
      while ((n = tw.nextNode())) { if (n.nodeValue && w.HAS.test(n.nodeValue)) L.push(n); }
      L.forEach(renameNode);
      if (root.nodeType === 1) renameAttrs(root);
      if (root.querySelectorAll) $$("[title],[aria-label]", root).forEach(renameAttrs);
    } catch (e) { err("562tree", e); }
  }

  /* ───── No.575 パスワードの字数 ───── */
  const PW = ["v65asetP1", "v65asetP2"];
  function fix575() {
    try {
      PW.forEach((id) => {
        const c = document.getElementById("v92misc-c-" + id);
        const el = document.getElementById(id);
        if (!c || !el) return;
        c.classList.add("k-v102pwcnt");
        const m = /^(\d+)／(\d+)字$/.exec((c.textContent || "").trim());
        if (!m) return;
        const n = m[1], max = m[2];
        setTxt(c, M(n + "／" + max + "文字", n + " / " + max + " characters", n + "／" + max + " 个字符", n + " / " + max + " caracteres"));
        c.setAttribute("data-noi18n", "1");
        cnt("575");
      });
    } catch (e) { err("575", e); }
  }
  // 入力のたびに本体（logic_v2192misc）が字数を書き直すので、その後（document まで上がってきたとき）に書式をそろえる
  document.addEventListener("input", (e) => { try { const t = e.target; if (t && PW.indexOf(t.id) >= 0) fix575(); } catch (x) { err("575in", x); } });

  /* ───── No.581 メンバー・権限・セキュリティ ───── */
  function teamInfo() {
    let rep = "", me = "";
    try { const a = typeof tmAcct === "function" ? tmAcct() : null; rep = a && typeof tmRep === "function" ? String(tmRep(a) || "") : ""; } catch (e) { rep = ""; } // eslint-disable-line no-undef
    try { me = typeof tmMe === "function" ? String((tmMe() || {}).name || "") : ""; } catch (e) { me = ""; } // eslint-disable-line no-undef
    if (!me) { try { me = String((typeof SES !== "undefined" && SES && SES.who) || ""); } catch (e) { me = ""; } } // eslint-disable-line no-undef
    return { rep, me, isRep: !!rep && !!me && rep === me };
  }
  const isSmp = (t) => !!t && (t.src === "sample" || t.src === "sample2" || !!t.v91smp);
  function fix581(w) {
    if (lang() !== "ja") return; // 英語などは訳の表のまま（言い方を変えるのは日本語の表示）
    try {
      const T = teamInfo();
      // 参加中の札の注記：「（ログイン中のあなたを含む・メンバーの一覧には、まだ入っていません）」
      $$(".v89cty-me", w).forEach((s) => { const t = T.isRep ? "（代表のあなた）" : "（あなたを含む）"; if (s.textContent !== t) { setTxt(s, t); cnt("581me"); } });
      // テキストの言い方（長い注記・文の崩れ）
      const tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); let n; const L = [];
      while ((n = tw.nextNode())) { if (/メンバーの一覧には、まだ入っていません|一覧に登録済みしている|メール未登録/.test(n.nodeValue || "")) L.push(n); }
      L.forEach((x) => {
        let v = x.nodeValue; const o = v;
        v = v.replace(/＋ログイン中のあなた（([^（）]*(?:（[^（）]*）)?[^（）]*)・メンバーの一覧には、まだ入っていません）/g, (m0, nm) => T.isRep ? "＋代表のあなた（" + nm + "）" : "＋ログイン中のあなた（" + nm + "・一覧にはまだ入っていません）")
          .replace(/（ログイン中のあなたを含む・メンバーの一覧には、まだ入っていません）/g, T.isRep ? "（代表のあなた）" : "（あなたを含む）")
          .replace(/メンバーの一覧には、まだ入っていませんです（「自分をメンバーに登録」で台帳に入り、担当を割り当てられます）/g, "まだメンバーの一覧に入っていません（「自分をメンバーに登録」で一覧に入ると、担当を割り当てられます）")
          .replace(/メンバーの一覧には、まだ入っていませんです（共通アカウントのため、台帳への登録・担当の割り当てはできません）/g, "メンバーの一覧には入りません（共通アカウントのため、一覧への登録・担当の割り当てはできません）")
          .replace(/メンバーの一覧には、まだ入っていませんです/g, "まだメンバーの一覧に入っていません")
          .replace(/一覧に登録済みしているメンバーは、まだいません。/g, "一覧に登録しているメンバーは、まだいません。")
          .replace(/^メール未登録 (\d+)$/, "メールなし $1")
          .replace(/^メール未登録$/, "メールなし");
        if (v !== o) { if (!ORIG.has(x)) ORIG.set(x, o); x.nodeValue = v; cnt("581txt"); }
      });
      // 「メールなし」の札に、意味（何が困るのか・次に何をするか）を title で
      $$(".v61nm, .v61cntc", w).forEach((s) => {
        const t = "メールアドレスが未登録です。いまはアクセスコード＋氏名でログインしています。メールを登録すると、パスワードと確認コード（2段階の確認）が使えます。";
        if (s.title !== t) s.title = t;
      });
      // 「登録している商品」の内訳
      const tile = $$(".rd-p2 .k-tile", w).find((x) => /^登録している商品$/.test((($(".k-tl", x) || {}).textContent || "").trim()));
      const mix = tile && $(".k-v92mix", tile);
      if (mix && !/いま開いている完成形の見本/.test(mix.textContent || "")) {
        let TS = []; try { TS = (typeof TENS !== "undefined" && Array.isArray(TENS)) ? TENS : []; } catch (e) { TS = []; } // eslint-disable-line no-undef
        const smp = TS.filter(isSmp).length, own = TS.length - smp;
        const t = smp ? "内訳：見本 " + smp + "（架空の会社）・御社の商品 " + own : "内訳：御社の商品 " + own;
        const ti = "見本＝架空の会社のデータです（はじめから入っている見本と、「サンプルで試す」で作った商品）。御社の資料・ヒアリングで登録した商品は「御社の商品」に数えます。";
        if (mix.textContent !== t) { mix.textContent = t; mix.setAttribute("data-noi18n", "1"); cnt("581mix"); }
        if (mix.title !== ti) mix.title = ti;
      }
    } catch (e) { err("581", e); }
  }

  /* ───── No.569 契約書関連：法的助言ではないことを、画面のいちばん上に1行 ───── */
  function fix569(w, k) {
    try {
      const on = window.V102_569 !== false && k === "legal";
      let n = $(".k-v102legal", w);
      if (!on) { if (n) n.remove(); return; }
      const t = M("※ AI のレビューは法的助言ではありません。重要な契約は、締結前に弁護士の確認を受けてください。",
        "* The AI review is not legal advice. Have a lawyer check important contracts before signing.",
        "※ AI 审阅不是法律意见。重要合同请在签署前请律师确认。",
        "* La revisión de la IA no es asesoramiento legal. Haga revisar los contratos importantes por un abogado antes de firmar.");
      if (!n) {
        n = document.createElement("p");
        n.className = "k-v102legal";
        n.setAttribute("role", "note");
        n.setAttribute("data-noi18n", "1");
      }
      setTxt(n, t);
      const hero = $(":scope > .rd-hero", w);
      if (hero) { if (hero.nextElementSibling !== n) hero.insertAdjacentElement("afterend", n); }
      else if (w.firstElementChild !== n) w.insertAdjacentElement("afterbegin", n);
      cnt("569");
    } catch (e) { err("569", e); }
  }

  /* ───── まとめて当てる ───── */
  function applyAll() {
    try {
      fix559();
      fix575();
      const w = document.getElementById("well");
      const k = curKey();
      if (w) {
        if (k === "team") fix581(w);
        fix569(w, k);
      }
      if (lang() === "ja") renameTree(document.body);
    } catch (e) { err("all", e); }
  }
  V.apply = applyAll;

  // 刷新版の描き直しのあと
  if (RD && !RD._v102text) {
    RD._v102text = 1;
    const old = RD.after;
    RD.after = function () {
      const r = old ? old.apply(this, arguments) : undefined;
      try { applyAll(); } catch (e) { err("after", e); }
      return r;
    };
  }
  // ログイン画面・窓・トースト・Ctrl+K など、描き直しを通らないところ（変わった所だけを見る・まとめて1回）
  let q = [], tm = 0, busy = false;
  function flush() {
    tm = 0;
    const L = q; q = [];
    if (busy) return;
    busy = true;
    try {
      fix559();
      fix575();
      const w = document.getElementById("well");
      if (w && curKey() === "team" && L.some((x) => w.contains(x))) fix581(w);
      if (lang() === "ja") L.forEach((x) => { if (x.isConnected) renameTree(x); });
    } catch (e) { err("flush", e); }
    busy = false;
  }
  try {
    new MutationObserver((ms) => {
      if (busy) return;
      for (const m of ms) {
        if (m.type === "characterData") q.push(m.target);
        else if (m.type === "attributes") q.push(m.target);
        else m.addedNodes.forEach((x) => q.push(x));
      }
      if (q.length && !tm) tm = setTimeout(flush, 30);
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  } catch (e) { err("mo", e); }
  // 言語を切り替えたあと（日本語に戻したとき）
  try {
    if (typeof i18nSet === "function" && !i18nSet.__v102) { // eslint-disable-line no-undef
      const o = i18nSet; // eslint-disable-line no-undef
      const f = function () { const r = o.apply(this, arguments); try { setTimeout(applyAll, 0); } catch (e) { err("i18nSet", e); } return r; };
      f.__v102 = 1;
      i18nSet = f; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrapSet", e); }
  setTimeout(applyAll, 0);
  setTimeout(applyAll, 1500);
  V.rd = 1;
})();
