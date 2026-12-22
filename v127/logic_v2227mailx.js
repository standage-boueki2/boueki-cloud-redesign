/* 22.27 mail（12/22 大森さん⑥：海外バイヤーへのメール）先に出せる1枚。22.25（公開中）の上に、この1枚だけ足しても動く（v126・ほかの v127 の層は要らない）。
   最上位 window.V127MAILX（印 __v127mailx）。読み込む前に window.V127MAILX = false で入れない。V127MAILX.sw = false で前と同じ。前の層は書き換えず、上から包む。
   決まり：「送れた」と出すのは、同期サーバーが ok を返した時だけ。分からない時は「送れたか分かりません」と出し、黙って送り直さない。
   opt（既定 true・1つずつ切れる）
     enter （qa-05）バイヤーへの返信欄（#dmR）の Enter は改行。送るのは［送信］（または Ctrl＋Enter）だけ
     fresh （qa-02）ログインの直後など、メール中継の状態をまだ読んでいない時は、読んでから送る（前は、読まずに「記録のみ」にして相手に送っていなかった）
     wait  （qa-06）サーバーの答えを待ってから、送信済み・交渉ステータス・タスク・知らせを出す。送れなければ、足した物を元に戻す
     again （qa-07）送っていない理由と［もう一度送る］［直す］を、やりとりと送る窓の中に出す。送っている途中で画面を閉じた物は「送れたか分かりません」にする
   仕組み：
     bmSend（直接連絡・返信・承認して送る・開拓の全部がここを通る）を包む。中継で送る物は、先にサーバーへ渡し（控え TEN.v127mx[相手]）、ok の後に前の bmSend を
     1回だけ通して記録する（その間の mail_send には、もらった答えをそのまま返す＝2度は送らない）。だから、ステータス・タスク・見積の記録などは ok の後にだけ動く。
     v71obSend（開拓）は結果を待ち、送れなければ、送信済みの印・フォローのタスク・確認キューの印・足したバイヤーを戻す */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V127MAILX === false || W.__v127mailx) return;
  W.__v127mailx = 1;
  const V = (W.V127MAILX = Object.assign({ v: "22.27 mailx" }, W.V127MAILX && typeof W.V127MAILX === "object" ? W.V127MAILX : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ enter: true, fresh: true, wait: true, again: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (k, e) => { try { const s = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false));
  const fn = (n) => typeof W[n] === "function";
  const $ = (id) => DOC.getElementById(id);
  const lang = () => { try { const l = String((DOC.getElementById("lang") || {}).value || DOC.documentElement.lang || "ja"); return /^en/.test(l) ? 1 : /^zh/.test(l) ? 2 : /^es/.test(l) ? 3 : 0; } catch (e) { return 0; } };
  const M = (V.M = (...a) => a[lang()] || a[0]);
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  /* eslint-disable no-undef */
  const bm = () => { try { return typeof BM !== "undefined" ? BM : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const tens = () => { try { const L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.filter(Boolean) : []; const t = ten(); if (t && !L.includes(t)) L.push(t); return L; } catch (e) { return []; } };
  // 送っている間に別の商品へ移っても、送った商品の方に記録する（同期の間だけ TEN を差し替える）
  const withTen = (T, f) => { let old; try { old = TEN; } catch (e) { return f(); } if (!T || T === old) return f(); try { TEN = T; return f(); } finally { TEN = old; } };
  const dd = () => { try { return typeof D !== "undefined" && D ? D : {}; } catch (e) { return {}; } };
  const kid = () => { try { return typeof SYNC !== "undefined" && SYNC ? SYNC.kid || "" : ""; } catch (e) { return ""; } };
  // 同期を使うはずのアカウントか（使わない体験の画面なら false＝今までどおり記録だけ）
  const wantSync = () => { try { return typeof SES !== "undefined" && !!SES && SES.t === "trial" && typeof SYNC !== "undefined" && !!SYNC && !!SYNC.url; } catch (e) { return false; } };
  /* eslint-enable no-undef */
  const onRelay = () => { try { return fn("bmOn") && !!W.bmOn(); } catch (e) { return false; } };
  const save = () => { try { if (fn("saveTen")) W.saveTen(); } catch (e) { err("save", e); } };
  const say = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { /* 出せなくても続ける */ } };
  const mailOf = (s) => { try { return fn("bmMailOf") ? W.bmMailOf(s) : ""; } catch (e) { return ""; } };
  const ths = (T) => { const t = T || ten(); if (!t) return {}; t.dmThreads = t.dmThreads || {}; return t.dmThreads; };
  const box = (T) => { const t = T || ten(); if (!t) return {}; if (!t.v127mx || typeof t.v127mx !== "object" || Array.isArray(t.v127mx)) t.v127mx = {}; return t.v127mx; };
  const recOf = (V.recOf = (id, T) => { const t = T || ten(); return (t && t.v127mx && t.v127mx[String(id)]) || null; });
  const tkey = (T, id) => { const L = tens(); return (T && (T.uid || L.indexOf(T))) + "|" + id; };
  V.fly = {}; V.last = {}; V.keep = {};
  const STALE = 120000; // これより古い「送っています」は、途中で切れた物

  /* ───── 中継の状態 ───── */
  // on＝使える／off＝使えないと確かめた（体験用など）／?＝まだ確かめていない・読めなかった
  const relay = (V.relay = () => { const st = (bm() || {}).st; if (!st) return "?"; if (st.configured) return "on"; return st.reason ? "?" : "off"; });
  async function relayAsk() {
    const p = Promise.resolve(fn("bmStatus") ? W.bmStatus(true) : null).catch(() => null);
    await Promise.race([p, new Promise((r) => setTimeout(r, 13000))]);
    return relay();
  }

  /* ───── 言葉 ───── */
  const buyerNm = (r) => { try { const b = fn("myBuyers") ? W.myBuyers().find((x) => x && x.id === r.id) : null; return (b && b.co) || [r.cty, r.biz].filter(Boolean).join(" ") || r.to || ""; } catch (e) { return r.to || ""; } };
  const WHY = {
    offline: () => M("インターネットにつながっていません", "You are offline", "没有连接到互联网", "No hay conexión a Internet"),
    nosync: () => M("同期サーバーにつながっていません", "Not connected to the sync server", "未连接到同步服务器", "Sin conexión con el servidor"),
    status: () => M("いま送れるかを、同期サーバーに確かめられませんでした", "Could not check with the server whether sending is available", "无法向服务器确认现在能否发送", "No se pudo comprobar con el servidor si se puede enviar"),
    net: () => M("通信が途中で切れました", "The connection was cut", "通信中断", "Se cortó la conexión"),
    time: () => M("サーバーの答えが届きませんでした", "The server did not answer", "服务器没有响应", "El servidor no respondió"),
    closed: () => M("送っている途中で画面が閉じました", "The screen was closed while sending", "发送过程中画面被关闭", "La pantalla se cerró durante el envío"),
    dup: () => M("同じ文を、少し前にサーバーが受け付けています（2通は送っていません）", "The server already accepted the same message a moment ago (not sent twice)", "服务器刚才已受理相同的邮件（没有发送两次）", "El servidor ya aceptó el mismo mensaje hace un momento (no se envió dos veces)"),
  };
  const whyOf = (r) => { const w = WHY[r.k]; return w ? w() : String(r.t || M("サーバーが受け付けませんでした", "The server did not accept it", "服务器未受理", "El servidor no lo aceptó")); };
  const dot = (s) => String(s).replace(/[。.]+$/, "");
  const headOf = (V.headOf = (r) => r.st === "sending" ? "⏳ " + M("送っています…（長くて1分）", "Sending… (up to a minute)", "正在发送…（最长1分钟）", "Enviando… (hasta un minuto)")
    : r.st === "unknown" ? "⚠ " + F(M("送れたか分かりません：{w}。相手に届いているかもしれないので、自動では送り直しません", "Not sure if it was sent: {w}. It may have reached the buyer, so it will not be resent automatically", "无法确认是否已发送：{w}。对方可能已收到，因此不会自动重发", "No se sabe si se envió: {w}. Puede haber llegado, así que no se reenviará solo"), { w: dot(whyOf(r)) })
      : "❌ " + F(M("まだ送っていません：{w}", "Not sent yet: {w}", "尚未发送：{w}", "Aún no enviado: {w}"), { w: dot(whyOf(r)) }));
  const btn = (act, t, main) => `<button type="button" class="btn${main ? "" : " g"}" data-v127mx="${act}">${E(t)}</button>`;
  // どこでも同じ形の知らせ（やりとり・送る窓・開拓の文面の窓）。acts は出すボタン
  function noteHtml(r, acts) {
    const A = { again: [M("もう一度送る", "Send again", "重新发送", "Enviar de nuevo"), 1], edit: [M("直す", "Edit", "修改", "Editar")], got: [M("届いていた（送信済みにする）", "It arrived (mark as sent)", "已送达（标记为已发送）", "Llegó (marcar como enviado)")], drop: [M("取り消す", "Discard", "取消", "Descartar")] };
    return `<div class="v127mx-n ${r.st}" role="status" data-noi18n="1"><p>${E(headOf(r))}</p>${r.st === "sending" || !on("again") ? "" : `<div class="v127mx-a">${acts.filter((a) => a !== "got" || r.st === "unknown").map((a) => btn(a, A[a][0], A[a][1])).join("")}</div>`}</div>`;
  }

  /* ───── 送る（サーバーの答えまで） ───── */
  function sort(r) { // サーバーの答え → 送っていない／分からない
    const k = String((r && r.reason) || ""), t = String((r && r.msg) || "");
    if (k === "unknown" && !/台帳/.test(t)) return { st: "unknown", k: "", t: t || WHY.time() };
    if (k === "dup") return { st: "failed", k: "dup", t, was: String((r && r.was) || "") };
    return { st: "failed", k: k === "nosync" ? "nosync" : "", rk: k, t };
  }
  async function transport(rec) {
    if (navigator.onLine === false) return { st: "failed", k: "offline" };
    if (!onRelay()) return { st: "failed", k: "nosync" };
    if (relay() !== "on") {
      const s = await relayAsk();
      if (s === "off") return { st: "log" };
      if (s !== "on") return { st: "failed", k: "status" };
    }
    const b = { kid: kid(), to: rec.to, cc: rec.cc, subject: rec.subject, body: rec.body, key: rec.key, name: rec.name };
    if (rec.ob) { b.ob = 1; b.obi = rec.ob.i; }
    let r;
    try { r = await W.syncCall("mail_send", b, { timeout: 60000 }); } catch (e) {
      cnt("throw");
      const ab = !!(e && e.name === "AbortError");
      let o = { st: "unknown", k: ab ? "time" : "net", e: String((e && e.message) || e).slice(0, 120) };
      if (e && e.srv && /unknown op/i.test(String(e.message))) o = { st: "failed", k: "", t: String(e.message) };
      const c = o.st === "unknown" ? await ask(b) : null; // 新しい同期サーバーなら、送れたかを聞ける（送り直しはしない）
      return c || o;
    }
    if (r && r.ok) return { st: "sent", r };
    if (!r || typeof r !== "object") return { st: "unknown", k: "time" };
    const o = sort(r);
    if (o.k === "dup" && rec.un) return o.was === "sent" ? { st: "sent", r: { ok: true, key: rec.key, at: +r.at || rec.at, from: "" } } : { st: "unknown", k: "dup" };
    if (o.st === "unknown") { const c = await ask(b); return c || o; }
    return o;
  }
  async function ask(b) {
    try {
      let stok = ""; try { stok = (W.V62S && W.V62S.st) || ""; } catch (e) { /* 無い版 */ }
      const r = await W.syncCall("mail_chk", { kid: b.kid, stok, to: b.to, cc: b.cc, subject: b.subject, body: b.body }, { timeout: 20000 });
      if (!r || !r.ok) return null;
      if (r.st === "sent") return { st: "sent", r: { ok: true, key: b.key, at: +r.at || Date.now(), from: "" } };
      if (r.st === "none" || r.st === "fail") return { st: "failed", k: "net" };
    } catch (e) { /* 前の同期サーバーには無い窓口＝分からないまま */ }
    return null;
  }

  /* ───── 送れた後の記録（前の bmSend を1回だけ通す） ───── */
  let prevSend = null;
  function commit(rec, T, r) {
    let m = null, th = null;
    withTen(T, () => {
      try { if (rec.p72 && W.V72RP) W.V72RP.pend = Object.assign({}, rec.p72, { at: Date.now() }); } catch (e) { err("p72", e); }
      try { if (rec.p75 && W.V75TC) W.V75TC.pend = Object.assign({}, rec.p75, { at: Date.now() }); } catch (e) { err("p75", e); }
      const B = bm(); if (B) B.st = Object.assign({}, B.st || {}, { configured: true, reason: "" });
      const res = Object.assign({ key: rec.key, at: Date.now(), from: (B && B.st && B.st.from) || "" }, r || {}, { ok: true });
      if (!res.from) res.from = (B && B.st && B.st.from) || "";
      const k = String(rec.id);
      delete box(T)[k];
      V.replay = { r: res, used: 0 };
      try { th = prevSend.call(W, rec.id, rec.cty, rec.biz, rec.subj, rec.body, rec.lang, rec.to, {}); } finally { const u = V.replay; V.replay = null; if (u && !u.used) { const t2 = ths(T)[k]; const l = t2 && t2.msgs && t2.msgs[t2.msgs.length - 1]; if (l && l.w === "me") { l.st = "sent"; l.real = 1; l.subj = l.subj || rec.subject; t2.real = 1; t2.key = res.key; } } }
      th = ths(T)[k] || th;
      m = th && th.msgs ? [...th.msgs].reverse().find((x) => x && x.w === "me") : null;
      if (th && !th.key) th.key = res.key;
      if (m) m.key = res.key;
    });
    save(); cnt("sent");
    return m;
  }
  function run(rec, T) {
    const fk = tkey(T, rec.id);
    const p = (async () => {
      let o; try { o = await transport(rec); } catch (e) { err("transport", e); o = { st: "unknown", k: "net" }; }
      delete V.fly[fk];
      let m = null;
      try {
        if (o.st === "sent") { m = commit(rec, T, o.r); await new Promise((r) => setTimeout(r, 0)); }
        else if (o.st === "log") { delete box(T)[String(rec.id)]; withTen(T, () => prevSend.call(W, rec.id, rec.cty, rec.biz, rec.subj, rec.body, rec.lang, rec.to, { noRelay: 1 })); say(M("記録しました（この環境では、相手には送っていません）", "Recorded (not sent to the buyer in this environment)", "已记录（此环境不会发送给对方）", "Registrado (en este entorno no se envía al comprador)")); }
        else { rec.st = o.st; rec.k = o.k || ""; rec.t = o.t || ""; rec.rk = o.rk || ""; rec.un = o.st === "unknown" ? 1 : 0; rec.done = Date.now(); save(); cnt(o.st); if (!rec.ob) { say(headOf(rec)); note(rec, T); } }
      } catch (e) { err("after", e); }
      try { if (!rec.ob) show(rec, T, o); } catch (e) { err("show", e); }
      return Object.assign({ m }, o);
    })();
    V.fly[fk] = p; V.last[String(rec.id)] = p;
    return p;
  }
  // 画面を閉じていても気づけるように、🔔 に1行（押すと、その相手が開く）
  function note(rec, T) {
    try {
      T.dmNotifs = T.dmNotifs || [];
      T.dmNotifs = T.dmNotifs.filter((n) => !(n && n.v127 && n.id === rec.id));
      T.dmNotifs.unshift({ t: fn("dmNow") ? W.dmNow() : "", txt: F(rec.st === "unknown" ? M("{b} へのメールは、送れたか分かりません。開いて確かめてください", "Not sure if the e-mail to {b} was sent. Open it to check", "无法确认给 {b} 的邮件是否已发送。请打开确认", "No se sabe si se envió el correo a {b}. Ábralo para comprobar") : M("{b} へのメールは、まだ送っていません。開いて、もう一度送れます", "The e-mail to {b} has not been sent yet. Open it to send again", "给 {b} 的邮件尚未发送。打开后可重新发送", "El correo a {b} aún no se envió. Ábralo para enviarlo de nuevo"), { b: buyerNm(rec) }), id: rec.id, cty: rec.cty, biz: rec.biz, v127: 1 });
      T.dmNotifs = T.dmNotifs.slice(0, 12); save();
      if (fn("updateBell")) W.updateBell();
    } catch (e) { err("note", e); }
  }
  const unnote = (rec, T) => { try { if (T && T.dmNotifs) T.dmNotifs = T.dmNotifs.filter((n) => !(n && n.v127 && n.id === rec.id)); } catch (e) { /* 無視 */ } };

  /* ───── bmSend を包む ───── */
  const leadByMy = (id) => { try { return fn("v79obLeadByMy") ? W.v79obLeadByMy(id) : null; } catch (e) { return null; } };
  if (fn("bmSend")) {
    prevSend = W.bmSend;
    const w = function (id, cty, biz, subj, body, lng, to, opts) {
      const a = arguments, self = this;
      const pass = (o) => (o ? prevSend.call(self, id, cty, biz, subj, body, lng, to, o) : prevSend.apply(self, a));
      try {
        if (!on("wait") || V.replay) return pass();
        const o0 = opts || {};
        if (o0.noRelay || o0.mailto) return pass();
        const lead = leadByMy(id);
        if (V.v79ok && lead && lead.l && lead.l.id === V.v79ok) return pass(Object.assign({}, o0, { noRelay: 1 })); // 「送りました」＝本人がもう送った物。中継で2通目を送らない
        const T = ten(), th = ths(T)[id] || null;
        const dest = mailOf(to || (th && th.to) || (fn("bmAddr") ? W.bmAddr(id) : ""));
        if (/@example\.(com|org|net)$/i.test(dest)) return pass();
        const reply = !String(subj || "").trim(); // 返信の欄から（知らせが出ない道）
        const st = relay();
        if (!onRelay() && !wantSync()) return pass();
        if (!dest) { const r = pass(); if (reply) say(M("記録しました（宛先のメールアドレスが無いため、相手には送っていません）", "Recorded (not sent: no e-mail address for the buyer)", "已记录（没有对方邮箱，未发送）", "Registrado (no enviado: falta el correo del comprador)")); return r; }
        if (st === "off") { const r = pass(); if (reply) say(M("記録しました（この環境では、相手には送っていません）", "Recorded (not sent to the buyer in this environment)", "已记录（此环境不会发送给对方）", "Registrado (en este entorno no se envía al comprador)")); return r; }
        if (st === "?" && !on("fresh")) return pass();
        if (V.fly[tkey(T, id)]) { V.keep[id] = String(body || ""); say(M("この相手への前のメールを送っています。終わってからもう一度押してください", "The previous e-mail to this buyer is still being sent. Try again when it finishes", "正在发送给该对方的上一封邮件，请稍后再试", "Aún se envía el correo anterior a este comprador. Inténtelo al terminar")); return th || { id, msgs: [] }; }
        const co = String(dd().coEn || dd().co || ""), first = th && (th.msgs || []).find((x) => x && x.subj && x.w === "me");
        const rec = { id: String(id), cty, biz, subj: subj || "", body: String(body || ""), lang: lng || (th && th.lang) || "English", to: dest, st: "sending", at: Date.now(),
          cc: mailOf(((fn("bmTen") ? W.bmTen() : T) || {}).dmFrom || ""), name: (co ? co + " " : "") + "via Trade Cloud AI Agent",
          subject: String(subj || "").trim() || "Re: " + ((first && first.subj) || "Message from " + (co || "Japan")), key: (th && th.key) || (fn("bmKey") ? W.bmKey() : "x" + Math.random().toString(36).slice(2, 10)) };
        const old = box(T)[String(id)];
        if (old && old.un && old.body === rec.body && old.subject === rec.subject) { rec.un = 1; rec.key = old.key || rec.key; } // 分からないままの文をもう一度＝サーバーの重複の守りで見分ける
        try { const x = W.V79OB && W.V79OB.obSend; if (x) rec.ob = { lead: (lead && lead.l && lead.l.id) || "", i: +x.i || 0 }; } catch (e) { /* 無い版 */ }
        try { const p = W.V72RP && W.V72RP.pend; if (p && p.id === String(id)) { rec.p72 = p; W.V72RP.pend = null; } } catch (e) { /* 無い版 */ }
        try { const p = W.V75TC && W.V75TC.pend; if (p && p.id === String(id)) { rec.p75 = p; W.V75TC.pend = null; } } catch (e) { /* 無い版 */ }
        if (!rec.p72 && old && old.p72 && old.p72.body === rec.body.trim()) rec.p72 = old.p72;
        if (!rec.p75 && old && old.p75 && old.body === rec.body) rec.p75 = old.p75;
        unnote(rec, T); box(T)[String(id)] = rec; save(); cnt("go");
        V.hush = Date.now() + 1500; // 「記録しました（実送信はしていません）」を、送っている間に出さない
        run(rec, T);
        if (!rec.ob) try { show(rec, T, rec); } catch (e) { err("show0", e); }
        return th || { id, cty, biz, lang: rec.lang, to: dest, key: rec.key, unread: 0, msgs: [] };
      } catch (e) { err("bmSend", e); return pass(); }
    };
    w.__v127mailx = 1; W.bmSend = w;
  }
  if (fn("syncCall")) {
    const o = W.syncCall;
    W.syncCall = function (op) { if (op === "mail_send" && V.replay && !V.replay.used) { V.replay.used = 1; return Promise.resolve(Object.assign({}, V.replay.r)); } return o.apply(this, arguments); };
  }
  if (fn("toast")) {
    const o = W.toast;
    W.toast = function (m) {
      try { if (V.hush && Date.now() < V.hush && /^記録しました（実送信はしていません）/.test(String(m))) { V.hush = 0; m = M("送っています…", "Sending…", "正在发送…", "Enviando…"); }
        if (V.got && Date.now() < V.got && /^✉ 送信しました/.test(String(m))) { V.got = 0; m = M("送信済みにしました", "Marked as sent", "已标记为已发送", "Marcado como enviado"); } } catch (e) { /* 無視 */ }
      return o.apply(this, [m].concat(Array.prototype.slice.call(arguments, 1)));
    };
  }

  /* ───── 画面：やりとり・送る窓・スマホ ───── */
  const dwOpen = () => { const d = $("dw"); return !!(d && d.dataset.open === "true"); };
  const thOpen = (id) => { const pn = $("pn"); return dwOpen() && !!$("dmThread") && !!pn && pn.dataset.dmid === String(id); };
  const cpOpen = (id) => dwOpen() && !!$("dmSend") && !!V.cp && String(V.cp.id) === String(id);
  function busy(rootSel, flag) {
    DOC.querySelectorAll(rootSel).forEach((b) => {
      if (flag && !b.dataset.v127b) { b.dataset.v127b = b.disabled ? "d" : "e"; b.dataset.v127t = b.textContent; b.disabled = true; if (/^(dmRgo|dmSend|v71obSend)$/.test(b.id)) b.textContent = M("送っています…", "Sending…", "正在发送…", "Enviando…"); }
      else if (!flag && b.dataset.v127b) { b.disabled = b.dataset.v127b === "d"; if (/^(dmRgo|dmSend|v71obSend)$/.test(b.id)) b.textContent = b.dataset.v127t; delete b.dataset.v127b; delete b.dataset.v127t; }
    });
  }
  function drawThread(id) {
    const r = recOf(id), c = $("dmThread"); if (!c) return;
    c.querySelectorAll(".v127mx-row").forEach((x) => x.remove());
    const send = "#pn #dmRgo,#pn #v72ok,#pn #bmMailto2,#pn [data-act='card.qok'],#pn [data-v75='offer']";
    busy(send, !!r && r.st === "sending");
    if (!r) return;
    const d = DOC.createElement("div"); d.className = "v127mx-row"; d.dataset.id = String(id);
    d.innerHTML = `<div class="v127mx-m" data-noi18n="1">${r.subj ? `<b>${E(r.subj)}</b>\n` : ""}${E(r.body)}</div>` + noteHtml(r, ["again", "edit", "got", "drop"]);
    c.appendChild(d); c.scrollTop = c.scrollHeight;
  }
  function drawCompose(id) {
    const r = recOf(id), b = $("dmSend"); if (!b) return;
    const o = $("v127mxCp"); if (o) o.remove();
    busy("#dmSend,#bmMailto,#dmGen,#dmAI", !!r && r.st === "sending");
    if (!r) return;
    const d = DOC.createElement("div"); d.id = "v127mxCp"; d.dataset.id = String(id);
    d.innerHTML = noteHtml(r, ["got", "drop"]);
    (b.closest(".rw") || b.parentElement).insertAdjacentElement("beforebegin", d);
  }
  const mob = () => { try { const S = W.V110MOB; return S && typeof S === "object" && fn2(S.isSp) && S.isSp() && S.st ? S : null; } catch (e) { return null; } };
  const fn2 = (f) => typeof f === "function";
  function show(rec, T, o) {
    if (T !== ten()) return;
    const S = mob();
    if (S) {
      const d = S.st.det;
      if (d && d.kind === "dm" && String(d.id) === rec.id) {
        if ((o.st === "failed" || o.st === "unknown") && !rec.p72 && !(S.st.draft && String(S.st.draft.v || "").trim())) S.st.draft = { what: "dm:" + rec.id, v: rec.body }; // 書いた文を入力欄に戻す
        S.st.sig = ""; try { S.paint(true); } catch (e) { err("mob", e); }
      }
      if (DOC.documentElement.classList.contains("v110p-quiet")) return; // スマホ専用の画面が、裏でパソコンの窓を使っている間
    }
    if (o.st === "sent") { if (cpOpen(rec.id)) { V.cp = null; W.openDMThread(rec.id); } else if (thOpen(rec.id)) W.openDMThread(rec.id); return; }
    if (thOpen(rec.id)) drawThread(rec.id); else if (cpOpen(rec.id)) drawCompose(rec.id);
  }
  V.show = show;
  if (fn("openDMThread")) {
    const o = W.openDMThread;
    const w = function (id) {
      let typed = "", same = false;
      try { sweep(); same = thOpen(id); const t = $("dmR"); if (same && t) typed = t.value || ""; if (V.keep[id]) { typed = V.keep[id]; same = true; delete V.keep[id]; } } catch (e) { err("odt0", e); }
      const rec = on("wait") ? recOf(id) : null;
      // まだ1通も送れていない相手（送る窓から失敗した物）を 🔔 などから開いた時は、書いた文の入った送る窓を開く
      if (rec && !ths()[id] && fn("openDM") && !V.inDM) { if (cpOpen(id)) { drawCompose(id); return undefined; } return W.openDM(id, rec.cty, rec.biz); }
      const r = o.apply(this, arguments);
      try {
        if (same && typed.trim()) { const t = $("dmR"); if (t && !t.value.trim()) { t.value = typed; t.dispatchEvent(new Event("input")); } }
        if (on("wait")) drawThread(id);
        if (on("enter")) { const t = $("dmR"); if (t) t.placeholder = M("返信を書く（Enter は改行です。送るのは［送信］）", "Write a reply (Enter makes a new line; press Send to send)", "输入回复（Enter 换行，点击［发送］才会发送）", "Escriba la respuesta (Enter = nueva línea; pulse Enviar)"); }
        if (on("fresh")) freshNote(id);
      } catch (e) { err("odt", e); }
      return r;
    };
    W.openDMThread = w;
  }
  // 中継の状態をまだ読んでいない時：「送られません」と言い切らず、読んでから書き直す（窓は開き直さない＝書いている文を消さない）
  function freshNote(id) {
    if (!onRelay() || relay() !== "?" || !fn("bmNoteHtml")) return;
    const n = $("bmNote"), th = ths()[id]; if (!n || !th) return;
    const to = th.to || (fn("bmAddr") ? W.bmAddr(id) : "");
    if (to) n.innerHTML = F(E(M("宛先：{a}／いま送れるかを確かめています…", "To: {a} / Checking whether sending is available…", "收件人：{a}／正在确认能否发送…", "Para: {a} / Comprobando si se puede enviar…")), { a: "<b>" + E(to) + "</b>" });
    relayAsk().then((s) => { try { const n2 = $("bmNote"); if (!n2 || !thOpen(id)) return; const st = (bm() || {}).st || {}; n2.innerHTML = s === "?" ? E(WHY.status()) : W.bmNoteHtml(ths()[id] || th, to, st); } catch (e) { err("note2", e); } });
  }
  if (fn("openDM")) {
    const o = W.openDM;
    W.openDM = function (id, cty, biz) {
      V.cp = { id, cty, biz }; V.inDM = 1;
      let r; try { sweep(); r = o.apply(this, arguments); } finally { V.inDM = 0; }
      try {
        const rec = on("wait") ? recOf(id) : null;
        if (rec && $("dmSend") && !$("dmThread")) {
          const put = (i, v) => { const e = $(i); if (e && v) { e.value = v; e.dispatchEvent(new Event("input")); } };
          put("dmS", rec.subj || rec.subject); put("dmB", rec.body); put("dmTo", rec.to); put("dmFrom", rec.cc);
          try { const l = $("dmL"); if (l && [...l.options].some((x) => x.value === rec.lang)) l.value = rec.lang; } catch (e) { /* 無視 */ }
          drawCompose(id);
        }
      } catch (e) { err("odm", e); }
      return r;
    };
  }
  try { // スマホ専用の画面：送っている・送れていない事を、そのやりとりの最後に1つ出す（元のデータは変えない）
    const L = W.V110MOB_LOGIC;
    if (L && fn2(L.buyerThreads)) {
      const o = L.buyerThreads;
      L.buyerThreads = function () {
        const R = o.apply(this, arguments);
        try { if (on("wait") && Array.isArray(R)) R.forEach((x) => { const r = recOf(x.id); if (r && x.msgs) x.msgs = x.msgs.concat([{ me: true, who: M("貴社", "You", "贵公司", "Usted"), subj: "", body: r.body, t: headOf(r), at: r.at }]); }); } catch (e) { err("mobL", e); }
        return R;
      };
    }
  } catch (e) { err("mobWrap", e); }
  if (fn("bmChip")) { // 前の版で失敗した物にも、理由と［もう一度送る］を出す
    const o = W.bmChip;
    W.bmChip = function (m) {
      try {
        if (on("again") && m && m.w === "me") {
          const old = Date.now() - (+m.at || 0) > STALE;
          if (m.st === "failed" || (m.st === "sending" && old)) { const r = { st: m.st === "failed" ? "failed" : "unknown", k: m.st === "failed" ? (/fetch|abort|network/i.test(String(m.err || "")) ? "net" : "") : "closed", t: m.err || "" }; if (r.k === "net") r.st = "unknown"; return `<span class="v127mx-old" data-at="${+m.at || 0}">${noteHtml(r, ["again", "got"]).replace(/data-v127mx="/g, 'data-v127mx="old-')}</span>`; }
        }
      } catch (e) { err("chip", e); }
      return o.apply(this, arguments);
    };
  }

  /* ───── 開拓（v71obSend）：結果を待つ ───── */
  V.flyOb = {};
  const leadOf = (id) => { try { return fn("v71obLead") ? W.v71obLead(id) : null; } catch (e) { return null; } };
  function rollback(L, i, pre, T) {
    withTen(T, () => {
      L.sent = (L.sent || []).filter((s) => !(s.pend && s.i === i)); if (pre) L.st = pre.st; else if (!L.sent.length && L.st === "sent") L.st = L.ap ? "ap" : "";
      if (i === 0 && T && Array.isArray(T.xtasks)) { const n = T.xtasks.length; T.xtasks = T.xtasks.filter((k) => !(k && k.v71ob === L.id && k.st === "未着手" && !(pre && pre.tasks.has(k)))); if (T.xtasks.length !== n && fn("syncTenant")) try { W.syncTenant(); } catch (e) { err("syncTen", e); } }
      try { const k = "ob:" + L.id + ":" + i, s = fn("v84cSt") ? W.v84cSt() : null; if (s && s.dec) { delete s.dec[k]; if (fn("v38IxUnmark")) W.v38IxUnmark("q:" + k); if (fn("v84cSave")) W.v84cSave(); } } catch (e) { err("dec", e); }
      try { if (L.myId) { delete box(T)[L.myId]; if (pre && !pre.myId && !(ths(T)[L.myId] || {}).msgs && fn("myBuyers")) { const B = W.myBuyers(), n = B.findIndex((x) => x && x.id === L.myId); if (n >= 0) B.splice(n, 1); L.myId = ""; if (fn("mybSave")) W.mybSave(); } } } catch (e) { err("my", e); }
    });
  }
  const obSave = () => { try { if (fn("v71obSave")) W.v71obSave(); else save(); } catch (e) { err("obSave", e); } };
  function drawOb(L) { // 文面の窓：いま開いている通の状態（送っている／まだ送っていない／分からない）
    const b = $("v71obSend"), ed = $("v71obBody"), o = $("v127mxOb"); if (o) o.remove();
    if (!b || !ed || ed.dataset.lead !== L.id) return;
    const x = L.v127mx, r = V.flyOb[L.id] ? { st: "sending" } : x && x.i === +ed.dataset.i ? x : null; if (!r) return;
    const d = DOC.createElement("div"); d.id = "v127mxOb"; d.dataset.lead = L.id; d.innerHTML = noteHtml(r, ["got"]);
    b.parentElement.insertAdjacentElement("beforebegin", d);
  }
  if (fn("v71obSend")) {
    const prev = W.v71obSend;
    W.v71obSend = async function (id, i, opt) {
      if (!on("wait")) return prev.apply(this, arguments);
      const op = opt || {}, o = leadOf(id), L = o && o.l, T = ten(), n = +i || 0;
      if (L && V.flyOb[id]) return false;
      const pre = L ? { st: L.st, myId: L.myId || "", tasks: new Set((T && T.xtasks) || []) } : null;
      const dr = () => { try { if (L) drawOb(L); } catch (e) { err("drawOb", e); } };
      const mine = !!L && !op.v79ok; // v79ok＝メールソフト・フォームで「送りました」（中継は通らない）
      if (L && op.v79ok && L.v79pend) V.v79ok = id;
      if (mine) { V.flyOb[id] = 1; busy("#v71obSend,#v79obDone", true); }
      const end = () => { if (mine) { delete V.flyOb[id]; busy("#v71obSend,#v79obDone", false); dr(); } };
      let h;
      try { h = await prev.apply(this, arguments); } catch (e) { end(); throw e; } finally { V.v79ok = ""; }
      const p = L && L.myId ? V.last[L.myId] : null, s = L && (L.sent || [])[(L.sent || []).length - 1];
      if (h !== "relay" || !p || !s) { if (L && h && h !== "skip" && h !== "pending") delete L.v127mx; end(); return h; }
      delete V.last[L.myId];
      s.pend = 1; obSave(); dr();
      const r = await p;
      delete s.pend;
      if (r.st === "sent") { if (r.m) s.mt = r.m.at; delete L.v127mx; obSave(); end(); cnt("obSent"); return "relay"; }
      if (r.st === "log") { s.how = "log"; obSave(); end(); return "log"; }
      s.pend = 1; rollback(L, n, pre, T);
      L.v127mx = { i: n, st: r.st, k: r.k || "", t: r.t || "", rk: r.rk || "", at: Date.now() };
      try { if (r.rk === "optout" && fn("v79obOptout")) W.v79obOptout(L, "server"); } catch (e) { err("optout", e); }
      obSave(); end(); cnt("obNg");
      if (!op.quiet) say(headOf(L.v127mx));
      return false;
    };
  }
  if (fn("v71obStTxt")) {
    const o = W.v71obStTxt;
    W.v71obStTxt = function (L) {
      try { if (on("wait") && L) { if (V.flyOb[L.id]) return M("送っています…", "Sending…", "正在发送…", "Enviando…"); const x = L.v127mx; if (x) return x.st === "unknown" ? M("送れたか分かりません", "Not sure if sent", "无法确认是否已发送", "Envío sin confirmar") : M("まだ送っていません", "Not sent yet", "尚未发送", "Aún no enviado"); } } catch (e) { err("st", e); }
      return o.apply(this, arguments);
    };
  }
  if (fn("v71obNext")) {
    const o = W.v71obNext;
    W.v71obNext = function (L) {
      try { const x = on("wait") && L && !L.optout ? L.v127mx : null; if (x) return { k: "follow", i: x.i, v79: "retry", t: dot(headOf(x).replace(/^[❌⚠]\s*/, "")) + M("（開いて、もう一度送る）", " (open to send again)", "（打开后重新发送）", " (ábralo para reenviar)") }; } catch (e) { err("next", e); }
      return o.apply(this, arguments);
    };
  }
  if (fn("v71obOpen")) { const o = W.v71obOpen; W.v71obOpen = async function (id) { const r = await o.apply(this, arguments); try { const x = leadOf(id); if (on("wait") && x && x.l) { if (V.flyOb[id]) busy("#v71obSend,#v79obDone", true); drawOb(x.l); } } catch (e) { err("obOpen", e); } return r; }; }

  /* ───── 途中で閉じた物 ───── */
  // 送っている印のまま2分たった物（画面を閉じた・別の端末）＝「送れたか分かりません」。やりとり・開拓・返信の取り込み（90秒ごと）の時に見る
  function sweep() {
    if (!on("wait")) return 0;
    let n = 0;
    tens().forEach((T) => {
      try {
        const B = T.v127mx || {};
        Object.keys(B).forEach((k) => { const r = B[k]; if (r && r.st === "sending" && !V.fly[tkey(T, k)] && Date.now() - (+r.at || 0) > STALE) { r.st = "unknown"; r.k = "closed"; r.un = 1; n++; if (!r.ob) note(r, T); } });
        ((T.v71ob && T.v71ob.runs) || []).forEach((R) => (R.leads || []).forEach((L) => {
          const s = (L.sent || []).find((x) => x && x.pend); if (!s || V.flyOb[L.id] || Date.now() - (+s.at || 0) <= STALE) return;
          rollback(L, s.i, null, T); L.v127mx = { i: s.i, st: "unknown", k: "closed", at: Date.now() }; n++;
        }));
      } catch (e) { err("sweep", e); }
    });
    if (n) { save(); cnt("sweep"); }
    return n;
  }
  V.sweep = sweep;
  if (fn("bmPull")) { const o = W.bmPull; W.bmPull = function () { try { sweep(); } catch (e) { err("pull", e); } return o.apply(this, arguments); }; }
  if (fn("v71obInner")) { const o = W.v71obInner; W.v71obInner = function () { try { sweep(); } catch (e) { err("inner", e); } return o.apply(this, arguments); }; }

  /* ───── 押した時 ───── */
  function act(a, el) {
    const T = ten(), row = el.closest(".v127mx-row,#v127mxCp"), id = row && row.dataset.id;
    if (/^old-/.test(a)) {
      const pn = $("pn"), k = pn && pn.dataset.dmid, th = k && ths(T)[k], at = +((el.closest(".v127mx-old") || {}).dataset || {}).at || 0; if (!th) return;
      const i = th.msgs.findIndex((x) => x && x.w === "me" && (+x.at || 0) === at); if (i < 0) return; const m = th.msgs[i];
      if (a === "old-got") { m.st = "sent"; delete m.err; save(); W.openDMThread(k); return; }
      th.msgs.splice(i, 1); const un = m.st !== "failed" || /fetch|abort|network/i.test(String(m.err || ""));
      if (un) box(T)[k] = { id: k, body: m.body, subject: m.subj || "", un: 1, key: th.key, st: "unknown" };
      W.bmSend(k, th.cty, th.biz, m.subj || "", m.body, th.lang, th.to || ""); W.openDMThread(k); return;
    }
    const ob = el.closest("#v127mxOb");
    if (ob && a === "got") { obGot(ob.dataset.lead); return; }
    const r = id && recOf(id, T); if (!r) return;
    if (a === "again") { if (V.fly[tkey(T, id)]) return; r.st = "sending"; r.at = Date.now(); save(); cnt("again"); run(r, T); show(r, T, r); }
    else if (a === "drop") { delete box(T)[id]; unnote(r, T); save(); if (thOpen(id)) W.openDMThread(id); else drawCompose(id); }
    else if (a === "got") { V.got = Date.now() + 3000; commit(r, T, { ok: true, key: r.key, at: r.at, from: "" }); unnote(r, T); show(r, T, { st: "sent" }); }
    else if (a === "edit") { const t = r.body; delete box(T)[id]; unnote(r, T); save(); W.openDMThread(id); const e = $("dmR"); if (e) { e.value = t; e.dispatchEvent(new Event("input")); if (r.p72 && W.V72RP) W.V72RP.pend = Object.assign({}, r.p72, { at: Date.now() }); e.scrollIntoView({ block: "center" }); e.focus(); } }
  }
  function obGot(leadId) { // 開拓：届いていた → 送信済みの記録だけを残す（中継は通さない）
    const o = leadOf(leadId), T = ten(); if (!o || !o.l.v127mx) return; const L = o.l, i = L.v127mx.i, m0 = L.ap && L.ap.seq && L.ap.seq[i]; if (!m0) return;
    const my = W.v71obToMy(L, o.r), to = mailOf(L.contact); V.got = Date.now() + 3000;
    const m = commit({ id: my, cty: o.r.cty, biz: L.biz, subj: m0.subj, subject: m0.subj, body: m0.body, lang: (L.ap && L.ap.lang) || o.r.lang, to, key: fn("bmKey") ? W.bmKey() : "x", at: L.v127mx.at }, T, { ok: true, at: L.v127mx.at, from: "" });
    L.sent = (L.sent || []).concat([{ i, at: L.v127mx.at, how: "relay", mt: m && m.at }]); L.st = "sent"; delete L.v127mx;
    if (i === 0 && fn("v71obTasks")) W.v71obTasks(L, o.r); obSave(); try { W.closeDW(); W.v71obPaint(); } catch (e) { err("obGot", e); }
  }
  DOC.addEventListener("click", (e) => { try { const b = e.target && e.target.closest ? e.target.closest("[data-v127mx]") : null; if (!b) return; e.preventDefault(); act(b.dataset.v127mx, b); } catch (x) { err("click", x); } });

  /* ───── Enter では送らない ───── */
  DOC.addEventListener("keydown", (e) => {
    try {
      if (!on("enter") || e.key !== "Enter" || !e.target || e.target.id !== "dmR") return;
      if ((e.ctrlKey || e.metaKey) && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); e.stopImmediatePropagation(); const g = $("dmRgo"); if (g && !g.disabled) g.click(); return; }
      e.stopImmediatePropagation(); cnt("enter"); // 前の層の「Enter で送信」に渡さない。改行は欄がそのまま入れる
    } catch (x) { err("enter", x); }
  }, true);

  try {
    const st = DOC.createElement("style"); st.id = "v127mailx-css";
    st.textContent = `.v127mx-row{display:flex;flex-direction:column;align-items:flex-end;gap:6px;margin:0 0 10px}
.v127mx-m{max-width:84%;padding:10px 12px;border-radius:10px;border:1px dashed var(--line,#c9d3e0);font-size:16px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink,#14223a)}
.v127mx-n{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:10px;font-size:16px;line-height:1.7;color:#14223a;background:#eef4fb;border:1px solid #bcd0e8}
.v127mx-n.failed{background:#fdeeee;border-color:#e6a3a3}.v127mx-n.unknown{background:#fff5e0;border-color:#e3bd6b}
.v127mx-n p{margin:0}.v127mx-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.v127mx-a .btn{box-sizing:border-box;height:auto!important;min-height:46px!important;font-size:16px}
#v127mxCp,#v127mxOb{margin:10px 0}.v127mx-old{display:block;white-space:normal;text-align:left}
@media (max-width:767px){.v127mx-m,.v127mx-n,.v127mx-a .btn{font-size:17px}}`;
    (DOC.head || DOC.documentElement).appendChild(st);
  } catch (e) { err("css", e); }
})();
