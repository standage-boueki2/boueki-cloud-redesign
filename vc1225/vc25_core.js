/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.VC25 === false || (W.VC25 && W.VC25.__c)) return;
  const V = (W.VC25 = Object.assign(W.VC25 || {}, { __c: 1, errs: [] }));
  V.opt = Object.assign({ pos: true, prod: true, inq: true, apr: true, prop: true, doc3: true, due: true, hojo: true, guide: true, keep: true, hist: true, ask: true }, V.opt || {});
  V.on = (k) => V.opt[k] !== false;
  V.err = (k, e) => { V.errs.push(k + "：" + String((e && e.message) || e).slice(0, 180)); if (V.errs.length > 40) V.errs.shift(); };
  V.safe = (f, d) => { try { return f(); } catch (e) { return d; } };
  const fn = (V.fn = (n) => { try { return typeof W[n] === "function"; } catch (e) { return false; } });
  V.lang = () => { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; };
  V.M = (ja, en, zh, es) => { const l = V.lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  V.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  V.say = (m) => { try { if (typeof toast === "function") toast(m); } catch (e) { /* 無い版 */ } }; // eslint-disable-line no-undef
  /* eslint-disable no-undef */
  V.ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  V.tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } };
  V.ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  V.pid = () => { try { return typeof PID !== "undefined" ? PID : ""; } catch (e) { return ""; } };
  V.cur = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } };
  /* eslint-enable no-undef */
  V.who = () => (fn("v33Me") ? W.v33Me() : V.M("担当", "Staff", "负责人", "Responsable"));
  V.co = (t) => String((t && t.co) || "").trim();
  /* 1回の処理（押した時から描き終わるまで）の間は、名簿・商談などを集め直さない：V.once(f)(鍵)。処理が終わった時・データを書いた時・画面を描き直す時に忘れる。
     V.memo(f)(文字)：同じ文字の読み直しを省く（答えが文字だけで決まる物に使う） */
  const ONCE = [];
  V.fresh = () => ONCE.forEach((g) => g.m.clear());
  V.once = (f) => {
    const g = (k) => { const s = +V.shift || 0; if (g.s !== s) { g.m.clear(); g.s = s; } if (g.m.has(k)) return g.m.get(k); const v = f(k); if (!g.m.size) Promise.resolve().then(() => g.m.clear()); g.m.set(k, v); return v; };
    g.m = new Map(); g.s = 0; ONCE.push(g); return g;
  };
  V.memo = (f, max) => { const m = new Map(); return (k) => { let r = m.get(k); if (r === undefined) { if (m.size >= (max || 2000)) m.clear(); r = f(k); m.set(k, r); } return r; }; };
  V.shipper = () => V.safe(() => { const R = W.RDX, s = V.ses(); return !!s && s.t !== "admin" && !(R && R.isFwd && R.isFwd()) && !(R && R.locked && R.locked()) && !!V.pid(); }, false);
  const p2 = (V.p2 = (n) => String(n).padStart(2, "0"));
  V.now = () => Date.now() + (+V.shift || 0); // shift は試験の時だけ使う
  V.ymd = (ms) => { const d = new Date(ms == null ? V.now() : ms); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); };
  V.hm = (ms) => { const d = new Date(ms); return p2(d.getHours()) + ":" + p2(d.getMinutes()); };
  V.yen = (n) => (n < 0 ? "-" : "") + "¥" + Math.abs(Math.round(n)).toLocaleString("en-US");
  const plain = (s) => String(s == null ? "" : s).normalize("NFKC").replace(/[¥￥円%\s]/g, "");
  // 率など小数のある数：7.5 も 7,5 も同じ数として読む
  V.num = (s) => { const t = plain(s); return /^-?\d+[.,]\d{1,2}$/.test(t) ? +t.replace(",", ".") : /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? +t.replace(/,/g, "") : /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN; };
  // 円・個数：1,000 も 1.000（スペイン語などの書き方）も千。けたの切れ目が合わない書き方は、別の金額になるので受け取らない
  V.int = (s) => { const m = /^(-?)(?:(\d+)|(\d{1,3}(?:,\d{3})+)|(\d{1,3}(?:\.\d{3})+))(?:[.,]0{1,2})?$/.exec(plain(s)); return m ? +(m[1] + (m[2] || m[3] || m[4]).replace(/[.,]/g, "")) : NaN; };

  /* ───── 保存 ───── */
  try { if (typeof V33 !== "undefined" && Array.isArray(V33.sect)) { ["ps", "iq", "ph"].forEach((s) => { if (V33.sect.indexOf(s) < 0) V33.sect.push(s); }); V33.cache = null; } } catch (e) { V.err("sect", e); } // eslint-disable-line no-undef
  // 書いた物が本当に残ったかを確かめてから true を返す（端末の容量がいっぱいの時・読み取り専用の時に「終わりました」と言わないため）
  V.n0 = 0; // 書いた回数（読み込みのまとめを作り直す目印）
  const kept = (sec, id, e) => {
    V.n0++; if (e === false) return false; const key = V.safe(() => W.v33Key(), ""); if (!key) return true;
    const raw = V.safe(() => localStorage.getItem(key), null); if (raw && e && raw.indexOf(JSON.stringify(id) + ":" + JSON.stringify(e)) >= 0) return true;
    const z = e && V.safe(() => JSON.parse(raw)[sec][id], null); if (z && (+z._m || 0) >= (+e._m || 0) && JSON.stringify(z.v) === JSON.stringify(e.v)) return true; // 書いた直後に、ほかの部品がもう一度書いた時
    try { V33.cache = null; } catch (x) { /* 次に読み直す */ } return false; // eslint-disable-line no-undef
  };
  V.put = (sec, id, k, v) => kept(sec, id, W.v33Put(sec, id, { k, v }));
  // 項目の中の1つずつを書く：2台で別の欄を同時に直しても、両方が残る（f_ の付いた欄は、欄ごとの時刻で合わさる）
  V.patch = (sec, id, k, v0, f) => { const o = V.safe(() => W.v33Get()[sec][id], null), p = o && !o.del && o.k === k ? {} : { k, v: v0 || {} }; Object.keys(f).forEach((x) => { p["f_" + x] = f[x]; }); return kept(sec, id, W.v33Put(sec, id, p)); };
  V.del = (sec, id) => kept(sec, id, W.v33Del(sec, id));
  V.undel = (sec, id) => kept(sec, id, W.v33Put(sec, id, { del: 0 })); // 消した印を外す（中身は残っている）
  const dec = (e) => { const o = Object.assign({}, e.v); Object.keys(e).forEach((x) => { if (x[0] === "f" && x[1] === "_") o[x.slice(2)] = e[x]; }); return o; };
  V.get = (sec, id) => { const o = V.safe(() => W.v33Get(), null), e = o && o[sec] && o[sec][id]; return e && !e.del ? dec(e) : null; };
  V.list = (sec, k) => { const S = V.safe(() => W.v33Get()[sec], null) || {}, L = []; Object.keys(S).forEach((id) => { const e = S[id]; if (e && !e.del && (!k || e.k === k) && e.v) L.push(Object.assign(dec(e), { id })); }); return L; };
  V.id = (p) => (fn("v33Id") ? W.v33Id(p) : p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7));

  // 受信箱と同じ並べ方：期限の近い順（期限の無い物は後ろ。承認が先）
  V.byDue = (L) => L.sort((a, b) => ((a.k === "appr") !== (b.k === "appr") && !a.due && !b.due ? (a.k === "appr" ? -1 : 1) : (a.due || 9e15) - (b.due || 9e15) || (b.at || 0) - (a.at || 0)));

  // 保存が済んだ欄の印（この後の描き直しで「打ちかけ」と数えないため）
  V.saved = (t) => { if (!t) return; if (t.tagName === "SELECT") { const v = t.value; Array.from(t.options).forEach((o) => { o.defaultSelected = o.value === v; }); t.value = v; } else t.defaultValue = t.value; };
  const dirty = (e) => e.value !== (e.tagName === "SELECT" ? (Array.from(e.options).find((o) => o.defaultSelected) || e.options[0] || {}).value : e.defaultValue);
  // ほかの部品が画面を描き直しても、打ちかけの文字とカーソルを引き継ぐ：const back = V.hold("#箱"); …描き直す…; back();
  V.hold = (box) => {
    const S2 = {}, r = D.querySelector(box), a = D.activeElement; let f = "", sel = null; if (!r) return () => {};
    r.querySelectorAll("input[id],textarea[id],select[id]").forEach((e) => { if (e.type !== "checkbox" && dirty(e)) S2[e.id] = e.value; });
    if (a && a.id && r.contains(a)) { f = a.id; try { sel = [a.selectionStart, a.selectionEnd]; } catch (e) { /* 日付など */ } }
    return () => {
      const q = D.querySelector(box); if (!q || q === r) return;
      Object.keys(S2).forEach((id) => { const e = D.getElementById(id); if (e && q.contains(e) && e.value !== S2[id]) { e.value = S2[id]; if (e.value === S2[id] && id !== f) e.dispatchEvent(new Event("change", { bubbles: true })); } });
      const e = f && D.getElementById(f); if (!e || !q.contains(e)) return;
      // 作り直した欄は、続きを打たずに離れると change が起きない → 離れた時に、まだ保存していなければ保存する
      if (S2[f] !== undefined) e.addEventListener("blur", () => { if (e.isConnected && dirty(e)) e.dispatchEvent(new Event("change", { bubbles: true })); }, { once: true });
      if (D.activeElement !== e) { e.focus({ preventScroll: true }); try { if (sel && sel[0] != null) e.setSelectionRange(sel[0], sel[1]); } catch (x) { /* 日付など */ } }
    };
  };

  /* ───── 窓・ファイル ───── */
  V.sheet = (o) => W.v33Sheet(o);
  // 入れ直したら、前の赤い注意を消す（次に押した時に、もう一度確かめる）
  D.addEventListener("input", (e) => { const t = e.target; if (!t || !t.closest || !t.closest(".vc25")) return; ["vc25pn", "vc25cn", "vc25ng", "vc25in2"].forEach((k) => { const p = D.getElementById(k); if (p && !p.hidden) p.hidden = true; }); }, true);
  V.close = () => { try { W.v33SheetClose(); } catch (e) { V.err("close", e); } };
  V.save = (name, text, mime) => { const a = D.createElement("a"), u = URL.createObjectURL(new Blob([text], { type: mime || "text/plain" })); a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  // 表計算ソフトで式として動く文字（= + - @）は、文字として渡す
  V.csv = (rows) => "\ufeff" + rows.map((r) => r.map((x) => { let s = String(x == null ? "" : x); if (typeof x !== "number") s = W.secCsv ? W.secCsv(s) : (/^[=+\-@\t\r]/.test(s) ? "'" + s : s); return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(",")).join("\r\n") + "\r\n";
  // 印刷：その時だけ、印刷する物だけを出す
  V.print = (html, cls) => {
    const H = D.documentElement; let b = D.getElementById("vc25print"); if (b) b.remove();
    b = D.createElement("div"); b.id = "vc25print"; b.className = cls || ""; b.setAttribute("data-noi18n", "1"); b.innerHTML = html; D.body.appendChild(b);
    // 画面の地の色（薄い青のぼかし）は、どの決まりより強いので、印刷の間だけ直に白にする
    const S = D.body.style, bg = [S.getPropertyValue("background"), S.getPropertyPriority("background")]; S.setProperty("background", "#fff", "important");
    H.classList.add("vc25-printing"); let done = 0;
    const off = () => { if (done) return; done = 1; H.classList.remove("vc25-printing"); S.removeProperty("background"); if (bg[0]) S.setProperty("background", bg[0], bg[1]); W.removeEventListener("afterprint", off); b.remove(); };
    W.addEventListener("afterprint", off); setTimeout(() => { try { W.print(); } catch (e) { V.err("print", e); off(); } }, 60); setTimeout(off, 90000);
  };

  /* ───── 画面の部品（レジのほかの画面で使う。押した時の動きは V.act[<data-vc>]） ───── */
  V.btn = (act, t, o) => { o = o || {}; return `<button type="button" class="rd-btn${o.q ? " ghost" : ""}${o.c ? " " + o.c : ""}" data-vc="${act}"${o.a != null ? ` data-a="${V.esc(o.a)}"` : ""}${o.dis ? " disabled" : ""}${o.lb ? ` aria-label="${V.esc(o.lb)}"` : ""}>${V.esc(t)}</button>`; };
  V.fld = (lb, inner, c) => `<label class="vc25-f${c ? " " + c : ""}"><span>${V.esc(lb)}</span>${inner}</label>`;
  V.inp = (id, v, o) => { o = o || {}; return `<input id="${id}" value="${V.esc(v == null ? "" : v)}" type="${o.t || "text"}"${o.im ? ` inputmode="${o.im}"` : ""}${o.ph ? ` placeholder="${V.esc(o.ph)}"` : ""}${o.list ? ` list="${o.list}"` : ""}${o.max ? ` maxlength="${o.max}"` : ""} autocomplete="off">`; };
  V.sel = (id, L, v, d) => `<select${id ? ` id="${id}"` : ""}${d || ""}>${L.map((x) => `<option value="${V.esc(x[0])}"${String(x[0]) === String(v) ? " selected" : ""}>${V.esc(x[1])}</option>`).join("")}</select>`;
  V.tag = (t, c) => `<span class="rd-tag ${c || "gy"}">${V.esc(t)}</span>`;
  V.val = (id) => { const x = D.getElementById(id); return x ? String(x.value || "").trim() : ""; };
  V.act = {};
  D.addEventListener("click", (e) => { const b = e.target && e.target.closest ? e.target.closest("[data-vc]") : null; if (!b || b.disabled) return; const f = V.act[b.getAttribute("data-vc")]; if (!f) return; e.preventDefault(); try { f(b.getAttribute("data-a") || "", b); } catch (x) { V.err("act:" + b.getAttribute("data-vc"), x); } });
  // 同じ関数を2回包まない。元の関数に付いている印も写す
  V.wrap = (n, mk) => { try { const f0 = W[n]; if (typeof f0 !== "function" || (f0.__vc25w || []).indexOf(mk) >= 0) return false; const f = mk(f0); Object.keys(f0).forEach((k) => { f[k] = f0[k]; }); f.__vc25w = (f0.__vc25w || []).concat([mk]); W[n] = f; return true; } catch (e) { V.err("wrap:" + n, e); return false; } };
  ["v30Save", "v33Save", "saveTen", "syncReloadState"].forEach((n) => V.wrap(n, (f0) => function () { V.fresh(); try { return f0.apply(this, arguments); } finally { V.fresh(); } }));

  /* ───── QR ───── */
  const EW = { M: "10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26".split(",").map(Number), L: "7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28".split(",").map(Number) };
  const EB = { M: "1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49".split(",").map(Number), L: "1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25".split(",").map(Number) };
  const ew = (l, v) => EW[l][v - 1] || (l === "M" ? 28 : 30), eb = (l, v) => EB[l][v - 1];
  const raw = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; };
  const cap = (l, v) => Math.floor(raw(v) / 8) - ew(l, v) * eb(l, v);
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const gen = (n) => { const r = new Array(n).fill(0); r[n - 1] = 1; let t = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = mul(r[j], t); if (j + 1 < n) r[j] ^= r[j + 1]; } t = mul(t, 2); } return r; };
  const rem = (d, g) => { const r = new Array(g.length).fill(0); d.forEach((b) => { const f = b ^ r.shift(); r.push(0); g.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; };
  V.qr = function (text) {
    const by = Array.from(new TextEncoder().encode(String(text))); let v = 0, l = "";
    for (const L of ["M", "L"]) { for (let i = 1; i <= (L === "M" ? 14 : 40) && !v; i++) if (4 + (i < 10 ? 8 : 16) + by.length * 8 <= cap(L, i) * 8) { v = i; l = L; } if (v) break; }
    if (!v) return null;
    const bits = [], add = (n, k) => { for (let i = k - 1; i >= 0; i--) bits.push((n >>> i) & 1); }, c = cap(l, v) * 8;
    add(4, 4); add(by.length, v < 10 ? 8 : 16); by.forEach((b) => add(b, 8)); add(0, Math.min(4, c - bits.length)); add(0, (8 - (bits.length % 8)) % 8); for (let p = 0xec; bits.length < c; p ^= 0xec ^ 0x11) add(p, 8);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
    const nb = eb(l, v), el = ew(l, v), rc = Math.floor(raw(v) / 8), ns = nb - (rc % nb), sl = Math.floor(rc / nb), g = gen(el), B = []; let k = 0;
    for (let i = 0; i < nb; i++) { const d = cw.slice(k, k + sl - el + (i < ns ? 0 : 1)); k += d.length; const e = rem(d, g); if (i < ns) d.push(0); B.push(d.concat(e)); }
    const all = []; for (let i = 0; i < B[0].length; i++) B.forEach((b, j) => { if (i !== sl - el || j >= ns) all.push(b[i]); });
    const n = v * 4 + 17, m = [], f = []; for (let i = 0; i < n; i++) { m.push(new Array(n).fill(0)); f.push(new Array(n).fill(0)); }
    const set = (x, y, d) => { m[y][x] = d ? 1 : 0; f[y][x] = 1; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const fin = (x, y) => { for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const q = Math.max(Math.abs(a), Math.abs(b)), X = x + b, Y = y + a; if (X >= 0 && X < n && Y >= 0 && Y < n) set(X, Y, q !== 2 && q !== 4); } };
    fin(3, 3); fin(n - 4, 3); fin(3, n - 4);
    const ap = []; if (v > 1) { const c0 = Math.floor(v / 7) + 2, st = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (c0 * 2 - 2)) * 2; ap.push(6); for (let p = n - 7; ap.length < c0; p -= st) ap.splice(1, 0, p); }
    ap.forEach((x, i) => ap.forEach((y, j) => { const e = ap.length - 1; if ((i === 0 && j === 0) || (i === 0 && j === e) || (i === e && j === 0)) return; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) set(x + b, y + a, Math.max(Math.abs(a), Math.abs(b)) !== 1); }));
    const fmt = (k2) => { const d = ((l === "L" ? 1 : 0) << 3) | k2; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = ((d << 10) | r) ^ 0x5412, z = (i) => (b >>> i) & 1; for (let i = 0; i <= 5; i++) set(8, i, z(i)); set(8, 7, z(6)); set(8, 8, z(7)); set(7, 8, z(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, z(i)); for (let i = 0; i < 8; i++) set(n - 1 - i, 8, z(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, z(i)); set(8, n - 8, 1); };
    fmt(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const d = (b >>> i) & 1, a = n - 11 + (i % 3), q = Math.floor(i / 3); set(a, q, d); set(q, a, d); } }
    let i = 0; for (let r = n - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let q = 0; q < n; q++) for (let j = 0; j < 2; j++) { const x = r - j, y = ((r + 1) & 2) === 0 ? n - 1 - q : q; if (!f[y][x] && i < all.length * 8) { m[y][x] = (all[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
    const MK = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
    const app = (q) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && MK[q](x, y) === 0) m[y][x] ^= 1; };
    const pen = () => { let s = 0, dk = 0; const ln = (at) => { for (let a = 0; a < n; a++) { let run = 0, pv = -1, h = 0; for (let b = 0; b < n; b++) { const z = at(a, b); if (z === pv) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; pv = z; } h = ((h << 1) | z) & 0x7ff; if (b >= 10 && (h === 0x5d0 || h === 0x05d)) s += 40; } } }; ln((a, b) => m[a][b]); ln((a, b) => m[b][a]); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dk += m[y][x]; if (x && y) { const z = m[y][x]; if (z === m[y][x - 1] && z === m[y - 1][x] && z === m[y - 1][x - 1]) s += 3; } } return s + Math.floor(Math.abs(dk * 20 - n * n * 10) / (n * n)) * 10; };
    let best = 0, bs = Infinity; for (let q = 0; q < 8; q++) { app(q); fmt(q); const s = pen(); if (s < bs) { bs = s; best = q; } app(q); } app(best); fmt(best);
    return { n, m, v, l };
  };
  V.qrSvg = function (text, label) {
    const q = V.qr(text); if (!q) return "";
    let d = ""; q.m.forEach((r, y) => { let x = 0; while (x < q.n) { if (!r[x]) { x++; continue; } let e = x; while (e < q.n && r[e]) e++; d += `M${x + 4} ${y + 4}h${e - x}v1h-${e - x}z`; x = e; } });
    const s = q.n + 8; return `<svg class="vc25-qr" viewBox="0 0 ${s} ${s}" role="img" aria-label="${V.esc(label || "QR")}" shape-rendering="crispEdges"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  };
  // 文字を短くして URL の # の後ろに入れる形（サーバーには送られない）
  const b64u = (u) => { let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  V.pack = async function (o) {
    const u = new TextEncoder().encode(JSON.stringify(o));
    try { if (typeof CompressionStream === "function") { const r = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()); if (r.length < u.length) return "1" + b64u(r); } } catch (e) { V.err("pack", e); }
    return "0" + b64u(u);
  };
})();
