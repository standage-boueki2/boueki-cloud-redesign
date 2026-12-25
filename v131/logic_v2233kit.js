/* 22.33 kit（資料の土台）＝ 4工程の資料を、社内の資料づくりの決まりと同じ見た目・読みやすさで組むための部品
   ・①ヒアリング ②戦略提案 ③規制調査 と記録は、薄い青の地に白い面・短い題・結論の1文・1枚に言う事は1つ。
   ・見せ方の型：対応 rows／流れ flow／比較表 tab／左右 two／時間軸 time／問いと答え qa／判断 ask／棒 bar／数字 num／箇条書き bul。中身の量に合わせて型とページを分け、字を小さくして詰め込まない。
   ・日本語は言葉の途中で折り返さない（logic_v2233jp.js）。表と箇条書きは PowerPoint の本物の表・箇条書きで出す（開いて直せる）。
   ・v129・dk3 の元の関数は残す。deck.v131 の印がある資料だけ、ここの描き方を使う。
   切り替え：window.V131 = false（読み込み前）で全部止まる。 */
(function () {
  "use strict";
  const W = window, DOC = document, F = W.V129FLOW, N = W.V129ENG;
  if (W.V131 === false || W.V131 || !F || !N || !F.pptx || typeof W.dk3T !== "function" || typeof W.dk3SlideHtml !== "function" || !W.V131JP) return;
  const { S, M, fn, uniq } = F, J = W.V131JP;
  const V = (W.V131 = { v: "22.33", base: "v131/a/", q: "?v=1", ttf: {}, faces: {}, pdfing: 0, err: [] });
  const oops = (V.oops = (k, e) => { V.err.push([k, String((e && e.message) || e)]); if (V.err.length > 40) V.err.shift(); try { console.warn("v131 " + k, e); } catch (x) { /* 無視 */ } });

  /* ══════════ 素材と書体（使う時に1回だけ読む） ══════════ */
  const files = {};
  V.file = (n) => files[n] || (files[n] = fetch(V.base + n + V.q).then((r) => { if (!r.ok) throw Error(n + " " + r.status); return r.arrayBuffer(); }).catch((e) => { delete files[n]; throw e; }));
  /* gzip を開く（古いブラウザーでも開けるように、自前の展開も持つ） */
  const inflate = (V.inflate = function (u) {
    let p = 0, bit = 0, nb = 0, cap = Math.max(1024, u.length * 3), out = new Uint8Array(cap), n = 0;
    const need = (k) => { if (n + k <= cap) return; while (n + k > cap) cap *= 2; const o = new Uint8Array(cap); o.set(out.subarray(0, n)); out = o; };
    const bits = (k) => { while (nb < k) { bit |= u[p++] << nb; nb += 8; } const v = bit & ((1 << k) - 1); bit >>>= k; nb -= k; return v; };
    const tree = (L) => { const c = new Uint16Array(16), o = new Uint16Array(16), s = new Uint16Array(L.length); L.forEach((x) => { c[x]++; }); c[0] = 0; for (let i = 1; i < 16; i++) o[i] = o[i - 1] + c[i - 1]; L.forEach((x, i) => { if (x) s[o[x]++] = i; }); return { c, s }; };
    const sym = (t) => { let code = 0, first = 0, idx = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.c[l]; if (code - c < first) return t.s[idx + (code - first)]; idx += c; first = (first + c) << 1; code <<= 1; } throw Error("inflate"); };
    const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], OR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    if (u[0] === 31 && u[1] === 139) { const f = u[3]; p = 10; if (f & 4) p += 2 + u[p] + (u[p + 1] << 8); if (f & 8) while (u[p++]); if (f & 16) while (u[p++]); if (f & 2) p += 2; }
    for (let last = 0; !last; ) { last = bits(1); const t = bits(2);
      if (t === 0) { bit = 0; nb = 0; const l = u[p] | (u[p + 1] << 8); p += 4; need(l); out.set(u.subarray(p, p + l), n); p += l; n += l; continue; }
      let lt, dt; if (t === 1) { const L = []; for (let i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = tree(L); dt = tree(Array(30).fill(5)); } else { const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, c = Array(19).fill(0); for (let i = 0; i < hc; i++) c[OR[i]] = bits(3); const ct = tree(c), L = []; while (L.length < hl + hd) { const s = sym(ct); if (s < 16) L.push(s); else { const v = s === 16 ? L[L.length - 1] : 0; let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) L.push(v); } } lt = tree(L.slice(0, hl)); dt = tree(L.slice(hl)); }
      for (;;) { const s = sym(lt); if (s < 256) { need(1); out[n++] = s; continue; } if (s === 256) break; const l = LB[s - 257] + bits(LX[s - 257]), d = sym(dt), g = DB[d] + bits(DX[d]); need(l); for (let i = 0; i < l; i++, n++) out[n] = out[n - g]; } }
    return out.slice(0, n);
  });
  const gunzip = async (b) => { if (typeof W.DecompressionStream === "function") { try { return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new W.DecompressionStream("gzip"))).arrayBuffer()); } catch (e) { oops("gunzip", e); } } return inflate(new Uint8Array(b)); };
  /* 書体：名前 → [ファイル, 太さ, 斜体] */
  const FACE = (V.FACE = { "V131 JP": [["jp4", 400], ["jp7", 700]], "V131 SC": [["sc4", 400], ["sc7", 700]], "V131 TC": [["tc4", 400], ["tc7", 700]], "V131 KR": [["kr4", 400], ["kr7", 700]], "V131 Gara": [["g4", 400], ["g5", 700], ["gi", 400, 1]], "V131 Sans L": [["s3", 400]], "V131 Sans": [["s4", 400], ["s6", 700]], "V131 Sans S": [["s6", 400]], "V131 Vi": [["v4", 400], ["v7", 700]], "V131 Thai": [["t4", 400], ["t7", 700]], "V131 Fude": [["fude", 400]], "V131 Fude2": [["fude2", 400]] });
  V.face = (nm) => V.faces[nm] || (V.faces[nm] = (async () => { for (const f of FACE[nm]) { let u; if (/^fude/.test(f[0])) u = await V.file(f[0] + ".woff2"); else { u = V.ttf[f[0]] || (V.ttf[f[0]] = await gunzip(await V.file(f[0] + ".bin"))); u = u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength); } const x = new W.FontFace(nm, u, { weight: String(f[1]), style: f[2] ? "italic" : "normal" }); await x.load(); DOC.fonts.add(x); } return 1; })().catch((e) => { delete V.faces[nm]; throw e; }));
  V.need = async (L) => { const r = await Promise.all(L.map((x) => V.face(x).then(() => 1, (e) => (oops("face " + x, e), 0)))); return r.every(Boolean); };
  const b64 = (V.b64 = (u) => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); });
  const imgs = {};
  V.img = (n) => imgs[n] || (imgs[n] = (async () => { const u = new Uint8Array(await V.file(n)), mime = /\.png$/.test(n) ? "image/png" : "image/jpeg", d = b64(u), url = "data:" + mime + ";base64," + d, z = await size(url); return { b64: d, mime, w: z.width, h: z.height, u8: u }; })().catch((e) => { delete imgs[n]; throw e; }));
  const size = (V.load = (url) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ng(Error("image")); i.src = url; }));
  V.reg = (D, key, m) => { D.media[key] = Object.assign({}, m); return key; };

  /* ══════════ 書体の名前 → 画面の書体。PDF を作る間は、資料に入れる書体だけを使う ══════════ */
  const LAT = { "Noto Sans JP": ["'Noto Sans JP'", "'V131 JP'"], Garamond: ["'V131 Gara',Garamond,'EB Garamond'", "'V131 Gara'"], "Segoe UI Light": ["'V131 Sans L','Segoe UI Light','Segoe UI'", "'V131 Sans L'"], "Segoe UI": ["'V131 Sans','Segoe UI'", "'V131 Sans'"], "Segoe UI Semibold": ["'V131 Sans S','Segoe UI Semibold','Segoe UI'", "'V131 Sans S'"] };
  const EA = { ja: ["'Noto Sans JP','Yu Gothic','Hiragino Sans',Meiryo", "'V131 JP'"], zhCN: ["'Microsoft YaHei','PingFang SC','V131 SC','Noto Sans SC'", "'V131 SC','V131 JP'"], zhTW: ["'Microsoft JhengHei','PingFang TC','V131 TC','Noto Sans TC'", "'V131 TC','V131 JP'"], ko: ["'Malgun Gothic','Apple SD Gothic Neo','V131 KR','Noto Sans KR'", "'V131 KR','V131 JP'"] };
  EA.en = EA.es = EA.ja;
  V.css = (f, lang) => { const i = V.pdfing ? 1 : 0; if (lang === "vi" || lang === "th") return "'V131 Vi','V131 Thai','V131 JP'" + (i ? "" : ",'Segoe UI','Leelawadee UI',sans-serif"); const e = (EA[lang] || EA.ja)[i], z = i ? "" : ",'V131 JP',sans-serif"; if (/noto sans jp|yahei|jhenghei|malgun/i.test(f)) return e + z; /* ゴシック体の資料は、その言語の書体だけで描く（日本語の書体を先に置くと、中国語で字の太さがまだらになる） */ const a = LAT[f] ? LAT[f][i] : i ? (/georgia|times|serif|cambria|mincho|明朝/i.test(f) ? "'V131 Gara'" : /noto sans|gothic|meiryo|hiragino/i.test(f) ? EA.ja[1] : "'V131 Sans'") : "'" + f + "'"; return a + "," + e + z; };
  V.eaFaces = (lang) => ({ zhCN: ["V131 SC", "V131 JP"], zhTW: ["V131 TC", "V131 JP"], ko: ["V131 KR", "V131 JP"] }[lang] || ["V131 JP"]);
  const parasHtml = (V.paras = (el, lang, deck) => {
    const Fo = (deck && deck.font) || { b: "Segoe UI" };
    return el.ps.map((p, pi) => {
      const lh = p.lh || el.lh || 1.25, mx = Math.max(...p.r.map((r) => r.sz || 14)), one = (r, t) => (r.link && /^(https?:|mailto:|tel:)/i.test(r.link) ? `<a href="${W.dk3X(r.link)}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">${sp1(r, t)}</a>` : sp1(r, t)), sp1 = (r, t) => `<span style="font-family:${V.css(r.f || Fo.b, lang)};font-size:${r.sz || 14}px;font-weight:${r.b ? 700 : 400};font-style:${r.i ? "italic" : "normal"};color:#${W.dk3H(r.c || "1A1A1A")};letter-spacing:${r.spc || 0}px;${r.u ? "text-decoration:underline;" : ""}">${t}</span>`;
      const runs = p.r.map((r) => { let t = W.dk3X(r.t == null ? "" : r.t).replace(/\n/g, "<br>"); if (p.caps || r.caps) t = t.toUpperCase().replace(/&(AMP|LT|GT|QUOT);/g, (m) => m.toLowerCase()).replace(/<BR>/g, "<br>"); return one(r, t); }).join(""), bw = p.bu || 0;
      return `<div style="margin:${pi && p.sb ? p.sb : 0}px 0 0 0;text-align:${{ ctr: "center", r: "right", j: "justify" }[p.al] || "left"};line-height:${Math.round(mx * lh * 100) / 100}px;white-space:pre-wrap;overflow-wrap:break-word;word-break:${lang === "ko" ? "keep-all" : "normal"};line-break:strict;font-variant-ligatures:none;font-kerning:normal;${bw ? `position:relative;padding-left:${bw}px;` : ""}">${bw ? `<span style="position:absolute;left:0;top:0">${one(p.r[0], "▪")}</span>` : ""}${runs}</div>`;
    }).join("");
  });
  /* 文字の高さを測る所：アプリの画面とは別の入れ物にする（画面全体の並べ直しが起きず、外の見た目の決まりも入らない） */
  const BASE = "font:400 16px/1.25 sans-serif;letter-spacing:0;word-spacing:0;text-indent:0;text-transform:none;font-feature-settings:normal;-webkit-text-size-adjust:100%;color:#000;text-align:left;direction:ltr";
  let ms = null; const meas = () => { if (ms && ms.getRootNode().host.isConnected) return ms; const h = DOC.createElement("div"); h.setAttribute("aria-hidden", "true"); h.style.cssText = "position:absolute;left:-20000px;top:0;visibility:hidden;contain:strict;width:3000px;height:4000px;" + BASE; DOC.documentElement.appendChild(h); ms = DOC.createElement("div"); h.attachShadow({ mode: "open" }).appendChild(ms); return ms; };
  V.meas = meas; V.BASE = BASE;
  const th0 = W.dk3TextHeight; W.dk3TextHeight = function (el, lang, deck, w) { if (!deck || !deck.v131) return th0.apply(this, arguments); const m = meas(); m.innerHTML = `<div style="width:${w || el.w}px">${parasHtml(el, lang, deck)}</div>`; return m.firstChild.getBoundingClientRect().height || 0; };
  const tw0 = W.dk3TextW; if (tw0) W.dk3TextW = function (el, lang, deck) { if (!deck || !deck.v131) return tw0.apply(this, arguments); const m = meas(); m.innerHTML = `<div style="display:inline-block">${parasHtml(el, lang, deck).replace(/white-space:pre-wrap/g, "white-space:pre")}</div>`; return m.firstChild.getBoundingClientRect().width || 0; };
  const ph0 = W.dk3ParasHtml; W.dk3ParasHtml = function (el, lang, deck) { return deck && deck.v131 ? parasHtml(el, lang, deck) : ph0.apply(this, arguments); };

  /* ══════════ 表：画面と PDF では線と箱に、PowerPoint では本物の表にする ══════════ */
  const flatEl = (e) => { if (e.k !== "tbl") return [e]; const o = [], X = [e.x], Y = [e.y]; e.cw.forEach((w) => X.push(X[X.length - 1] + w)); e.rh.forEach((h) => Y.push(Y[Y.length - 1] + h));
    e.cells.forEach((r, i) => r.forEach((c, j) => { if (c.fill) o.push({ k: "rect", x: X[j], y: Y[i], w: e.cw[j], h: e.rh[i], fill: c.fill }); }));
    const L = { c: (e.ln && e.ln.c) || "CCCCCC", w: (e.ln && e.ln.w) || 1 }; Y.forEach((y) => o.push(Object.assign({ k: "line", x1: X[0], y1: y, x2: X[X.length - 1], y2: y }, L))); X.forEach((x) => o.push(Object.assign({ k: "line", x1: x, y1: Y[0], x2: x, y2: Y[Y.length - 1] }, L)));
    e.cells.forEach((r, i) => r.forEach((c, j) => { if (c.ps && c.ps.length) o.push({ k: "text", x: X[j] + PX, y: Y[i] + 2, w: e.cw[j] - PX * 2, h: e.rh[i] - 4, ps: c.ps, va: "m", lh: c.lh }); })); return o; };
  const PX = 8; V.flat = (s) => (s.els.some((e) => e.k === "tbl") ? Object.assign({}, s, { els: [].concat(...s.els.map(flatEl)) }) : s);
  const sh0 = W.dk3SlideHtml; W.dk3SlideHtml = function (s, deck, sc) { return deck && deck.v131 ? sh0.call(this, V.flat(s), deck, sc) : sh0.apply(this, arguments); };
  const E = (v) => W.dk3E(v);
  const bodyOf = (x) => { const a = x.indexOf("<a:lstStyle/>"), b = x.lastIndexOf("</p:txBody>"); return a < 0 || b < 0 ? "" : x.slice(a + 13, b); };
  const bullets = (x, e) => { if (!e.ps.some((p) => p.bu)) return x; let i = -1; return x.replace(/<a:p><a:pPr algn="(\w+)">([\s\S]*?)<a:buNone\/><\/a:pPr>/g, (m, al, mid) => { i++; const p = e.ps[i]; if (!p || !p.bu) return m; return `<a:p><a:pPr marL="${E(p.bu)}" indent="-${E(p.bu)}" algn="${al}">${mid}<a:buClr><a:srgbClr val="${W.dk3H(p.r[0].c || "000000")}"/></a:buClr><a:buFont typeface="Noto Sans JP"/><a:buChar char="▪"/></a:pPr>`; }); };
  const ex0 = W.dk3ElXml; W.dk3ElXml = function (e, ctx) {
    if (!ctx || !ctx.deck || !ctx.deck.v131) return ex0.apply(this, arguments); if (e.k === "text") return bullets(ex0.call(this, e, ctx), e); if (e.k !== "tbl") return ex0.apply(this, arguments);
    const id = ++ctx.id, tw = e.cw.reduce((a, x) => a + x, 0), th = e.rh.reduce((a, x) => a + x, 0), ln = (s) => `<a:ln${s} w="${E((e.ln && e.ln.w) || 1) * 0.75}"><a:solidFill><a:srgbClr val="${W.dk3H((e.ln && e.ln.c) || "CCCCCC")}"/></a:solidFill></a:ln${s}>`.replace(/w="([\d.]+)"/, (m, v) => `w="${Math.round(v)}"`), LN = ln("L") + ln("R") + ln("T") + ln("B");
    const cell = (c) => { const t = c.ps && c.ps.length ? { k: "text", x: 0, y: 0, w: 10, h: 10, ps: c.ps, lh: c.lh } : null, n = ctx.id, b = t ? bullets(bodyOf(ex0(t, ctx)), t) : '<a:p><a:endParaRPr lang="ja-JP" sz="1200" dirty="0"/></a:p>'; ctx.id = n; return `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>${b}</a:txBody><a:tcPr marL="${E(PX)}" marR="${E(PX)}" marT="${E(2)}" marB="${E(2)}" anchor="ctr">${LN}${c.fill ? `<a:solidFill><a:srgbClr val="${W.dk3H(c.fill)}"/></a:solidFill>` : "<a:noFill/>"}</a:tcPr></a:tc>`; };
    return `<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${id}" name="${W.dk3X(e.name || "表 " + id)}"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="${E(e.x)}" y="${E(e.y)}"/><a:ext cx="${E(tw)}" cy="${E(th)}"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1"/><a:tblGrid>${e.cw.map((w) => `<a:gridCol w="${E(w)}"/>`).join("")}</a:tblGrid>${e.cells.map((r, i) => `<a:tr h="${E(e.rh[i])}">${r.map(cell).join("")}</a:tr>`).join("")}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>`;
  };
  /* 書き出し：日本語の書体の名前を、資料の間だけ Noto Sans JP にそろえる */
  const bp0 = W.dk3BuildPptx; W.dk3BuildPptx = function (deck) { if (!deck || !deck.v131) return bp0.apply(this, arguments); if (V.fill) V.fill(deck); let L = null; try { L = DK3_LANGF; } catch (e) { /* 無い版 */ } const k = deck.v131 === "p" ? deck.lang : "", o = L && L[k] ? L[k].ea : null; try { if (o && (k === "ja" || k === "en" || k === "es")) L[k].ea = "Noto Sans JP"; return bp0.apply(this, arguments); } finally { if (o) L[k].ea = o; } }; // eslint-disable-line no-undef

  /* ══════════ 折り返し：言葉の切れ目で、行の長さをそろえて折る ══════════ */
  const cv = DOC.createElement("canvas").getContext("2d"), wc = {};
  const width = (V.width = (t, r, lang, deck) => { const f = `${r.i ? "italic " : ""}${r.b ? 700 : 400} 100px ${V.css(r.f || (deck.font || {}).b || "Noto Sans JP", lang)}`, k = f + "|" + t; let w = wc[k]; if (w == null) { cv.font = f; w = wc[k] = cv.measureText(t).width / 100; } return w * (r.sz || 14) + (r.spc || 0) * t.length; });
  V.freshW = () => { Object.keys(wc).forEach((k) => delete wc[k]); };
  let seg = null; const cut = (s, lang) => { if (lang === "ja") return J.cut(s); if (lang === "zhCN" || lang === "zhTW") { try { seg = seg || new Intl.Segmenter("zh", { granularity: "word" }); const L = Array.from(seg.segment(s), (x) => x.segment), o = []; L.forEach((x) => { const p = o[o.length - 1]; if (p != null && J.keep(p[p.length - 1], x[0])) o[o.length - 1] = p + x; else o.push(x); }); return o; } catch (e) { return [s]; } } return null; };
  /* 英語・スペイン語：数字と単位を離さない。最後の行に1語だけ残さない（改行は入れず、離れない空白でつなぐ） */
  const NB = "\u00a0", latin = (p, w, lang, deck) => {
    if (p.r.length !== 1 || !p.r[0].t) return p; const r = p.r[0], t0 = String(r.t); let t = t0.replace(/\b([A-Z]{3}) (?=\d)/g, "$1" + NB).replace(/(\d) (?=(?:million|billion|millones|mil|g|kg|mg|ml|mL|l|L|cm|mm|m|km|%|USD|JPY|EUR|NTD|SGD|THB|CNY|HKD|KRW|MYR|IDR|VND|GBP|AUD)\b|%)/g, "$1" + NB);
    if (width(t, r, lang, deck) > w && !/\n/.test(t)) { const a = t.split(" "); let tail = a.pop(), n = 0; while (a.length > 2 && n < 3) { const x = a[a.length - 1] + NB + tail, d = width(x, r, lang, deck); if (d > w * 0.5 || width(tail, r, lang, deck) > w * 0.3) break; a.pop(); tail = x; n++; } t = a.concat(tail).join(" "); }
    return t === t0 ? p : Object.assign({}, p, { r: [Object.assign({}, r, { t })] });
  };
  /* 中国語：行の数はそのままで、句読点の後や「的」の後のような意味の切れ目を選んで折る（「柚子／皮」「輕輕一／撒」のような、言葉の途中に見える折り方をしない） */
  const zhBr = (P, line, n, w, wid) => {
    const m = P.length - 1, b0 = P[0]; if (n < 2 || n > 6 || m < n || m > 160) return null; const av = wid(b0, P[m]) / n, PU = "，。、；：！？,;:!?";
    const pen = (i) => { const h = line.slice(0, P[i] - b0).replace(/\s+$/, ""), t = line.slice(P[i] - b0).replace(/^\s+/, ""), a = h[h.length - 1] || "", b = t[0] || ""; let c = a !== "、" && PU.indexOf(a) >= 0 ? 0 : a === "、" || a === "→" ? 0.06 : /[）」』)]/.test(a) && !/\d/.test(b) ? 0.12 : a === "的" ? 0.22 : /[與和及或並但讓從在与并让从]/.test(b) ? 0.26 : 0.42; if (c >= 0.2) { let k = 0; while (k < t.length && PU.indexOf(t[k]) < 0) k++; if (k <= 2) c += 0.3; k = 0; while (k < h.length && PU.indexOf(h[h.length - 1 - k]) < 0) k++; if (k <= 1) c += 0.2; } return c; };
    const sq = (q, z) => { const d = (av - q) / w; return d * d * (z && d > 0 ? 1.2 : 2); }, mem = {}, go = (i, l) => { if (l === 1) { const q = wid(P[i], P[m]); return q > w ? null : { c: sq(q, 1), b: [] }; } const k = i + ":" + l; if (k in mem) return mem[k]; let best = null; for (let j = i + 1; j <= m - l + 1; j++) { const q = wid(P[i], P[j]); if (q > w) break; const y = go(j, l - 1); if (!y) continue; const c = y.c + sq(q) + pen(j); if (!best || c < best.c - 1e-9) best = { c, b: [P[j]].concat(y.b) }; } return (mem[k] = best); };
    const o = go(0, n); return o && o.b;
  };
  /* 段落 p を幅 w で折る。bal＝行の長さをそろえる */
  V.wrap = function (p, w, lang, deck, bal) {
    const full = p.r.map((r) => String(r.t == null ? "" : r.t)).join(""); if ((lang === "en" || lang === "es") && deck && deck.v131 === "p") return latin(p, w, lang, deck); if (!/[ぁ-んァ-ヶ一-鿿]/.test(full)) return p; const parts = []; let at = 0; const own = []; p.r.forEach((r) => { const n = String(r.t == null ? "" : r.t).length; own.push([at, at + n, r]); at += n; });
    const wid = (a, b) => own.reduce((s, o) => { const i = Math.max(a, o[0]), j = Math.min(b, o[1]); return j > i ? s + width(full.slice(i, j).replace(/\s+$/, (m) => (j === b ? "" : m)), o[2], lang, deck) : s; }, 0);
    const br = []; let base = 0; full.split("\n").forEach((line) => {
      const c = p.at ? [].concat(...line.split(new RegExp("(?<=" + p.at + ")")).map((x) => (width(x, p.r[0], lang, deck) > w ? cut(x, lang) || [x] : [x]))) : cut(line, lang) || [line], pos = [0]; c.forEach((x) => pos.push(pos[pos.length - 1] + x.length)); const P = pos.map((x) => x + base);
      const lay = (mw) => { const L = []; let s = 0; for (let i = 1; i < P.length; i++) if (i > s + 1 && wid(P[s], P[i]) > mw) { L.push(P[i - 1]); s = i - 1; } return L; };
      let L = lay(w); const zb = bal && !p.at && L.length && /^zh/.test(lang) ? zhBr(P, line, L.length + 1, w, wid) : null; if (zb) L = zb; else if (bal && L.length && L.length < 4) { let lo = w * 0.45, hi = w; for (let k = 0; k < 9; k++) { const m = (lo + hi) / 2; if (lay(m).length === L.length && !lay(m).some((x, i, A) => wid(i ? A[i - 1] : base, x) > w) && wid(lay(m)[L.length - 1], base + line.length) <= m) hi = m; else lo = m; } L = lay(hi); }
      br.push(...L); base += line.length + 1; });
    if (!br.length) return p; const r2 = own.map((o) => { let t = "", a = o[0]; br.filter((x) => x > o[0] && x <= o[1]).forEach((x) => { if (x === o[1] && o !== own[own.length - 1]) return; t += full.slice(a, x).replace(/[ \u3000]+$/, "") + "\n"; a = x; }); t += full.slice(a, o[1]); return Object.assign({}, o[2], { t }); });
    br.forEach((x) => { const i = own.findIndex((o) => x === o[1]); if (i >= 0 && i < own.length - 1 && !/\n$/.test(r2[i].t)) r2[i].t = r2[i].t.replace(/[ \u3000]+$/, "") + "\n"; }); void parts; return Object.assign({}, p, { r: r2 });
  };
  void S; void M; void fn; void uniq;
})();
