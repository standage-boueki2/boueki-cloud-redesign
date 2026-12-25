/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25, RD = W.RDX;
  if (!V || !V.__c || V.AK || !V.on("ask") || !RD || !V.fn("v30List")) return;
  const { M, esc: E } = V, DAY = 864e5, U = (V.AK = { max: 3 });
  const nm = V.memo((s) => String(s == null ? "" : s).normalize("NFKC").replace(/\s+/g, "").replace(/(?:さん|様|さま|殿|氏)$/, "").toLowerCase());
  const me = () => nm(V.who());
  const staff = () => V.safe(() => !!W.isStaff(), false) || V.safe(() => (V.ses() || {}).role === "stg", false);
  /* ── 宛名を読む：会社・STANDAGE・部署・敬称を外して、人の名前だけを取り出す ── */
  const LEGAL = /株式会社|有限会社|合同会社|合名会社|合資会社|\((?:株|有|同)\)|\bco\.?\s*,?\s*ltd\b\.?|\b(?:inc|corp|corporation|llc|ltd)\b\.?/gi, HON = /(?:さん|様|さま|殿|氏|御中|宛)$/, POST = /(?:代表取締役|取締役|執行役員|副社長|社長|会長|専務|常務|部長|課長|室長|係長|次長|店長|工場長|主任|主査|マネージャー|リーダー)$/, DEP = /^.{2,}(?:部|課|室|係|チーム|グループ|センター|工場|支店|本社|事業所)$/;
  const GEN = /^(?:貴社|御社|弊社|当社|自社|お客様|お客さま|ご?担当者?|責任者|皆様|みなさま|社内|cs|fs|カスタマーサクセス|サポート|事務局|事務所|窓口)$/i;
  const bare = V.memo((s) => String(s == null ? "" : s).normalize("NFKC").replace(LEGAL, " ").replace(/\s+/g, " ").trim());
  U.cos = (c) => Array.from(new Set(V.tens().map(V.co).concat([V.co(V.ten()), String(c || "")]).map(bare).filter((x) => x.length > 1))).sort((x, y) => y.length - x.length);
  // → {stg: STANDAGE あて, w: 人の名前の語, d: 部署も入れた語}
  U.to = (s, C) => {
    let x = " " + bare(s) + " ", stg = false; x = x.replace(/standage|スタンデージ/gi, () => { stg = true; return " "; });
    C.forEach((c) => { const i = x.toLowerCase().indexOf(c.toLowerCase()); if (i >= 0) x = x.slice(0, i) + " " + x.slice(i + c.length); });
    const d = x.replace(/(部|課|室|係|チーム|グループ|センター|工場|支店|本社|事業所)(?=[^\s部課室係長])/g, "$1 ").split(/[\s　・,、/()]+/).filter((z) => !GEN.test(z)).map((z) => z.replace(HON, "").replace(POST, "").replace(/(?:ご)?担当者?$/, "")).filter((z) => z && !GEN.test(z)), w = d.filter((z) => !DEP.test(z));
    return { stg, w: w.length ? w : d.filter((z) => z.length < 4), d };
  };
  // 同じ人か：姓だけの宛名は、姓が同じ人に当てる。「林」と「小林」、「Li」と「Alice」は別の人
  const J = (w) => w.join("").toLowerCase(), LAT = (w) => /^[\x21-\x7e]+$/.test(J(w));
  const one = (a, b) => {
    if (!a.length || !b.length) return false; const x = J(a), y = J(b); if (x === y) return true;
    if (LAT(a) || LAT(b)) { if (!LAT(a) || !LAT(b)) return false; const l = (z) => z.map((q) => q.toLowerCase()), p = l(a), q = l(b), s = p.length <= q.length ? p : q, g = s === p ? q : p; return s.every((z) => g.indexOf(z) >= 0); }
    // 前に部署や役割の語が付いている時は、姓から後ろを比べる
    const in2 = (g, s) => { const k = g.indexOf(s[0]); return k > 0 && (k + 1 === g.length || g[k + 1] === s[1]); }; if (a.length > 1 && b.length > 1) return in2(a, b) || in2(b, a);
    if (a.length > 1 || b.length > 1) { const g = a.length > 1 ? a : b, s = g === a ? b[0] : a[0]; return g[0] === s || (s.length > g[0].length && J(g).indexOf(s) === 0); }
    const s = x.length < y.length ? x : y, g = s === x ? y : x; return g.indexOf(s) === 0 && (s.length > 1 || g.length > 2);
  };
  U.same = (a, b) => one(a.w, b.w) || one(a.d, b.w) || one(a.w, b.d);
  // だれの番か：1＝自分あて・2＝自分の側の全員（会社あて・宛名なし。社員は STANDAGE あて）・3＝知らない名前・0＝ほかの人。宛名が何人かいる時は、1人ずつ見る
  // 名簿と会社名を読むのは、1回の処理で1度だけ。名簿と会社名が同じ間は、見分けた結果も使い回す（担当者・タスクが多い会社でも重くしない）
  const MEM = V.once(() => V.safe(() => W.b30Members(), []) || []), SET = new Map();
  const desk = V.once((k) => {
    const [who, co, s] = k.split("\u0001"), C = U.cos(co), L = MEM(), g = [k].concat(C, "\u0002", L).join("\u0001"), I = nm(who); let d = SET.get(g);
    if (!d) { if (SET.size > 40) SET.clear(); d = { C, st: s === "1", m: U.to(who, C), O: L.filter((x) => nm(x) !== I).map((x) => U.to(x, C)).filter((x) => x.w.length), r: new Map() }; SET.set(g, d); }
    return d;
  });
  U.whose = (to, co) => {
    const { C, st, m, O, r } = desk([V.who(), String(co || ""), staff() ? 1 : 0].join("\u0001")), q = String(to == null ? "" : to); if (r.has(q)) return r.get(q);
    const who1 = (s) => {
      const a = U.to(s, C); if (a.stg && !st) return -1; if (!a.w.length) return a.stg === st ? 2 : -1;
      if (J(a.w) === J(m.w)) return 1; if (O.some((x) => J(x.w) === J(a.w))) return 0; if (U.same(a, m)) return 1; return a.stg || O.some((x) => U.same(a, x)) ? 0 : 3;
    };
    const R = String(to == null ? "" : to).replace(/(さん|様|さま|氏)(?:と|や|および|及び)/g, "$1、").split(/[、,・\/&＋+\n]+/).filter((s) => s.trim()).map(who1); if (!R.length) R.push(who1(""));
    const z = [1, 0, 3, 2].find((k) => R.indexOf(k) >= 0) || 0; if (r.size > 2000) r.clear(); r.set(q, z); return z;
  };
  // 自分が出す番のお願いか：自分あて／自分の側あてか知らない名前で、自分が頼んだ物ではない
  U.mine = (r) => { if (!r || r.done || !V.shipper()) return false; const k = U.whose(r.to, r.co); return k === 1 || (k === 2 && staff()) || (k >= 2 && !staff() && nm(r._cby) !== me()); };
  const day0 = (ms) => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
  const dueMs = (r) => { const s = String(r.due == null ? "" : r.due), q = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); return q ? new Date(+q[1], +q[2] - 1, +q[3]).getTime() : +s > 0 ? +s : 0; };
  U.left = (r) => { const d = dueMs(r); return d ? Math.round((day0(d) - day0(V.now())) / DAY) : null; };
  U.rest = (r) => (Array.isArray(r.items) ? r.items : []).filter((x) => x && !(x.doc && V.safe(() => W.v30One("docs", x.doc), null))).map((x) => String(x.type || "")).filter(Boolean);
  U.list = () => (V.safe(() => W.v30List("dr", (r) => !r.done), []) || []).filter(U.mine).sort((a, b) => (dueMs(a) || 9e15) - (dueMs(b) || 9e15));
  const F = (s, c) => s.replace(/\{(\w)\}/g, (m, k) => (c[k] == null ? m : c[k]));
  const when = (n) => (n == null ? "" : n < 0 ? F(M("期限から{n}日過ぎています", "{n} days overdue", "已逾期{n}天", "Vencido hace {n} días"), { n: -n }) : n === 0 ? M("期限は今日です", "Due today", "今天截止", "Vence hoy") : F(M("あと{n}日", "{n} days left", "还有{n}天", "Quedan {n} días"), { n }));
  const sub = (r) => { const L = U.rest(r), by = String(r._cby || ""); return [by ? F(M("{b}さんから", "from {b}", "来自 {b}", "de {b}"), { b: by }) : "", L.length ? L.slice(0, 3).join(M("・", ", ", "、", ", ")) + (L.length > 3 ? F(M(" ほか{n}点", " +{n} more", " 等{n}件", " y {n} más"), { n: L.length - 3 }) : "") : ""].filter(Boolean).join(M("　", " · ", "　", " · ")); };
  const ttl = (r) => String(r.title || M("書類の提出のお願い", "Documents requested", "请提交资料", "Documentos solicitados"));
  // お願いの場所を開いて、その1件を見せる。上の部品が後から入って位置がずれるので、落ち着くまで合わせ直す（人が動かしたら、そこで止める）
  U.open = (id) => {
    V.safe(() => W.closeDW()); RD.goKey("docs"); let n = 0, ok = 0, own = 0; const q = `#well [data-d30req="${W.CSS && CSS.escape ? CSS.escape(id) : id}"]`, EV = ["wheel", "touchstart", "pointerdown", "keydown"], stop = () => { own = 1; };
    EV.forEach((k) => D.addEventListener(k, stop, { capture: true, passive: true, once: true }));
    const t = setInterval(() => {
      const e = D.querySelector(q), c = e && (e.closest(".c") || e.parentElement), off = c ? c.getBoundingClientRect().top - 84 : 0; if (c && !own) { if (Math.abs(off) < 6 || (off > 0 && innerHeight + scrollY >= D.documentElement.scrollHeight - 4)) ok++; else { ok = 0; W.scrollBy({ top: off, behavior: "instant" }); } }
      if (own || ok > 4 || ++n > 30) { clearInterval(t); EV.forEach((k) => D.removeEventListener(k, stop, true)); }
    }, 150);
  };

  /* ───── 受信箱：自分の番・相手の番 ───── */
  const KEY = (r) => "dr:" + r.id;
  V.wrap("v38WaitItems", (f0) => function () { const L = f0.apply(this, arguments); try { const S = new Set(U.list().map(KEY)); return S.size && Array.isArray(L) ? L.filter((x) => !S.has(String((x && x.key) || ""))) : L; } catch (e) { V.err("askW", e); return L; } });
  // 自分の番に出す行（済み・あとで にした物は出さない）
  const items = () => { const ix = V.safe(() => W.v33IxState(), {}) || {}, now = Date.now(); return U.list().filter((r) => { const s = ix[KEY(r)]; return !(s && (s.st === "done" || (s.st === "later" && now < (s.until || 0)))); }).map((r) => ({ r, key: KEY(r), k: "due", t: M("提出のお願い", "Please submit", "请提交", "Por favor, envíe") + M("：", ": ", "：", ": ") + ttl(r), sub: sub(r), due: dueMs(r), at: 0, go: () => U.open(r.id) })); };
  V.wrap("v38MineItems", (f0) => function () {
    const L = f0.apply(this, arguments); try { if (!Array.isArray(L)) return L; const Q = items(), hd = Q.filter((x) => { const n = U.left(x.r); return n != null && n <= 3; }); return hd.concat(L, Q.filter((x) => hd.indexOf(x) < 0)); } catch (e) { V.err("askM", e); return L; }
  });
  // 受信箱の数のもと：ベルの行が「返信」としてもう1回入るので外し、お願いそのものを1行だけ入れる（お客様の画面では、元からの「書類の提出依頼」の行も外す。ほかの人あての物は「相手の番」に出る）。見積の期限の知らせは「返信」でなく「期限」に数える
  V.wrap("v33InboxItems", (f0) => function () {
    const L = f0.apply(this, arguments);
    try {
      if (!Array.isArray(L)) return L; const Q = items(), S = new Set(U.list().map(KEY)), at = (x) => { const m = /^nt:vc25due:.+:(\d{4}-\d{1,2}-\d{1,2}):\w$/.exec(x.key); return m ? dueMs({ due: m[1] }) : 0; }; let c = 0;
      const me = V.shipper(), R = L.filter((x) => { const k = String((x && x.key) || ""), ok = k.indexOf("nt:vc25ask:") !== 0 && !(me ? k.indexOf("dr:") === 0 : S.has(k)); if (!ok) c = 1; return ok; }).map((x) => { if (String((x && x.key) || "").indexOf("nt:vc25due:") !== 0) return x; c = 1; return Object.assign({}, x, { k: "due", due: at(x) }); });
      return c || Q.length ? V.byDue(R.concat(Q)) : L;
    } catch (e) { V.err("askI", e); return L; }
  });

  /* ───── ベル（数の合わせ方は「見積の有効期限の知らせ」と同じ所で行う） ───── */
  V.bell = V.bell || [];
  V.bell.unshift(() => (V.safe(() => W.notifDB().prefs.msg, true) === false ? [] : U.list().slice(0, U.max).map((r) => {
    const n = U.left(r); return { cat: "msg", icon: n != null && n < 0 ? "⚠" : "📮", key: "vc25ask:" + r.id + ":" + (n == null ? "-" : n < 0 ? "x" : n === 0 ? "0" : n <= 3 ? "3" : "n"), act: { pg: "docs" }, t: M("提出のお願い", "Please submit", "请提交", "Por favor, envíe") + M("：", ": ", "：", ": ") + ttl(r), d: [when(n), sub(r)].filter(Boolean).join(M("　", " · ", "　", " · ")) };
  })));

  // 押した時は、そのお願いまで開く（パソコンの画面のベル・スマホの画面のベルとも）
  V.wrap("notifAct", (f0) => function (i) { let id = ""; try { const n = W.notifCalc()[i], m = n && /^vc25ask:(.+):[^:]*$/.exec(n.key || ""); if (m) id = m[1]; } catch (e) { V.err("askN", e); } const r = f0.apply(this, arguments); if (id) U.open(id); return r; });

  /* ───── ほかの人が自分を担当にしたタスク：「新しい動き」に出す（これまでは、割り当てられても本人に知らせが無かった） ───── */
  V.wrap("k30Patch", (f0) => function (R, p) { try { const a = p && p.who ? nm(p.who) : ""; if (a && R && R.view && a !== nm(R.view.who) && a !== me()) p = Object.assign({}, p, { asgAt: Date.now(), asgBy: V.who() }); } catch (e) { V.err("askT", e); } return f0.call(this, R, p); });
  V.wrap("s30Fresh", (f0) => function () {
    const L = f0.apply(this, arguments);
    try {
      const m = me(); if (!Array.isArray(L) || !m) return L; const since = V.safe(() => W.s30Seen(), 0) || Date.now() - 3 * DAY, add = [], cust = !staff();
      (V.safe(() => W.v30Tens(), []) || []).forEach((t) => {
        const ov = (t && t.tkOv) || {}; ((t && t.xtasks) || []).concat(Object.keys(ov).filter((k) => ov[k] && ov[k].asgAt).map((k) => Object.assign({}, ov[k], { n: k.slice(2), __d: 1 }))).forEach((x) => {
          const at = x ? +(x.asgAt || (x.by ? x.at : 0)) : 0, by = x ? String(x.asgBy || x.by || "") : "", to = x ? String(x.who || "") : ""; if (!at || at <= since || x.priv || x.del || /^(?:完了|中止)$/.test(x.st || "") || !by || nm(by) === m || !to) return; const k = U.whose(to, V.co(t)); if (!(k === 1 || (k === 2 && cust))) return;
          add.push({ at, who: by, t: F(M("タスク「{t}」の担当が、あなたになりました", "You are now in charge of “{t}”", "任务「{t}」现由您负责", "Ahora usted se encarga de «{t}»"), { t: String(x.n || "").slice(0, 40) }) + (x.e ? F(M("（期限 {d}）", " (due {d})", "（期限 {d}）", " (vence {d})"), { d: x.e }) : ""), go: () => { RD.goKey("task"); setTimeout(() => V.safe(() => W.k30Open(W.k30Key(x), W.v30TenSig(t))), 400); } });
        });
      });
      return add.length ? L.concat(add).sort((a, c) => c.at - a.at) : L;
    } catch (e) { V.err("askF", e); return L; }
  });

  /* ───── スマホの画面：「タスク」のいちばん上に1件 ───── */
  V.mobs = V.mobs || [];
  V.mobs.push((m, s) => {
    const o = m.querySelector(":scope>.vc25-mask"), L = s.task ? U.list() : []; if (!L.length) { if (o) o.remove(); return; }
    const r = L[0], n = U.left(r), h = `<p class="vc25-akh">${V.tag(M("提出のお願い", "Please submit", "请提交", "Por favor, envíe"), n != null && n <= 0 ? "rd" : "or")}${n == null ? "" : `<b>${E(when(n))}</b>`}</p><p class="vc25-akt">${E(ttl(r))}</p><p class="vc25-aks">${E(sub(r))}</p>${V.btn("ask-mob", M("提出する", "Submit", "提交", "Enviar"), { a: r.id, c: "v110p-btn" })}`;
    if (o && o.__h === h) return; const x = o || D.createElement("section"); x.className = "vc25-mask"; x.setAttribute("data-noi18n", "1"); x.setAttribute("data-noterm", "1"); x.setAttribute("data-w16no", "1"); x.__h = h; x.innerHTML = h; if (!o) { const t = m.querySelector(":scope>.v110p-h"); if (t) t.after(x); else m.prepend(x); }
  });
  V.act["ask-mob"] = (id) => { V.safe(() => W.V110MOB.toPC(false)); U.open(id); };

  /* ───── 案件のいちばん上：いちばん急ぐ1件 ───── */
  function paint(w) {
    if (!w) return; const o = D.getElementById("vc25ask"), L = U.list(); if (!L.length) { if (o) o.remove(); return; }
    const r = L[0], n = U.left(r), s = o || D.createElement("section"); s.id = "vc25ask"; s.className = "rd-x rd-card vc25"; s.setAttribute("data-noi18n", "1"); s.setAttribute("data-noterm", "1"); s.setAttribute("data-w16no", "1"); s.setAttribute("data-zskeep", "1");
    s.innerHTML = `<div class="vc25-ak k-termhint"><div><p class="vc25-akh">${V.tag(M("提出のお願い", "Please submit", "请提交", "Por favor, envíe"), n != null && n <= 0 ? "rd" : "or")}${n == null ? "" : `<b>${E(when(n))}</b>`}</p><h3>${E(ttl(r))}</h3><p class="vc25-aks">${E(sub(r))}</p></div><div class="vc25-bs">${V.btn("ask-open", M("提出する", "Submit", "提交", "Enviar"), { a: r.id })}${L.length > 1 ? V.btn("ask-all", F(M("ほか{n}件", "{n} more", "其他{n}件", "{n} más"), { n: L.length - 1 }), { q: 1 }) : ""}</div></div>`;
    // 置き場：刷新版は「次にやること」（#dznext）が #well の直前に入るので、それより前（.stage の先頭）。トライアル版は #well の先頭（並び順は CSS の order で先頭にする）
    const g = D.documentElement.classList.contains("dz") && w.parentElement ? w.parentElement : w; if (g.firstElementChild !== s) g.prepend(s);
  }
  U.paint = paint;
  V.act["ask-open"] = (id) => U.open(id);
  V.act["ask-all"] = () => { V.safe(() => { V33IXV.f = ""; V38.col = "me"; }); RD.goKey("inbox"); }; // eslint-disable-line no-undef
  const isHome = () => (RD.curKey ? RD.curKey() : V.cur()) === "dash:home";
  try { const a0 = RD.after; if (typeof a0 === "function") { const f = function () { const r = a0.apply(this, arguments); try { if (isHome()) paint(D.getElementById("well")); else { const o = D.getElementById("vc25ask"); if (o) o.remove(); } } catch (e) { V.err("askP", e); } return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__vc25a = 1; RD.after = f; } } catch (e) { V.err("askAfter", e); }
})();
