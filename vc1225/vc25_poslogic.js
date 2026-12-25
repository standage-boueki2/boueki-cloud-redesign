/* 22.37 */
(function () {
  "use strict";
  const W = window, V = W.VC25; if (!V || !V.__c || V.P) return;
  const P = (V.P = {}), S = "ps", M = V.M;
  P.SOFT = "貿易クラウドAI商社マン"; // 補助金に出す画面のソフトの名前。登録した ITツールの名前と違う時は、ここを直す
  P.PAY = [["cash", "現金", "Cash", "现金", "Efectivo"], ["card", "カード", "Card", "银行卡", "Tarjeta"], ["em", "電子マネー", "E-money", "电子货币", "Dinero electrónico"], ["qr", "QRコード決済", "QR payment", "二维码支付", "Pago con QR"], ["etc", "その他", "Other", "其他", "Otro"]];
  P.payNm = (k, ja) => { const x = P.PAY.find((y) => y[0] === k); return x ? (ja ? x[1] : M(x[1], x[2], x[3], x[4])) : k; };
  P.SVC = (cu) => (cu === "JPY" ? ["Square", "Airペイ", "stera", "PayPay", "楽天ペイ"] : ["Square", "Stripe", "SumUp", "PayPal", "Alipay", "WeChat Pay"]);

  /* ───── 通貨（表は vc25_rc.js。円の記録には cu を書かない） ───── */
  const LU = "bc_vc25_cu", RC = () => W.VC25RC;
  P.CU = () => Object.keys(RC().CUR);
  P.fx = (o) => !!o && !!o.cu && o.cu !== "JPY";
  // いまの通貨＝開いているレジの通貨。閉じている時は、この端末で次に開けるレジの通貨
  P.cu = () => { const o = P.now(), c = o ? o.cu : V.safe(() => localStorage.getItem(LU), ""); return c && RC().has(c) ? c : "JPY"; };
  P.setCu = (c) => { if (P.now() || !RC().has(c)) return false; V.safe(() => localStorage.setItem(LU, c)); return true; };
  const d10 = (cu) => Math.pow(10, RC().CUR[RC().has(cu) ? cu : "JPY"][1]);
  P.money = (n, cu) => RC().money(n, cu || "JPY");
  P.dec = (n, cu) => (+n || 0) / d10(cu); // 表（CSV）に出す数：1850 → 18.5
  P.show = (n, cu) => { const k = d10(cu); return k === 1 ? String(n) : (n / k).toFixed(2); }; // 欄に出す数：1850 → 18.50
  P.notes = (cu) => RC().CUR[cu][2].map((x) => x * d10(cu));
  // 金額の読み取り：18.5・18.50・18,50・1,234.50・1.234,50・1'234.50 のどれも同じ形で受け取る。読めない書き方は NaN（12.345 は、12.35 の打ちまちがいか 12,345 か分からないので受け取らない）
  // 数字のほかに付けてよいのは、その通貨の記号と3文字のコードだけ（「5万」「50k」「10%」や、別の通貨の記号を、けたの違う金額として読まないため）
  const bare = (t, c) => { const y = RC().CUR[c][0].trim(); [c, y, y.replace(/^[A-Z]+/i, "")].forEach((k) => { const u = t.toUpperCase(), K = k.toUpperCase(); if (!k) return; if (u.indexOf(K) === 0) t = t.slice(k.length).trim(); else if (u.slice(-k.length) === K) t = t.slice(0, -k.length).trim(); }); return t; };
  // neg＝マイナスも受け取る（−18.50・▲18.50・(18.50)・US$-18.50・18.50-）。空白と「'」は、3けたの区切りの時だけ外す（18'50 を 1,850 と読まないため）
  P.amt = (s, cu, neg) => {
    const c = RC().has(cu) ? cu : "JPY", k = d10(c); let t = String(s == null ? "" : s).normalize("NFKC").trim().replace(/(\d)[\s'’](?=\d{3}(?!\d))/g, "$1"), g = 1; if (/%|\d\s+\d/.test(t)) return NaN; if (c !== "JPY") t = bare(t, c);
    if (neg) { const m = /^[-−‐–ー▲△]\s*(.+)$/.exec(t) || /^\((.+)\)$/.exec(t) || /^(.+?)\s*[-−]$/.exec(t); if (m) { g = -1; t = m[1].trim(); if (/^[-−]/.test(t)) return NaN; } else t = t.replace(/^\+\s*/, ""); }
    if (c === "JPY") return g * V.int(t); t = bare(t, c); if (k === 1) return /[¥円]/.test(t) ? NaN : g * V.int(t);
    const m = /^(\d+)(?:[.,](\d{1,2}))?$/.exec(t) || /^(\d{1,3}(?:,\d{3})+)(?:\.(\d{1,2}))?$/.exec(t) || /^(\d{1,3}(?:\.\d{3})+),(\d{1,2})$/.exec(t) || /^(\d{1,3}(?:\.\d{3}){2,})$/.exec(t); return m ? g * (+m[1].replace(/[.,]/g, "") * k + +(m[2] || "0").padEnd(2, "0")) : NaN;
  };
  // 決済端末の合計：返金が売上を上回った回は、マイナスになる。その時は、符号が無くても返金の額として読む（スマホの数字の欄には「−」が無い）
  P.svcAmt = (s, cu, exp) => { const n = P.amt(s, cu, 1); return exp < 0 && n > 0 && !/^\s*[+＋]/.test(String(s)) ? -n : n; };
  P.pk = (cu) => (!cu || cu === "JPY" ? "p" : "p_" + cu); // 商品の値段の欄（通貨ごと）
  P.price = (i, cu) => +i[P.pk(cu || P.cu())] || 0;
  P.priced = (i) => Object.keys(RC().CUR).some((c) => P.price(i, c) > 0);
  // 通貨ごとに分ける（円が先）
  P.byCu = (L) => { const m = {}; L.forEach((s) => { const c = s.cu || "JPY"; (m[c] = m[c] || []).push(s); }); return Object.keys(m).sort((a, b) => (a === "JPY" ? -1 : b === "JPY" ? 1 : a < b ? -1 : 1)).map((c) => [c, m[c]]); };

  /* ───── 設定 ───── */
  P.corp = () => V.safe(() => window.corpProf() || {}, {});
  P.cfg = () => { const co = V.co(V.ten()), c = Object.assign({ nm: co, reg: String(P.corp().cregno || ""), adr: "", tel: "", rd: "floor", f1: "2027-04-01", f2: "2029-03-31", fr: 1 }, V.get(S, "cfg") || {}); if (!c.nm) c.nm = co; c.svc = snap().svc.slice().sort((a, b) => b.at - a.at).map((x) => x.n).slice(0, 8); return c; }; // 会社の名前が空のレシートは作らない
  P.setCfg = (o) => V.patch(S, "cfg", "cfg", {}, o);
  P.regOk = (s) => /^T\d{13}$/.test(String(s || "").normalize("NFKC").trim());
  const LT = "bc_vc25_term";
  P.term = () => { let n = +V.safe(() => localStorage.getItem(LT), 0) || 0; if (!(n >= 1 && n <= 99)) { n = Math.min(99, 1 + snap().open.reduce((a, o) => Math.max(a, +o.term || 0), 0)); P.setTerm(n); } return n; };
  // この端末の印（どのレジがこの端末の物かを見分ける）
  P.dev = () => { let d = V.safe(() => localStorage.getItem("bc_vc25_dev"), ""); if (!d) { d = V.id("d"); V.safe(() => localStorage.setItem("bc_vc25_dev", d)); P._d = P._d || d; d = V.safe(() => localStorage.getItem("bc_vc25_dev"), "") || P._d; } return d; };
  P.setTerm = (n) => { n = Math.round(+n); if (n >= 1 && n <= 99) { V.safe(() => localStorage.setItem(LT, String(n))); return true; } return false; };

  const at0 = (ms, tz) => new Date((ms == null ? V.now() : +ms) + (tz == null ? 540 : +tz) * 6e4).toISOString(); // 時差（分）が無ければ日本時間
  P.ymd = (ms, tz) => at0(ms, tz).slice(0, 10); P.hm = (ms, tz) => at0(ms, tz).slice(11, 16);
  P.tz = () => -new Date(V.now()).getTimezoneOffset(); // この端末の時差（分）
  const fxOf = (o) => (P.fx(o) ? { cu: o.cu, tz: P.tz() } : {}); // 外貨のレジの記録に足す物

  /* ───── 記録のまとめ（中身が変わるまで、1回まとめた物を使う。件数が増えても押した時に重くならない） ───── */
  let SN = null;
  const snap = () => {
    const o = V.safe(() => W.v33Get(), null), r = V.safe(() => V33.cacheRaw, null); if (SN && SN.o === o && SN.n === V.n0 && SN.r === r) return SN; // eslint-disable-line no-undef
    const s = { o, r, n: V.n0, item: [], svc: [], sale: [], ret: [], close: [], open: [], void: [], vd: {}, cl: {}, dn: {} };
    V.list(S).forEach((x) => { const e = o && o[S] && o[S][x.id]; if (e && Array.isArray(s[e.k])) s[e.k].push(x); });
    s.void.forEach((v) => { s.vd[v.of] = v; }); s.close.forEach((c) => { s.cl[c.o] = c; });
    s.ret.forEach((y) => { const m = s.dn[y.of] || (s.dn[y.of] = {}); y.l.forEach((x) => { const z = m[x[8]] || (m[x[8]] = [0, 0]); z[0] += x[1]; z[1] += x[1] * x[2] - x[4]; }); });
    s.ops = s.open.filter((x) => !s.cl[x.id]).sort((a, b) => b.at - a.at);
    return (SN = s);
  };

  /* ───── 税率と計算 ───── */
  P.rate = (tax, ymd, c) => { c = c || P.cfg(); if (tax === "red") return c.f1 && ymd >= c.f1 && (!c.f2 || ymd <= c.f2) ? +c.fr : 8; if (tax === "no") return 0; return 10; };
  P.taxIn = (net, r, rd) => { if (!r) return 0; const a = Math.abs(net) * r / (100 + r), t = rd === "round" ? Math.round(a) : Math.floor(a + 1e-9); return net < 0 ? -t : t; };
  P.disc = (g, dk, dv) => { dv = +dv || 0; if (dv <= 0) return 0; return dk === "p" ? Math.min(g, Math.floor(g * Math.min(100, dv) / 100 + 1e-9)) : Math.min(g, Math.round(dv)); };
  // 行 [商品名, 数, 単価, 税率, 値引き額, 理由, 商品id, 軽減か]
  P.byRate = (L, rd) => { const m = {}; L.forEach((x) => { const k = x[3] + "|" + (x[7] ? 1 : 0); (m[k] = m[k] || [x[3], 0, 0, x[7] ? 1 : 0])[1] += x[1] * x[2] - x[4]; }); return Object.keys(m).map((k) => m[k]).sort((a, b) => b[0] - a[0]).map((y) => { y[2] = P.taxIn(y[1], y[0], rd); return y; }); };
  P.calc = (cart, at) => {
    // 外貨＝海外で売る時：日本の消費税は使わず、レジを開けた時に入れた現地の税率だけ（値段に含む）
    const c = P.cfg(), o = P.now(), fx = P.cu() !== "JPY", d = P.ymd(at), L = cart.map((x) => { const g = x.q * x.p, d0 = P.disc(g, x.dk, x.dv), od = Math.min(g - d0, Math.max(0, +x.od || 0)); return [x.nm, x.q, x.p, fx ? +(o && o.tr) || 0 : P.rate(x.t, d, c), d0 + od, String(x.dw || (od && x.ow) || "").slice(0, 40), x.id || "", !fx && x.t === "red" ? 1 : 0]; });
    const x = P.byRate(L, fx ? "round" : c.rd); return { L, x, sum: x.reduce((a, y) => a + y[1], 0), tax: x.reduce((a, y) => a + y[2], 0), disc: L.reduce((a, y) => a + y[4], 0), n: L.reduce((a, y) => a + y[1], 0) };
  };

  /* ───── 商品 ───── */
  P.items = () => snap().item.slice().sort((a, b) => (+a.o || 0) - (+b.o || 0) || String(a.nm).localeCompare(String(b.nm), "ja"));
  P.guess = (T) => { const y = V.safe(() => window.V110MUST_LOGIC.type(T), null) || {}, p = String(y.prof || y.type || ""); return /^(food|supp|fresh)$/.test(p) ? "red" : "std"; }; // 酒は軽減税率の対象外
  // この会社の商品のうち、まだレジに入れていない物
  P.cands = () => { const t = V.ten(), co = V.co(t), have = {}; P.items().forEach((i) => { have[i.src || i.nm] = 1; }); const L = V.tens().filter((x) => x && x.item && V.co(x) === co); if (t && t.item && L.indexOf(t) < 0) L.push(t); const s = {}; return L.filter((x) => { const k = String(x.item).trim(); if (have[k] || s[k]) return false; s[k] = 1; return true; }).map((x) => ({ nm: String(x.item).trim(), src: String(x.item).trim(), t: P.guess(x) })); };
  P.putItem = (id, o) => { id = id || V.id("i"); P.kept = V.patch(S, id, "item", { o: V.now(), on: 1 }, o); return id; }; // P.kept＝残せたか
  // 残り＝持って行った数−売った数＋在庫に戻した返品（数を入れた時より後の分）
  P.stock = (it) => {
    if (it.st == null || it.st === "") return null; const s = snap(), a = +it.sa || 0;
    if (!s.mv) { s.mv = {}; const add = (y, g) => y.l.forEach((x) => { if (x[6]) (s.mv[x[6]] = s.mv[x[6]] || []).push([y.at, g * x[1]]); }); s.sale.forEach((y) => { if (!s.vd[y.id]) add(y, -1); }); s.ret.forEach((y) => { if (y.back !== 0) add(y, 1); }); }
    return (s.mv[it.id] || []).reduce((n, m) => (m[0] >= a ? n + m[1] : n), +it.st);
  };

  /* ───── レジを開ける・会計 ───── */
  P.voids = () => snap().vd;
  P.closes = () => snap().close.slice().sort((a, b) => b.at - a.at);
  P.opens = () => snap().ops.slice();
  P.now = () => { const d = P.dev(); return P.opens().find((o) => o.dv === d) || null; };
  P.others = () => { const d = P.dev(); return P.opens().filter((o) => o.dv !== d); };
  // 端末がこわれた時など：ほかの端末で開けたレジを、この端末に引き継ぐ（tk＝引き継いだ印。前の端末の売上が後から届くことがある）
  P.take = (id) => { const o = V.get(S, id); if (!o || P.now() || P.isClosed({ o: id })) return { ok: 0, why: P.now() ? "opened" : "none" }; if (!V.put(S, id, "open", Object.assign({}, o, { dv: P.dev(), tk: V.now() }))) return { ok: 0, why: "store" }; P.setTerm(o.term); return { ok: 1, id }; };
  // tr＝現地の税率（外貨の時だけ・値段に含む・空なら 0）
  P.open = (fl, ev, tr) => { const cu = P.cu(), r = cu === "JPY" || !String(tr || "").trim() ? 0 : V.num(tr); fl = P.amt(fl, cu); if (!(fl >= 0)) return { ok: 0, why: "float" }; if (!(r >= 0 && r <= 50)) return { ok: 0, why: "ltax" }; if (P.now()) return { ok: 0, why: "opened" }; const d = P.dev(), used = {}; snap().open.forEach((o) => { if (o.dv !== d) used[+o.term] = 1; }); if (used[P.term()]) { let n = 1; while (used[n] && n < 99) n++; P.setTerm(n); } const id = V.id("o"), co = V.co(V.ten()), rg = String(P.corp().cregno || ""); return V.put(S, id, "open", { at: V.now(), by: V.who(), term: P.term(), dv: d, f: fl, ev: String(ev || "").trim().slice(0, 60), ...(co ? { co } : {}), ...(rg ? { rg } : {}), ...(cu === "JPY" ? {} : { cu, tr: r, tz: P.tz() }) }) ? { ok: 1, id } : { ok: 0, why: "store" }; };
  // 2台で同時にレジを開けて端末の番号が重なった時：後から開けた方（この端末の時だけ）を、空いている番号に替える
  P.fixTerm = () => { const o = P.now(); if (!o || !P.others().some((x) => +x.term === +o.term && (x.at < o.at || (x.at === o.at && x.id < o.id)))) return 0; const used = {}; snap().open.forEach((x) => { if (x.dv !== o.dv) used[+x.term] = 1; }); let n = 1; while (used[n] && n < 99) n++; return V.put(S, o.id, "open", Object.assign({}, V.get(S, o.id), { term: n })) && P.setTerm(n) ? n : 0; };
  try { if (typeof V33 !== "undefined") (V33.onChange = V33.onChange || []).push((k) => { if (k === "sync") V.safe(P.fixTerm); }); } catch (e) { V.err("term", e); } // eslint-disable-line no-undef
  // 初めの値：決済サービスは、同じ通貨・同じ支払い方法の、いちばん新しい売上の物。現地の税は、同じ通貨・同じ催事の、いちばん新しいレジの物
  P.lastSv = (m, cu) => (P.all().find((s) => s.k === "sale" && s.m === m && s.sv && (s.cu || "JPY") === cu) || {}).sv || "";
  P.lastTr = (ev, cu) => { const o = snap().open.filter((x) => x.cu === cu && x.ev === String(ev || "").trim()).sort((a, b) => b.at - a.at)[0]; return o && +o.tr ? String(o.tr) : ""; };
  P.evs = () => { const s = {}; return snap().open.slice().sort((a, b) => b.at - a.at).map((o) => o.ev).filter((e) => e && !s[e] && (s[e] = 1)).slice(0, 12); };
  // 番号：日付6桁-端末2桁＋端末の印2文字-その日の通し番号（売上と返品で通し）。印があるので、つながっていない2台が同じ番号を出さない
  P.mark = () => { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let h = 7; Array.from(P.dev()).forEach((c) => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return A[h % 24] + A[Math.floor(h / 24) % 24]; };
  P.no = (at) => { const o = P.now(), h = P.ymd(at, P.fx(o) ? P.tz() : null).slice(2).replace(/-/g, "") + "-" + V.p2(o ? o.term : P.term()) + P.mark() + "-", s = snap(); let n = 0; [s.sale, s.ret].forEach((L) => L.forEach((x) => { if (String(x.no).indexOf(h) === 0) n = Math.max(n, +String(x.no).slice(h.length) || 0); })); return h + String(n + 1).padStart(4, "0"); };
  // カード番号らしい数字（カード会社の番号の始まり・けた数・検査数字が全部合う物）は受け取らない
  const CARD = /^(?:4\d{12}(?:\d{3}){0,2}|(?:5[1-5]\d\d|222[1-9]|22[3-9]\d|2[3-6]\d\d|27[01]\d|2720)\d{12}|3[47]\d{13}|3(?:0[0-5]|[689]\d)\d{11,16}|35(?:2[89]|[3-8]\d)\d{12,15}|(?:6011|65\d\d|64[4-9]\d|62\d\d|81\d\d)\d{12,15})$/;
  P.isPan = (s) => { const d = String(s || "").normalize("NFKC").replace(/[\s-]/g, ""); if (!CARD.test(d)) return false; let a = 0; for (let i = 0; i < d.length; i++) { let n = +d[d.length - 1 - i]; if (i % 2) { n *= 2; if (n > 9) n -= 9; } a += n; } return a % 10 === 0; };
  P.sell = (cart, pay) => {
    V.safe(P.fixTerm); const o = P.now(), at = V.now(); if (!o) return { ok: 0, why: "closed" };
    if (!cart.length) return { ok: 0, why: "empty" };
    if (cart.some((x) => !(x.q >= 1) || x.q % 1 || !(x.p >= 0) || x.p % 1)) return { ok: 0, why: "qty" };
    const c = P.calc(cart, at), v = { no: P.no(at), at, by: V.who(), term: o.term, ev: o.ev, o: o.id, l: c.L, s: c.sum, x: c.x, m: pay.m, ...fxOf(o) };
    if (pay.m === "cash") { const a = P.amt(pay.a, o.cu); if (!(a >= c.sum)) return { ok: 0, why: "short" }; v.a = a; v.c = a - c.sum; }
    else {
      const sv = String(pay.sv || "").trim().slice(0, 30), tx = String(pay.tx || "").normalize("NFKC").trim().slice(0, 60);
      if (!sv) return { ok: 0, why: "svc" }; if (!tx) return { ok: 0, why: "tx" }; if (P.isPan(tx)) return { ok: 0, why: "pan" };
      const n = snap(); if (n.sale.some((s) => s.sv === sv && s.tx === tx && !n.vd[s.id])) return { ok: 0, why: "dup" };
      v.sv = sv; v.tx = tx; if (!V.get(S, "svc:" + sv)) V.put(S, "svc:" + sv, "svc", { n: sv, at }); // サービスの名前は1つずつ別に覚える
    }
    if (P.fx(o)) { const en = c.L.map((x) => { const n = enItem(x); return n === x[0] ? "" : n; }); if (en.some((x) => x)) v.en = en; } // 商品を外した後も、レシートの商品名が変わらないように
    const id = V.id("s"); if (!V.put(S, id, "sale", v)) return { ok: 0, why: "store" }; return { ok: 1, id, v: Object.assign({ id }, v) };
  };

  // 現金で受け取れない端数（いちばん小さい硬貨より小さい分）：スイス・豪州・カナダ・シンガポール・マレーシアは 0.05、香港は 0.10、タイ・UAE は 0.25、韓国は 10
  const STEP = { CHF: 5, AUD: 5, CAD: 5, SGD: 5, MYR: 5, HKD: 10, THB: 25, AED: 25, KRW: 10 };
  P.odd = (sum, cu) => (STEP[cu] && sum > STEP[cu] ? sum % STEP[cu] : 0);
  P.near = (n, cu) => (STEP[cu] ? Math.round(n / STEP[cu]) * STEP[cu] : n); // 現金で渡せる、いちばん近い額
  // 端数を、いちばん金額の大きい行から引く（od＝端数・ow＝理由。税・レシート・返品・締めは、ふつうの値引きと同じに数える）
  P.trim = (cart, why) => { const L = P.calc(cart, V.now()).L, net = (y) => y[1] * y[2] - y[4], r = P.odd(L.reduce((a, y) => a + net(y), 0), P.cu()); let k = 0; if (!r) return false; L.forEach((y, i) => { if (net(y) > net(L[k])) k = i; }); if (net(L[k]) < r) return false; cart[k].od = (+cart[k].od || 0) + r; cart[k].ow = why; return true; };
  P.untrim = (cart) => cart.reduce((n, x) => { if (!x.od) return n; delete x.od; delete x.ow; return n + 1; }, 0);

  /* ───── 取り消し・返品 ───── */
  P.done = (sid) => snap().dn[sid] || {};
  P.isClosed = (s) => !!snap().cl[s.o];
  // 取り消しは、会計したレジを開けている端末だけ（ほかの端末が締めた後に、行き違いで取り消さないため）。ほかの端末の売上は返品で受ける
  P.canVoid = (s) => !P.voids()[s.id] && !P.isClosed(s) && !Object.keys(P.done(s.id)).length && (P.now() || {}).id === s.o;
  P.voidIt = (sid, why) => { const s = V.get(S, sid); why = String(why || "").trim(); if (!s) return { ok: 0, why: "none" }; if (!why) return { ok: 0, why: "reason" }; if (!P.canVoid(Object.assign({ id: sid }, s))) return { ok: 0, why: "locked" }; const id = V.id("v"); return V.put(S, id, "void", { of: sid, no: s.no, at: V.now(), by: V.who(), why: why.slice(0, 100) }) ? { ok: 1, id } : { ok: 0, why: "store" }; };
  // つながっていない2台が、同じ売上を別々に返品・取り消しした時（返した数が、売った数より多い）
  P.overs = () => { const n = snap(); if (!n.ov) n.ov = n.sale.filter((s) => { const d = n.dn[s.id]; return !!d && (!!n.vd[s.id] || s.l.some((x, i) => d[i] && d[i][0] > x[1])); }); return n.ov; };
  // qs＝{行の番号: 数}。値引きのある行は、返した数の合計で割って、前に返した額を引く（全部返すと、売った額とちょうど合う）
  P.retLines = (s, qs) => { const dn = P.done(s.id), L = []; s.l.forEach((x, i) => { const q = Math.round(+qs[i] || 0); if (q <= 0) return; const b = dn[i] || [0, 0], left = x[1] - b[0], net = x[1] * x[2] - x[4]; if (q > left) throw new Error("over"); const amt = Math.floor(net * (b[0] + q) / x[1]) - b[1]; L.push([x[0], q, x[2], x[3], q * x[2] - amt, "", x[6], x[7], i]); }); return L; };
  P.ret = (sid, qs, o) => {
    V.safe(P.fixTerm); const s = V.get(S, sid), op = P.now(), at = V.now(), why = String((o && o.why) || "").trim(); if (!s) return { ok: 0, why: "none" }; if (!op) return { ok: 0, why: "closed" }; if (P.voids()[sid]) return { ok: 0, why: "voided" }; if ((s.cu || "JPY") !== (op.cu || "JPY")) return { ok: 0, why: "cur" }; if (!why) return { ok: 0, why: "reason" };
    let L; try { L = P.retLines(Object.assign({ id: sid }, s), qs); } catch (e) { return { ok: 0, why: "over" }; } if (!L.length) return { ok: 0, why: "empty" };
    const tx = String((o && o.tx) || "").normalize("NFKC").trim().slice(0, 60); if (s.m !== "cash" && !tx) return { ok: 0, why: "tx" }; if (P.isPan(tx)) return { ok: 0, why: "pan" };
    const x = P.byRate(L, P.fx(s) ? "round" : P.cfg().rd), v = { no: P.no(at), of: sid, ofno: s.no, ofat: s.at, at, by: V.who(), term: op.term, ev: op.ev, o: op.id, l: L, s: x.reduce((a, y) => a + y[1], 0), x, m: s.m, why: why.slice(0, 100), back: o && o.back === 0 ? 0 : 1, ...fxOf(op) };
    if (P.fx(s)) { v.oftz = s.tz; if (s.en) v.en = L.map((x) => s.en[x[8]] || ""); } if (s.sv) v.sv = s.sv; if (tx) v.tx = tx; const id = V.id("r"); if (!V.put(S, id, "ret", v)) return { ok: 0, why: "store" }; return { ok: 1, id, v: Object.assign({ id }, v) };
  };

  /* ───── 集計とレジ締め ───── */
  P.agg = (sales, rets) => {
    const pay = {}, rt = {}, it = Object.create(null), add = (s, g) => {
      const k = s.m + "|" + (s.sv || ""), p = pay[k] || (pay[k] = [s.m, s.sv || "", 0, 0]); if (g > 0) p[2]++; p[3] += g * s.s;
      s.x.forEach((y) => { const z = rt[y[0] + "|" + y[3]] || (rt[y[0] + "|" + y[3]] = [y[0], 0, 0, y[3]]); z[1] += g * y[1]; z[2] += g * y[2]; });
      s.l.forEach((l) => { const z = it[l[0]] || (it[l[0]] = [l[0], 0, 0]); z[1] += g * l[1]; z[2] += g * (l[1] * l[2] - l[4]); });
    };
    sales.forEach((s) => add(s, 1)); rets.forEach((s) => add(s, -1));
    const vals = (o) => Object.keys(o).map((k) => o[k]), sum = (L) => L.reduce((a, s) => a + s.s, 0);
    return { n: sales.length, sum: sum(sales), rn: rets.length, rs: sum(rets), pay: vals(pay).sort((a, b) => (a[0] === "cash" ? -1 : b[0] === "cash" ? 1 : 0)), rate: vals(rt).sort((a, b) => b[0] - a[0]), item: vals(it).sort((a, b) => b[2] - a[2]) };
  };
  P.of = (oid) => { const n = snap(), s = n.sale.filter((x) => x.o === oid), r = n.ret.filter((x) => x.o === oid), live = s.filter((x) => !n.vd[x.id]); const a = P.agg(live, r); a.vn = s.length - live.length; const o = V.get(S, oid) || {}; a.f = +o.f || 0; a.cu = o.cu || "JPY"; const c = a.pay.find((p) => p[0] === "cash"); a.exp = a.f + (c ? c[3] : 0); return a; };
  // 締めた後に、引き継ぐ前の端末から届いた分：締めの記録は変えずに、増えた分だけを出す
  P.late = (z) => {
    const n = snap(); if (!n.by) { n.by = {}; const g = (o) => n.by[o] || (n.by[o] = { n: 0, s: 0, rn: 0, rs: 0, cash: 0 }); n.sale.forEach((x) => { const y = g(x.o); if (n.vd[x.id]) return; y.n++; y.s += x.s; if (x.m === "cash") y.cash += x.s; }); n.ret.forEach((x) => { const y = g(x.o); y.rn++; y.rs += x.s; if (x.m === "cash") y.cash -= x.s; }); }
    const a = n.by[z.o]; if (!a) return null; const d = { n: a.n - z.n, s: a.s - z.s, rn: a.rn - z.rn, rs: a.rs - z.rs, cash: a.cash - (z.exp - z.f) }; return d.n || d.s || d.rn || d.rs ? d : null;
  };
  P.close = (cash, svc, why) => {
    const o = P.now(); if (!o) return { ok: 0, why: "closed" }; const a = P.of(o.id), act = P.amt(cash, o.cu); if (!(act >= 0)) return { ok: 0, why: "cash" };
    const L = a.pay.filter((p) => p[0] !== "cash").map((p) => { const n = P.svcAmt((svc || {})[p[0] + "|" + p[1]], o.cu, p[3]); return [p[0], p[1], p[3], n]; }); if (L.some((x) => !isFinite(x[3]))) return { ok: 0, why: "svcsum" };
    why = String(why || "").trim(); if ((act !== a.exp || L.some((x) => x[2] !== x[3])) && !why) return { ok: 0, why: "diff" };
    const id = V.id("c"); return V.put(S, id, "close", { o: o.id, oa: o.at, at: V.now(), by: V.who(), term: o.term, ev: o.ev, n: a.n, s: a.sum, rn: a.rn, rs: a.rs, vn: a.vn, pay: a.pay, rate: a.rate, item: a.item.slice(0, 60), f: a.f, exp: a.exp, act, svc: L, why: why.slice(0, 200), hd: P.head(o), ...fxOf(o) }) ? { ok: 1, id } : { ok: 0, why: "store" };
  };

  /* ───── 一覧・表（CSV）・月ごと ───── */
  P.all = () => { const n = snap(); if (!n.all) n.all = n.sale.map((s) => Object.assign({ k: "sale", vd: n.vd[s.id] || null }, s)).concat(n.ret.map((r) => Object.assign({ k: "ret" }, r))).sort((a, b) => b.at - a.at); return n.all.slice(); };
  P.heavy = () => String(snap().r || "").length > 25e5; // 端末に置ける量（およそ500万字）の半分を超えた
  P.csv = (L) => {
    const H = ["番号", "日付", "時刻", "区分", "展示会・催事", "商品", "数量", "通貨", "単価（税込）", "値引き", "金額（税込）", "税率", "軽減税率", "支払方法", "決済サービス", "取引ID", "担当者", "端末", "理由", "元の番号"], R = [H];
    L.slice().sort((a, b) => a.at - b.at).forEach((s) => { const g = s.k === "ret" ? -1 : 1, N = (n) => P.dec(n, s.cu), tx = /^(?:0\d+|\d{16,})$/.test(s.tx || "") ? "'" + s.tx : s.tx || ""; /* 長い数字と 0 で始まる数字は、表計算ソフトで下のけたや頭の 0 が消えるので、文字として渡す */ s.l.forEach((x) => R.push([s.no, P.ymd(s.at, s.tz), P.hm(s.at, s.tz), s.k === "ret" ? "返品" : s.vd ? "取消" : "売上", s.ev || "", x[0], g * x[1], s.cu || "JPY", N(x[2]), N(x[4]), s.vd ? 0 : N(g * (x[1] * x[2] - x[4])), x[3] + "%", x[7] ? "対象" : "", P.payNm(s.m, 1), s.sv || "", tx, s.by, s.term, (s.vd && s.vd.why) || s.why || x[5] || "", s.ofno || ""])); });
    return V.csv(R);
  };
  // 月ごと [月, 件数, 売上]。外貨は4つ目に通貨が付き、同じ月でも別の行になる
  P.months = (n) => { const m = {}, K = {}; P.byCu(P.all().filter((s) => !s.vd)).forEach((g) => g[1].forEach((s) => { const k = P.ymd(s.at, s.tz).slice(0, 7), z = m[k + g[0]] || (m[k + g[0]] = g[0] === "JPY" ? [k, 0, 0] : [k, 0, 0, g[0]]); if (s.k === "sale") { z[1]++; z[2] += s.s; } else z[2] -= s.s; (K[k] = K[k] || []).indexOf(z) < 0 && K[k].push(z); })); return Object.keys(K).sort().reverse().slice(0, n || 12).reduce((a, k) => a.concat(K[k]), []); };

  /* ───── レシート（適格簡易請求書）と電子の控え ───── */
  // 外貨の時は、会社と商品を登録済みの英語の名前で出す（レジで名前を書き直した時は、その名前のまま）
  const enCo = (nm) => { const t = [V.ten()].concat(V.tens()).find((y) => y && y.coEn && V.co(y) === nm); return t ? String(t.coEn).trim() : nm; };
  const enItem = (x) => { const i = x[6] ? V.get(S, x[6]) : null; if (!i || !i.src || i.src !== x[0]) return x[0]; const co = V.co(V.ten()), t = V.tens().concat(V.ten() || []).find((y) => y && y.itemEn && String(y.item).trim() === i.src && V.co(y) === co); return t ? String(t.itemEn).trim() : x[0]; };
  // レシートに出す会社の情報。締めるまでは今の設定（打ちまちがいを直せる）、締めた後は締めた時の物（後で会社名や番号を変えても、前の売上のレシートは変わらない）。番号や英語の会社名を入れ忘れて締めた時だけは、今の物で出す。会社の名前を設定に入れていない時は、レジを開けた時の会社
  P.head = (o) => { const c = P.cfg(), w = V.get(S, "cfg") || {}, al = !!o && !!o.co && o.co !== V.co(V.ten()), nm = !w.nm && al ? o.co : c.nm, rg = w.reg == null && al ? o.rg || "" : c.reg; return { nm, en: enCo(nm), reg: P.regOk(rg) ? rg : "", adr: c.adr, tel: c.tel }; };
  P.rc = (s) => { const fx = P.fx(s), h0 = P.head(V.get(S, s.o)), z = (snap().cl[s.o] || {}).hd, c = z && (fx || z.reg || !h0.reg) ? z : h0, en = s.en || []; return [1, s.k === "ret" ? "r" : s.vd ? "v" : "s", fx ? (c.en && c.en !== c.nm ? c.en : enCo(c.nm)) : c.nm, fx ? "" : c.reg, c.adr, c.tel, s.no, s.at, s.ev || "", s.l.map((x, i) => [fx ? en[i] || enItem(x) : x[0], x[1], x[2], x[3], x[4], x[7] ? 1 : 0]), s.x, s.s, s.m, s.sv || "", s.a == null ? "" : s.a, s.c == null ? "" : s.c, s.ofno || "", s.ofat || ""].concat(fx ? [s.cu, s.tz].concat(s.oftz == null ? [] : [s.oftz]) : []); };
  P.rcUrl = async (s) => new URL("rc.html", location.href.split(/[?#]/)[0]).href + "#" + (await V.pack(P.rc(s)));
})();
