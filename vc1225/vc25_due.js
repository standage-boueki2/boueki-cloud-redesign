/* 22.37 */
(function () {
  "use strict";
  const W = window, V = W.VC25;
  if (!V || V.DU || !V.fn("notifCalc")) return;
  const { M } = V, U = (V.DU = { near: 7, past: 30, max: 3 });
  // 今日から何日か（日付だけで数える）
  U.left = (u) => { const m = String(u || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (!m) return null; const n = new Date(V.now()); return Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
  // 相手ごとの段階（会社の全部の商品から集めるので重い → 1回の処理で1度だけ）
  const STG = V.once(() => { const S = {}; (V.safe(() => W.b30Collect(), []) || []).forEach((b) => { if (b && b.key) S[String(b.key).replace(/^(my|db):/, "")] = b.st || ""; }); return S; });
  U.list = () => {
    const t = V.ten(), Q = (t && t.v101q) || {}, K = Object.keys(Q); if (!K.length || !V.on("due") || !V.shipper()) return [];
    let S = null; const L = [];
    K.forEach((pid) => { const q = Q[pid], d = q && U.left(q.valid); if (d == null || d > U.near || d < -U.past) return; S = S || STG(); if (!/^(見積提示|契約交渉)$/.test(S[pid] || "")) return; L.push({ pid, name: q.name || pid, until: q.valid, left: d }); });
    return L.sort((a, b) => a.left - b.left);
  };
  const row = (x) => {
    const n = x.left, c = { b: x.name, n: Math.abs(n), u: x.until }, F = (s) => s.replace(/\{(\w)\}/g, (m, k) => (c[k] == null ? m : c[k])), th = V.safe(() => W.dmThreads()[x.pid], null);
    return {
      cat: "msg", icon: n < 0 ? "⚠" : "📄", key: "vc25due:" + x.pid + ":" + x.until + ":" + (n < 0 ? "x" : n === 0 ? "0" : "n"), act: th ? { dm: x.pid } : { pg: "deal" },
      t: F(n < 0 ? M("見積の有効期限が切れています：{b}", "Quote expired: {b}", "报价已过期：{b}", "Cotización vencida: {b}") : n === 0 ? M("見積の有効期限は今日までです：{b}", "Quote expires today: {b}", "报价今天到期：{b}", "La cotización vence hoy: {b}") : M("見積の有効期限まで あと{n}日：{b}", "Quote expires in {n} days: {b}", "报价还有{n}天到期：{b}", "La cotización vence en {n} días: {b}")),
      d: F(n < 0 ? M("{u} に切れたので、条件を見直して送り直しましょう", "Expired on {u} — review the terms and send a new one", "已于 {u} 到期，请重新确认条件后再发送", "Venció el {u}: revise las condiciones y envíe otra") : M("{u} までに、注文に進めるか期限を延ばすかを、相手に確かめましょう", "Valid until {u} — ask the buyer to order or extend it", "有效期至 {u}，请与对方确认下单或延期", "Válida hasta {u}: pregunte si harán el pedido o si la prorroga")),
    };
  };
  V.bell = V.bell || []; V.bell.push(() => (V.safe(() => W.notifDB().prefs.msg, true) === false ? [] : U.list().slice(0, U.max).map(row)));
  const rows = () => V.bell.reduce((L, f) => L.concat(V.safe(f, []) || []), []); // ほかの部品（提出のお願い）の行も、ここでまとめて出す
  V.wrap("notifCalc", (f0) => function () {
    const out = f0.apply(this, arguments);
    try { if (Array.isArray(out)) rows().reverse().forEach((n) => out.unshift(n)); } catch (e) { V.err("due", e); }
    return out;
  });
  /* スマホの画面のベル：種類が msg の知らせは、どれも「返信」の STANDAGE のタブへ飛ぶ決まり → この層の知らせは、その相手とのやりとり（無ければパソコンの画面）へ */
  V.safe(() => { const G = W.V110MOB_LOGIC, t0 = G && G.tabOf; if (typeof t0 !== "function") return; G.tabOf = function (n) { const k = String((n && n.key) || ""); if (/^vc25due:/.test(k) && n.act && n.act.dm) return { tab: "reply", sub: "buyer", id: n.act.dm }; return /^vc25/.test(k) ? { tab: "" } : t0.apply(this, arguments); }; });
  /* ベルの数：前の層（v110 の counts）は、自分より前に作られた知らせだけを数える → 期限の知らせがある時だけ、数・行の番目・見出しに足す */
  const IS = /^vc25(?:due|ask):/, TK = /^(task(?:od|sn):)/, id = (n) => { const k = String(n.key || ""), m = TK.exec(k); return m ? m[1] : k + "|" + String(n.t || ""); };
  const fix = (C) => {
    if (!C || C.role === "fwd" || !C.bell || !Array.isArray(C.bell.list) || !rows().length) return C;
    const A = W.notifCalc(), seen = V.safe(() => W.notifDB().seen, null) || {}, want = C.bell.list.map(id), idx = [], add = []; let m = 0;
    A.forEach((n, i) => { if (!n) return; if (IS.test(n.key || "")) { m++; if (!seen[n.key]) { idx.push(i); add.push(n); } return; } const j = want.indexOf(id(n)); if (j >= 0) { want.splice(j, 1); idx.push(i); } });
    if (!m) return C; const b = C.bell, u = b.unread + add.length, a = b.all + m;
    C.bell = Object.assign({}, b, { unread: u, items: (b.items || 0) + add.length, all: a, idx, keys: add.map((n) => n.key).concat(b.keys || []), list: add.map((n) => ({ key: n.key, kind: "info", icon: n.icon, t: n.t, d: n.d })).concat(b.list) });
    C.label = M(`未読 ${u}／全 ${a}件`, `Unread ${u} / ${a} total`, `未读 ${u}／共 ${a} 条`, `No leídos ${u} / ${a} en total`); return C;
  };
  const cover = (o, k) => { const f0 = o && o[k]; if (typeof f0 !== "function" || f0.__vc25due) return; const f = function () { const r = f0.apply(this, arguments); try { return fix(r); } catch (e) { V.err("dueN", e); return r; } }; Object.keys(f0).forEach((x) => { f[x] = f0[x]; }); f.__vc25due = 1; o[k] = f; };
  cover(W.V110FWD, "counts"); cover(W.V110FWD, "countsFresh"); cover(W, "v110fNtfCounts");
  V.wrap("notifUnread", (f0) => function () {
    const L = f0.apply(this, arguments);
    try { if (Array.isArray(L) && !L.some((n) => IS.test((n && n.key) || ""))) { const seen = V.safe(() => W.notifDB().seen, null) || {}; return rows().filter((n) => !seen[n.key]).concat(L); } } catch (e) { V.err("dueU", e); }
    return L;
  });
})();
