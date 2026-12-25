/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25;
  if (!V || V.KP || !V.on("keep")) return;
  const U = (V.KP = { d: {}, ids: ["mtext", "memoT", "memoB", "legq"], k: "", p: "", n: 0 }), typed = new WeakSet(), safe = V.safe;
  const pr = () => V.pid() + "|" + String((V.ten() || {}).item || "").slice(0, 60), at = () => safe(() => W.RDX.curKey(), "") + "|" + pr(), who = () => safe(() => V.who(), "") + "|" + pr() + "|"; // 見本は番号が同じなので、商品の名前も見る
  // 画面の中のボタン（保存・送信・新しいメモなど）を押した直後の描き直しでは、戻さない
  const hit = (e) => { if (U.mute) return; const t = e.target; U.hit = { t: Date.now(), in: !!(t && t.closest && t.closest("#well,#dw,.v33sheet,dialog")) }; };
  D.addEventListener("click", hit, true); D.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey || (e.target && e.target.tagName === "INPUT"))) hit(e); }, true);
  D.addEventListener("input", (e) => { const t = e.target; if (t && U.ids.indexOf(t.id) >= 0) typed.add(t); }, true);
  // 議事録は、開いているメモごとに分ける
  const sub = (id) => (/^memo/.test(id) ? "#" + safe(() => MEMO_EDIT || "", "") : ""); // eslint-disable-line no-undef
  // やりとりの文は、書いた時の公開範囲（共有・社内のみ・自分だけ）と一緒に覚えて、一緒に戻す。範囲を戻せない時は、文も戻さない（社内の話が「共有」で送られないように）
  const sc = () => safe(() => msgNewScope, ""), flt = () => safe(() => msgScope, "all"); // eslint-disable-line no-undef
  const scTo = (v) => { if (!v) return true; const b = Array.from(D.querySelectorAll("#well [data-mscope]")).find((x) => x.dataset.mscope === v); if (!b) return false; if (sc() !== v || (flt() !== "all" && flt() !== v)) { U.mute = 1; try { b.click(); } finally { U.mute = 0; } } return sc() === v; };
  // 画面を離れる時：打った文だけを覚える（b＝打つ前の中身）。空にした・手を付けていない欄の分は忘れる
  U.leave = (p) => U.ids.forEach((id) => { const e = D.getElementById(id), k = p + id + sub(id); if (!e || e.closest("#v110mob")) return; if (typed.has(e) && e.value.trim() && e.value !== e.defaultValue) U.d[k] = { v: e.value, b: e.defaultValue, s: id === "mtext" ? sc() : "" }; else delete U.d[k]; });
  // 戻った時：欄が空か、打つ前の中身のままの時だけ入れる
  U.back = () => { let left = 0; U.ids.forEach((id) => { const s = U.d[who() + id + sub(id)], e = D.getElementById(id); if (!s || U.done[id]) return; if (!e) { left++; return; } U.done[id] = 1; if (e.value && !(e.value === e.defaultValue && e.value === s.b)) return; if (!scTo(s.s)) return; e.value = s.v; U.n++; e.dispatchEvent(new Event("input", { bubbles: true })); }); return left; };
  const again = (k) => { if (Object.keys(U.d).length && U.back()) [250, 900, 2000].forEach((ms) => setTimeout(() => { if (at() === k) safe(() => U.back()); }, ms)); };
  // 移る処理の中で2回描き直すことがあるので、終わってからもう一度だけ見る
  V.wrap("go", (f0) => function () { U.nav = 1; let r; try { r = f0.apply(this, arguments); } finally { U.nav = 0; } safe(() => { U.done = {}; again(at()); }); return r; });
  V.wrap("render", (f0) => function () {
    let mv = false; const k = at();
    try { if (k !== U.k || U.nav || !(U.hit && U.hit.in && Date.now() - U.hit.t < 1500)) { mv = true; U.nav = 0; if (U.p) U.leave(U.p); U.k = k; U.p = who(); U.done = {}; } } catch (e) { V.err("keep", e); }
    const r = f0.apply(this, arguments);
    if (mv) safe(() => again(k));
    return r;
  });
  // 返信の窓（STANDAGE とのやりとり #thText・バイヤーへの返信 #dmR）：閉じて開き直しても、相手ごとに続きから書ける。送った分は残さない
  const wk = (id, x) => who() + (id === "thText" ? "th|" + (x !== undefined ? x : safe(() => V215T.open, "")) : "dm|" + (x !== undefined ? x : ((D.getElementById("pn") || {}).dataset || {}).dmid || "")); // eslint-disable-line no-undef
  D.addEventListener("input", (e) => { const t = e.target; if (!t || !/^(?:thText|dmR)$/.test(t.id || "") || t.closest("#v110mob")) return; const k = wk(t.id); if (/\|$/.test(k)) return; if (t.value.trim()) U.d[k] = { v: t.value }; else delete U.d[k]; });
  [["thOpen", "thText"], ["openDMThread", "dmR"]].forEach(([f, id]) => V.wrap(f, (f0) => function (x) { const r = f0.apply(this, arguments); safe(() => { const t = D.getElementById(id), d = U.d[wk(id, x)]; if (t && d && !t.value && !t.closest("#v110mob")) { t.value = d.v; U.n++; t.dispatchEvent(new Event("input", { bubbles: true })); } }); return r; }));
  V.wrap("thReply", (f0) => function (x) { safe(() => { delete U.d[wk("thText", x)]; }); return f0.apply(this, arguments); });
  // 相手への送信は、AI商社マンの自動の追客でも呼ばれる → 消すのは、その相手の返信の窓から送った時か、書きかけと同じ文を送った時だけ
  // メールソフトで送って［送りました］を押した時（mailto）も、送った分
  const sent = (x, body, soft) => safe(() => { const k = wk("dmR", x), pn = D.getElementById("pn"); if (U.d[k] && (soft || (D.getElementById("dmR") && pn && pn.dataset.dmid === String(x) && !D.getElementById("dmR").value) || U.d[k].v.trim() === String(body || "").trim())) delete U.d[k]; });
  V.wrap("dmSend", (f0) => function (x, c, b, sj, body) { sent(x, body); return f0.apply(this, arguments); });
  V.wrap("bmSend", (f0) => function (x, c, b, sj, body, l, to, o) { sent(x, body, !!(o && o.mailto)); return f0.apply(this, arguments); });
  // スマホの画面：返信の書きかけは相手ごとに残す（前の版で残るのは、最後に書いた1つだけ）。送った分は残さない。鍵は前の版の書きかけ（draft.what）と同じ形
  const st = () => safe(() => W.V110MOB.st, null), box = () => { const r = D.getElementById("v110mob"); return r && r.querySelector('[data-v110="text"]'); };
  const mk = () => { const s = st(), d = s && s.det, a = !s ? "" : !d ? (s.tab === "ai" ? "ai" : "") : d.kind === "th" ? "th:" + d.k : d.kind === "dm" ? "dm:" + d.id : d.kind === "new" ? "new" : ""; return a && who() + "sp|" + a; };
  D.addEventListener("input", (e) => { const k = e.target && e.target === box() && mk(); if (!k) return; if (e.target.value.trim()) U.d[k] = { v: e.target.value }; else delete U.d[k]; });
  D.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('#v110mob [data-v110="send"]')) delete U.d[mk()]; }, true);
  (V.mobs = V.mobs || []).push(() => { const t = box(), d = t && !t.value && U.d[mk()]; if (d) { t.value = d.v; U.n++; t.dispatchEvent(new Event("input", { bubbles: true })); } });
  V.wrap("memoSave", (f0) => function () { const s0 = sub("memoB"), r = f0.apply(this, arguments); if (r) safe(() => ["memoT", "memoB"].forEach((id) => { delete U.d[who() + id + s0]; delete U.d[who() + id + sub(id)]; })); return r; });
  /* ───── AI の答えが、登録データの答えを出し終える前に届いた時 ─────
     同じ吹き出しでの入れ替え（v116 の lateFind）は、出し終わった質問だけを探す。重い端末では先に AI の答えが届くことがあり、別の吹き出しになって、
     会話の履歴に残らず、同じ質問をもう一度送っても「AI の答えがまだ届きます」と断られ続けた → 出し終わるのを待ってから渡す。
     もう1つ：前の版は「中国の関税は？」の答えを、後から聞いた「関税は？」の吹き出しに入れることがあった（文の一部だけで探すため）→ 質問がぴったり同じ物に渡す */
  const same = (x, q) => { const k = String(q || "").slice(0, 40); for (let i = k ? x.indexOf(k) : -1; i >= 0; i = x.indexOf(k, i + 1)) if (/[「『“"«]/.test(x[i - 1] || "") && /[」』”"»]/.test(x[i + k.length] || "")) return true; return false; };
  if (V.on("keep")) V.wrap("v92aiLatePut", (f0) => function (html) {
    const me = this, a = arguments, L = V.safe(() => W.V116AIW.L, null); let P = null, x = "";
    try { const t = D.createElement("template"); t.innerHTML = String(html || ""); const h = t.content.querySelector(".v92ai-late"); x = h ? h.textContent : ""; if (x && Array.isArray(L)) { const C = L.slice().reverse().filter((y) => y.st === "wait" && y.how && y.how !== "ai"); P = C.find((y) => same(x, y.q)) || (L.some((y) => same(x, y.q)) ? null : C.find((y) => x.indexOf(String(y.q).slice(0, 40)) >= 0)) || null; } } catch (e) { V.err("late", e); }
    // 渡す間だけ、文の一部が同じ別の質問を、探す対象から外す
    const put = () => { const rd = (y) => (y.st === "late" || y.st === "done") && y.how && y.how !== "ai", O = x && Array.isArray(L) && L.some((y) => rd(y) && same(x, y.q)) ? L.filter((y) => rd(y) && !same(x, y.q) && x.indexOf(String(y.q).slice(0, 40)) >= 0).map((y) => [y, y.st]) : []; O.forEach((o) => { o[0].st = "hold"; }); try { return f0.apply(me, a); } finally { O.forEach((o) => { if (o[0].st === "hold") o[0].st = o[1]; }); if (O.length) V.safe(() => W.V116AIW.changed()); } };
    if (!P) return put(); let n = 0; const go = () => { if (P.st === "wait" && ++n < 150) setTimeout(go, 200); else V.safe(put); }; setTimeout(go, 200);
  });
})();
