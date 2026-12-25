/* 22.34.1 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.A25UI === false) return;
  const V = (W.A25UI = Object.assign({ v: "22.34.1 ui", sw: true }, W.A25UI && typeof W.A25UI === "object" ? W.A25UI : {}));
  if (V.__on) return;
  V.__on = 1; V.err = null; V.errs = []; V.n = {};
  V.opt = Object.assign({ ask: true, txt: true }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false, cnt = (k, n) => { V.n[k] = (V.n[k] || 0) + (n || 1); }, err = (k, e) => { V.err = k + ": " + ((e && e.message) || e); if (V.errs.length < 20) V.errs.push(V.err); };
  const min = () => (innerWidth <= 700 ? 17 : 16);
  // 文か：句点がある・「〜ます／です／ください」で終わる・※や注意で始まる／英・西は文の終わりの点がある5語以上
  const SEN = (t) => /。/.test(t) || /(?:ます|です|ません|ました|でした|ください)[！？!?）)」]*$/.test(t) || /^(?:※|⚠|注意|ご注意)/.test(t) || (/[A-Za-z]{2,}/.test(t) && /[.!?](?:\s|$)/.test(t) && t.split(/\s+/).length >= 5);
  // 札・ボタン・表・入力欄・地図の中は、今の大きさのまま
  const SKIP = "button,a,th,td,select,option,textarea,input,svg,canvas,[contenteditable]:not([contenteditable=false]),[role=tab],[role=button],.k-tag,.k-pill,.p,.bdg,.badge,#v110mob";
  function mark(root) {
    if (!root || !on("txt")) return 0;
    const m = min(), hit = [], TW = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), blk = new Map(); let x;
    while ((x = TW.nextNode())) {
      if (!x.nodeValue || x.nodeValue.trim().length < 2) continue;
      const e = x.parentElement; if (!e || e.classList.contains("a25-tx") || e.classList.contains("a25-no") || e.closest(SKIP) || !e.getClientRects().length) continue;
      const cs = getComputedStyle(e), f = parseFloat(cs.fontSize); if (!(f >= 9 && f < m) || cs.whiteSpace === "nowrap") continue;
      let b = e, i = 0; while (i++ < 4 && b.parentElement && b !== root && /^inline/.test(getComputedStyle(b).display)) b = b.parentElement;
      if (!blk.has(b)) { const t = String(b.textContent || "").replace(/\s+/g, " ").trim(); blk.set(b, t.length <= 900 && SEN(t)); }
      if (blk.get(b)) hit.push([e, parseFloat(cs.lineHeight) / m < 1.35]);
    }
    hit.forEach(([e, lh]) => { e.classList.add("a25-tx"); if (lh) e.classList.add("a25-lh"); });
    // 高さの決まった箱からはみ出して字が切れる物は、元の大きさに戻す
    const cut = hit.map(([e]) => { let b = e; for (let i = 0; i < 3 && b && b !== root; i++, b = b.parentElement) { const c = getComputedStyle(b); if (/hidden|clip/.test(c.overflowY + c.overflowX) && (b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2)) return e; } return null; }).filter(Boolean);
    cut.forEach((e) => { e.classList.remove("a25-tx", "a25-lh"); e.classList.add("a25-no"); });
    cnt("txt", hit.length - cut.length); if (cut.length) cnt("cut", cut.length);
    return hit.length;
  }
  V.mark = mark;
  // 右下にボタンがある版：入力欄が見えているかだけを、画面の出入りの知らせで受け取る
  let io = null, seen = null;
  function free() {
    if (!on("ask") || H.classList.contains("dz4u2-f") || typeof IntersectionObserver !== "function") return;
    const c = D.body.classList.contains("fx19on") ? Array.from(D.querySelectorAll("#well .composer")).find((e) => e.getClientRects().length) : null;
    if (c === seen && c) return;
    if (io) io.disconnect(); io = null; seen = c || null; if (!c) { H.classList.remove("a25-free"); return; }
    io = new IntersectionObserver((L) => { const x = L[L.length - 1]; H.classList.toggle("a25-free", !x.isIntersecting && c.isConnected); cnt("io"); }); io.observe(c);
  }
  const well = () => { try { mark(D.getElementById("well")); } catch (e) { err("well", e); } try { free(); } catch (e) { err("free", e); } };
  let ts = []; const soon = () => { ts.forEach(clearTimeout); ts = [90, 1350, 2400, 3900].map((t) => setTimeout(well, t)); }; // 描いた後に4回だけ（常時の見張りはしない）
  try { const R = W.RDX; if (R && typeof R.after === "function") { const a0 = R.after, f = function () { const r = a0.apply(this, arguments); soon(); return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); R.after = f; } } catch (e) { err("afterW", e); }
  try { if (typeof W.openDW === "function") { const o = W.openDW; W.openDW = function () { const r = o.apply(this, arguments); [60, 700, 1800].forEach((t) => setTimeout(() => { try { const d = D.getElementById("dw"); if (d && d.dataset.open === "true") mark(d); } catch (e) { err("dw", e); } }, t)); return r; }; } } catch (e) { err("dwW", e); }
  V.apply = function () {
    ["ask", "txt"].forEach((k) => H.classList.toggle("a25-" + k, on(k)));
    if (V.sw !== false) soon();
  };
  V.apply();
})();
