/* 22.33 view（資料をその場で見る・全画面・PDF と PowerPoint で保存）
   ・前：4工程の資料は、PowerPoint を保存して開かないと、出来上がりが見えなかった。PDF は印刷の窓から自分で作る形だった。
   ・今：［画面で見る］を1回押すと、画面の中に全部のページが開く（保存は要らない）。左右の矢印・キーボード（← →）・指で動かす操作でめくり、［全画面］で画面いっぱいに出す。
     ［PowerPoint で保存］［PDF で保存］は、押すとそのままファイルになる（印刷の窓は出さない）。
   ・①ヒアリング ②戦略提案 ③規制調査 ④営業資料 と、記録・商品紹介資料・保存した営業資料で、同じ画面を使う。4工程の札の下には「できた資料」が並び、どの工程にいても1回で開ける。
   ・閲覧画面は、ほかの層の見た目や言い換えが入らないように、切り離した場所（Shadow DOM）に描く。
   切り替え：読み込む前に window.V131OPT = { view: false } を置くと、前のボタンのまま。 */
(function () {
  "use strict";
  const W = window, D = document, V = W.V131, F = W.V129FLOW, N = W.V129ENG;
  if (!V || !F || !N || !V.build || W.V131UI || !V.opt || !V.opt.view) return;
  const { M, fn } = F, oops = V.oops, esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"), str = (x) => String(x == null ? "" : x).trim();
  const say = (m) => { try { W.toast(m); } catch (e) { /* 表示だけ */ } }, canPdf = () => !!(V.opt.pdf && typeof V.pdf === "function"), frame = () => new Promise((r) => { let d = 0; const f = () => { if (!d) { d = 1; r(); } }; W.requestAnimationFrame(() => W.requestAnimationFrame(f)); setTimeout(f, 120); });
  const L = {
    view: () => M("画面で見る", "View on screen", "在线查看", "Ver en pantalla"), doc: () => M("資料", "Document", "资料", "Documento"), /* 「〜を見る」のボタンは、前の版の決まり（v121 の s-see）で名前だけに縮むため、「画面で見る」と書く */ pptx: () => M("PowerPoint で保存", "Save as PowerPoint", "保存为 PowerPoint", "Guardar en PowerPoint"), pdf: () => M("PDF で保存", "Save as PDF", "保存为 PDF", "Guardar en PDF"),
    full: () => M("全画面", "Full screen", "全屏", "Pantalla completa"), unfull: () => M("全画面を終わる", "Exit full screen", "退出全屏", "Salir de pantalla completa"), close: () => M("閉じる", "Close", "关闭", "Cerrar"), prev: () => M("前のページ", "Previous page", "上一页", "Página anterior"), next: () => M("次のページ", "Next page", "下一页", "Página siguiente"), all: () => M("ページの一覧", "All pages", "页面列表", "Todas las páginas"),
    wait: () => M("資料を開いています…", "Opening the document…", "正在打开资料…", "Abriendo el documento…"), none: () => M("資料を開けませんでした。もう一度お試しください。", "The document could not be opened. Please try again.", "无法打开资料，请重试。", "No se pudo abrir. Inténtelo de nuevo."), lost: () => M("この資料は、この端末とクラウドに残っていません。もう一度つくると、ここで見られます。", "This deck is no longer stored. Build it again to view it here.", "此资料已不在本机和云端，请重新生成。", "Esta presentación ya no está guardada. Vuelva a crearla."),
    making: (k, i, n) => M(`${k === "pdf" ? "PDF" : "PowerPoint"} を作っています…${n ? ` ${i}/${n}` : ""}`, `Creating the ${k === "pdf" ? "PDF" : "PowerPoint"}…${n ? ` ${i}/${n}` : ""}`, `正在生成 ${k === "pdf" ? "PDF" : "PowerPoint"}…${n ? ` ${i}/${n}` : ""}`, `Creando ${k === "pdf" ? "PDF" : "PowerPoint"}…${n ? ` ${i}/${n}` : ""}`),
    done: (r) => M(`${r.nm} を保存しました（${r.n}枚・${r.kb}KB）`, `Saved ${r.nm} (${r.n} pages, ${r.kb} KB)`, `已保存 ${r.nm}（${r.n}页，${r.kb}KB）`, `Guardado ${r.nm} (${r.n} páginas, ${r.kb} KB)`) + (r.draft ? M("。直す所が残っているため、下書きの印を入れました。", ". Marked as a draft because some points still need fixing.", "。因仍有待修改之处，已加草稿标记。", ". Lleva la marca de borrador porque quedan puntos por corregir.") : ""),
    draft: () => M("下書き", "Draft", "草稿", "Borrador"), draftWhy: () => M("直す所が残っている下書きです。お客様に見せる前に、直す所を確かめてください。", "This is a draft with points still to fix. Check them before you show it to a customer.", "这是仍有待修改之处的草稿。给客户看之前，请先确认。", "Es un borrador con puntos por corregir. Revíselos antes de mostrarlo a un cliente."),
    fail: () => M("保存できませんでした。もう一度お試しください。", "Could not save. Please try again.", "无法保存，请重试。", "No se pudo guardar. Inténtelo de nuevo."),
  };

  /* ══════════ どの資料か → 中身（{D, base, draft, wm}） ══════════ */
  const clean = (s) => str(s).replace(/[\\/:*?"<>|]/g, "").slice(0, 60), hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return s.length + ":" + h; };
  let memo = { k: "", v: null }; const keep = {};
  const pk = (t) => { try { return dk3PKey(t); } catch (e) { return ""; } }; // eslint-disable-line no-undef
  async function flowDoc(st, arg) { // ①②③と記録
    const T = F.ten(), rp = st === "report", b = rp ? null : F.box(T, 0); if (!rp && !(b && (st === "reg" ? (b.reg || {})[arg] : b[st]))) return null;
    let lg = 0; try { const q = fn("dk3Logo") ? W.dk3Logo(T) : null; lg = q && q.b64 ? q.b64.length : 0; } catch (e) { /* ロゴなし */ }
    const k = rp ? "" : [st, arg, F.lang(), T.item, T.co, lg, V.opt.pages, hash(JSON.stringify(b))].join("|"); if (k && memo.k === k) return memo.v;
    await V.prep(T); let X, base, draft = 0; if (V.opt.pages) { X = V.build(T, st, arg); if (!X) return null; base = X.file; draft = !!X.draft; } else { const o = rp ? { title: M("4工程をアプリだけで回した記録", "Four steps run inside the app", "仅用应用完成四个环节的记录", "Registro de los cuatro pasos en la app"), sub: "", co: "", pages: F.report(+arg || 31).P, file: "report" } : F.spec(T, st, arg); if (!o) return null; X = F.pptx(o); base = o.file; draft = !!o.draft; }
    if (memo.v && memo.v.D && fn("dk3FreeUrls")) W.dk3FreeUrls(memo.v.D); const v = { D: X, base: clean(base) + "_" + N.today().replace(/-/g, ""), draft }; memo = { k, v }; return v;
  }
  async function deckOf(X, ck, T) { // ④：点検に通っていない資料は、下書きの透かしを入れて保存する
    if (X.v131 === "c" && V.dk && V.dk.prep) { await V.dk.prep(X.lang); if (V.freshW) V.freshW(); } const bad = !(ck && ck.pass); return { D: X, base: clean(X.fileBase || (T && (str(T.itemEn) || str(T.item))) || "product") + "_SalesDeck_" + X.lang, draft: bad, wm: bad };
  }
  async function deckDoc(lang) { // ④：いま出来ている資料、無ければ保存した中でいちばん新しい物
    const T = F.ten(), G = DK3G; if (G.deck && (!lang || G.deck.lang === lang) && (!G.ten || pk(G.ten) === pk(T))) return deckOf(G.deck, G.check, T); // eslint-disable-line no-undef
    if (!fn("dk14Load")) return null; await W.dk14Load(true); const it = (DK14.items || []).find((x) => x.lang === lang); if (!it) return { lost: 1 }; // eslint-disable-line no-undef
    if (!keep[it.id]) { let q = null; if (it.cloud) { const r = await W.syncCall("deck_get", { kid: SYNC.kid, id: it.id }, { timeout: 180000 }); if (!r || !r.ok) throw Error((r && r.msg) || "deck_get"); q = await W.syncDec(r.blob); } else { const r = await W.dk14LocalGet(it.id); q = r && r.body; } if (!q || !q.deck || !Array.isArray(q.deck.slides)) return { lost: 1 }; Object.keys(keep).forEach((x) => delete keep[x]); keep[it.id] = q; } // eslint-disable-line no-undef
    return deckOf(keep[it.id].deck, keep[it.id].check, T);
  }
  const get = (st, arg) => (st === "deck" ? deckDoc(arg) : st === "dk3" ? (DK3G.deck ? deckOf(DK3G.deck, DK3G.check, DK3G.ten || F.ten()) : null) : flowDoc(st, arg)); // eslint-disable-line no-undef

  /* ══════════ 保存 ══════════ */
  /* 下書きの印：1行に収め、下の文が読める薄さにする（前は2行に折れ、PowerPoint では濃い赤のまま文に重なっていた） */
  const df0 = W.dk3Draftify, rx0 = W.dk3RunXml;
  if (typeof df0 === "function") W.dk3Draftify = function () { const X = df0.apply(this, arguments); try { X.slides.forEach((S) => S.els.forEach((e) => { if (!e || e.name !== "draft" || !e.ps) return; e.ps.forEach((p) => p.r.forEach((r) => { if (r.sz > 40) { r.sz = 40; Object.assign(e, { x: 60, y: 236, w: 840, h: 68 }); } r.a = e.a = 0.3; })); })); } catch (e) { oops("draft", e); } return X; };
  if (typeof rx0 === "function") W.dk3RunXml = function (r) { const x = rx0.apply(this, arguments); return r && r.a > 0 && r.a < 1 ? String(x).replace(/(<a:solidFill><a:srgbClr val="[0-9A-Fa-f]{6}")\/>(?=<\/a:solidFill><a:latin)/g, `$1><a:alpha val="${Math.round(r.a * 100000)}"/></a:srgbClr>`) : x; };
  const pdf0 = W.dk3Pdf;
  /* PDF を作れない環境では、前と同じ印刷の窓を開く */
  const byPrint = (X) => { if (typeof pdf0 !== "function") throw Error("print"); const G = DK3G, a = G.deck, c = G.check; try { G.deck = X; G.check = { pass: 1 }; pdf0(); } finally { G.deck = a; G.check = c; } }; // eslint-disable-line no-undef
  async function save(kind, g, step) {
    const X = g.wm && fn("dk3Draftify") ? W.dk3Draftify(g.D) : g.D, nm = g.base + (g.draft ? "_DRAFT" : "") + "." + kind; await frame(); let B;
    if (kind === "pdf") { try { B = await V.pdf(X, { step }); } catch (e) { oops("pdf", e); byPrint(X); return null; } } else B = W.dk3BuildPptx(X); F.dl(B, nm); return { nm, n: X.slides.length, kb: Math.max(1, Math.round(B.size / 1024)), draft: g.wm, kind };
  }

  /* ══════════ 閲覧画面 ══════════ */
  const IC = { l: '<path d="m15 5-7 7 7 7"/>', r: '<path d="m9 5 7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', f: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', u: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>' }, svg = (n) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const CSS = `*{box-sizing:border-box}
.v{position:absolute;inset:0;display:grid;grid-template:"ttl ttl sv fs x" 68px "ix st st st st" minmax(0,1fr) / 218px minmax(0,1fr) auto auto auto;background:#1C2128;color:#fff;font:400 16px/1.5 "Noto Sans JP","Hiragino Sans","Yu Gothic UI",Meiryo,"Segoe UI",sans-serif;overflow:hidden}
.ttl{grid-area:ttl;display:flex;align-items:center;gap:16px;min-width:0;padding:0 18px}.ttl b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:17px;font-weight:700}.df{flex:none;padding:2px 10px;border-radius:6px;background:#FFC56B;color:#1C2128;font-size:15px;font-weight:700;white-space:nowrap}.df:empty{display:none}.cnt{flex:none;color:#C9D1DB;font-size:16px;font-variant-numeric:tabular-nums}
.v>.ttl,.v>.sv,.v>.fs,.v>.x{background:#13171C}.sv,.fs,.x{display:flex;align-items:center;gap:10px;padding:0 0 0 10px}.sv{grid-area:sv}.fs{grid-area:fs}.x{grid-area:x;padding-right:16px}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border:1px solid #66717F;border-radius:10px;background:transparent;color:#fff;font-size:16px;font-weight:700;white-space:nowrap}.b:hover{background:#2B323C}.b.m{background:#fff;border-color:#fff;color:#1C2128}.b.m:hover{background:#E6EAF0}.b:disabled{opacity:.55;cursor:default}
:is(button,.st,a):focus-visible{outline:3px solid #7DB8FF;outline-offset:2px}.st:focus-visible{outline-offset:-3px}.full .st:focus-visible{outline:none}
.ix{grid-area:ix;overflow:auto;overscroll-behavior:contain;padding:12px 10px 20px;background:#171B21}.ix button{display:grid;grid-template-columns:26px 156px;gap:8px;align-items:start;width:100%;margin:0 0 6px;padding:6px 4px;border:0;border-radius:8px;background:none;color:#C9D1DB;text-align:right;font-size:15px;line-height:1.3}.ix button:hover{background:#232931}.ix .t{display:block;width:156px;height:87.75px;overflow:hidden;border-radius:3px;background:#2B323C;outline:2px solid transparent;outline-offset:2px}.ix button[aria-current]{color:#fff;font-weight:700}.ix button[aria-current] .t{outline-color:#FD9400;outline-width:3px}
.st{grid-area:st;position:relative;min-width:0;min-height:0;overflow:hidden;outline:none}.pp{position:absolute;overflow:hidden;box-shadow:0 6px 30px rgba(0,0,0,.4)}
.go{position:absolute;top:50%;display:flex;align-items:center;justify-content:center;width:48px;height:88px;margin-top:-44px;border:0;border-radius:10px;background:transparent;color:#fff}.go:hover{background:#323A45}.go:disabled{opacity:.25;cursor:default;background:none}.go.p{left:8px}.go.n{right:8px}.go svg{width:30px;height:30px}
.nv{display:none;align-items:center;gap:8px}.nv .b{min-width:52px;padding:0 12px}.nv .cnt{min-width:84px;text-align:center}
.ms{position:absolute;left:0;right:0;bottom:22px;z-index:3;width:fit-content;max-width:min(92%,760px);margin:0 auto;padding:12px 20px;border-radius:10px;background:#fff;color:#1C2128;font-size:16px;font-weight:700;box-shadow:0 8px 30px rgba(0,0,0,.45)}.ms:empty{display:none}
.wt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;color:#fff;font-size:17px;text-align:center}
.v.nar{grid-template:"ttl x" 60px "st st" auto "nv fs" 64px "ix ix" minmax(0,1fr) "sv sv" auto / minmax(0,1fr) auto}.nar .ttl .cnt,.nar .go,.nar .b i{display:none}.nar .x .b{padding:0 12px}.nar .nv{display:flex;grid-area:nv;padding-left:12px}.v.nar>.fs{background:none;padding-right:12px}.nar .ix{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));align-content:start;gap:4px;padding:10px}.nar .ix button{grid-template-columns:minmax(0,1fr);gap:4px;margin:0;text-align:center;justify-items:center}.nar .ix button span{order:2}.nar .sv{padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px))}.nar .sv .b{flex:1;padding:0 8px}.nar .pp{box-shadow:none}.nar .ms{bottom:calc(84px + env(safe-area-inset-bottom,0px));overflow-wrap:anywhere}
.v.low{grid-template:"ttl sv fs x" 56px "st st st st" minmax(0,1fr) / minmax(0,1fr) auto auto auto}.low .ix{display:none}.low .b{min-height:44px;padding:0 12px;font-size:15px}
.v.full{display:block;background:#000}.full>:is(.ttl,.sv,.fs,.x,.ix){display:none}.full .st{position:absolute;inset:0}.full .pp{box-shadow:none}.full .nv{position:absolute;left:50%;bottom:18px;z-index:2;display:flex;transform:translateX(-50%);padding:8px;border-radius:14px;background:rgba(19,23,28,.92);opacity:0;transition:opacity .15s}.full .go,.full .nv{pointer-events:none}.full .go{opacity:0}.full.ui .nv,.full.ui .go{opacity:1;pointer-events:auto}.full.ui .go{background:rgba(19,23,28,.7)}.full.ui .go:disabled{opacity:.25}.full:not(.ui){cursor:none}.full .ms{bottom:84px}
.nv .fx{display:none}.full .nv .fx{display:inline-flex}
@media (prefers-reduced-motion:reduce){.full .nv{transition:none}}`;
  let U = null, seq = 0, skip = 0;
  const q = (s) => U && U.r.querySelector(s), fsEl = () => D.fullscreenElement || D.webkitFullscreenElement || null, titleOf = (S0) => { const e = (S0.els || []).find((x) => x.name === "title" && x.ps); return e ? e.ps.map((p) => p.r.map((r) => r.t).join("")).join(" ").trim() : ""; };
  let mt = 0; const msg = (t, ms) => { const m = q(".ms"); if (!m) return; m.textContent = t || ""; clearTimeout(mt); if (t && ms) mt = setTimeout(() => { if (m.isConnected) m.textContent = ""; }, ms); };
  let ut = 0; const ui = (ms) => { if (!U) return; const v = q(".v"); v.classList.add("ui"); clearTimeout(ut); ut = setTimeout(() => { if (U && U.mode === "full") v.classList.remove("ui"); }, ms || 2600); };
  /* 画面の形に合わせる。スマホの縦向きの全画面は、横向きの資料になるように回す */
  function fit() {
    if (!U) return; const v = q(".v"), w = U.host.clientWidth || W.innerWidth, h = U.host.clientHeight || W.innerHeight, full = U.mode === "full", rot = full && h > w * 1.15 && w < 900; U.rot = rot; v.classList.toggle("full", full); v.classList.toggle("nar", !full && w < 900 && h > w * 0.8); v.classList.toggle("low", !full && !(w < 900 && h > w * 0.8) && (h < 560 || w < 900));
    v.style.cssText = rot ? `inset:auto;left:${w}px;top:0;width:${h}px;height:${w}px;transform:rotate(90deg);transform-origin:0 0` : ""; const st = q(".st"), nar = v.classList.contains("nar"); st.style.height = nar ? Math.round((w * 9) / 16) + "px" : ""; if (!U.g) return;
    const px = full || nar ? 0 : v.classList.contains("low") ? 60 : 66, py = full || nar ? 0 : v.classList.contains("low") ? 8 : 24, a = st.clientWidth, b = st.clientHeight, k = Math.max(0.05, Math.min((a - px * 2) / 960, (b - py * 2) / 540)), p = q(".pp"); p.style.width = 960 * k + "px"; p.style.height = 540 * k + "px"; p.style.left = (a - 960 * k) / 2 + "px"; p.style.top = (b - 540 * k) / 2 + "px"; const s = p.querySelector(".dk3sl"); if (s) s.style.transform = "scale(" + k + ")"; U.k = k;
  }
  function draw(i, first) {
    if (!U || !U.g) return; const X = U.g.D, n = X.slides.length; i = Math.max(0, Math.min(n - 1, i | 0)); if (i === U.i && !first) return; U.i = i; try { q(".pp").innerHTML = W.dk3SlideHtml(X.slides[i], X, U.k || 1); } catch (e) { oops("draw " + i, e); q(".pp").textContent = ""; }
    const t = `${i + 1} / ${n}`; U.r.querySelectorAll(".cnt").forEach((e) => { e.textContent = t; }); q(".st").setAttribute("aria-label", t + " " + titleOf(X.slides[i])); U.r.querySelectorAll("[data-k=prev]").forEach((b) => { b.disabled = i < 1; }); U.r.querySelectorAll("[data-k=next]").forEach((b) => { b.disabled = i >= n - 1; });
    U.r.querySelectorAll(".ix button").forEach((b, j) => { if (j === i) { b.setAttribute("aria-current", "page"); const c = q(".ix"), y = b.offsetTop - c.offsetTop; if (y < c.scrollTop + 4) c.scrollTop = y - 8; else if (y + b.offsetHeight > c.scrollTop + c.clientHeight) c.scrollTop = y + b.offsetHeight - c.clientHeight + 8; } else b.removeAttribute("aria-current"); }); fit();
  }
  const mini = () => { const me = U, X = U.g.D, L1 = Array.from(U.r.querySelectorAll(".ix .t")); let i = 0; const go = () => { if (U !== me) return; for (let k = 0; k < 3 && i < L1.length; k++, i++) try { L1[i].innerHTML = W.dk3SlideHtml(X.slides[i], X, 156 / 960); } catch (e) { oops("mini " + i, e); } if (i < L1.length) setTimeout(go, 12); }; go(); };
  async function full(on) {
    if (!U) return; const me = U, h = U.host; if (on) { U.mode = "full"; fit(); ui(3200); const rq = h.requestFullscreen || h.webkitRequestFullscreen; if (rq) { try { await rq.call(h, { navigationUI: "hide" }); me.nat = 1; try { if (W.innerHeight > W.innerWidth && W.matchMedia("(pointer:coarse)").matches) await W.screen.orientation.lock("landscape"); } catch (e) { /* 向きを変えられない端末は、資料の側を回す */ } } catch (e) { /* 全画面の仕組みが無い端末は、画面いっぱいの表示のまま */ } } if (U === me) { fit(); const s = q(".st"); if (s) s.focus({ preventScroll: true }); } }
    else { U.mode = "win"; U.nat = 0; if (fsEl()) { try { await (D.exitFullscreen || D.webkitExitFullscreen).call(D); } catch (e) { /* もう終わっている */ } } if (U === me) { fit(); const b = q("[data-k=full]"); if (b) b.focus({ preventScroll: true }); } }
  }
  const onFs = () => { if (!U) return; if (!fsEl() && U.nat) { U.nat = 0; U.out = Date.now(); U.mode = "win"; } fit(); };
  function key(e) {
    if (!U) return; e.stopImmediatePropagation(); if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return; const k = e.key, a = U.r.activeElement, onB = a && a.tagName === "BUTTON", n = U.g ? U.g.D.slides.length : 0; let to = null;
    if (k === "Escape") { e.preventDefault(); if (U.mode === "full") full(0); else if (Date.now() - (U.out || 0) > 500) close(); return; } if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") to = U.i + 1; else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") to = U.i - 1; else if (k === "Home") to = 0; else if (k === "End") to = n - 1; else if (k === " " && !onB) to = U.i + (e.shiftKey ? -1 : 1); else if (k === "f" || k === "F") { e.preventDefault(); full(U.mode !== "full"); return; }
    if (to != null && U.g) { e.preventDefault(); draw(to); }
  }
  async function act(k, b) {
    if (!U) return; if (k === "close") return close(); if (k === "full") return full(1); if (k === "unfull") return full(0); if (k === "prev" || k === "next") { draw(U.i + (k === "next" ? 1 : -1)); if (U.mode === "full") ui(); return; } if (k === "pg") return draw(+b.getAttribute("data-i"));
    if (k !== "pdf" && k !== "pptx") return; if (!U.g || U.busy) return; const me = U; U.busy = 1; const B = Array.from(U.r.querySelectorAll(".sv button")); B.forEach((x) => { x.disabled = true; }); msg(L.making(k)); try { const r = await save(k, U.g, (i, n) => { if (U === me) msg(L.making(k, i, n)); }); if (U === me) msg(r ? L.done(r) : "", 6000); else if (r) say(L.done(r)); } catch (e) { oops("save " + k, e); if (U === me) msg(L.fail(), 6000); else say(L.fail()); } finally { me.busy = 0; B.forEach((x) => { x.disabled = false; }); if (U === me && b && b.isConnected && !me.r.activeElement) b.focus({ preventScroll: true }); }
  }
  function close(pop) {
    if (!U) return; const me = U; U = null; clearTimeout(ut); clearTimeout(mt); try { if (fsEl()) (D.exitFullscreen || D.webkitExitFullscreen).call(D); } catch (e) { /* もう終わっている */ } W.removeEventListener("keydown", key, true); W.removeEventListener("keyup", hush, true); W.removeEventListener("resize", fit); if (me.ro) me.ro.disconnect(); me.host.remove(); D.documentElement.style.overflow = me.ov; if (me.inert) D.body.inert = false;
    if (me.hist && !pop) { try { if (W.history.state && W.history.state.v131) { skip = 1; W.history.back(); setTimeout(() => { skip = 0; }, 1500); } } catch (e) { /* 履歴が使えない時は、そのまま */ } }
    let b = me.from; if (b && !b.isConnected && me.sel) b = D.querySelector(me.sel); if (b && b.focus) try { b.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
  }
  const hush = (e) => { if (U) e.stopImmediatePropagation(); };
  /* 端末の「戻る」では、資料だけを閉じる（後ろの画面は動かさない） */
  W.addEventListener("popstate", (e) => { if (skip) { skip = 0; e.stopImmediatePropagation(); return; } if (U && U.hist && !(e.state && e.state.v131)) { e.stopImmediatePropagation(); close(1); } }, true);
  D.addEventListener("fullscreenchange", onFs); D.addEventListener("webkitfullscreenchange", onFs);
  async function open(st, arg, o) {
    o = o || {}; if (U) close(); const id = ++seq, host = D.createElement("div"), from = o.from || D.activeElement; host.id = "v131view"; host.setAttribute("role", "dialog"); host.setAttribute("aria-modal", "true"); host.setAttribute("aria-label", L.doc()); host.setAttribute("data-noi18n", "1"); host.style.cssText = V.BASE + ";position:fixed;inset:0;width:auto;height:auto;margin:0;padding:0;border:0;z-index:2147483640;background:#1C2128;display:block;visibility:visible;opacity:1"; const r = host.attachShadow({ mode: "open" }), B = (k, t, c, x) => `<button type="button" class="b ${c || ""}" data-k="${k}"${x || ""}>${t}</button>`;
    r.innerHTML = `<style>${CSS}</style><div class="v"><div class="ttl"><b></b><span class="df"></span><span class="cnt" aria-live="polite"></span></div><div class="sv">${B("pptx", esc(L.pptx()), "", " disabled")}${canPdf() ? B("pdf", esc(L.pdf()), "", " disabled") : ""}</div><div class="fs">${B("full", svg("f") + esc(L.full()), "m", " disabled")}</div><div class="x">${B("close", svg("x") + esc(L.close()))}</div><div class="ix" role="navigation" aria-label="${esc(L.all())}"></div><div class="st" tabindex="0" role="group" aria-label=""><div class="pp" style="${esc(V.BASE)}"></div><button type="button" class="go p" data-k="prev" aria-label="${esc(L.prev())}" disabled>${svg("l")}</button><button type="button" class="go n" data-k="next" aria-label="${esc(L.next())}" disabled>${svg("r")}</button><div class="wt" role="status">${esc(L.wait())}</div></div><div class="nv">${B("prev", svg("l"), "", ` aria-label="${esc(L.prev())}" disabled`)}<span class="cnt"></span>${B("next", svg("r"), "", ` aria-label="${esc(L.next())}" disabled`)}${B("unfull", svg("u") + esc(L.unfull()), "fx")}</div><div class="ms" role="status" aria-live="polite"></div></div>`;
    q0(r, host); D.documentElement.appendChild(host); U = { id, host, r, g: null, i: -1, k: 1, mode: "win", from, sel: from && from.getAttribute && from.getAttribute("data-v131") ? `[data-v131="${from.getAttribute("data-v131")}"][data-a="${from.getAttribute("data-a")}"]` : "", ov: D.documentElement.style.overflow, inert: "inert" in D.body && !D.body.inert }; D.documentElement.style.overflow = "hidden"; if (U.inert) D.body.inert = true;
    W.addEventListener("keydown", key, true); W.addEventListener("keyup", hush, true); W.addEventListener("resize", fit); if (typeof W.ResizeObserver === "function") { U.ro = new W.ResizeObserver(() => fit()); U.ro.observe(host); } try { W.history.pushState(Object.assign({}, W.history.state && typeof W.history.state === "object" ? W.history.state : {}, { v131: 1 }), ""); U.hist = 1; } catch (e) { /* 履歴が使えない時は、そのまま */ }
    fit(); q("[data-k=close]").focus({ preventScroll: true }); await frame(); let g = null; try { g = await get(st, arg); } catch (e) { oops("open " + st, e); } if (!U || U.id !== id) return null; if (!g || !g.D || !g.D.slides || !g.D.slides.length) { q(".wt").textContent = g && g.lost ? L.lost() : L.none(); return null; }
    U.g = g; q(".wt").remove(); q(".ttl b").textContent = str(g.D.title) || L.doc(); host.setAttribute("aria-label", str(g.D.title) || L.doc()); q(".ix").innerHTML = g.D.slides.map((s, i) => `<button type="button" data-k="pg" data-i="${i}" aria-label="${esc(i + 1 + " " + titleOf(s))}"><span aria-hidden="true">${i + 1}</span><span class="t" aria-hidden="true" style="${esc(V.BASE)}"></span></button>`).join(""); U.r.querySelectorAll(".sv button,.fs button").forEach((b) => { b.disabled = false; }); if (g.draft || g.wm) q(".df").textContent = L.draft(); fit(); draw(o.i || 0, 1); q(".st").focus({ preventScroll: true }); mini(); if (g.draft || g.wm) msg(L.draftWhy(), 7000); if (o.full) full(1); return g;
  }
  /* 押す・指で動かす */
  function q0(r, host) {
    let pt = "", t0 = null; r.addEventListener("pointerdown", (e) => { pt = e.pointerType || ""; }, true); r.addEventListener("pointermove", (e) => { if (U && U.mode === "full" && e.pointerType === "mouse") ui(); });
    r.addEventListener("click", (e) => { if (!U || U.host !== host) return; const b = e.target.closest && e.target.closest("button"); if (b) { if (!b.disabled) act(b.getAttribute("data-k"), b); return; } if (U.mode !== "full" || (e.target.closest && e.target.closest("a"))) return; if (pt === "touch") { const v = q(".v"); if (v.classList.contains("ui")) { clearTimeout(ut); v.classList.remove("ui"); } else ui(3600); return; } if (String(W.getSelection ? W.getSelection() : "")) return; draw(U.i + (e.clientX < W.innerWidth * 0.3 ? -1 : 1)); });
    const st = r.querySelector(".st"); st.addEventListener("touchstart", (e) => { t0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY, Date.now()] : null; }, { passive: true }); st.addEventListener("touchend", (e) => { if (!t0 || !U || !U.g || (W.visualViewport && W.visualViewport.scale > 1.05)) return; const c = e.changedTouches[0], dx = c.clientX - t0[0], dy = c.clientY - t0[1], a = U.rot ? dy : dx, b = U.rot ? -dx : dy; if (Date.now() - t0[2] < 900 && Math.abs(a) > 40 && Math.abs(a) > Math.abs(b) * 1.2) draw(U.i + (a < 0 ? 1 : -1)); t0 = null; }, { passive: true });
  }

  /* ══════════ 4工程の画面のボタン ══════════ */
  const btn = (k, t, a, g) => `<button type="button" class="rd-btn${g ? " ghost" : ""} v129-b" data-v131="${k}" data-a="${esc(a)}">${esc(t)}</button>`, trio = (a) => btn("view", L.view(), a) + btn("pptx", L.pptx(), a, 1) + (canPdf() ? btn("pdf", L.pdf(), a, 1) : "");
  function dress() {
    try {
      const w = D.getElementById("v129"); if (w) {
        if (!w.__v131) { w.__v131 = 1; if (typeof W.MutationObserver === "function") new W.MutationObserver(dress).observe(w, { childList: true }); }
        w.querySelectorAll('button[data-v129="pptx"]').forEach((b) => { const a = b.getAttribute("data-a") || "", box = b.parentNode, p = box.querySelector('button[data-v129="print"]'); b.insertAdjacentHTML("beforebegin", trio(a)); b.remove(); if (p && canPdf()) p.remove(); });
        /* できた資料の並び（4工程の札のすぐ下） */
        const nav = w.querySelector(".v129-tabs"); if (nav && !w.querySelector(".v131-shelf")) { const T = F.ten(), B = T && F.box(T, 0), L1 = []; if (B) { if (B.hear) L1.push(["hear|", M("① ヒアリングシート", "1. Interview sheet", "① 访谈表", "1. Hoja de entrevista")]); if (B.strat) L1.push(["strat|", M("② 戦略提案", "2. Strategy", "② 战略提案", "2. Estrategia")]); Object.keys(B.reg || {}).forEach((c) => L1.push(["reg|" + c, M(`③ 規制調査（${F.cn(c)}）`, `3. Rules: ${F.cn(c)}`, `③ 法规调查（${F.cn(c)}）`, `3. Normativa: ${F.cn(c)}`)])); const LN = F.LANGS(); Object.keys(B.deck || {}).forEach((l) => { const x = LN.find((y) => y[0] === l), t = x ? x[1] : l; L1.push(["deck|" + l, M(`④ 営業資料（${t}）`, `4. Sales deck: ${t}`, `④ 营销资料（${t}）`, `4. Presentación: ${t}`)]); }); }
          if (L1.length) nav.insertAdjacentHTML("afterend", `<div class="v129-item v131-shelf" role="group" aria-label="${esc(M("できた資料", "Finished documents", "已完成的资料", "Documentos listos"))}"><b>${esc(M("できた資料（押すと、画面で開く）", "Finished documents (click to view)", "已完成的资料（点击即可查看）", "Documentos listos (pulse para ver)"))}</b>${L1.map((x) => btn("view", x[1], x[0], 1)).join("")}</div>`); }
        const g = w.querySelector('.v129-sum .v129-bs button[data-v129="go"][data-a="deck"]'); if (g && !g.parentNode.querySelector("[data-v131]")) { const r = w.querySelector('input[name="v129lang"]:checked'), a = "deck|" + ((r && r.value) || (W.V129UI || {}).lang || "en"); g.insertAdjacentHTML("beforebegin", trio(a)); g.classList.add("ghost"); g.textContent = M("商品紹介資料の画面を開く", "Open the product deck page", "打开商品介绍资料页面", "Abrir la página de la presentación"); }
      }
      /* 商品紹介資料の画面 */
      const d = D.querySelector("#dk3res1 .dk3-dl"); if (d && !d.querySelector("[data-v131]")) d.insertAdjacentHTML("afterbegin", `<button class="btn" type="button" data-v131="view" data-a="dk3|">${esc(L.view())}</button>`);
    } catch (e) { oops("dress", e); }
  }
  D.addEventListener("click", (e) => { const b = e.target && e.target.closest && e.target.closest("button[data-v131]"); if (!b || b.disabled) return; e.preventDefault(); const k = b.getAttribute("data-v131"), a = (b.getAttribute("data-a") || "").split("|"); if (k === "view") { open(a[0], a[1] || "", { from: b }); return; } if (k !== "pptx" && k !== "pdf") return;
    const t = b.textContent, W0 = Math.ceil(b.getBoundingClientRect().width), put = (x) => { if (b.isConnected) b.textContent = x; }; b.disabled = true; b.style.minWidth = W0 + "px"; put(L.making(k)); (async () => { try { await frame(); const g = await get(a[0], a[1] || ""); if (!g || !g.D) { say(g && g.lost ? L.lost() : L.fail()); return; } const r = await save(k, g, (i, n) => put(L.making(k, i, n))); if (r) say(L.done(r)); } catch (x) { oops("save " + k, x); say(L.fail()); } finally { b.disabled = false; b.style.minWidth = ""; put(t); } })(); });
  const wrap = (n, f) => { const o = W[n]; if (typeof o !== "function" || o.__v131) return; const w = f(o); Object.keys(o).forEach((k) => { try { w[k] = o[k]; } catch (e) { /* 読むだけの物 */ } }); w.__v131 = 1; W[n] = w; };
  wrap("render", (o) => function () { const r = o.apply(this, arguments); dress(); return r; }); wrap("dk14Paint", (o) => function () { const r = o.apply(this, arguments); dress(); return r; });
  /* 商品紹介資料：縮小表示を押した時・保存した資料の［開く］・PDF も、同じ閲覧画面と保存にする */
  wrap("dk3Zoom", (o) => function (i) { if (!V.opt.view || !DK3G.deck) return o.apply(this, arguments); open("dk3", "", { i: +i || 0, from: D.getElementById("dk3pv") }); }); // eslint-disable-line no-undef
  wrap("dk3Pdf", (o) => function () { const X = DK3G.deck, ck = DK3G.check; if (!X || !(ck || {}).pass || !canPdf()) return o.apply(this, arguments); say(L.making("pdf")); (async () => { try { const g = await deckOf(X, ck, F.ten()); if (X.fileBase && X.slides.length === 1) g.base = clean(X.fileBase) + "_" + X.lang; const r = await save("pdf", g); if (r) say(L.done(r)); } catch (e) { oops("dk3Pdf", e); say(L.fail()); } })(); }); // eslint-disable-line no-undef
  wrap("dk14Open", (o) => async function () { const a = DK3G.deck, r = await o.apply(this, arguments), X = DK3G.deck; if (X && X !== a) { try { if (X.v131 === "c" && V.dk && V.dk.prep) { await V.dk.prep(X.lang); if (V.freshW) V.freshW(); const p = D.getElementById("dk3pv"); if (p && fn("dk3MountPreview")) W.dk3MountPreview(p); } } catch (e) { oops("dk14Open", e); } open("dk3", ""); } return r; }); // eslint-disable-line no-undef
  W.V131UI = { __ui: 1, v: "22.33", open, close, get, save, dress, st: () => (U ? { i: U.i, n: U.g ? U.g.D.slides.length : 0, mode: U.mode, rot: !!U.rot, nat: !!U.nat, k: U.k, busy: !!U.busy } : null) };
  dress();
})();
