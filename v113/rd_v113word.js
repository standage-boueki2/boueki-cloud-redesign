/* 22.13 word（2026-12-10）：第24回 UAT 提案7（P7）「専門用語の即時説明を増やす。用語集へのリンクだけでなく、数字の横に1行の意味を出す」。
   22.12 word（rd_v112word.js・V112WORD）の「画面ごとに最初の1回だけ、略語の後ろに短い日本語を CSS の飾りで添える」仕組みを包んで広げる。
   ① 意味：22.12 の添え字（短い名前＝「本船渡し」のような訳語）を、1行の意味（logic_v2213word.js の V113WORD_M）に置き換える
      （「FOB（港で船に積むまで自社が負担する条件）」）。意味の無い語（当局・規格の名前など）は 22.12 の短い名前のまま。
   ② 数字の横：その語が画面の中で数字の横に出ているとき（「MOQ 100個」「単価 FOB ¥1,200」「HS コード（2206.00）」「T/T 30日」）は、
      添え字を最初のその数字の後ろへ移す（「MOQ 100個＝一度に頼める最少の数」）。1つの画面で1つの語に添えるのは1回だけ（二重に添えない）。
   ③ 22.12 が添えなかった所：表の中の価格・支払いの条件（data-noterm の表のマス）・今日の1手の文・「STANDAGE に頼めます」の文・
      PI の札の注の行（p.v112pi-sl の SWIFT/BIC・pi の決め）で、数字の横に出る語にも添える。表の見出しの語は、その列の最初のマスの値の後ろに。
      （ボタン・リンクの名前・入力欄・表の見出しの中・資料の見本・PI の札のほかの所・AI の答え・やりとりの本文・外国語の欄には今まで通り添えない）。
      22.12 の辞書に無い語（STANDAGE の「CS」など）も足す。すぐ前の日本語と同じ言葉の 22.12 の添え字（「最小発注数量（MOQ（最小発注数量））」）は出さない。
   添える字は 22.12 と同じ空の span.w12-gl の ::before（data-w12gl）＝画面の文字（textContent・innerText）・入力欄の値・PDF・英語の帳票・AI への指示・
   コピーの文字は変わらない。英語の画面では添えない（22.12 のまま）。中国語・スペイン語はその言語の意味。
   いつ動くか：22.12 の見直し（pass）が終わった時（V112WORD.n.pass が増えた時）に、描いた後の手が空いた時（requestIdleCallback・最長1秒）へ1回まとめて回す。
      待つ間は 22.12 が今つけた添え字の字を出さない（html.w13-wait）。見張り（MutationObserver）と繰り返しのタイマーは使わない。
   切り替え：V113WORD.sw = false で全部 22.12 のまま。V113WORD.opt.mean（意味）／num（数字の横）／th（表の見出しの語を列のマスへ）／more（22.12 が添えなかった所）／pisl（PI の札の注の行）= false で1つずつ外す。
   最後のエラーは V113WORD.err。数は V113WORD.n。画面の語の一覧は V113WORD.list()。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V113WORD === false) return;
  const V = (W.V113WORD = W.V113WORD && typeof W.V113WORD === "object" ? W.V113WORD : {});
  if (V.__v113word) return;
  V.__v113word = 1;
  V.opt = Object.assign({ mean: true, num: true, more: true, th: true, pisl: true }, V.opt || {});
  V.n = Object.assign({ fix: 0, mean: 0, num: 0, add: 0, ms: 0, msMax: 0 }, V.n || {});
  V.err = V.err || null;
  let sw = V.sw == null ? true : V.sw !== false;
  const err = (k, e) => { try { V.err = "rd " + k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const RD = W.RDX;
  const $$ = (s, r) => Array.prototype.slice.call((r || D).querySelectorAll(s));
  const W12 = () => (W.V112WORD && W.V112WORD.__v112word ? W.V112WORD : null);

  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const ses = () => { try { return (RD && RD.G ? RD.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const locked = () => { try { return !!(RD && RD.locked && RD.locked()); } catch (e) { return true; } };
  const isAdm = () => { const S = ses(); return !!(S && S.t === "admin"); };
  const shown = (e) => { try { return !!e && (e.checkVisibility ? e.checkVisibility() : e.getClientRects().length > 0); } catch (x) { return false; } };

  /* ───────── 辞書（22.12 の V112WORD_G ＋ この層の V113WORD_M） ───────── */
  const G = W.V112WORD_G || [];
  const MM = W.V113WORD_M || [];
  const MEAN = new Map(); MM.forEach((x) => MEAN.set(x.k, x));
  const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  let RX = null; const ALT = new Map(); const POST = new Map();
  function rx() {
    if (RX) return RX;
    const parts = [];
    const put = (x, a) => {
      if (ALT.has(a)) return;
      ALT.set(a, x);
      const head = /^[A-Za-z0-9]/.test(a);
      const pre = x.pre || (head ? "(?<![A-Za-z0-9\\-_/.])" : "");
      const post = x.post || (/[A-Za-z0-9®⁻⁰-⁹]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "");
      if (post) POST.set(a, new RegExp("^" + ESC(a) + post));
      // この層で足した語の後ろの決まり（「HS」の後ろに番号）は、文字のかたまりをまたいで確かめる（POST・ctx.after）。探す式は語の区切りだけ
      const bnd = /[A-Za-z0-9]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "";
      parts.push({ len: a.length, src: pre + ESC(a) + (x.add ? bnd : post) });
    };
    // この層で足した語を先に（22.12 の「HS」は後ろの番号が同じ文字のかたまりにある時だけ＝「HS <b>2206.00</b>」を拾わない）
    MM.forEach((x) => { if (x.add) (x.m || []).forEach((a) => put(x, a)); });
    G.forEach((x) => (x.m || []).forEach((a) => put(x, a)));
    parts.sort((a, b) => b.len - a.len);
    RX = parts.length ? new RegExp(parts.map((p) => p.src).join("|"), "g") : /(?!)/g;
    return RX;
  }
  const keyOf = (x) => x.same || x.k;
  // 1行の意味（この画面の言語）・無ければ 22.12 の短い名前
  function meanOf(key, l) {
    const m = V.opt.mean !== false ? MEAN.get(key) : null;
    if (m && m[l]) return m[l];
    const g = G.find((y) => y.k === key) || (m && m.short ? { ja: m.short.ja, zh: m.short.zh, es: m.short.es } : null);
    return g ? (l === "zh" ? g.zh : l === "es" ? g.es : g.ja) || "" : "";
  }
  // 前に「STANDAGE」があれば短い意味（「STANDAGE／CS＝お客様担当」）
  function meanFor(key, l, o) {
    const m = MEAN.get(key);
    if (m && m.short && m.short[l] && o && /STANDAGE[\s／/・]{0,2}$/.test(o.ctx.before)) return m.short[l];
    return meanOf(key, l);
  }
  const o2term = (o) => o.s; // 画面に出ている書き方（「MOQ」「HS コード」）
  const wrap = (s, l, eq) => (l === "es" ? (eq ? " = " + s : " (" + s + ")") : eq ? "＝" + s : "（" + s + "）");

  /* ───────── 添えない所 ───────── */
  // 22.12 の添えない所（rd_v112word.js の SK と同じ）から、③で添える所を除いたもの
  const SK = "script,style,textarea,input,select,option,button,a,code,pre,svg,summary,label,h1,th,thead,iframe,[contenteditable=''],[contenteditable='true'],[role=button],[role=tab],[role=status],[role=switch],[role=checkbox],[role=menuitem],.k-tag,.bb,.ci,[lang]:not([lang^=ja]),#k-tp,#k7-tp,#w12-tp,[data-z6],.z6-one,.zs-sum,.zs-fig,#rdjny,[data-noterm],.k-termhint,.k-termdemo,button[data-kact],a[data-kact],span[data-kact],div[data-kact],li[data-kact],"
    + ".v90gl,#v90gll,#k-gl,#k-gll,"
    + ".v112pi-x,.v112pi-sv,.v112pi-ja,[data-v112pi-win],.v112s-bar,"
    + "#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,[role=log],[class*=msgbody],[class*=mbody],[class*=thread],[class*=dmsg],.msg,.growlog,.k-tl,.k-cdmsgs,[data-z7uo],[data-z7ud],[data-z7uph]";
  // ③ 22.12 が添えなかったが、P1 が数字と一緒に読む所（ここの中は、上の SK に当たっても添える）。押せる行の中でも、名前の読み上げより意味が要る長い文の行だけ
  V.ALLOW = V.ALLOW || "[data-noterm] td,.tdd,.k-xslt,.k-xst,.k-xswhy";
  // ALLOW の中でも、これに当たれば添えない（入力欄・リンク・資料の見本・外国語）
  const HARD = "script,style,textarea,input,select,option,code,pre,svg,iframe,a,[contenteditable=''],[contenteditable='true'],[lang]:not([lang^=ja]),#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],[role=log],.msg,.v113ai-cty,.v113ai-btns,.v113ai-done,.v113ai-swl,.v113ai-w,.v113ai-web,.v90gl,#v90gll,#k-gl,#k-gll,.v112pi-x,.v112pi-sv,.v112pi-ja,[data-v112pi-win],.v112s-bar,th,thead,h1,label,summary,.w12-gl,button,[role=tab],[role=switch],[role=checkbox],[role=menuitem]";
  // 速さ：同じ要素の判定は1回の見直しの中で覚える（closest は近い先祖で止まるので、#well 全体に当てるより軽い）
  let MEMO = null;
  const INC = "[data-v109-inc],.v112pi-tpl";
  const PISL = "p.v112pi-sl";
  const MARKS = ".k-term,.k7-term,.tm,.v54term"; // 22.12 の用語の印（rd_v112word.js の MARK と同じ）
  const HARD_PI = HARD.replace(",.v112pi-x,", ",");
  function unprep() { MEMO = null; }
  function skipped(pe, w) {
    if (!pe) return true;
    if (!MEMO) MEMO = new Map();
    let r = MEMO.get(pe); if (r !== undefined) return r;
    r = (() => {
      // pi の頼み（22.13 pi の NOTE）：PI の札の日本語の注の行（p.v112pi-sl「見本の値：…・SWIFT/BIC」）だけは添える。札のほかの所（見本の値の印・英語の住所・PDF）は今まで通り添えない
      const ps = V.opt.pisl !== false ? pe.closest(PISL) : null;
      const h = pe.closest(ps && w.contains(ps) ? HARD_PI : HARD); if (h && w.contains(h)) return true;
      if (ps && w.contains(ps)) return false;
      const w12 = W12(); if (w12 && w12.opt && w12.opt.inc === false) { const ic = pe.closest(INC); if (ic && w.contains(ic)) return true; } // 22.12 の opt.inc（pi・step の頼みの所）に合わせる
      const s = pe.closest(SK); if (!s || !w.contains(s)) return false;
      if (V.opt.more === false) return true;
      const a = pe.closest(V.ALLOW); return !(a && w.contains(a));
    })();
    MEMO.set(pe, r); return r;
  }
  const inAllow = (pe, w) => { const s = pe.closest(SK); return !!(s && w.contains(s)); };
  // ④ 表の見出しの略語（「MOQ」の列の下に数字）：見出しの中、語のすぐ後ろに意味を添える（見出しの文字・並べ替え・読み上げの名前は変えない）
  const HARD_TH = HARD.replace(",th,thead,", ",");
  const VALRX = /^\s*(?:約\s*)?(?:US\$|USD\s?|JPY\s?|[¥$€£￥])?\s?[0-9０-９]/;
  // 表の見出しの語は、その列の最初の数字のマスの数字の後ろに「（MOQ＝意味）」（見出し・ボタンの名前は変えない＝22.12 の試験の「見出しの中に添えない」を守る）
  const CELLNUM = /[0-9０-９](?:[0-9０-９,，]|[.．][0-9０-９])*(?:\s?[〜~～\-–]\s?[0-9０-９](?:[0-9０-９,，]|[.．][0-9０-９])*)?(?:\s?(?:個|本|箱|枚|台|kg|g|トン|mL|ml|L|円|%|％|ドル|日|か月|ヶ月|カ月|ケース|セット|脚|着|足|m³|㎥|CBM|件|pcs|PCS)(?![A-Za-z]))?/;
  function thCol(pe, w) {
    if (V.opt.th === false || V.opt.num === false) return null;
    const th = pe.closest("th"); if (!th || !w.contains(th)) return null;
    const h = pe.closest(HARD_TH); if (h && w.contains(h)) return null;
    if (pe.closest("button,a,[role=button]")) return null;
    const tb = th.closest("table"); if (!tb || !tb.tBodies || !tb.tBodies[0]) return null;
    const ix = th.cellIndex; if (ix < 0) return null;
    const rows = tb.tBodies[0].rows;
    for (let i = 0; i < rows.length && i < 6; i++) {
      const c = rows[i].cells[ix]; if (!c || !(c.textContent || "").trim() || c.colSpan > 1) continue;
      if (rows[i].cells.length !== th.parentElement.cells.length) continue; // 結合したマスのある行は列がずれるので使わない
      // 数字で始まるマス（「1,000」「¥1,200」「300本」）は数字の後ろ、ほかの値（品番・成分の名前）はマスの文字の終わり
      const L = []; const tw = D.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      for (let t = tw.nextNode(); t; t = tw.nextNode()) { if (t.parentElement && !t.parentElement.classList.contains("w12-gl") && t.data.trim()) L.push(t); }
      if (!L.length) continue;
      if (skipped(L[0].parentElement, w) || !shown(L[0].parentElement)) return null;
      if (VALRX.test(c.textContent || "")) {
        for (const t of L) {
          const m = CELLNUM.exec(t.data); if (!m) continue;
          let o = m.index + m[0].length;
          const r3 = /^[一-鿿々ァ-ヶー]{1,6}/.exec(t.data.slice(o)); if (r3) o += r3[0].length;
          return { t, off: o, next: t.data.charAt(o) };
        }
      }
      const t = L[L.length - 1]; const o = t.data.replace(/\s+$/, "").length;
      return { t, off: o, next: t.data.charAt(o) };
    }
    return null;
  }
  // ⑤ 行の見出しのマス（「MOQ と単位」｜「300本 / ケース」）：となりのマスが数字で始まるときは、その語を数字の横と見る（語のすぐ後ろに意味）
  function labRow(pe, w) {
    const c = pe.closest("td,dt"); if (!c || !w.contains(c)) return false;
    const nx = c.nextElementSibling; if (!nx || !/^(TD|DD)$/.test(nx.tagName)) return false;
    return VALRX.test(nx.textContent || "");
  }

  /* ───────── 前後の文字（同じ塊の中・22.12 と同じ考え） ───────── */
  const BLK = "p,li,td,th,dd,dt,div,section,h2,h3,h4,h5,h6,span.rd-chip,button";
  function blockOf(n, w) { const pe = n.parentElement; const b = pe && pe.closest(BLK); return b && w.contains(b) ? b : w; }
  const TX = new Map(); // 1回の見直しの中だけ覚える（塊 → 文字のノード）
  const HC = new WeakMap(); // 文字のノード → その文字で見つけた語（文字が変われば探し直す）
  function texts(b) { let out = TX.get(b); if (out) return out; out = []; const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT); for (let t = tw.nextNode(); t; t = tw.nextNode()) { const pe = t.parentElement; if (pe && pe.classList.contains("w12-gl")) continue; out.push(t); } TX.set(b, out); return out; }
  function around(node, s, e, w) {
    const b = blockOf(node, w); const L = texts(b);
    let before = "", after = "", seen = false; const map = [];
    for (const t of L) {
      if (t === node) { before += t.data.slice(0, s); map.push([t, e, after.length]); after += t.data.slice(e); seen = true; continue; }
      if (!seen) { before += t.data; if (before.length > 160) before = before.slice(-80); } else { map.push([t, 0, after.length]); after += t.data; if (after.length > 60) break; }
    }
    return { before: before.slice(-40), after: after.slice(0, 60), map };
  }
  const JA = /[぀-ヿ一-鿿々]/;
  function explained(x, ctx) {
    const a = ctx.after, b = ctx.before;
    if (/^\s*[（(][^）)]{0,40}?[぀-ヿ一-鿿]/.test(a)) return true;
    if (/^\s*[＝=]\s*(?:[A-Za-z][A-Za-z&.\s]{0,14})?[぀-ヿ一-鿿]/.test(a)) return true; // 「CS＝STANDAGE のお客様担当」（dash の1行）も説明済み
    if (/[（(]\s*$/.test(b) && /^\s*[）)]/.test(a)) {
      const pre = b.replace(/[（(]\s*$/, "").slice(-16);
      if ((x.ex || []).concat([x.ja]).some((w) => w && pre.indexOf(w) >= 0)) return true;
      if (/^(PI|CI|S\/I|B\/L|COA|SDS|PIF|CPSR|MOQ|CFS|PL|AWB)$/.test(x.k)) return JA.test(pre.slice(-1));
    }
    const pre2 = b.slice(-10);
    if ((x.ex || []).some((w) => w && w.length >= 2 && pre2.indexOf(w) >= 0)) return true;
    return false;
  }
  // 数字の横：語のすぐ後ろ（同じ塊の中・英字や別の語をはさまず・8字まで）に数字（金額・数量・番号・日数・％）
  const NUMRX = /^[\s:：]*(?:(?:単価|価格|前払い?|後払い?|条件|建て|コード|番号|払い|（|\()\s*)?(?:約|最大|最小|最低|合計)?\s*(?:US\$|USD\s?|JPY\s?|[¥$€£￥])?\s?[0-9０-９](?:[0-9０-９,，]|[.．][0-9０-９])*(?:\s?(?:個|本|箱|枚|台|kg|g|トン|mL|ml|L|円|%|％|ドル|日|か月|ヶ月|カ月|ケース|セット|脚|着|足|m³|㎥|CBM|USD|JPY|件|pcs|PCS)(?![A-Za-z]))?/;
  function numEnd(ctx) {
    const m = NUMRX.exec(ctx.after); if (!m) return null;
    const end = m[0].length; // after の中の位置 → テキストのノードと位置
    for (let i = ctx.map.length - 1; i >= 0; i--) {
      const [t, off, at] = ctx.map[i];
      if (end > at || (end === at && i === 0)) {
        let o = off + (end - at);
        // 数の幅（「58〜64」）と、数のすぐ後ろの漢字・カタカナの単位（「240物質」「30日以内」）までを1つの数と見る（同じ文字のかたまりの中だけ・数と単位の間に意味を入れない）
        const rest = t.data.slice(o);
        const r2 = /^\s?[〜~～\-–]\s?[0-9０-９](?:[0-9０-９,，]|[.．][0-9０-９])*/.exec(rest); if (r2) o += r2[0].length;
        const r3 = /^[一-鿿々ァ-ヶー]{1,6}/.exec(t.data.slice(o)); if (r3) o += r3[0].length;
        const next = o < t.data.length ? t.data.charAt(o) : ctx.after.charAt(end + (o - off - (end - at)));
        return { t, off: o, next };
      }
    }
    return null;
  }
  // 同じ略語で別の意味のもの（米国 EPA＝環境保護庁・PL 法など）は、前後の文字で外す（nb＝前の終わり・na＝後ろの始め）。ctx＝その語として読むのに要る前後の文字
  const RXC = new Map(); const rc = (s) => { let r = RXC.get(s); if (!r) { r = new RegExp(s); RXC.set(s, r); } return r; };
  function ctxOk(x, ctx) {
    const m = MEAN.get(keyOf(x)); if (!m) return true;
    if (m.nb && rc(m.nb).test(ctx.before)) return false;
    if (m.na && rc(m.na).test(ctx.after)) return false;
    if (m.ctx && !rc(m.ctx).test(ctx.before.slice(-24) + " " + ctx.after.slice(0, 24))) return false;
    return true;
  }

  /* ───────── 見直し（22.12 の見直しの直後に1回） ───────── */
  let busy = false;
  function fix() {
    if (busy || !sw) return 0;
    const w = D.getElementById("well"); if (!w) return 0;
    if (locked() || isAdm()) return 0;
    const l = lang(); if (l === "en") return 0;
    const w12 = W12(); if (!w12 || w12.sw === false || (w12.opt && w12.opt.gloss === false)) return 0;
    // 前の見直しから画面の文字・22.12 の添え字・言語・切り替え・押した操作が変わっていなければ、何もしない（同じ画面の2回目・3回目の見直しを軽く）
    const s0 = sig(w, l); if (s0 === SIG) { V.n.same = (V.n.same || 0) + 1; return 0; }
    busy = true; const t0 = performance.now(); let made = 0; TX.clear(); unprep();
    try {
      // いま添えてある語（画面に見えているもの）
      const have = new Map();
      $$(".w12-gl", w).forEach((g) => { if (shown(g.parentElement)) { const k = g.getAttribute("data-w12"); if (!have.has(k)) have.set(k, g); } });
      // 画面の語を集める
      const re = rx(); const occ = new Map();
      const tw = D.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      for (let t = tw.nextNode(); t; t = tw.nextNode()) {
        const v = t.data; if (!v || v.length < 2) continue;
        // 文字のノードごとに、見つけた語を覚える（同じ画面の2回目からの見直しは、文字が変わったノードだけ探し直す）
        let h = HC.get(t);
        if (!h || h.d !== v || h.l !== l) { h = { d: v, l, m: [] }; re.lastIndex = 0; let m0, g0 = 0; while ((m0 = re.exec(v)) && g0++ < 20) h.m.push([m0.index, m0[0]]); HC.set(t, h); }
        if (!h.m.length) continue;
        const pe = t.parentElement; if (!pe || pe.classList.contains("w12-gl")) continue;
        if (l !== "ja" && /[぀-ヿ]/.test(v)) continue;
        let thc = null;
        // 用語の印（abbr.k-term など・物流会社の画面）に付いた data-noterm は「印の中に印を重ねない」ための札。添えるかどうかは印の外で決める（22.12 も印の中に添える＝w12-in）
        const pk = (pe.hasAttribute("data-noterm") && pe.matches(MARKS)) ? (pe.parentElement || pe) : pe;
        if (skipped(pk, w)) { thc = thCol(pe, w); if (!thc) continue; }
        if (!shown(pe)) continue;
        for (const [mi, ms] of h.m) {
          const m = { index: mi, 0: ms };
          const x = ALT.get(m[0]); if (!x) continue;
          const key = keyOf(x);
          const ctx = around(t, m.index, m.index + m[0].length, w);
          const pr = POST.get(m[0]); if (pr && !pr.test(m[0] + ctx.after)) continue;
          if (/[A-Za-z0-9\-_.]$/.test(ctx.before) || /^-[A-Za-z0-9]/.test(ctx.after)) continue; // 品番・番号の中（MD-PI-2608-01）
          if (!ctxOk(x, ctx)) continue;
          let L = occ.get(key); if (!L) { L = []; occ.set(key, L); }
          if (L.length > 12) continue;
          L.push({ t, ix: m.index, s: m[0], x, ctx, ex: explained(x, ctx), alw: inAllow(pe, w), th: thc, lab: !thc && labRow(pe, w) });
        }
      }
      if (V.debug) V.last = [...occ].map(([k, L]) => ({ k, o: L.map((o) => ({ ex: o.ex, alw: o.alw, th: !!o.th, lab: !!o.lab, b: o.ctx.before.slice(-16), a: o.ctx.after.slice(0, 16) })) })); // 確かめ用（V113WORD.debug=true の時だけ）
      V.n.tc = Math.round((performance.now() - t0) * 10) / 10; V.n.hits = 0; occ.forEach((L) => { V.n.hits += L.length; }); // 集める段の時間と語の数（確かめ用）
      // 語ごとに1回（置く所を先に決め、書く段は後ろから）
      const acts = [], wq = []; const lim =!!(w12.opt && w12.opt.max > 0); // 22.12 の1画面の上限（opt.max）がある時は、新しい添え字を作らない
      occ.forEach((L, key) => {
        let g = have.get(key);
        if (L.some((o) => o.ex)) { // 括弧の日本語がある＝説明済み（22.12 と同じく添えない）
          if (g) {
            // 釣り合い：すぐ前の日本語と同じ言葉の添え字（「最小発注数量（MOQ（最小発注数量））」）は同じことの繰り返しなので出さない
            const o12 = (g.getAttribute("data-w13o") || g.getAttribute("data-w12gl") || "").replace(/^[\s（(＝=]+|[\s）)]+$/g, "");
            const dup = o12.length >= 2 && L.some((o) => o.ex && o.ctx.before.slice(-24).indexOf(o12) >= 0);
            if (dup) { if (!g.classList.contains("w13-dup")) wq.push(() => { mark(g); g.classList.add("w13", "w13-dup"); }); V.n.dup = (V.n.dup || 0) + 1; }
            else if (g.classList.contains("w13")) wq.push(() => restore(g, true));
          }
          return;
        }
        if (!meanOf(key, l)) return;
        // ② 数字の横（文の中で語のすぐ後ろの数字 → なければ表の見出し〔列の下に数字〕）
        let tgt = null;
        if (V.opt.num !== false) for (const o of L) {
          if (o.th) { tgt = { o, ne: o.th, col: 1 }; break; }
          if (o.lab) { tgt = { o, lab: 1 }; break; }
          const ne = numEnd(o.ctx); if (ne && !skipped(ne.t.parentElement, w) && shown(ne.t.parentElement)) { tgt = { o, ne }; break; }
        }
        if (tgt) {
          const s = meanFor(key, l, tgt.o);
          // 表の見出し：見出しの終わりに、2行目として意味だけ（括弧なし）／行の見出し：語のすぐ後ろ／文の中：数字のすぐ後ろ
          const txt = tgt.col ? wrap(o2term(tgt.o) + (l === "es" ? " = " : "＝") + s, l, false) : tgt.lab ? wrap(s, l, /[（(]\s*$/.test(tgt.o.ctx.before) && /^\s*[）)]/.test(tgt.o.ctx.after)) : wrap(s, l, eqOk(tgt.ne.next));
          if (g && g.classList.contains("w13-num")) {
            const same = tgt.lab ? g.previousSibling === tgt.o.t && tgt.o.t.data.length === tgt.o.ix + tgt.o.s.length : g.previousSibling === tgt.ne.t && tgt.ne.t.data.length === tgt.ne.off;
            if (same) { wq.push(() => setTxt(g, txt, l)); return; }
          }
          if (!g && lim) return;
          const sp = g || mk(key, l, tgt.o.s);
          const dress = () => {
            if (g) { mark(g); if (!g.__w13h) g.__w13h = { p: g.parentNode, n: g.nextSibling, i: g.classList.contains("w12-in") }; } else sp.classList.add("w13-add");
            sp.classList.remove("w12-in"); sp.classList.add("w13", "w13-num");
            sp.classList.toggle("w13-col", !!tgt.col);
            setTxt(sp, txt, l);
          };
          if (g) wq.push(dress); else dress(); // 画面にある添え字を書き換えるのは、読む段が全部済んでから（読む↔書くを繰り返さない）
          if (tgt.lab) acts.push({ t: tgt.o.t, off: tgt.o.ix + tgt.o.s.length, sp }); else acts.push({ t: tgt.ne.t, off: tgt.ne.off, sp });
          V.n.num++; made++;
          return;
        }
        const L2 = L.filter((o) => !o.th); if (!L2.length) return;
        const s = meanFor(key, l, L2[0]);
        // ① 22.12 が添えた所はそのまま、字だけ意味に
        if (g) {
          const inP = /^(＝| = )/.test(g.getAttribute("data-w13o") || g.getAttribute("data-w12gl") || "");
          wq.push(() => { if (!g.classList.contains("w13")) { mark(g); g.classList.add("w13"); } setTxt(g, wrap(s, l, inP), l); });
          V.n.mean++;
          return;
        }
        // ③ 22.12 が添えなかった語（添えない所の中の数字の無い語・辞書に無かった語）：最初の1回の後ろに
        if (V.opt.more === false || lim) return;
        const o = L2[0];
        const inP = /^\s*[）)]/.test(o.ctx.after); // 括弧の終わりの前は「＝意味」（「（米国 TTB＝…）」）
        const sp = mk(key, l, o.s); sp.classList.add("w13", "w13-add");
        if (o.t.parentElement && o.t.parentElement.matches(MARKS) && o.t.parentElement.textContent.trim() === o.t.data.trim()) sp.classList.add("w12-in"); // 印だけの語は印の中（22.12 と同じ・押すと説明の窓）
        setTxt(sp, wrap(s, l, inP), l);
        acts.push({ t: o.t, off: o.ix + o.s.length, sp });
        V.n.add++; made++;
      });
      // 書く段：画面にある添え字の書き換え → 新しい添え字を後ろから置く
      for (const f of wq) f();
      acts.sort((a, b) => { if (a.t === b.t) return b.off - a.off; return (a.t.compareDocumentPosition(b.t) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : -1; });
      for (const a of acts) place(a.sp, a.t, a.off);
    } catch (e) { err("fix", e); } finally {
      busy = false; V.n.fix++; TX.clear(); unprep();
      try { SIG = sig(w, l); } catch (e) { SIG = null; }
      const dt = Math.round((performance.now() - t0) * 10) / 10; V.n.ms = dt; if (dt > V.n.msMax) { V.n.msMax = dt; try { V.n.msMaxAt = ((RD && RD.curKey && RD.curKey()) || "") + "#" + V.n.fix + " tc" + V.n.tc + " hits" + V.n.hits + " made" + made; } catch (e) { /* 無視 */ } }
      if (dt > 16) { const L = V.slow || (V.slow = []); try { L.push(((RD && RD.curKey && RD.curKey()) || "") + " " + dt + "ms"); } catch (e) { L.push(dt + "ms"); } if (L.length > 12) L.shift(); } // 試験・確かめ用（遅かった見直し）
    }
    return made;
  }
  V.fix = fix;
  let SIG = null;
  function sig(w, l) {
    let n = 0, len = 0; const tw = D.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    for (let t = tw.nextNode(); t; t = tw.nextNode()) { n++; len += t.length; }
    const w12 = W12();
    return [n, len, w.querySelectorAll(".w12-gl").length, w12 && w12.n ? w12.n.gl : 0, l, JSON.stringify(V.opt), V.ALLOW, (RD && RD.curKey && RD.curKey()) || ""].join("|");
  }
  // 押した・選んだ時は、次の見直しで必ず見直す（開いた区画の語など）
  try { D.addEventListener("click", () => { SIG = null; }, true); D.addEventListener("change", () => { SIG = null; }, true); } catch (e) { /* 無視 */ }
  const eqOk = (c) => !c || /^[\s、。，,・|｜/）)\]】」』]/.test(c);
  function mk(key, l, s) { const sp = D.createElement("span"); sp.className = "w12-gl"; sp.setAttribute("data-w12", key); sp.setAttribute("data-w12l", l); if (s && s !== key) sp.setAttribute("data-w12s", s); return sp; } // data-w12s＝画面に出ている書き方（22.12 と同じ：押した時の窓・「用語集で〇〇を見る」をその言語の書き方に）
  function mark(g) { if (!g.hasAttribute("data-w13o")) g.setAttribute("data-w13o", g.getAttribute("data-w12gl") || ""); }
  function setTxt(g, s, l) { if (g.getAttribute("data-w12gl") !== s) g.setAttribute("data-w12gl", s); if (g.getAttribute("data-w12l") !== l) g.setAttribute("data-w12l", l); }
  function place(sp, t, off) {
    if (!t.parentNode) return;
    if (off <= 0) { t.parentNode.insertBefore(sp, t); return; }
    if (off < t.data.length) t.splitText(off);
    t.parentNode.insertBefore(sp, t.nextSibling);
  }
  function restore(g, keep) {
    const p = g.parentNode;
    if (g.classList.contains("w13-add")) { g.remove(); if (p && !keep) p.normalize(); return; }
    if (g.classList.contains("w13-num")) {
      const h = g.__w13h; // 22.12 の添え字を移したもの：元の場所へ戻す（元の場所が無くなっていれば消す＝22.12 の次の見直しで付け直す）
      if (!h || !h.p || !h.p.isConnected) { g.remove(); if (p && !keep) p.normalize(); return; }
      h.p.insertBefore(g, h.n && h.n.parentNode === h.p ? h.n : null);
      g.classList.remove("w13-num", "w13-col"); if (h.i) g.classList.add("w12-in");
      if (p && !keep) p.normalize();
    }
    delete g.__w13h;
    const o = g.getAttribute("data-w13o"); if (o != null) g.setAttribute("data-w12gl", o); g.removeAttribute("data-w13o"); g.classList.remove("w13", "w13-dup");
  }
  function undoAll() { $$(".w12-gl.w13").forEach((g) => restore(g)); }
  V.undo = undoAll;
  // いま画面に添えている語の一覧（試験・確かめ用）
  V.list = function () { return $$("#well .w12-gl").filter((g) => shown(g.parentElement) && !g.classList.contains("w13-dup")).map((g) => ({ k: g.getAttribute("data-w12"), t: g.getAttribute("data-w12gl"), num: g.classList.contains("w13-num"), add: g.classList.contains("w13-add"), mean: g.classList.contains("w13") })); };

  /* ───────── 22.12 の見直しの直後に動く（V112WORD.n.pass が増えた時・同じ処理の中） ───────── */
  let pend = 0, pend2 = 0;
  function later() {
    if (pend) return; pend = 1;
    // 待つ間は、22.12 が今つけたばかりの添え字（まだ見ていないもの）だけ字を出さない＝短い名前が出てから意味に変わる・数字の横へ動く、のちらつきを出さない
    D.documentElement.classList.add("w13-wait");
    const go = () => {
      pend = 0;
      try { if (sw) fix(); } catch (e) { err("hook", e); }
      try { const w = D.getElementById("well"); if (w) $$(".w12-gl:not([data-w13s])", w).forEach((g) => g.setAttribute("data-w13s", "")); } catch (e) { err("seen", e); }
      D.documentElement.classList.toggle("w13-wait", false);
    };
    // 描いた後、ほかの層の書き換えが済んで手が空いた時（最長 1 秒待つ）。読む時に配置の計算をさせない
    // 手が空かないまま1秒たった時（didTimeout）は、ほかの層の書き込みの直後で読むと配置の計算をさせやすいので、もう1回だけ空くのを待つ（最長あと1秒）
    const idle = (dl) => { if (dl && dl.didTimeout && !pend2) { pend2 = 1; V.n.idleTO = (V.n.idleTO || 0) + 1; W.requestIdleCallback(idle, { timeout: 1000 }); return; } pend2 = 0; go(); };
    try { W.requestAnimationFrame(() => { if (W.requestIdleCallback) W.requestIdleCallback(idle, { timeout: 1000 }); else W.setTimeout(go, 0); }); } catch (e) { W.setTimeout(go, 0); }
  }
  V.later = later;
  function hook() {
    const w12 = W12(); if (!w12 || !w12.n) return false;
    const n = w12.n; if (n.__v113word) return true;
    let pv = n.pass || 0;
    try {
      // 22.12 の見直しが書いた直後（同じ処理の中）に読むと、ページ全体の配置の計算をその場でさせてしまう（重い）。
      // 画面に描いた後（次の描画の後の1回）に見直す：読む時は配置が済んでいて軽く、22.12 の見直しの処理も長くならない
      Object.defineProperty(n, "pass", { configurable: true, enumerable: true, get: () => pv, set: (v) => { pv = v; if (sw) later(); } });
      Object.defineProperty(n, "__v113word", { value: 1 });
      return true;
    } catch (e) { err("defineProperty", e); return false; }
  }
  if (!hook()) { try { D.addEventListener("DOMContentLoaded", hook, { once: true }); } catch (e) { /* 無視 */ } }

  /* ───────── 切り替え ───────── */
  function apply() {
    try {
      SIG = null;
      D.documentElement.classList.toggle("w13-off", !sw);
      if (!sw) { undoAll(); const w12 = W12(); if (w12 && w12.pass) w12.pass(); return; }
      const w12 = W12(); if (w12 && w12.pass) w12.pass(); else fix();
    } catch (e) { err("apply", e); }
  }
  try { Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } }); } catch (e) { err("sw", e); }
  V.apply = function () { SIG = null; undoAll(); apply(); };
})();
