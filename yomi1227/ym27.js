/* 22.46 */
// 公開のページ（会社のサイト・役所の公式ページ）を、当社のサーバーで読む。読めない時は、今までの読み取りサービスへ。どちらもだめな時は、理由をそのまま伝える
(function () {
  "use strict";
  const W = window, D = document;
  if (W.YM27 === false || (W.YM27 && W.YM27.__c) || typeof rsRelay !== "function") return;
  const V = (W.YM27 = Object.assign({ ver: "1227" }, W.YM27 || {}, { __c: 1, errs: [], n: { own: 0, hit: 0, old: 0, ask: 0 } }));
  const err = (k, e) => { V.errs.push(k + "：" + String((e && e.message) || e).slice(0, 160)); if (V.errs.length > 30) V.errs.shift(); };
  const lang = () => { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; };
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || en || ja, wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const KEEP = /(?:^|\.)(?:murc-kawasesouba\.jp|duckduckgo\.com)$/, LIFE = 6e5; // 為替のページとWebの検索は、今までの道のまま
  const FINAL = { ok: 1, refused: 1, gone: 1, url: 1, type: 1, big: 1 };
  const SLOW = 24000; // サーバーは17秒で返す決まり。これを過ぎたら、しばらくサーバーに頼まない

  /* ── 1. サーバーに頼む（1回に1ページ・同時に4つまで。サーバーの席が無い時は減らして、読めたらまた増やす。残りは並んで待つ。同じページは10分間、手元の控えを使う） ── */
  const MEM = new Map(), SITE = new Map(), LINE = [], OFF = { t: 0, why: "", k: "" }; let run = 0, cap = 4, hold = 0;
  const key = (u) => { try { const x = new URL(String(u)); x.hash = ""; return x.href; } catch (e) { return String(u).split("#")[0]; } }; // 漢字のアドレスも、送れる形になる
  const host = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch (e) { return ""; } };
  const shared = (u) => typeof v48Key === "function" && !!v48Key(u);
  const pub = (u) => /^https?:\/\/[^\s\/]+\.[^\s\/]+/i.test(u) && !!host(u) && !KEEP.test(host(u)) && !shared(u);
  const kid = () => { try { return String(SYNC.kid || ""); } catch (e) { return ""; } };
  const off = () => Date.now() < OFF.t && OFF.k === kid(); // 別のアカウントで入り直したら、休みは終わり
  const on = () => { try { return V.srv !== 0 && !off() && typeof v79obSyncOn === "function" && v79obSyncOn() && typeof v79obBody === "function"; } catch (e) { return false; } };
  // しばらくサーバーに頼まない：上限・止めている・使えないアカウント＝10分／席が空かない＝20秒／続けすぎ・つながらない・遅い＝1分
  const rest = (why) => { const t = Date.now() + (/^(cap|off|inactive|forbidden|maint)$/.test(why) ? LIFE : why === "busy" ? 2e4 : 6e4); if (off() && OFF.t > t) return; OFF.t = t; OFF.why = why; OFF.k = kid(); };
  const capped = () => OFF.why === "cap" && off();
  async function call(x) {
    let r = null, e0 = ""; V.n.ask++; try { e0 = SYNC.err; } catch (e) { /* 無ければそのまま */ }
    try { r = await syncCall("page_read", v79obBody({ u: x.u, b: x.b ? 1 : 0 }), { timeout: 45000 }); } catch (e) {
      try { SYNC.err = e0; } catch (z) { /* 保存の知らせに、読み取りの失敗を混ぜない */ }
      if (/unknown op/i.test(String((e && e.message) || e))) { V.srv = 0; return { why: "old" }; } err("call", e); return { why: "net" };
    }
    if (r && r.ok === true && r.it && typeof r.it === "object") { V.srv = 1; if (OFF.why === "slow" || OFF.why === "net") OFF.t = 0; return { it: r.it }; }
    return { why: String((r && r.reason) || "net") };
  }
  async function go(x) {
    const t0 = Date.now(); let again = 0;
    for (;;) {
      const r = await Promise.race([call(x), wait(x.b ? 30000 : SLOW).then(() => ({ why: "slow" }))]); if (r.it) return r.it;
      // ログインの印が新しくなった直後・通信が1回だけ切れた時：頼みを作り直して、もう1回だけ
      if (!again && (r.why === "session" || (r.why === "net" && Date.now() - t0 < 9000))) { again = 1; if (r.why === "net") await wait(1000 + Math.random() * 1000); continue; }
      if (r.why !== "old" && r.why !== "busy") rest(r.why); return { st: "srv", why: r.why };
    }
  }
  // サイトごとの様子：n＝返事が無いまま続いた数・f＝いま頼んでいる数・ok＝1度は返事があった。3ページ続けて返事が無ければ、残りは頼まない（1分たてば、また頼む）
  const site = (h) => { let s = SITE.get(h); if (!s) SITE.set(h, (s = { n: 0, t: 0, f: 0, ok: 0, st: "" })); if (s.n && Date.now() - s.t > 6e4) s.n = 0; return s; };
  function next() {
    for (let i = 0; i < LINE.length;) {
      const x = LINE[i], s = site(host(x.u)), no = !on() ? { st: "srv", why: OFF.why || "net" } : s.n > 2 ? { st: s.st, code: 0 } : Date.now() - x.at > 3e4 ? { st: "srv", why: "slow" } : null;
      // まだ頼まない：いっぱい・席を待つ間・返事の無かったサイト（先に頼んだ分の結果を見てから）・返事をまだ見ていないサイトの4つ目（ほかのサイトの分を空けておく）
      if (!no && (run >= cap || hold || (s.f && (s.n || (!s.ok && s.f > 2))))) { i++; continue; }
      LINE.splice(i, 1); if (no) { x.ok(no); continue; }
      run++; s.f++; go(x).catch((e) => { err("go", e); return { st: "srv", why: "net" }; }).then((a) => done(x, s, a));
    }
  }
  function done(x, s, a) {
    run--; s.f--;
    if (a.st !== "srv") { cap = Math.min(4, cap + 1); if (a.code) { s.n = 0; s.ok = 1; } else if (a.st === "busy" || a.st === "net") { s.n++; s.t = Date.now(); s.st = a.st; } }
    else if (a.why === "busy") { // サーバーの席が無い：列の先頭に戻し、少し待って、1つずつ頼み直す（18秒まで）
      x.w = x.w || Date.now(); if (Date.now() - x.w < 15500) { cap = Math.min(cap, run + 1); hold++; LINE.unshift(x); wait(1200 + Math.random() * 1300).then(() => { hold = Math.max(0, hold - 1); next(); }); return; }
      rest("busy");
    }
    x.ok(a); next();
  }
  // 控え：新しい40ページ・合計600万字まで。読めた・断られた＝10分／応答が無い・つながらない＝30秒（続けて同じ所へ行かない）／ファイルの中身は持ち続けない
  function trim() { let n = 0, i = 0; const K = new Map(); [...MEM.entries()].reverse().forEach(([k, m]) => { if (!K.has(m)) { n += m.n; K.set(m, i < 40 && (!i || n <= 6e6)); i++; } if (!K.get(m)) MEM.delete(k); }); }
  const hit = (u, bin) => { const c = MEM.get(u); return c && Date.now() - c.at < c.life && (!bin || c.bin || (c.a && c.a.st !== "type")) ? c : null; };
  function get(u, bin) {
    const c = hit(u, bin); if (c) { V.n.hit++; return c.p; } const me = { at: Date.now(), life: LIFE, bin: !!bin, a: null, n: 0, p: null };
    me.p = new Promise((ok) => LINE.push({ u, b: !!bin, at: me.at, ok: (a) => {
      me.a = a; me.at = Date.now(); me.n = String(a.t || "").length; me.life = a.b64 || a.st === "srv" ? 0 : FINAL[a.st] ? LIFE : 3e4;
      if (!me.life) { if (MEM.get(u) === me) MEM.delete(u); } else if (a.st === "ok" && a.url && !hit(key(a.url))) MEM.set(key(a.url), me); // 着いた先の名前でも引ける
      trim(); ok(a);
    } }));
    MEM.delete(u); MEM.set(u, me); if (!run && LINE.length < 2) cap = Math.max(cap, 3); next(); return me.p;
  }

  /* ── 2. 受け取ったページを、今までと同じ形（文・HTML）に直す ── */
  const BLOCK = new Set("ADDRESS ARTICLE ASIDE BLOCKQUOTE BODY CAPTION CENTER DD DETAILS DIV DL DT FIELDSET FIGCAPTION FIGURE FOOTER FORM HEADER HR LEGEND LI MAIN NAV OL P PRE SECTION SUMMARY TABLE TBODY TD TFOOT TH THEAD UL".split(" "));
  const SKIP = new Set("SCRIPT STYLE NOSCRIPT TEMPLATE SVG IFRAME OBJECT EMBED SELECT DATALIST TEXTAREA HEAD CANVAS VIDEO AUDIO MAP".split(" "));
  const hid = (e) => e.getAttribute("hidden") !== null; // e.hidden は、hidden という名前の欄がある入力の枠で読み違える
  const one = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const abs = (h, base) => { h = String(h || "").trim(); if (!h || h[0] === "#") return ""; try { const x = new URL(h, base); return /^(https?|mailto):$/.test(x.protocol) ? x.href.split("#")[0].replace(/\(/g, "%28").replace(/\)/g, "%29") : ""; } catch (e) { return ""; } };
  function parse(a, u) {
    const d = new DOMParser().parseFromString(String(a.t || ""), "text/html"), b = d.querySelector("base[href]"); let base = a.url || u;
    if (b) try { const x = new URL(b.getAttribute("href"), base); if (/^https?:$/.test(x.protocol)) base = x.href; } catch (e) { /* そのまま */ }
    return { d, base };
  }
  function walk(n, C) {
    let s = ""; for (let c = n.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) s += c.nodeValue.replace(/\s+/g, " "); else if (c.nodeType === 1 && c !== C.skip) s += elem(c, C); } return s;
  }
  function elem(e, C) {
    const t = e.tagName.toUpperCase(); if (SKIP.has(t) || hid(e)) return "";
    if (t === "BR") return "\n";
    if (t === "IMG") { if (C.plain) return ""; const g = ["data-src", "data-original", "data-lazy-src", "data-lazy", "src"].map((k) => abs(e.getAttribute(k), C.base)).find((x) => /^http/.test(x)); return g ? "![" + one(e.getAttribute("alt")).replace(/[[\]]/g, " ").slice(0, 120) + "](" + g + ")" : ""; }
    if (t === "A") { const x = walk(e, C), h = C.plain ? "" : abs(e.getAttribute("href"), C.base), y = one(x); if (!h) return x; return y ? "[" + (/!\[/.test(y) ? y : y.replace(/\[/g, "［").replace(/\]/g, "］")) + "](" + h + ")" + (/\n\s*$/.test(x.slice(-60)) ? "\n" : "") : ""; }
    if (/^H[1-6]$/.test(t)) { const y = one(walk(e, C)); return y ? "\n\n" + (C.plain ? "" : "#".repeat(+t[1]) + " ") + y + "\n\n" : ""; }
    if (t === "LI") { const y = walk(e, C).trim(); return y ? "\n" + (C.plain ? "" : "* ") + y + "\n" : ""; }
    if (t === "TR") {
      const L = [...e.children].filter((x) => /^T[DH]$/.test(x.tagName) && !hid(x)), T = L.map((x) => walk(x, C)); if (!T.some((x) => x.trim())) return "";
      if (L.length > 1 && !e.querySelector("table") && T.every((x) => x.length < 700)) return "\n" + (C.plain ? T.map(one).join("\t") : "| " + T.map((x) => one(x).replace(/\|/g, "／")).join(" | ") + " |"); // 項目と値を、同じ行に残す
      return "\n" + T.map((x) => x.trim()).filter(Boolean).join("\n") + "\n";
    }
    const s = walk(e, C); return BLOCK.has(t) ? "\n" + (t === "P" || t === "SECTION" || t === "ARTICLE" || t === "TABLE" || t === "UL" || t === "OL" || t === "DL" ? "\n" : "") + s + "\n" : s;
  }
  const tidy = (s) => s.replace(/[\u200b\u2060\ufeff]/g, "").replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  // ページの本文から先に並べる（あとで長さで切られても、大事な所が残る）
  function body(P, plain) {
    const b = P.d.body; if (!b) return ""; const len = (e) => e.textContent.replace(/\s+/g, "").length, all = len(b); let top = null, n = 0;
    [...P.d.querySelectorAll("main,[role=main],#main,#contents,#content,#tmp_contents,#main_contents,#maincontents,.main-contents,article")].slice(0, 12).forEach((e) => { const k = len(e); if (k > n) { n = k; top = e; } });
    if (!top || n < 200 || n < all * 0.15) return tidy(walk(b, { base: P.base, plain }));
    return tidy(elem(top, { base: P.base, plain }) + (plain ? "\n\n" : "\n\n---\n\n") + walk(b, { base: P.base, plain, skip: top }));
  }
  const title = (d) => one((d.querySelector("title") || {}).textContent) || one((d.querySelector('meta[property="og:title"]') || { getAttribute: () => "" }).getAttribute("content"));
  const desc = (d) => { const m = d.querySelector('meta[name="description" i]') || d.querySelector('meta[property="og:description"]'); return m ? one(m.getAttribute("content")) : ""; };
  // 文の長さ：リンクと、頭・足・メニュー・クッキーの案内の中は数えない（住所や案内だけのページを「読めた」にしない）
  const EDGE = /^(A|HEADER|FOOTER|NAV)$/, ROLE = /^(navigation|banner|contentinfo)$/;
  const edge = (c, t) => EDGE.test(t) || ROLE.test(c.getAttribute("role") || "") || /^(site-?)?footer$/i.test(c.id) || (/cookie|consent/i.test(c.id + " " + (c.getAttribute("class") || "")) && c.textContent.length < 3000);
  function words(e) { let n = 0; for (let c = e && e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) n += c.nodeValue.replace(/\s+/g, "").length; else if (c.nodeType === 1) { const t = c.tagName.toUpperCase(); if (!SKIP.has(t) && !hid(c) && !edge(c, t)) n += words(c); } } return n; }
  // 画面をプログラムで組み立てるページの、中身がまだ入っていない入れ物（足元やお知らせだけが書いてあるページを「読めた」にしない）
  const hollow = (d) => [...d.querySelectorAll("#root,#app,#__next,#__nuxt,#___gatsby,#svelte,#q-app,app-root")].some((e) => e.textContent.replace(/\s+/g, "").length < 20);
  function toMd(a, u) {
    if (a.md === undefined) {
      if (a.ct === "text") { a.tt = ""; a.md = String(a.t || "").slice(0, 4e5); } else { const P = parse(a, u); let x = body(P, false); a.tt = title(P.d); a.k = x.replace(/[#*|\s]+/g, "").length; a.w = words(P.d.body); if (a.w < 600 && hollow(P.d)) a.w = 0; if (a.w < 60) x = [desc(P.d), x].filter(Boolean).join("\n\n"); a.md = x.slice(0, 4e5); }
    }
    return "Title: " + a.tt + "\n\nURL Source: " + String(u).split("#")[0] + "\n\nMarkdown Content:\n" + a.md;
  }
  // 本文があるか：2＝文がある／1＝リンクや短い文だけ（画面をプログラムで組み立てるページかもしれない）／0＝何も無い
  const full = (a, u) => { if (a.ct === "text") return String(a.t || "").trim() ? 2 : 0; toMd(a, u); return !a.thin && a.w >= 60 ? 2 : a.k >= 20 ? 1 : 0; };
  function toText(a, u) { if (a.ct === "text") return String(a.t || ""); const P = parse(a, u); return [title(P.d), a.w < 60 ? desc(P.d) : "", body(P, true)].filter(Boolean).join("\n\n").slice(0, 4e5); }
  // HTML で頼まれた時：書き方をそろえ、アドレスを全部、最後に着いたページを元にした完全な形にする
  function toHtml(a, u) {
    if (a.ht) return a.ht; if (a.ct === "text") return String(a.t || ""); const P = parse(a, u), F = ["href", "src", "data-src", "data-original", "data-lazy-src", "data-lazy"];
    F.forEach((k) => P.d.querySelectorAll("[" + k + "]").forEach((e) => { const h = abs(e.getAttribute(k), P.base); if (h) e.setAttribute(k, h); }));
    ["srcset", "data-srcset"].forEach((k) => P.d.querySelectorAll("[" + k + "]").forEach((e) => e.setAttribute(k, e.getAttribute(k).split(/,\s+|,(?=https?:)/).map((x) => { const y = x.trim().split(/\s+/); y[0] = abs(y[0], P.base) || y[0]; return y.join(" "); }).join(", "))));
    return (a.ht = "<!doctype html>\n" + P.d.documentElement.outerHTML.replace(/\s(?:href|src|srcset|data-[a-z-]+|content)="[^"]*"/g, (m) => m.replace(/&amp;/g, "&")));
  }
  const form = (a, fmt, u) => { const s = fmt === "html" ? toHtml(a, u) : fmt === "text" ? toText(a, u) : toMd(a, u); if (typeof rsLooksLikeApp === "function" && (rsLooksLikeApp(a.t) || rsLooksLikeApp(s))) throw Error("self-html"); return s; };

  /* ── 3. 読めなかった理由（「URLを確かめて」と言うのは、本当にアドレスが怪しい時だけ） ── */
  // 画面によっては90字で切られるので、どの言葉でも90字までにする
  const MSG = {
    refused: () => M("このサイトは、自動での読み取りを受け付けていません。内容を直接入力するか、資料をアップロードしてください", "This site does not accept automated reading. Enter the details or upload a document", "该网站不接受自动读取。请直接输入内容，或上传资料", "Este sitio no admite la lectura automática. Escriba los datos o suba un documento"),
    gone: () => M("ページが見つかりませんでした。URLを確かめてください", "The page was not found. Please check the URL", "找不到该页面。请确认网址", "No se encontró la página. Compruebe la URL"),
    busy: () => M("サイトの応答がありませんでした。時間をおいて、もう一度お試しください", "The site did not respond. Please try again later", "网站没有响应。请稍后再试", "El sitio no respondió. Inténtelo de nuevo más tarde"),
    net: () => M("サイトにつながりませんでした。URLを確かめて、もう一度お試しください", "Could not connect to the site. Please check the URL and try again", "无法连接到该网站。请确认网址后再试", "No se pudo conectar con el sitio. Compruebe la URL e inténtelo de nuevo"),
    url: () => M("公開されているページではないため、読み取れません。公開のページのURLを入れるか、資料をアップロードしてください", "This is not a public page. Enter a public page URL or upload a document", "该页面不是公开页面，无法读取。请输入公开页面的网址，或上传资料", "No es una página pública. Indique una URL pública o suba un documento"),
    file: () => M("このURLはファイル（PDFなど）で、ここでは読み取れませんでした。ダウンロードして、アップロードしてください", "This URL is a file and could not be read here. Download it, then upload it", "该网址是文件（如 PDF），此处无法读取。请下载后上传", "Esta URL es un archivo y no se pudo leer aquí. Descárguelo y súbalo"),
    type: () => M("このURLは文章のページではないため、読み取れませんでした。会社や商品の説明があるページのURLを入れてください", "This URL is not a text page. Enter a page that describes the company or product", "该网址不是文字页面，无法读取。请输入有公司或产品介绍的页面网址", "Esta URL no es una página de texto. Use una que describa la empresa o el producto"),
    big: () => M("ファイルが大きいため、URLからは取り込めません。ダウンロードして、アップロードしてください", "The file is too large to import from the URL. Download it, then upload it", "文件太大，无法通过网址导入。请下载后上传", "El archivo es demasiado grande para importarlo. Descárguelo y súbalo"),
    thin: () => M("このサイトからは、文章を取り出せませんでした。内容を直接入力するか、資料をアップロードしてください", "No text could be read from this site. Enter the details or upload a document", "无法从该网站读取文字。请直接输入内容，或上传资料", "No se pudo leer el texto del sitio. Escriba los datos o suba un documento"),
    cap: () => M("今日のURLの読み取りが上限に達しました。明日また使えます。お急ぎの時は、資料をアップロードしてください", "Today's URL reading limit is reached. Try again tomorrow or upload a document", "今天的网址读取次数已达上限，明天可以继续使用。如需尽快处理，请上传资料", "Se alcanzó el límite de lectura de hoy. Pruebe mañana o suba un documento"),
    svc: () => M("いま、URLの読み取りが使えません（URLが原因ではありません）。時間をおくか、資料をアップロードしてください", "URL reading is unavailable now (not caused by your URL). Try later or upload a document", "目前无法读取网址（并非网址的原因）。请稍后再试，或上传资料", "Ahora no se pueden leer URL (no es por su URL). Pruebe luego o suba un documento"),
  };
  V.msgs = () => Object.keys(MSG).map((k) => [k, MSG[k]()]);
  const NAME = { refused: "refused", gone: "gone", url: "url", big: "big", net: "net", busy: "busy", ok: "thin" };
  const why = (a) => (a.st === "type" ? (a.ct || a.f ? "file" : "type") : a.st === "srv" ? (a.why === "cap" ? "cap" : "svc") : NAME[a.st] || "svc");
  const fail = (k) => { const e = new Error(MSG[k]()); e.ym27 = k; return e; };

  /* ── 4. 差し替え ── */
  const OLD = rsRelay; let down = 0;
  // 今までの読み取りサービス。使わせてもらえない（401・402）と言われたら、しばらく呼ばない
  async function old(u, fmt, ms) {
    if (Date.now() < down && !shared(u)) throw fail("svc"); V.n.old++; // 共有リンクの案内は、いつもの言葉のまま
    try { return await OLD.call(this, u, fmt, ms); } catch (e) {
      const m = String((e && e.message) || e), k = (/HTTP (401|402|429)\b/.exec(m) || [])[1]; if (k === "401" || k === "402") down = Date.now() + LIFE;
      if (k || /Failed to fetch|NetworkError|Load failed/i.test(m)) throw fail("svc"); if (!shared(u) && ((e && e.name === "AbortError") || /\baborted?\b/i.test(m))) throw fail("busy"); throw e; // 時間切れを、英語のまま見せない
    }
  }
  const last = (e) => (e && e.ym27 === "svc" && capped() ? fail("cap") : e); // 上限の間は、何度目でも「今日の上限」と伝える
  async function read(u, fmt, ms) {
    if (KEEP.test(host(u))) return OLD.call(this, u, fmt, ms); // 為替・Webの検索は、今までと同じ動き（休みにも入れない）
    if (!pub(u)) return old(u, fmt, ms);
    const k = key(u); if (!hit(k) && !on()) { try { return await old(u, fmt, ms); } catch (e) { throw last(e); } }
    let a = await get(k); if (a.b64) a = { st: "type", ct: a.ct }; // 同じ物をファイルとして受け取っている最中だった
    const n = a.st === "ok" ? full(a, u) : 0; if (n === 2) { V.n.own++; return form(a, fmt, u); }
    if (a.st === "refused" || a.st === "gone" || a.code === 429 || (a.st === "url" && a.code)) throw fail(why(a)); // 断られた時は、別の道で入り直さない
    try { return await old(u, fmt, ms); } catch (e) { if (/self-html/.test(String((e && e.message) || ""))) throw e; if (a.st === "srv") throw last(e); if (n) return form(a, fmt, u); throw fail(why(a)); }
  }
  rsRelay = async function (url, fmt, ms) { return read(String(url || "").trim(), fmt, ms); };
  V.read = async (url, fmt, ms) => read(String(url || "").trim(), fmt, ms);
  // 別のホスト名へ移った会社のサイト：着いた先のアドレスを渡す（アプリは、同じホスト名のリンクから会社概要などを探す）
  // 渡すのは、同じ会社のホスト名（www.・shop.・en. などの違いだけ）か、新しいサイトの入口（/・/ja/・/index.html など）に着いた時だけ。モールの中の店・SNS・親会社のサイトの奥・ドメインの売り場だと、
  // 運営している別の会社のページを、その会社の公式サイトとして読んでしまう（渡さない時は、今までどおり入口の1ページだけを読む）
  const TOP = /^\/(?:(?:[a-z]{2}(?:[-_][a-z]{2,4})?|japan(?:ese)?|english|home|index|default|top|main|web|site|hp|html|new|corporate|corp|company|global|official|brand|shop|store)(?:\.[a-z]{3,5})?(?:\/|$)){0,3}$/i;
  const MALL = new RegExp("(?:^|\\.)(?:amazon|rakuten|yahoo|instagram|facebook|twitter|youtube|tiktok|wikipedia|ebay|mercari|aliexpress|alibaba|1688|tmall|taobao|linkedin|pinterest|ameblo|google|shopee|lazada|etsy|qoo10|hotpepper|gnavi|tabelog|sedo|sedoparking|afternic|godaddy|hugedomains|parkingcrew|parklogic|bodis|namecheap|dynadot|onamae|muumuu-domain|value-domain)TLD|^(?:www\\.)?(?:thebase|stores|shopify|jimdo|wix|weebly|strikingly|squarespace|wordpress|shop-pro|makeshop|goope|webnode|amebaownd|peraichi|makuake|camp-fire|fc2|xserver|lolipop|conoha|heteml)TLD|(?:^|\\.)(?:x\\.com|note\\.com|line\\.me|dan\\.com|above\\.com|sakura\\.(?:ne|ad)\\.jp)$".replace(/TLD/g, "\\.(?:(?:co|or|ne|ad|com|net)\\.)?[a-z]{2,5}$"));
  const bare = (h) => h.replace(/^(?:www\d*|shop|store|ec|online|ir|en|ja|jp|corp|corporate|company|recruit|global|info|web|new|sp|m)\.(?=[^.]+\.)(?!(?:co|or|ne|ac|go|gr|ed|lg|ad|com|net|org|gov|edu)\.[a-z]{2}$)/, "");
  const own = (to, from) => { const x = new URL(to), h = x.hostname, f = bare(host(from)); if (/^ww\d+\./.test(h) || MALL.test(h)) return false; return bare(h) === f || h.endsWith("." + f) || /\.wixsite\.com$/.test(h) || (TOP.test(x.pathname) && !x.search.replace(/[?&]utm_[^&]*/g, "").toLowerCase().includes(f)); };
  if (typeof fetchPageText === "function") {
    const FP = fetchPageText;
    fetchPageText = async function () {
      const r = await FP.apply(this, arguments);
      try { if (r && typeof r === "object" && r.via === "reader") { const c = MEM.get(key(r.url)), a = c && c.a; if (a && a.st === "ok" && a.url && host(a.url) !== host(r.url) && own(a.url, r.url)) r.url = a.url; } } catch (e) { err("land", e); }
      return r;
    };
  }
  const TY = { pdf: "application/pdf", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation" };
  function toFile(a, u) {
    const s = atob(a.b64), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    let n = one(a.nm || "").replace(/[\\/:*?"<>|]/g, "_") || host(u); if (!new RegExp("\\." + a.ct + "$", "i").test(n)) n = n.replace(/\.[a-z]{2,5}$/i, "") + "." + a.ct; return new File([b], n, { type: TY[a.ct] || "application/octet-stream" });
  }
  // 公開のアドレスのファイル（PDF・Word・Excel・PowerPoint）を、そのまま受け取る
  V.file = async function (url) { const u = String(url || "").trim(), k = key(u); if (!pub(u)) throw fail("url"); if (!hit(k, true) && !on()) throw fail(capped() ? "cap" : "svc"); const a = await get(k, true); if (a.st === "ok" && a.b64 && TY[a.ct]) return toFile(a, u); throw fail(a.st === "ok" ? "type" : why(a)); };
  if (typeof cloudFetch === "function") {
    const CF = cloudFetch;
    cloudFetch = async function (url) {
      const u = String(url || "").trim(); let a = null;
      if (pub(u) && (hit(key(u), true) || on())) { try { a = await get(key(u), true); if (a.st === "ok" && a.b64 && TY[a.ct]) return { file: toFile(a, u) }; } catch (e) { err("file", e); } }
      try { return await CF.apply(this, arguments); } catch (e) {
        if (!(e && e.v48) && pub(u) && /^このURLは読み取れませんでした/.test(String((e && e.message) || ""))) { if (a && a.st !== "srv") throw fail(why(a)); if (capped()) throw fail("cap"); if (Date.now() < down) throw fail("svc"); }
        throw e;
      }
    };
  }
  // 会社の調べ：AI の答えの形が崩れていたら、1回だけやり直す（ページは控えから読むので、サイトへは行き直さない）
  if (typeof dkResearch === "function") {
    const DK = dkResearch, bad = (e) => /AIの応答が読み取れませんでした|\bJSON\b|Unexpected (?:token|end|string)|property (?:name|value)/i.test(String((e && e.message) || ""));
    dkResearch = async function () {
      try { return await DK.apply(this, arguments); } catch (e) { if (!bad(e)) throw e; err("json", e); }
      try { return await DK.apply(this, arguments); } catch (e) { if (!bad(e)) throw e; throw new Error(M("AIの答えをうまく受け取れませんでした。もう一度お試しください", "The AI answer could not be read. Please try again", "未能正确读取 AI 的回答。请再试一次", "No se pudo leer la respuesta de la IA. Inténtelo de nuevo")); }
    };
  }
  V.reset = () => { MEM.clear(); SITE.clear(); LINE.length = 0; OFF.t = 0; OFF.why = ""; down = 0; cap = 4; hold = 0; V.srv = undefined; };
})();
