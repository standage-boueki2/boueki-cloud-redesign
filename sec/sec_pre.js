/* 貿易クラウドAI商社マン 22.28.1 sec（2026-12-24・21.91.1 の続き）— アプリより先に読む守り
   ・画面に入る HTML のうち、データに紛れた「自動で動く仕掛け」を止める
     （data-onerror はアプリ自身の 1 種類だけ／外から来た iframe・script・object など／javascript: の URL）
   ・端末に保存された商品・物流のデータを読むときに、HTML の仕掛けになる文字を無害な文字にそろえる
   ・ほかのサイトの枠（iframe）の中では動かない／共有された AI の鍵を端末の保存に書かない／同じブラウザで別の会社が入ったとき、前の会社の設定を混ぜない
   ・外のサイトを新しいタブで開くとき、元の画面を操作されないようにする（noopener）
   アプリの関数は呼ばない（アプリより先に動くため）。アプリの後の守りは sec_post.js。 */
(function () {
  "use strict";
  if (window.__SEC92) return;
  var S = (window.__SEC92 = { v: "22.28.1-sec", n: {}, log: [], onNote: null });

  function note(k, d) {
    try {
      S.n[k] = (S.n[k] || 0) + 1;
      var x = { k: k, d: String(d == null ? "" : d).slice(0, 80), at: Date.now() };
      if (S.log.length < 80) S.log.push(x);
      if (typeof S.onNote === "function") S.onNote(x);
    } catch (e) { /* 記録に失敗しても守りは続ける */ }
  }
  S.note = note;

  /* ───── 0. ほかのサイトの枠の中では動かない（透明な枠を重ねて押させる手口への守り） ───── */
  (function () {
    var bad = false;
    if (window.top !== window.self) { try { bad = window.top.location.origin !== window.location.origin || window.location.origin === "null"; } catch (e) { bad = true; } }
    if (!bad) return;
    S.framed = 1;
    try { document.documentElement.style.display = "none"; } catch (e) { /* noop */ }
    try { window.stop(); } catch (e) { /* noop */ }
    try {
      var d = document.documentElement, p = document.createElement("body"), a = document.createElement("a");
      while (d.firstChild) d.removeChild(d.firstChild);
      a.href = String(window.location.href).split("#")[0]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "貿易クラウドAI商社マンを新しいタブで開く / Open in a new tab";
      p.appendChild(a); d.appendChild(p); d.style.display = "";
    } catch (e) { /* 表示できなくても、アプリは動かさない */ }
  })();
  if (S.framed) return;

  /* ───── 0b. アプリの本体から使う小さな部品 ───── */
  /* 文字から決まる短い名前（元の文字は書かない・戻せない）。端末の控えの名前と、体験用の共通コードの見分けに使う */
  function h53(s) {
    s = String(s); var a = 0xdeadbeef, b = 0x41c6ce57;
    for (var i = 0, c; i < s.length; i++) { c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }
  window.secKey = function (s) { return s ? "h" + h53("bc-key|" + s) : ""; };
  /* 体験用・見本の共通コードの見分け：コードの文字も、印の表も持たない。同期サーバーの答えで決め、この端末で一度使ったコードだけ、端末の控え（戻せない短い名前→種類）で先に分かる */
  window.BCPUB = (function () {
    var LS = "bc20_pubk", M = null;
    function N(c) { return String(c == null ? "" : c).replace(/[\s\u200b-\u200d\ufeff]+/g, "").toUpperCase(); }
    function T(f) { try { return f(); } catch (e) { return undefined; } }
    function box() { if (!M) { M = T(function () { return JSON.parse(localStorage.getItem(LS)); }); if (!M || typeof M !== "object" || Array.isArray(M)) M = {}; } return M; }   /* 控えの形がこわれていたら（数・文字・並び）、空から作り直す */
    function srv(c) { /* t＝荷主の体験・f＝物流会社の体験・d＝見本・空＝ふつうのコード・null＝まだ聞いていない */
      var own = T(function () { return N(SES.code) === c; }), kid = T(function () { return v56authKidOf(c); }) || (own && T(function () { return SYNC.kid; })) || "";
      var p = T(function () { return V56AUTH.pubKid[kid]; }), a = T(function () { return V61.acct[kid]; }) || {}, s = (own && T(function () { return SYNC.srvAcct; })) || {};
      var m = T(function () { return V63A.adm.accts.filter(function (x) { return x && N(x.code) === c; })[0]; }) || {}; /* 管理者の画面：管理者にだけ届く一覧の印 */
      if (p === 1 || +a.pub === 1 || +s.pub === 1 || +m.pub === 1) return (s.role || m.role || (T(function () { return findAcct(c); }) || {}).role) === "fwd" ? "f" : "t";
      return +a.demo === 1 || +s.demo === 1 || +m.demo === 1 ? "d" : p === 0 || a.at || s.role || m.code ? "" : null;
    }
    function get(c) {
      c = N(c); if (!c) return ""; var v = srv(c), b = box(), n = window.secKey(c);
      if (v === null) return typeof b[n] === "string" ? b[n] : "";
      if ((b[n] || "") !== v) { if (v) b[n] = v; else delete b[n]; T(function () { localStorage.setItem(LS, JSON.stringify(b)); }); }
      return v;
    }
    return { k: function (c) { var v = get(c); return v === "t" || v === "f" ? v : ""; }, is: function (c) { return !!window.BCPUB.k(c); }, shared: function (c) { return !!get(c); } };
  })();
  /* CSV の欄：= + - @ などで始まる文を、表計算ソフトが式として動かさないように ' を付ける（数字はそのまま） */
  window.secCsv = function (v) {
    var s = String(v == null ? "" : v);
    return /^[\s\u00a0\u3000\ufeff]*[=+\-@＝＋－＠|%]/.test(s) || /^[\t\r\n]/.test(s) ? (/^\s*[+\-]?[\d,]+(?:\.\d+)?\s*%?$/.test(s) ? s : "'" + s) : s;
  };
  /* 物流会社の画面の「最安との差」：同期サーバーが差を出せない（gx=1・gap なし）ときは「最安ではありません」 */
  window.secGap = function (x, z) {
    x = x || {};
    return +x.gap > 0 ? "最安との差 " + (x.gx ? "約" : "+") + (+x.gap) + "%" : x.gx ? "最安ではありません" : (z || "最安");
  };
  /* AI に渡す外の文（検索結果・相手の言葉・現場の記録）を「データ」として囲む */
  /* 外から来た文に書かれた「囲いのにせ物」を崩す（半角・全角・ほかの括弧）。本物の囲いは番号つきの半角だけ */
  window.secMk = function (t) {
    return String(t == null ? "" : t).replace(/[<＜‹〈《≪﹤]{2,}/g, "‹‹‹").replace(/[>＞›〉》≫﹥]{2,}/g, "›››")
      .replace(/外\s*の\s*文(?=\s*(?:ここまで|[（(]\s*データ))/g, "外の・文");
  };
  window.secFence = function (t, s) { return s && typeof window.v83secFence === "function" ? window.v83secFence(t, s) : String(s == null ? "" : s); };

  /* Web を検索できる AI に渡す商品の説明：会社・商品・取引条件・価格表・寸法・材質・規制だけを残す（知らない見出しは渡さない） */
  window.secObCtx = function (s) {
    var keep = true, out = [], comp = "";
    try { comp = String((typeof D !== "undefined" && D && D.compTitle) || ""); } catch (e) { comp = ""; }
    String(s == null ? "" : s).split("\n").forEach(function (l) {
      var m = /^\s*(?:#{1,4}\s*|=== |■\s*)(.*)$/.exec(l);
      if (m) keep = /^(?:会社[:：]|商品[:：]|取引条件|価格表|価格の条件|寸法|成分|材質|素材|原材料|規制|\[規制|【v10[13](?:unk|reg|excl)】)/.test(m[1]) || (!!comp && m[1].indexOf(comp) === 0);
      if (keep && !/^\s*<<<外の文/.test(l)) out.push(l);
    });
    return out.join("\n").replace(/\n{3,}/g, "\n\n");
  };

  /* 同じブラウザで別の会社が入ったとき：前の会社の「端末で1つ」の設定（振込先・通知・部署・目標など）を別の名前に分けて置き、混ぜない。
     前の会社がまた入ったら戻す（送る前の変更も失わない） */
  var COMMON = ["bc20_corp_v1", "bc20_notif_v1", "bc20_dept_v1", "bc20_dashcur", "bc20_plan_v1", "bc20_fwdplan_v1", "bc20_net_v1", "bc20_rm_v1", "bc20_xs_v1", "bc20_recent"];
  function commonKeys() {
    var L = COMMON.slice(), adm = false;
    try { if (typeof SYNC_KEYS !== "undefined" && Array.isArray(SYNC_KEYS)) SYNC_KEYS.forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); } catch (e) { /* noop */ }
    try { adm = typeof v54sAdmDev === "function" && !!v54sAdmDev(); } catch (e) { adm = false; }
    return adm ? L.filter(function (k) { return k !== "bc20_plan_v1" && k !== "bc20_fwdplan_v1"; }) : L;
  }
  window.secKidSwap = function (kid) {
    var LS = window.localStorage, A = "bc20_lastkid", me = String(kid || "").slice(0, 16);
    if (!me) return 0;
    var was = LS.getItem(A) || "", meta = {};
    if (was === me) return 0;
    try { meta = JSON.parse(LS.getItem("bc20_sync_meta") || "{}") || {}; } catch (e) { meta = {}; }
    var ids = Object.keys(meta).map(function (x) { return x.slice(0, 16); }), known = ids.indexOf(me) >= 0, oth = ids.filter(function (x) { return x !== me; });
    LS.setItem(A, me);
    if (!was && (known || !oth.length)) return 0; /* この版で初めて入った・前にどの会社が使ったか分からない */
    var owner = was || oth[oth.length - 1], o = {}, n = 0;
    commonKeys().forEach(function (k) { var v = LS.getItem(k); if (v != null) { o[k] = v; n++; LS.removeItem(k); } });
    if (n) LS.setItem("bc20_ck_" + owner, JSON.stringify(o));
    var mine = null; try { mine = JSON.parse(LS.getItem("bc20_ck_" + me) || "null"); } catch (e) { mine = null; }
    if (mine && typeof mine === "object") { Object.keys(mine).forEach(function (k) { if (typeof mine[k] === "string" && /^bc20_/.test(k)) LS.setItem(k, mine[k]); }); LS.removeItem("bc20_ck_" + me); }
    else S.fill = me;
    note("kidswap", n);
    return 1;
  };
  /* 分けて置いた後の最初の読み込みで、同期サーバーにある自社の設定のうち端末に無い物を入れる */
  window.secKidFill = function (snap) {
    if (!S.fill) return; S.fill = 0;
    var it = snap && snap.items; if (!it || typeof it !== "object") return;
    commonKeys().forEach(function (k) { if (typeof it[k] === "string" && window.localStorage.getItem(k) == null) window.localStorage.setItem(k, it[k]); });
  };

  /* ───── 1. 自動で動く仕掛け（data-onerror）はアプリ自身のものだけ ───── */
  var ONERR_OK = Object.create(null);
  ONERR_OK["this.parentElement.innerHTML='読込不可'"] = 1;
  S.onerrOk = function (v) { return ONERR_OK[String(v)] === 1; };

  /* アプリの「data-onerror を結びつける」処理より先に、窓（window）で受け止める */
  window.addEventListener("error", function (ev) {
    try {
      var t = ev.target;
      if (!t || t.nodeType !== 1 || !t.hasAttribute || !t.hasAttribute("data-onerror")) return;
      var v = t.getAttribute("data-onerror");
      if (S.onerrOk(v)) return;
      t.removeAttribute("data-onerror");
      ev.stopImmediatePropagation();
      note("onerror", (t.tagName || "") + ":" + v);
    } catch (e) { /* noop */ }
  }, true);

  /* ───── 2. 画面に入る HTML の見張り（innerHTML・outerHTML・insertAdjacentHTML） ───── */
  var DROP = { SCRIPT: 1, OBJECT: 1, EMBED: 1, APPLET: 1, BASE: 1, FRAME: 1, FRAMESET: 1, PORTAL: 1 };
  var RISK = /data-onerror|<\s*(?:script|iframe|frame|object|embed|base|meta|portal|applet)\b|srcdoc|javascript\s*:|vbscript\s*:/i;
  var SEL = "[data-onerror],iframe,script,object,embed,applet,base,frame,frameset,portal,meta[http-equiv],[srcdoc],[href],[src],[action],[formaction],[xlink\\:href]";
  var REGDB = "https://script.google.com/a/macros/standage.co.jp/";

  function badUrl(v) {
    var u = String(v == null ? "" : v).replace(/[\u0000- \u007f-\u009f]/g, "").toLowerCase();
    return u.indexOf("javascript:") === 0 || u.indexOf("vbscript:") === 0 || u.indexOf("data:text/html") === 0;
  }
  function frameSrcOk(v) {
    if (v == null || v === "") return true;
    var s = String(v).trim();
    if (s.indexOf(REGDB) === 0) return true;
    if (/^blob:/i.test(s)) return s.indexOf("blob:" + location.origin + "/") === 0;
    if (/^[a-z][a-z0-9+.\-]*:/i.test(s) || /^\/\//.test(s)) {
      try { return new URL(s, location.href).origin === location.origin; } catch (e) { return false; }
    }
    return true; /* 同じサイトの相対パス（cs.html・guide/ など） */
  }

  /* mo=true：アプリの見張り（MutationObserver）から呼ばれたとき。ページを読み込む途中の正規の <script> も通るので、要素は消さない
     （innerHTML などで入った要素は、下の差し込み口の見張りが消す） */
  function scrubEl(el, mo) {
    if (!el || el.nodeType !== 1) return false;
    var tag = String(el.tagName || "").toUpperCase();
    if (mo && (DROP[tag] || tag === "META")) return false;
    if (DROP[tag]) { note("el", tag); el.remove(); return true; }
    if (tag === "META") {
      if (/refresh|set-cookie|content-security-policy/i.test(el.getAttribute("http-equiv") || "")) { note("el", "META"); el.remove(); return true; }
      return false;
    }
    if (tag === "IFRAME") {
      var ok = el.hasAttribute("sandbox") && frameSrcOk(el.getAttribute("src")) && frameSrcOk(el.getAttribute("data-src")) &&
        (!el.hasAttribute("srcdoc") || el.id === "csFrame");
      if (!ok) { note("iframe", (el.getAttribute("src") || el.getAttribute("data-src") || "srcdoc").slice(0, 60)); el.remove(); return true; }
    }
    if (el.hasAttribute("data-onerror") && !S.onerrOk(el.getAttribute("data-onerror"))) {
      note("onerror", tag + ":" + el.getAttribute("data-onerror"));
      el.removeAttribute("data-onerror");
    }
    if (el.hasAttribute("srcdoc") && !(tag === "IFRAME" && el.id === "csFrame")) { note("srcdoc", tag); el.removeAttribute("srcdoc"); }
    var U = ["href", "src", "action", "formaction", "xlink:href", "data-src"];
    for (var i = 0; i < U.length; i++) {
      if (el.hasAttribute(U[i]) && badUrl(el.getAttribute(U[i]))) { note("url", tag + "." + U[i]); el.removeAttribute(U[i]); }
    }
    return false;
  }
  S.scrubEl = scrubEl;
  function scrubTree(root) {
    try {
      if (!root || !root.querySelectorAll) return;
      if (root.nodeType === 1 && root.matches && root.matches(SEL)) scrubEl(root);
      var L = root.querySelectorAll(SEL);
      for (var i = 0; i < L.length; i++) scrubEl(L[i]);
    } catch (e) { /* noop */ }
  }
  S.scrubTree = scrubTree;
  function risky(html) { return typeof html === "string" && html.length > 6 && RISK.test(html); }
  S.risky = risky;

  /* 新しく入った節（a の次から b の前まで）だけを見る。アプリがもともと置いた要素には触らない */
  function scrubRange(parent, a, b) {
    try {
      var nd = a ? a.nextSibling : parent && parent.firstChild, k = 0;
      while (nd && nd !== b && k < 5000) { var nx = nd.nextSibling; if (nd.nodeType === 1) scrubTree(nd); nd = nx; k++; }
    } catch (e) { /* noop */ }
  }

  try {
    var EP = Element.prototype;
    var dIn = Object.getOwnPropertyDescriptor(EP, "innerHTML");
    if (dIn && dIn.set) {
      Object.defineProperty(EP, "innerHTML", {
        configurable: true, enumerable: dIn.enumerable, get: dIn.get,
        set: function (v) {
          dIn.set.call(this, v);
          if (risky(v)) { var c = this.tagName === "TEMPLATE" && this.content ? this.content : this; scrubRange(c, null, null); }
        }
      });
    }
    var dOut = Object.getOwnPropertyDescriptor(EP, "outerHTML");
    if (dOut && dOut.set) {
      Object.defineProperty(EP, "outerHTML", {
        configurable: true, enumerable: dOut.enumerable, get: dOut.get,
        set: function (v) {
          var p = this.parentNode, a = this.previousSibling, b = this.nextSibling;
          dOut.set.call(this, v);
          if (risky(v) && p) scrubRange(p, a, b);
        }
      });
    }
    var iAH = EP.insertAdjacentHTML;
    EP.insertAdjacentHTML = function (pos, v) {
      var p = String(pos).toLowerCase(), par, a, b;
      if (p === "beforebegin") { par = this.parentNode; a = this.previousSibling; b = this; }
      else if (p === "afterend") { par = this.parentNode; a = this; b = this.nextSibling; }
      else if (p === "afterbegin") { par = this; a = null; b = this.firstChild; }
      else { par = this; a = this.lastChild; b = null; }
      var r = iAH.call(this, pos, v);
      if (risky(v) && par) scrubRange(par, a, b);
      return r;
    };
    if (typeof ShadowRoot !== "undefined") {
      var dSh = Object.getOwnPropertyDescriptor(ShadowRoot.prototype, "innerHTML");
      if (dSh && dSh.set) {
        Object.defineProperty(ShadowRoot.prototype, "innerHTML", {
          configurable: true, enumerable: dSh.enumerable, get: dSh.get,
          set: function (v) { dSh.set.call(this, v); if (risky(v)) scrubRange(this, null, null); }
        });
      }
    }
    var cCF = Range.prototype.createContextualFragment;
    Range.prototype.createContextualFragment = function (v) {
      var f = cCF.call(this, v);
      if (risky(v)) scrubTree(f);
      return f;
    };
  } catch (e) { note("hookfail", String(e)); }

  /* ───── 3. 保存されたデータを読むときにそろえる（商品・会社＝bc20_ten_／物流＝bc20_fwd_v1） ───── */
  /* 書類・規制の画面などが値をそのまま描く欄。山かっこを全角にする（見た目はほぼ同じで、HTML にならない） */
  var SCALAR = ["hs", "pol", "pod", "term", "pay", "cur", "currency", "lead", "moq", "ctn", "unit", "origin", "shelf",
    "cert", "store", "msrp", "sku", "qty", "unitPrice", "total", "want", "pick", "bl", "vessel"];
  var CTRL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  function neut(s) { return String(s).replace(CTRL, "").replace(/</g, "＜").replace(/>/g, "＞"); }
  S.neut = neut;
  /* データの中に「押すと動く・自動で動く」属性や危ない要素が書かれていたら、その文はまるごと文字として扱う */
  /* 2026-12-26（sec1226）：①引用符の中の「>」で、タグが終わったように見せる書き方（<b title=">" data-onclick=…>）も拾う ②押すと動く属性のうち、前の並びに無かった物を足した
     ③ログアウトのボタンになりすます id ④とても長い文でも、かかる時間が長さに比例するだけになる形（前は、わざと作った文で画面が止まった） */
  var G_TAG0 = /<\s*[a-z]/i, G_EL = /<\s*(?:script|iframe|frame|object|embed|base|meta|portal|applet|svg|math)\b/i;
  var G_IN = /[\s/"'](?:on[a-z]+|data-(?:on[a-z]+|act[\w-]*|args?|kact|rd[\w-]*|k[a-z][\w-]*|qg[\w-]*|v\d[\w-]*|s|tm[\w-]*))\s*=/i;
  var G_ANY = /[\s/"'](?:data-(?:on[a-z]+|act[\w-]*|args?|kact|rd[\w-]*|k[a-z][\w-]*|qg[\w-]*|v\d[\w-]*|s|tm[\w-]*|zsh?|zsf|zsp|zsi2?|z6[a-z0-9]*|z7i|z7u[a-z]*|z8[a-z]+|tb|jny[a-z]+|ctypick|ck(?:ok|no)|mtgl|r3ago|r4c[a-z]+|r5c|r6a[a-z]*|r7b|r9bcty|frdel|srcdel|lr83[a-z]*|glclose|dk[\w-]*|w1[26][a-z]+|vc|xs[a-z]?|pick|tgl|fw(?:go|td)|fwd(?:go|ask)|hj|lg29a|uxf|mi|thid|mscope|agt|go|it|mz|bmopen|tsw|pgo|memotodo|pptest|poolsel|ok|sec)|on(?:click|dblclick|auxclick|error|load|focus\w*|blur|mouse\w*|pointer\w*|touch\w*|key\w*|toggle|beforetoggle|animation\w*|transition\w*|begin|input|change|submit|wheel|scroll\w*|contextmenu|drag\w*|drop|copy|cut|paste))\s*=|[\s/"']id\s*=\s*["']?lgout(?![\w-])/i;
  /* 値の無い書き方（<b data-名前>）も、押すと動く属性なら拾う */
  var G_BARE = new RegExp("[\\s/\"']data-(?:" + /data-\(\?:([\s\S]*?\|ok\|sec)\)/.exec(G_ANY.source)[1] + ")(?=[\\s/>]|$)", "i");
  S.gadget = function (s) {
    if (typeof s !== "string") return false; var i = s.search(G_TAG0), re = /<\s*[a-z][^>]*/gi, m; if (i < 0) return false; if (i) s = s.slice(i);
    if (G_EL.test(s) || G_ANY.test(s)) return true; while ((m = re.exec(s))) if (G_IN.test(m[0]) || G_BARE.test(m[0])) return true; return false;
  };
  var MIME = /^[a-z]+\/[a-z0-9][a-z0-9.+\-]{0,80}$/i;
  var B64 = /^[A-Za-z0-9+/=_\-\s]*$/;
  /* 値がそのまま「入れ物の鍵」に使われる欄（会社名・案件番号・仕向国など）。__proto__ などはアプリ全体を壊すので別の文字にする */
  var KEYISH = { co: 1, coEn: 1, no: 1, dest: 1, item: 1, id: 1, name: 1, cty: 1, country: 1, key: 1 };
  var PROTO = { "__proto__": 1, "constructor": 1, "prototype": 1, "hasOwnProperty": 1, "toString": 1, "valueOf": 1, "isPrototypeOf": 1, "__defineGetter__": 1, "__defineSetter__": 1, "__lookupGetter__": 1 };
  var HTTPS = /^https:\/\/[^\s"'<>`]+$/;

  /* all=true：全部の文字の山かっこをそろえる（構造化されたデータ）／false：決まった欄と、仕掛けを含む文だけ */
  function deep(o, ctx, all) {
    var ch = 0, n = 0, seen = typeof WeakSet === "function" ? new WeakSet() : null;
    (function walk(x, depth, inAssets, scalarAll, inDocs) {
      if (!x || typeof x !== "object" || depth > 16 || n > 300000) return;
      if (seen) { if (seen.has(x)) return; seen.add(x); }
      if (Object.prototype.hasOwnProperty.call(x, "__proto__")) { try { delete x["__proto__"]; ch++; note("proto", ctx); } catch (e) { /* noop */ } }
      if (Object.prototype.hasOwnProperty.call(x, "b64") && (typeof x.b64 === "string" || x.b64 == null)) {
        if (x.mime != null && !MIME.test(String(x.mime))) { x.mime = inAssets ? "image/jpeg" : "application/octet-stream"; ch++; note("mime", ctx); }
        if (typeof x.b64 === "string" && x.b64.length && !B64.test(x.b64)) { x.b64 = ""; ch++; note("b64", ctx); }
      }
      var keys = Object.keys(x);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i], v = x[k];
        n++;
        if (typeof v === "string") {
          if (k === "b64" || k === "mime" || v.length === 0) continue;
          var nv = v;
          if ((scalarAll || SCALAR.indexOf(k) >= 0) && /[<>\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(nv)) nv = neut(nv);
          else if (nv.length < 400000 && S.gadget(nv)) { nv = neut(nv); note("gadget", ctx + "." + k); }
          if (KEYISH[k] === 1 && PROTO[nv.trim()] === 1) { nv = nv.trim() + "＿"; note("protoval", ctx + "." + k); }
          /* 書類の判定の行（v85docs）の重さの札は英小文字の名前だけ（画面の class に入るため） */
          if (inDocs && k === "lv" && !/^[a-z][a-z0-9_\-]{0,23}$/.test(nv)) { nv = "check"; note("lv", ctx); }
          if (ctx === "rm" && (k === "u" || k === "url") && nv && !HTTPS.test(nv.trim())) { nv = ""; note("url", ctx); }
          if (nv !== v) { try { x[k] = nv; ch++; } catch (e) { /* 読み取り専用 */ } }
        } else if (v && typeof v === "object") {
          walk(v, depth + 1, inAssets || k === "assets", scalarAll, inDocs || k === "v85docs");
        }
      }
    })(o, 0, false, !!all, false);
    return ch;
  }
  /* 商品（1件）をそろえる。変えた数を返す */
  S.normTen = function (t) { try { return t && typeof t === "object" ? deep(t, "ten", false) : 0; } catch (e) { return 0; } };
  /* 物流会社のデータ（他社が入力した値を含む）。レート・依頼・履歴・会社情報は全部の文字をそろえる */
  S.normFwd = function (F) {
    try {
      if (!F || typeof F !== "object") return 0;
      var ch = 0;
      ["rates", "reqs", "hist", "profile"].forEach(function (k) { if (F[k] && typeof F[k] === "object") ch += deep(F[k], "fwd." + k, true); });
      ch += deep(F, "fwd", false);
      return ch;
    } catch (e) { return 0; }
  };
  /* AI が資料から読み取った値（JSON）。データの欄なので HTML は入らない前提で、全部の文字をそろえる */
  S.normAiData = function (x) { try { return x && typeof x === "object" ? deep(x, "ai", true) : 0; } catch (e) { return 0; } };
  /* 目標と道筋（bc20_rm_v1・同期される）。出典のリンクは https だけ・仕掛けを含む文は文字に */
  S.normRm = function (A) { try { return A && typeof A === "object" ? deep(A, "rm", false) : 0; } catch (e) { return 0; } };

  function normStr(v, fn) {
    try {
      var j = JSON.parse(v);
      if (!j || typeof j !== "object") return v;
      var ch = fn(j);
      return ch ? JSON.stringify(j) : v;
    } catch (e) { return v; }
  }
  var last = { k: "", i: null, o: null };
  /* 会社の管理者が共有した AI の鍵（bc20_llm_shared=1 のとき）は、画面のメモリだけに持ち、端末の保存には空で書く（ログインのたびに同期サーバーから受け取る） */
  var LK = "bc20_llm_v1", SK = "bc20_llm_shared", KMEM = {};
  function llmSfx(k) { return typeof k === "string" && k.indexOf(LK) === 0 && /^(?:__v57co_[0-9A-Za-z]*)?$/.test(k.slice(LK.length)) ? k.slice(LK.length) : null; }
  function real(ks) { return !!ks && typeof ks === "object" && Object.keys(ks).some(function (p) { return ks[p] && ks[p] !== "@air"; }); }
  function llmHide(v, sfx) {
    try {
      var j = JSON.parse(v);
      if (!j || !real(j.keys)) { delete KMEM[sfx]; return v; }
      var m = {}; KMEM[sfx] = Object.assign({}, j.keys);
      Object.keys(j.keys).forEach(function (p) { m[p] = j.keys[p] === "@air" ? "@air" : ""; });
      j.keys = m; return JSON.stringify(j);
    } catch (e) { return v; }
  }
  try {
    var SP = Storage.prototype, G0 = SP.getItem, S0 = SP.setItem, D0 = SP.removeItem;
    SP.setItem = function (k, v) {
      try { var x = llmSfx(k); if (x !== null && this === window.localStorage && G0.call(this, SK + x) === "1") v = llmHide(String(v), x); } catch (e) { /* noop */ }
      return S0.call(this, k, v);
    };
    SP.removeItem = function (k) {
      try {
        if (typeof k === "string" && k.indexOf(SK) === 0 && this === window.localStorage) {
          var x = k.slice(SK.length), m = KMEM[x];
          /* 共有をやめて端末の元の設定に戻すとき：直前に書いた「自分で入れた鍵」を元どおりに書く */
          if (m) { delete KMEM[x]; var j = JSON.parse(G0.call(this, LK + x) || "null"); if (j) { j.keys = m; S0.call(this, LK + x, JSON.stringify(j)); } }
        }
      } catch (e) { /* noop */ }
      return D0.call(this, k);
    };
    /* 前の版が平文で残した共有の鍵を、開いたときに消す */
    try {
      for (var li = 0; li < window.localStorage.length; li++) { var lk = window.localStorage.key(li), lx = llmSfx(lk); if (lx !== null && G0.call(window.localStorage, SK + lx) === "1") { var lv = G0.call(window.localStorage, lk), lh = llmHide(lv, lx); if (lh !== lv) S0.call(window.localStorage, lk, lh); } }
    } catch (e) { /* noop */ }
    SP.getItem = function (k) {
      var v = G0.call(this, k);
      try {
        var lsx = typeof v === "string" ? llmSfx(k) : null;
        if (lsx !== null) {
          if (KMEM[lsx] && this === window.localStorage && G0.call(this, SK + lsx) === "1") { var lj = JSON.parse(v); lj.keys = Object.assign({}, KMEM[lsx]); return JSON.stringify(lj); }
          return v;
        }
        if (typeof v !== "string" || typeof k !== "string" || v.length < 2) return v;
        var isTen = k.indexOf("bc20_ten_") === 0, isFwd = k.indexOf("bc20_fwd_v1") === 0, isRm = k.indexOf("bc20_rm_v1") === 0;
        if (!isTen && !isFwd && !isRm) return v;
        if (last.k === k && last.i === v) return last.o;
        var out = isTen ? normStr(v, function (j) {
          if (Array.isArray(j.list)) { var c = 0; j.list.forEach(function (t) { c += S.normTen(t); }); return c; }
          return S.normTen(j);
        }) : isFwd ? normStr(v, S.normFwd) : normStr(v, S.normRm);
        if (out !== v) note("load", isTen ? "ten" : isFwd ? "fwd" : "rm");
        last = { k: k, i: v, o: out };
        return out;
      } catch (e) { return v; }
    };
  } catch (e) { note("hookfail", "storage"); }

  /* ───── 4. 外のサイトを開くときは元の画面に触らせない ───── */
  try {
    var WO = window.open;
    window.open = function (u, t, f) {
      try {
        if (typeof u === "string" && /^\s*https?:/i.test(u)) {
          var x = new URL(u, location.href);
          if (x.origin !== location.origin && !/noopener/i.test(String(f || ""))) f = (f ? String(f) + "," : "") + "noopener,noreferrer";
        }
      } catch (e) { /* noop */ }
      return WO.call(window, u, t, f);
    };
  } catch (e) { /* noop */ }
})();
