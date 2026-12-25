/* 22.37 */
(function () {
  "use strict";
  const box = document.getElementById("rc"), un = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  // 圧縮を解く（RFC 1951）。ブラウザの部品は古いスマホ（iOS 16.3 以前など）に無いので、自前で解く
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  const ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], zero = (n) => { const a = []; while (a.length < n) a.push(0); return a; };
  function inflate(s, max) {
    const out = [], stop = () => { throw new Error("broken"); }; let p = 0, b = 0, n = 0, last = 0;
    const bits = (k) => { while (n < k) { if (p >= s.length) stop(); b |= s[p++] << n; n += 8; } const v = b & ((1 << k) - 1); b >>>= k; n -= k; return v; };
    const tree = (L) => { const c = zero(16), o = zero(16), y = []; L.forEach((x) => { if (x) c[x]++; }); for (let i = 1; i < 16; i++) o[i] = o[i - 1] + c[i - 1]; L.forEach((x, i) => { if (x) y[o[x]++] = i; }); return { c, y }; };
    const sym = (t) => { let code = 0, first = 0, at = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.c[l]; if (code - c < first) return t.y[at + (code - first)]; at += c; first = (first + c) << 1; code <<= 1; } return stop(); };
    while (!last) {
      last = bits(1); const ty = bits(2); let lt, dt;
      if (ty === 3) stop();
      if (ty === 0) { b = 0; n = 0; const len = s[p] | (s[p + 1] << 8); p += 4; if (!(p + len <= s.length) || out.length + len > max) stop(); for (let i = 0; i < len; i++) out.push(s[p++]); continue; }
      if (ty === 1) { const L = []; for (let i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = tree(L); dt = tree(zero(30).map(() => 5)); }
      else {
        const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, C = zero(19); for (let i = 0; i < hc; i++) C[ORD[i]] = bits(3); const ct = tree(C), L = [];
        while (L.length < hl + hd) { const y = sym(ct); if (y < 16) L.push(y); else { if (y === 16 && !L.length) stop(); const v = y === 16 ? L[L.length - 1] : 0; for (let r = y === 16 ? 3 + bits(2) : y === 17 ? 3 + bits(3) : 11 + bits(7); r > 0; r--) L.push(v); } }
        lt = tree(L.slice(0, hl)); dt = tree(L.slice(hl, hl + hd));
      }
      for (;;) {
        const y = sym(lt); if (y === 256) break; if (y < 256) out.push(y);
        else { const k = y - 257; if (!(k < 29)) stop(); const len = LB[k] + bits(LX[k]), d = sym(dt); if (!(d < 30)) stop(); const ds = DB[d] + bits(DX[d]); if (ds > out.length) stop(); for (let i = 0; i < len; i++) out.push(out[out.length - ds]); }
        if (out.length > max) stop();
      }
    }
    return new Uint8Array(out);
  }
  function read(h) { if (!/^[01][A-Za-z0-9_-]{8,12000}$/.test(h)) return null; const u = un(h.slice(1)); return JSON.parse(new TextDecoder().decode(h[0] === "1" ? inflate(u, 200000) : u)); }
  const bad = () => { box.innerHTML = "<p class=\"rc-bad\">レシートを読み取れませんでした。もう一度 QR を読み取ってください。<br><small>Could not read this receipt. Please scan the QR code again.</small></p>"; };
  function go() {
    try { const h = window.VC25RC(read(location.hash.slice(1))); if (!h) return bad(); box.innerHTML = h + '<p class="rc-f"><button type="button" id="rcp">印刷・保存する <small>Print / Save</small></button></p><p class="rc-n rc-w">この控えは、お店が作ったものです。内容のお問い合わせは、上のお店へお願いします。<br><small>Issued by the shop above. Please contact them with any questions.</small></p>'; document.getElementById("rcp").addEventListener("click", () => window.print()); } catch (e) { bad(); }
  }
  window.addEventListener("hashchange", go); go();
})();
