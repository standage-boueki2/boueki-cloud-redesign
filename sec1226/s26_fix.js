(function () {
  "use strict";
  var W = window; if (W.__s26fix) return; W.__s26fix = 1;
  var F = (W.S26FIX = { v: 1, errs: [] });
  function has(k) { return typeof W[k] === "function"; }
  function bad(k, e) { if (F.errs.length < 20) F.errs.push(k + ": " + String((e && e.message) || e).slice(0, 120)); }
  function wrap(k, mk) { if (!has(k)) { F.errs.push("無い " + k); return; } var o = W[k], g = mk(o); Object.keys(o).forEach(function (x) { try { g[x] = o[x]; } catch (e) {  } }); W[k] = g; }
  function L4(a) { var l = "ja"; try { l = (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { l = "ja"; } return a[{ ja: 0, en: 1, zh: 2, es: 3 }[l] || 0] || a[0]; }
  var NM = (F.NM = {
    "acct.empty": "空の中身の保存を断った", "acct.force": "強い上書きの保存", "acct.hist_fail": "上書き前の控えを取れなかった", "acct.kicked_save": "締め出した端末からの保存を断った", "acct.restore": "会社の中身を前の版に戻した", "acct.shrink": "会社の中身が大きく減った保存",
    "admin.login": "管理者のログイン", "adm.login": "会社の管理者のログイン", "adm.fail_pk": "パスキーの確かめで断った", "adm.pk_count": "パスキーの写しの疑い", "adm.pk_del": "パスキーを外した", "adm.pk_mail": "パスキーの知らせを送れなかった", "adm.pk_need": "パスキーを求めた", "adm.pk_reg": "パスキーを登録した", "adm.pk_reset": "パスキーをやり直した",
    "demo.fwd_save": "体験用の物流データの保存", "digest.cap": "朝の通知の1日の上限", "digest.code": "朝の通知の宛先の確認コード", "digest.ng": "確かめていない宛先を外した", "drive.unread": "保管場所の空きを読めなかった",
    "export.drop": "書き出しの控えを消した", "export.expired": "期限の切れた書き出しの鍵", "export.issue": "書き出しの鍵を発行した", "export.read": "書き出しの読み出し", "export.revoke1": "書き出しの鍵を取り消した", "export.save": "書き出しの控えを保存した",
    "fwd.bak_drop": "物流データの古い控えを消した", "fwd.fix": "物流データの持ち主の合わない行を直した", "fwd.split": "物流データを会社ごとに分けた", "fwd.trim": "物流の依頼の数を上限に合わせた",
    "kb.purge": "前の形の知識カードをごみ箱へ移した", "kb.table": "知識の傾向の表を作り直した", "leak.block": "ほかの会社の情報が混ざりそうな答えを止めた", "leak.text": "文の中に、ほかの会社の番号らしい物があった",
    "llm.give": "会社の AI の鍵を端末に渡した", "lw.rekey": "LINE・WhatsApp の受信の鍵を作り直した", "lw.send": "LINE・WhatsApp の送信の失敗", "mail.nokey": "目印の無いメールを渡さなかった", "mail.room": "メールの1日の残りが少なく、送らなかった", "mail.stop": "送らない相手・上限でメールを止めた",
    "ob.count": "開拓メールの数を数え直した", "ob.lift": "まるごとの停止を外した", "ob.optout": "送らない相手の登録・解除", "ob.save": "送らない相手を保存できなかった", "page.rep": "画面から届いた違反の知らせ", "purge.stop": "データの削除を止めた",
    "rate.mail": "回数の上限（メール）", "req.change": "送った後の見積依頼の書き換え", "req.full": "見積依頼のファイルの上限", "store.bad": "控えが読めず、書き込みを止めた", "store.seal": "控えの暗号・印が合わなかった",
    "tc.asg_cap": "商社業務の担当の1日の上限", "tc.assign": "商社業務の依頼の担当を決めた", "tc.revoke": "商社業務の依頼を取り下げた", "tc.view": "社員が商社業務の依頼を開いた", "webhook.cap": "LINE・WhatsApp の受信の上限", "webhook.forbidden": "LINE・WhatsApp の受信の鍵の不一致",
    "watch.bakok": "控えの警告を確認した", "watch.drill": "知らせの練習", "watch.fail": "毎日の点検の失敗", "watch.leak_stop": "1社の AI と知識を1時間止めた", "watch.read_stop": "大量の読み出しを止めた", "watch.restore": "控えから戻した", "watch.revoke": "全員のログインを無効にした", "watch.site": "公開サイトに、登録と違う所があった", "watch.site_set": "公開サイトの登録", "watch.spike": "いつもより多い動き", "watch.startkid": "1社を再開した", "watch.stopkid": "1社を止めた", "watch.trigger": "時間の処理の失敗",
    "s26.stop": "全部または一部を止めた", "s26.resume": "再開した", "s26.loose": "決まりを一時的に緩めた", "s26.loose_end": "緩めた決まりを戻した",
    "adm.read": "管理者が会社のデータを見た", "adm.read_stop": "管理者の大量の読み出しを止めた", "adm.ticket": "マスターのパスワードを作る券を出した", "mem.dup": "同じに見える名前の追加を断った", "mem.undo": "メールアドレスの変更を取り消した", "pw.deny": "確認コード・パスワードの試しすぎを断った", "pw.otp": "確認コードを送った", "pw.start_ticket": "マスターのパスワードの作り直しが頼まれた（券なし）", "sess.dropfail": "古いログインの印を消せなかった", "tell.fail": "知らせのメールを送れなかった",
    "acct.cut_stop": "大きく減る保存を断った", "acct.hist_bad": "前の版の控えが読めなかった", "adm.otp_reset": "確認コードの止まりを外した", "adm.pk_left": "パスキーの無い管理者が残っている", "adm.pwclose": "共通の管理者パスワードを使えなくした", "admin.op": "管理者の操作", "auth.cut_one": "1人のパスワードとログインを全部切った", "del.deck": "営業資料を消した", "del.file": "ファイルを消した", "del.request": "見積依頼を消した", "del.stop": "大量の削除を止めた", "digest.unread": "朝の通知の控えを読めなかった", "file.vol": "ファイルの1日の量の上限", "leak.mask": "答えの中のほかの会社の名前を伏せた", "lw.alloff": "LINE・WhatsApp の連携を全部止めた", "lw.allon": "LINE・WhatsApp の連携を戻した", "mail.newcap": "初めての宛先の1日の上限", "mail.other": "ほかの会社のコードかリンクの入ったメールを止めた", "me.revoke_pm": "覚えている端末を外した", "op.sweep": "90日の片付け", "op.sweepset": "90日の片付けの入・切", "rate.save": "保存の回数の上限", "rate.sum": "上限で断った回数のまとめ", "rate.webhook": "受信の回数の上限", "s26.crypt": "保管データの暗号の切り替え", "s26.rotate": "ログインの印の元を交換した", "seal.log": "記録のつながりが合わない", "tenant.block": "ほかの会社のデータを開こうとしたので止めた", "tn.daily_fail": "毎日の片付けの失敗", "usage.fail": "使用状況の控えの失敗", "watch.all_resume": "全社の読み出しを再開した", "watch.all_stop": "全社の読み出しを止めた", "watch.build": "サーバーが前の版に戻った", "watch.guard": "守りの設定が変わった", "watch.logdrop": "古い記録を消した", "watch.mute": "同じ知らせをまとめた", "watch.slow": "ゆっくりしたログインの試し"
  });
  try { if (typeof V42_SEC_NM !== "undefined") Object.keys(NM).forEach(function (k) { if (!V42_SEC_NM[k]) V42_SEC_NM[k] = NM[k]; }); else bad("nm", "無い"); } catch (e) { bad("nm", e); }
  wrap("v75tcDetailHtml", function (o) { return function () { var h = o.apply(this, arguments); return typeof h === "string" ? h.split("（やり取りの記録だけ残っています）").join("（中身もやり取りも、STANDAGE からは見えません）") : h; }; });
  var CAP = /ほかのお客様からのアプローチが上限に達しています/, SAY = ["この会社には、いまは送れません", "You cannot send to this company right now", "目前无法向该公司发送", "Por ahora no se puede enviar a esta empresa"];
  wrap("v71obT", function (o) { return function (s) { return typeof s === "string" && CAP.test(s) ? L4(SAY) : o.apply(this, arguments); }; });
  function mail(L, a) { try { var m = String(a || (has("v79obEmail") ? W.v79obEmail(L) : "") || "").trim().toLowerCase(); return /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/.test(m) ? m : ""; } catch (e) { return ""; } }
  function tell(o) { try { if (has("v79obCall")) Promise.resolve(W.v79obCall("ob_optout", o)).catch(function () {  }); } catch (e) { bad("opt", e); } }
  wrap("v79obOptout", function (o) { return function (L, src, addr) {
    var c = W.v79obCall, a = mail(L, addr), sent = 0, r;
    if (L && !L.smp && a && typeof c === "function") W.v79obCall = function (op, b) { if (op === "ob_optout" && b && typeof b === "object") { sent = 1; b = Object.assign({}, b, { addr: a }); return c.call(this, op, b); } return c.apply(this, arguments); };
    try { r = o.apply(this, arguments); } finally { if (W.v79obCall !== c) W.v79obCall = c; }
    if (L && !L.smp && a && !sent) tell({ dom: a.split("@")[1], addr: a });
    return r;
  }; });
  wrap("v79obSupAdd", function (o) { return function (e) { var r = o.apply(this, arguments), a; if (!r && e && e.why === "manual" && (a = mail(null, e.a))) tell({ dom: a.split("@")[1], addr: a }); return r; }; });
  wrap("v79obSupDel", function (o) { return function (d) {
    var L = []; try { (has("v79obTens") ? W.v79obTens() : []).forEach(function (t) { (Array.isArray(t.v79sup) ? t.v79sup : []).forEach(function (x) { if (x && x.d === d) L.push(mail(null, x.a)); }); }); } catch (e) { bad("sup", e); }
    var r = o.apply(this, arguments); if (d) { L = L.filter(function (x, i) { return x && L.indexOf(x) === i; }); if (L.length) L.forEach(function (a) { tell({ dom: String(d), addr: a, off: 1 }); }); else tell({ dom: String(d), off: 1 }); } return r;
  }; });
  wrap("v75tcPkgText", function (o) { return function () { var s = o.apply(this, arguments); if (typeof s !== "string" || !s || !has("v83secFence") || s.indexOf("<<<外の文") >= 0) return s; try { return W.v83secFence("お客様が見せた案件の情報", s); } catch (e) { bad("fence", e); return ""; } }; });
  var DW = { t: ["登録に無い宛先は、確認コードで確かめてから使います", "Addresses that are not registered need a confirmation code first", "未登记的收件地址需先用确认码确认", "Las direcciones no registradas necesitan antes un código de confirmación"],
    p: ["「確認コードを送る」を押すと、その宛先に6桁の番号が届きます。受け取った方に番号を聞いて入れてください（15分・1日3通まで）。会社のメンバーなら、「メンバー」でメールを登録する方法もあります。", "Press “Send code” and a 6-digit code goes to that address. Ask the recipient for it and enter it here (valid 15 minutes, up to 3 a day). For colleagues, you can also register their email under Members.", "点击“发送确认码”，该地址会收到6位数字。请向收件人索取并在此输入（15分钟内有效，每天最多3次）。公司成员也可以在“成员”中登记邮箱。", "Pulse «Enviar código» y llegará un código de 6 cifras a esa dirección. Pídaselo al destinatario e introdúzcalo aquí (válido 15 minutos, máximo 3 al día). Para compañeros, también puede registrar su correo en Miembros."],
    s: ["確認コードを送る", "Send code", "发送确认码", "Enviar código"], c: ["確かめる", "Confirm", "确认", "Confirmar"], i: ["6桁の番号", "6-digit code", "6位数字", "Código de 6 cifras"], sent: ["番号を送りました。届いた6桁を入れてください", "Code sent. Enter the 6 digits received", "已发送。请输入收到的6位数字", "Código enviado. Introduzca las 6 cifras recibidas"],
    ok: ["宛先を確かめました。通知の設定を保存しました", "Address confirmed and notification settings saved", "地址已确认，通知设置已保存", "Dirección confirmada y ajustes de avisos guardados"], ng: ["送れませんでした。通信を確かめて、もう一度お試しください", "Could not send. Check your connection and try again", "发送失败。请检查网络后重试", "No se pudo enviar. Compruebe la conexión e inténtelo de nuevo"] };
  function el(t, x, k) { var e = document.createElement(t); if (x) e.textContent = x; if (k) e.className = k; return e; }
  function say(m) { try { if (has("toast")) W.toast(String(m || "").slice(0, 200)); } catch (e) {  } }
  function typed() { var i = document.getElementById("digTo"), L = String((i && i.value) || "").split(/[\s,;、，；]+/).map(function (x) { return mail(null, x); }).filter(Boolean); return L.filter(function (x, n) { return L.indexOf(x) === n; }).slice(0, 5); }
  async function code(b) { try { return (await W.syncCall("digest_code", Object.assign({ kid: SYNC.kid, stok: (typeof V62S !== "undefined" && V62S && V62S.st) || "" }, b))) || {}; } catch (e) { return { msg: L4(DW.ng) }; } }
  function dgBox(on) {
    var old = document.getElementById("s26dg"), i = document.getElementById("digTo"), host = i && i.closest("[data-v16dig]"), L = on ? typed() : []; if (old) old.remove(); if (!on || !host || !L.length) return;
    var d = el("div"); d.id = "s26dg"; d.setAttribute("role", "group"); d.setAttribute("aria-label", L4(DW.t)); d.style.cssText = "margin-top:9px;padding:10px 12px;border:1px solid var(--line);border-radius:8px";
    d.appendChild(el("b", L4(DW.t))).style.cssText = "font-size:12px;display:block"; d.appendChild(el("p", L4(DW.p), "nn")).style.margin = "4px 0 8px";
    L.forEach(function (to) {
      var r = el("div", "", "rw"), n = el("span", to), g = el("button", L4(DW.s), "btn g"), m = el("span", "", "nn"); r.style.cssText = "gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px"; n.style.cssText = "font-size:12px;overflow-wrap:anywhere;min-width:0"; g.type = "button"; g.style.minHeight = "32px"; m.setAttribute("role", "status"); m.style.margin = "0";
      g.addEventListener("click", async function () {
        g.disabled = true; m.textContent = ""; var x = await code({ to: to, step: "send" }); if (!x.ok) { g.disabled = false; m.textContent = x.msg || L4(DW.ng); return; }
        var q = el("input", "", "sel"), h = el("button", L4(DW.c), "btn"); q.inputMode = "numeric"; q.autocomplete = "one-time-code"; q.maxLength = 8; q.placeholder = L4(DW.i); q.setAttribute("aria-label", L4(DW.i) + "（" + to + "）"); q.style.cssText = "width:120px"; h.type = "button"; h.style.minHeight = "32px"; m.textContent = L4(DW.sent); g.remove(); r.insertBefore(q, m); r.insertBefore(h, m); q.focus();
        async function go() { var v = q.value.normalize("NFKC").replace(/[^0-9]/g, ""); if (v.length !== 6 || h.disabled) { q.focus(); return; } h.disabled = true; var y = await code({ to: to, step: "check", code: v }); if (!y.ok) { h.disabled = false; m.textContent = y.msg || L4(DW.ng); if (y.reason === "nonce") dgBox(1); return; }
          r.remove(); var z = has("digPush") ? await W.digPush(1) : null; if (z && z.ok) { say(L4(DW.ok)); dgBox(0); } }
        h.addEventListener("click", go); q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); go(); } });
      });
      r.appendChild(n); r.appendChild(g); r.appendChild(m); d.appendChild(r);
    });
    host.appendChild(d);
  }
  wrap("digPush", function (o) { return async function () { var r = await o.apply(this, arguments); try { if (r && r.reason === "verify") dgBox(1); else if (r && r.ok) dgBox(0); } catch (e) { bad("dg", e); } return r; }; });
  var PI = ["相手の担当者名・やり取りの本文・メモ・連絡先も入れる（はじめは入れません）", "Also include contact names, message text, notes and contact details (off by default)", "同时包含对方联系人姓名、邮件正文、备注和联系方式（默认不包含）", "Incluir también nombres de contacto, textos, notas y datos de contacto (desactivado por defecto)"];
  var hold = 0; function pii() { if (hold) return true; try { return has("notifDB") && (W.notifDB().api || {}).pii === 1; } catch (e) { return false; } }
  wrap("openExport", function (o) { return function () { var r = o.apply(this, arguments); try {
    var h = document.querySelector("[data-v16api]"); if (h && !h.querySelector("#s26pii")) { var l = el("label"), c = el("input"); c.type = "checkbox"; c.id = "s26pii"; c.checked = pii(); l.style.cssText = "display:flex;gap:8px;align-items:center;font-size:12px;margin:8px 0;min-height:32px;cursor:pointer"; l.appendChild(c); l.appendChild(el("span", L4(PI)));
      c.addEventListener("change", function () { var d = W.notifDB(); d.api = Object.assign({}, d.api, { pii: c.checked ? 1 : 0 }); W.notifSave(d); if (d.api.on === 1 && has("expApiPush")) W.expApiPush(1); }); h.insertBefore(l, h.querySelector(".rw")); } } catch (e) { bad("pii", e); } return r; }; });
  wrap("expApiToggle", function (o) { return function () { var k = pii(), r; hold = k ? 1 : 0; try { r = o.apply(this, arguments); } finally { hold = 0; } try { if (k) { var d = W.notifDB(); d.api = Object.assign({}, d.api, { pii: 1 }); W.notifSave(d); } } catch (e) { bad("pii2", e); } return r; }; });
  var CH = (F.chg = {});
  wrap("syncCall", function (o) { return async function (op, b) {
    if (op === "export_set" && b && b.data && pii() && !b.pii) { b = Object.assign({}, b, { pii: 1 }); arguments[1] = b; }
    var r = await o.apply(this, arguments);
    try { if (r && typeof r === "object") {
      if (op === "export_set" && r.ok && r.held && r.msg) setTimeout(function () { say(r.msg); }, 120);
      if (op === "push" && b && b.ns === "fwd" && Array.isArray(r.skip) && r.skip.length) setTimeout(function () { say("物流の依頼 " + r.skip.length + "件は、" + (r.skip.some(function (x) { return x && x.why === "max"; }) ? "数の上限のため" : "大きすぎるため") + "、サーバーに保存されていません（この端末には残っています）。終わった依頼や大きい添付を減らして、もう一度保存してください"); }, 120);
      if (op === "members_put" && r.ok && Array.isArray(r.dup) && r.dup.length) setTimeout(function () { say("同じ名前（または見分けにくい名前）の方がいるため、次の方は追加できませんでした：" + r.dup.slice(0, 6).map(function (x) { return String((x && x.name) || x || "").slice(0, 40); }).join("、") + "。部署名などを付けて、もう一度お試しください"); }, 120);
      if (op === "req_got" && b && b.id) { if (+r.chg > 0) CH[b.id] = { n: +r.chg, at: +r.chgAt || 0 }; else delete CH[b.id]; }
    } } catch (e) { bad("sync", e); }
    return r; }; });
  wrap("v33RqImport", function (o) { return function (x, a) { var c = x && CH[x.id]; if (c && a && typeof a === "object") { var t = new Date(c.at || Date.now()), w = "【ご注意】この回答は、最初の提出のあとに " + c.n + " 回変わっています（最後は " + (t.getMonth() + 1) + "/" + t.getDate() + " " + t.getHours() + ":" + ("0" + t.getMinutes()).slice(-2) + "）。金額・口座・送り先などの大事な所は、相手に電話などで確かめてから使ってください。";
    arguments[1] = Object.assign({}, a, { note: w + (String(a.note || "").trim() ? "\n" + a.note : "") }); } return o.apply(this, arguments); }; });
  var HM = ["この返信は、送った相手とは別のアドレスから届いたか、差出人を確かめられないため、返信案は作りません。相手に電話などで確かめてください。", "This reply came from a different address or its sender could not be verified, so no draft reply is prepared. Please confirm with the buyer by phone.", "该回复来自其他地址或无法核实发件人，因此不生成回复草稿。请通过电话等方式向对方确认。", "Esta respuesta llegó desde otra dirección o no se pudo verificar el remitente, por lo que no se prepara un borrador. Confírmelo con el comprador por teléfono."];
  function held(th) { var ms = th && Array.isArray(th.msgs) ? th.msgs : [], m = ms[ms.length - 1]; return !!(m && m.w === "by" && /^h[0-9a-f]{20}$/.test(String(m.msgId || ""))); }
  F.held = held;
  wrap("v72Need", function (o) { return function (th) { return held(th) ? false : o.apply(this, arguments); }; });
  wrap("v72CardHtml", function (o) { return function (th) { if (!held(th)) return o.apply(this, arguments); var d = document.createElement("p"); d.className = "nn v72warn"; d.textContent = L4(HM); return d.outerHTML; }; });
  wrap("v72Prep", function (o) { return function (id) { try { var T = has("v72Ths") ? W.v72Ths() : {}; if (held(T[id])) return Promise.resolve(null); } catch (e) { bad("held", e); } return o.apply(this, arguments); }; });
  const SIGN = [[/^pdf$/, (h) => h.indexOf("%PDF-") >= 0], [/^png$/, (h) => h.indexOf("\x89PNG") === 0], [/^jpe?g$/, (h) => h.indexOf("\xFF\xD8\xFF") === 0], [/^gif$/, (h) => h.indexOf("GIF8") === 0], [/^webp$/, (h) => h.indexOf("RIFF") === 0 && h.slice(8, 12) === "WEBP"], [/^bmp$/, (h) => h.indexOf("BM") === 0], [/^tiff?$/, (h) => /^(?:II\*\0|MM\0\*)/.test(h)], [/^hei[cf]$/, (h) => h.slice(4, 8) === "ftyp"], [/^(?:xlsx|xlsm|docx|pptx|od[tsp])$/, (h) => h.indexOf("PK\x03\x04") === 0 || h.indexOf("\xD0\xCF\x11\xE0") === 0], [/^(?:xls|doc|ppt|msg)$/, (h) => h.indexOf("\xD0\xCF\x11\xE0") === 0 || h.indexOf("PK\x03\x04") === 0 || h.indexOf("{\\rtf") === 0]];
  F.sniff = async (f) => {
    const u = new Uint8Array(await f.slice(0, 1024).arrayBuffer()), h = Array.from(u, (c) => String.fromCharCode(c)).join(""), x = (/\.([a-z0-9]{1,10})$/i.exec(String(f.name || "")) || [])[1], ext = String(x || "").toLowerCase();
    if (!u.length) return true; if (/^(?:MZ|\x7FELF|#!|\xCA\xFE\xBA\xBE|\xCF\xFA\xED\xFE|L\0\0\0\x01\x14\x02)/.test(h)) return false;
    const s = SIGN.find((y) => y[0].test(ext)); if (s) return s[1](h);
    return true;
  };
  const NGF = () => { const e = new Error(L4(["ファイルの中身が、名前の種類と違うため入れませんでした（元のソフトで開き直して保存し、もう一度お試しください）","The file was not added because its contents do not match its file type. Please open it in the original app, save it again and retry.","文件内容与文件类型不符，未能添加。请用原软件打开并重新保存后再试。","No se añadió el archivo porque su contenido no coincide con el tipo indicado. Ábralo en su programa original, guárdelo de nuevo e inténtelo otra vez."])); e.v96ng = 1; return e; };
  wrap("d30AddFile", (o) => async function (f) { if (f && f.name && f.slice && !(await F.sniff(f))) { const e = NGF(); try { W.toast(e.message); } catch (x) {  } throw e; } return o.apply(this, arguments); });
  let twT = 0;
  wrap("v17TombAdd", (o) => function (type, id) {
    if (type !== "ten" || !id) return o.apply(this, arguments);
    const mark = () => { const g = W.v17TombGet(); return +(g && g.ten && g.ten[id]) || 0; }; let L = [], gone = 0;
    try {
      L = (typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []).filter((t) => t && W.v17TenSig(t) === id);
      const S = (W.V105CORE && W.V105CORE.snap) || {}; gone = Object.keys(S).filter((u) => S[u] === id && !L.some((t) => t.uid === u)).length;
      const m = mark(); if (L.length && gone && m && Date.now() - m < 5000 && L.every((t) => +t.at > m)) return undefined;
    } catch (e) { bad("tomb", e); }
    const r = o.apply(this, arguments);
    try {
      if (L.length >= 2 || (L.length && gone)) {
        const m = mark(); L.forEach((t) => { if (m && !(+t.at > m)) t.at = m + 1; }); F.twin = (F.twin || 0) + 1;
        if (!twT) twT = setTimeout(() => { twT = 0; try { W.saveTen(); } catch (e) { bad("tomb", e); } }, 0);
      }
    } catch (e) { bad("tomb", e); }
    return r;
  });
})();
