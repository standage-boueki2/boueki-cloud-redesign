/* 22.27 mail（12/22 大森さん⑥）海外バイヤーへのメールの続き。先に出せる1枚 logic_v2227mailx.js（送れた・送れないの決まり）と組みで使う（無くても、下の直しは1つずつ動く）。
   最上位 window.V127MAIL（印 __v127mail）。V127MAIL.sw = false で前と同じ。前の層は書き換えず、上から包む。
   opt（既定 true・1つずつ切れる）
     dash （qa-11）登録が空の項目「—」を、相手に届く文に出さない（dmBrief で空にする）
     first（qa-08）直接連絡の初めての1通に、会社の住所と配信停止の案内を入れる。住所が未登録なら、送る窓で1回だけ聞いて覚える
     stop （qa-08）配信停止の依頼が来ている相手には、直接連絡・返信も送らない（相手がその後に書いてきた時は送れる）
     soft （qa-14・15）メールソフト：改行を %0D%0A に・長い文は本文をコピーして件名だけ渡す・［送りました］を押すまで送信済みにしない
     label（qa-19）中継が使えない環境（体験用など）では、ボタンを［記録する（相手には送りません）］に
     srv  （qa-03・04・10・12）新しい同期サーバー（mail1）の答え：届かなかった知らせ・添付・不在の自動返信・件名を変えた返事 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.V127MAIL === false || W.__v127mail) return;
  W.__v127mail = 1;
  const V = (W.V127MAIL = Object.assign({ v: "22.27 mail" }, W.V127MAIL && typeof W.V127MAIL === "object" ? W.V127MAIL : {}));
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ dash: true, first: true, stop: true, soft: true, label: true, srv: true }, V.opt || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (k, e) => { try { const s = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const fn = (n) => typeof W[n] === "function";
  const $ = (id) => DOC.getElementById(id);
  const lang = () => { try { const l = String((DOC.getElementById("lang") || {}).value || DOC.documentElement.lang || "ja"); return /^en/.test(l) ? 1 : /^zh/.test(l) ? 2 : /^es/.test(l) ? 3 : 0; } catch (e) { return 0; } };
  const M = (...a) => a[lang()] || a[0];
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  /* eslint-disable no-undef */
  const bm = () => { try { return typeof BM !== "undefined" ? BM : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const kid = () => { try { return typeof SYNC !== "undefined" && SYNC ? SYNC.kid || "" : ""; } catch (e) { return ""; } };
  const optLines = () => { try { return Object.keys(V79OB_OPTLINE).map((k) => V79OB_OPTLINE[k]); } catch (e) { return []; } };
  /* eslint-enable no-undef */
  const say = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { /* 無視 */ } };
  const save = () => { try { if (fn("saveTen")) W.saveTen(); } catch (e) { err("save", e); } };
  const mailOf = (s) => { try { return fn("bmMailOf") ? String(W.bmMailOf(s) || "") : ""; } catch (e) { return ""; } };
  const ths = () => { const t = ten(); return (t && t.dmThreads) || {}; };
  const dwOpen = () => { const d = $("dw"); return !!d && d.dataset.open === "true" && !DOC.documentElement.classList.contains("v110p-quiet"); }; // 窓が開いて見えている時だけ書き直す（スマホ専用の画面の上に、パソコンの窓を出さない）
  const val = (id) => String(($(id) || {}).value || "");
  const setV = (id, v) => { const e = $(id); if (e && e.value !== v) { e.value = v; e.dispatchEvent(new Event("input")); } };
  const relayOff = () => { const st = (bm() || {}).st; return !!(st && !st.configured && !st.reason); }; // 使えないと確かめた（体験用など）

  /* ───── qa-11：空の項目「—」 ───── */
  const BLANK = /^[\s—–―ー‐-]*$/;
  if (fn("dmBrief")) {
    const o = W.dmBrief;
    W.dmBrief = function () {
      const b = o.apply(this, arguments);
      try {
        if (on("dash") && b && typeof b === "object") {
          Object.keys(b).forEach((k) => { if (typeof b[k] === "string" && BLANK.test(b[k])) b[k] = ""; });
          if (Array.isArray(b.strengths)) b.strengths = b.strengths.map((s) => (Array.isArray(s) ? s.map((x) => (BLANK.test(String(x || "")) ? "" : x)) : s)).filter((s) => !Array.isArray(s) || s[0]);
        }
      } catch (e) { err("dash", e); }
      return b;
    };
  }

  /* ───── qa-08：配信停止の相手 ───── */
  const FREE = /^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|aol|qq|163|126|foxmail|sina|naver|daum|hanmail|gmx|web|t-online|mail|yandex|proton|protonmail|zoho|rediffmail|libero|orange|free)\.[a-z.]+$/i;
  V.supOf = function (addr) { // 送らない一覧（配信停止）にある相手か。gmail.com などは、アドレスが同じ時だけ
    try {
      const a = mailOf(addr).toLowerCase(); if (!a || !fn("v79obSupAll")) return null;
      const d = fn("v79obMailDom") ? W.v79obMailDom(a) : a.split("@")[1];
      return W.v79obSupAll().find((x) => x && (x.why || "optout") !== "bounce" && (String(x.a || "").toLowerCase() === a || (x.d === d && !FREE.test(d)))) || null;
    } catch (e) { err("sup", e); return null; }
  };
  const wroteAfter = (th, x) => !!(th && (th.msgs || []).some((m) => m && m.w === "by" && !m.sim && (+m.at || 0) > (+x.at || 0) && !(fn("v79obIsOptout") && W.v79obIsOptout(m.body))));
  function stopped(addr, th) { if (!on("stop")) return null; const x = V.supOf(addr); return x && !wroteAfter(th, x) ? x : null; }
  const stopMsg = () => M("この相手からは、配信停止の依頼を受けています。送りません（相手から連絡が来た時は、返信できます）", "This buyer asked to stop receiving e-mails, so it is not sent (you can reply if they write again)", "该对方已要求停止接收邮件，因此不发送（对方来信后可以回复）", "Este comprador pidió no recibir más correos, así que no se envía (podrá responder si vuelve a escribir)");

  /* ───── qa-08：初めての1通（直接連絡の送る窓） ───── */
  const sig = () => { try { return fn("v79obSig") ? W.v79obSig() : {}; } catch (e) { return {}; } };
  const addr = () => String(sig().addr || "").trim();
  const first = () => !!$("dmB") && !!$("dmSend") && !$("dmThread");
  const hasOpt = (b) => { try { return fn("v79obHasOpt") && W.v79obHasOpt(b); } catch (e) { return false; } };
  // 結びの行（会社名）のすぐ下に住所の1行。配信停止の案内がもうあれば、その前
  function addrIn(b, ad) {
    let cut = -1; optLines().forEach((l) => { const i = b.indexOf(l); if (i >= 0 && (cut < 0 || i < cut)) cut = i; });
    return (cut >= 0 ? b.slice(0, cut) : b).replace(/\s+$/, "") + "\n" + ad + (cut >= 0 ? "\n\n" + b.slice(cut) : "");
  }
  // 住所・配信停止の案内を、本文のいちばん後ろに入れる（見えるので、直せる）。自分で消した時は足し直さない
  function fin() {
    if (!on("first") || !first() || !fn("v79obOptAdd")) return;
    const b0 = val("dmB"); if (!b0.trim()) return;
    const ad = addr(); let b = b0;
    if (ad && !b.includes(ad)) b = V.adIn && b.includes(V.adIn) ? b.replace(V.adIn, ad) : addrIn(b, ad);
    if (ad) V.adIn = ad;
    if (!V.optOff) { // 文が英語のまま（AI がまだ書いていない）なら、案内も英語だけ
      const L = val("dmL") || "English", NL = /[^\u0000-\u036f\u1e00-\u206f\u20a0-\u22ff]/; let l1 = ""; try { l1 = String(W.v79obOptText(L) || "").split("\n")[0]; } catch (e) { /* 無い版 */ }
      b = W.v79obOptAdd(b, NL.test(l1) && !NL.test(b) ? "English" : L);
    }
    if (b !== b0) { V.self = 1; try { setV("dmB", b); } finally { V.self = 0; } cnt("fin"); }
    V.hadOpt = hasOpt(b);
  }
  function drawFirst() {
    if (!on("first") || !first()) return;
    fin();
    if (addr() || $("v127ad")) return;
    const s = $("dmS"), lb = s && s.previousElementSibling; if (!lb) return;
    lb.insertAdjacentHTML("beforebegin", `<div id="v127ad" data-noi18n="1"><p class="lbl" style="margin-top:10px">${E(M("会社の住所（英語・メールの最後に入ります。1回入れると覚えます）", "Company address (in English, added at the end; saved for next time)", "公司地址（英文，加在邮件末尾，只需输入一次）", "Dirección de la empresa (en inglés, al final del correo; se guarda)"))}</p><input class="sel" id="v127adI" maxlength="160" placeholder="1-2-3 Example, Chuo-ku, Tokyo 100-0001, Japan" style="width:100%;box-sizing:border-box"></div>`);
    const i = $("v127adI");
    i.addEventListener("change", () => { try { const v = i.value.replace(/\s+/g, " ").trim(); if (!v) return; const t = ten(); if (t) { t.v79sig = Object.assign({}, sig(), { addr: v }); save(); } fin(); } catch (e) { err("ad", e); } });
  }
  function reOpt() { // 言語を替えた：案内の1行も、その言語に
    if (!on("first") || !first() || V.optOff) return;
    let b = val("dmB"); optLines().forEach((l) => { b = b.split(l).join(""); });
    V.self = 1; try { setV("dmB", b.replace(/\n{3,}/g, "\n\n").replace(/\s+$/, "")); } finally { V.self = 0; }
    fin();
  }
  const focus = (s) => () => { if (fn("v33CkFocus")) W.v33CkFocus(s); };
  if (fn("v33CkMail")) {
    const o = W.v33CkMail;
    W.v33CkMail = function (c) {
      const R = o.apply(this, arguments);
      try {
        const A = [], cp = V.cp || {};
        if (c && c.to && stopped(c.to, ths()[String(cp.id || "")])) A.push({ lv: "red", t: M("配信停止の依頼が来ている相手です", "This buyer asked to stop receiving e-mails", "该对方已要求停止接收邮件", "Este comprador pidió no recibir más correos"), how: stopMsg(), go: focus("#dmTo") });
        if (on("first") && c && (c.real || V.softNow) && first()) {
          if (!addr()) A.push({ lv: "red", t: M("会社の住所が入っていません", "Your company address is missing", "缺少公司地址", "Falta la dirección de su empresa"), how: M("米国・カナダ・日本などでは、営業メールに会社の住所が要ります。1回入れると、次からは自動で入ります", "The US, Canada, Japan and others require a company address in sales e-mails. Enter it once and it is added from then on", "美国、加拿大、日本等要求营销邮件写明公司地址。输入一次后会自动加入", "EE. UU., Canadá, Japón y otros exigen la dirección de la empresa. Escríbala una vez y se añadirá siempre"), go: focus("#v127adI") });
          if (!hasOpt(c.body)) A.push({ lv: "yel", t: M("配信停止の案内がありません", "There is no unsubscribe line", "没有退订说明", "Falta la línea para darse de baja"), how: M("初めての相手には入れてください（取引のある相手なら、無くてもかまいません）", "Keep it for first-time contacts (not needed for existing customers)", "首次联系时请保留（已有交易的对方可省略）", "Inclúyala en el primer contacto (no hace falta con clientes actuales)"), go: focus("#dmB") });
          if (typeof V.name === "string" && !/^[\x20-\x7e]*[A-Za-z][\x20-\x7e]*$/.test(V.name)) A.push({ lv: "yel", t: M("差出人の会社名が、英語ではありません", "Your sender name is not in English", "发件公司名不是英文", "El nombre del remitente no está en inglés"), how: F(M("相手には「{n}」と表示されます。英語の会社名の登録を STANDAGE に頼んでください（このまま送ることもできます）", "The buyer will see “{n}”. Ask STANDAGE to register your English company name (you can still send)", "对方将看到“{n}”。请联系 STANDAGE 登记英文公司名（也可直接发送）", "El comprador verá «{n}». Pida a STANDAGE que registre el nombre en inglés (puede enviar igualmente)"), { n: V.name || "Trade Cloud AI Agent" }), go: focus("#dmS") });
          const B = W.V127BUY, de = B && typeof B.deNeed === "function" ? B.deNeed(cp.cty, null) : null;
          if (de) A.push({ lv: "yel", t: F(M("{c} は、会社あてでも、先に相手の同意が要る国です（{n}）", "{c} requires prior consent even for business e-mails ({n})", "{c} 即使对企业也需事先同意（{n}）", "{c} exige consentimiento previo incluso a empresas ({n})"), { c: cp.cty, n: de.nm || "" }), how: M("取引のある相手・同意をもらった相手なら、確かめて送れます。初めての相手には、問い合わせフォーム・電話・展示会を使ってください", "You can send to existing customers or those who agreed. For first contacts use their form, phone or trade shows", "已有交易或已同意的对方可确认后发送。首次联系请使用表单、电话或展会", "Puede enviar a clientes o a quien aceptó. En el primer contacto use su formulario, teléfono o ferias"), go: focus("#dmTo") });
        }
        return A.length ? (fn("v33CkSort") ? W.v33CkSort(A.concat(R)) : A.concat(R)) : R;
      } catch (e) { err("ck", e); return R; }
    };
  }

  /* ───── qa-14・15：メールソフト ───── */
  const LONG = 1900; // これより長い mailto: は、開けない・途中で切れるおそれ（本文をコピーして渡す）
  V.mailto = function (to, subj, body) { // {url, long}
    const crlf = (s) => encodeURIComponent(String(s || "").replace(/\r\n?/g, "\n").replace(/\n/g, "\r\n"));
    const h = "mailto:" + encodeURIComponent(to || "").replace(/%40/g, "@") + "?subject=" + encodeURIComponent(subj || "");
    const u = h + "&body=" + crlf(body);
    return u.length > LONG ? { url: h, long: 1 } : { url: u, long: 0 };
  };
  const copy = (s) => { try { if (navigator.clipboard) navigator.clipboard.writeText(s).catch(() => {}); } catch (e) { /* 使えない環境 */ } };
  const softMsg = (l) => (l ? M("メールソフトを開きました。本文はコピーしてあるので、貼り付けてから送ってください", "Your mail app is open. The text is copied: paste it and send", "已打开邮件软件。正文已复制，请粘贴后发送", "Se abrió su correo. El texto está copiado: péguelo y envíe") : M("メールソフトを開きました。送ったら［送りました］を押してください", "Your mail app is open. Press “I sent it” after sending", "已打开邮件软件。发送后请点击［已发送］", "Se abrió su correo. Pulse «Ya lo envié» después de enviarlo"));
  function openSoft(o) {
    const m = V.mailto(o.to, o.subj, o.body); if (m.long) copy(o.body);
    cnt("soft"); V.lastUrl = m.url;
    if (!V.dry) try { W.location.href = m.url; } catch (e) { err("soft", e); }
    return m;
  }
  function askSoft(o, at) { // 送ったかを聞く。［送りました］を押すまで、送信済みにしない
    const x = $("v127ms"); if (x) x.remove(); if (!at) return;
    const d = DOC.createElement("div"); d.id = "v127ms"; d.className = "v127m-n"; d.setAttribute("data-noi18n", "1");
    d.innerHTML = `<p>${E(softMsg(o.long))}</p><div class="v127m-a"><button type="button" class="btn" data-v127ms="y">${E(M("送りました", "I sent it", "已发送", "Ya lo envié"))}</button><button type="button" class="btn g" data-v127ms="n">${E(M("まだ送っていない", "Not yet", "尚未发送", "Todavía no"))}</button></div>`;
    at.insertAdjacentElement("afterend", d); d.scrollIntoView({ block: "nearest" });
    d.onclick = (e) => {
      const b = e.target.closest("[data-v127ms]"); if (!b) return; d.remove(); if (b.dataset.v127ms !== "y") return;
      try { W.bmSend(o.id, o.cty, o.biz, o.subj, o.body, o.lang, o.to, { noRelay: 1, mailto: 1 }); W.openDMThread(o.id); if (fn("rDB")) W.rDB(); say(M("送信済みにしました", "Marked as sent", "已标记为已发送", "Marcado como enviado")); } catch (x2) { err("softY", x2); }
    };
  }
  function hookSoft(id, cty, biz) {
    if (!on("soft") || !fn("v33CkGate")) return;
    const b = $("bmMailto"), b2 = $("bmMailto2");
    if (b && !b.dataset.v127) {
      b.dataset.v127 = "1";
      b.onclick = () => W.v33CkGate({ title: "送る前の点検（メール）", what: "メールソフト", sendLabel: "確認してメールソフトで開く", run: () => { V.softNow = 1; try { return W.v33CkMail(W.v33CkMailCtx()); } finally { V.softNow = 0; } }, send: () => {
        const o = { id, cty, biz, to: mailOf(val("dmTo")), subj: val("dmS"), body: val("dmB"), lang: val("dmL") || "English" }; if (!o.body.trim()) return;
        const t = fn("bmTen") ? W.bmTen() : ten(); if (t) t.dmFrom = val("dmFrom").trim();
        o.long = openSoft(o).long; askSoft(o, b.closest(".rw") || b);
      } });
    }
    if (b2 && !b2.dataset.v127) {
      b2.dataset.v127 = "1";
      b2.onclick = () => {
        const ta = $("dmR"), th = ths()[id]; if (!ta || !th) return;
        if (!ta.value.trim()) { say(M("下の返信欄に本文を書いてから押してください", "Write your reply in the box below first", "请先在下方回复栏输入正文", "Escriba primero la respuesta abajo")); ta.focus(); return; }
        const ja = fn("v33CkLangJa") && W.v33CkLangJa(th.lang);
        W.v33CkGate({ title: "送る前の点検（返信）", what: "返信", sendLabel: "確認してメールソフトで開く", run: () => { const f = []; W.v33CkText(f, ta.value, { ja, lang: th.lang, go: focus(ta) }); return W.v33CkSort(f); }, send: () => {
          const m0 = (th.msgs || []).find((x) => x.subj && x.w === "me"), o = { id, cty: th.cty, biz: th.biz, to: th.to || (fn("bmAddr") ? W.bmAddr(id) : ""), subj: "Re: " + ((m0 && m0.subj) || ""), body: ta.value.trim(), lang: th.lang };
          o.long = openSoft(o).long; askSoft(o, $("bmBar"));
        } });
      };
    }
  }
  if (fn("v79obPendOpen")) { // 開拓：メールソフトで開く（送ったかは［送りました］で聞く＝今のまま）
    const o = W.v79obPendOpen;
    W.v79obPendOpen = function (L, run, i, to) {
      if (!on("soft") || !to) return o.apply(this, arguments);
      try {
        const m = L.ap && L.ap.seq[i]; if (!m) return undefined;
        const u = V.mailto(to, m.subj, m.body); copy(u.long ? m.body : m.subj + "\n\n" + m.body); V.lastUrl = u.url;
        if (!V.dry) W.open(u.url, "_blank");
        L.v79pend = { i, at: Date.now(), how: "mailto" }; if (fn("v71obSave")) W.v71obSave();
        if (u.long) setTimeout(() => say(softMsg(1)), 50);
      } catch (e) { err("pend", e); return o.apply(this, arguments); }
      return undefined;
    };
  }
  DOC.addEventListener("click", (e) => { try { const a = on("soft") && e.target && e.target.closest ? e.target.closest('a[href^="mailto:"]') : null; if (!a) return; const h = a.getAttribute("href"); if (/%0A/i.test(h) && !/%0D/i.test(h)) a.setAttribute("href", h.replace(/%0A/gi, "%0D%0A")); } catch (x) { err("a", x); } }, true);

  /* ───── qa-19：中継が使えない環境のボタン ───── */
  function label() {
    if (!on("label") || !relayOff()) return;
    const t = M("記録する（相手には送りません）", "Record only (not sent)", "仅记录（不发送）", "Solo registrar (no se envía)");
    ["dmSend", "dmRgo"].forEach((k) => { const b = $(k); if (b && !b.disabled && b.textContent !== t) { b.textContent = t; b.setAttribute("data-noi18n", "1"); } });
  }
  try { // 「あと n つでバイヤーに送れます」の札（22.12 step）
    const f = W.V112STEP && (W.V112STEP.FORMS || []).find((x) => x && x.id === "dm");
    if (f) {
      const g = f.goal, q = f.f;
      f.goal = () => (on("label") && relayOff() ? ["やりとりに記録できます（この環境では相手に送りません）", "You can record it (not sent in this environment)", "可以记录（此环境不会发送）", "Puede registrarlo (aquí no se envía)"] : typeof g === "function" ? g() : g);
      f.f = () => { const L = q(); try { if (on("first") && $("v127adI") && !relayOff()) L.push({ id: "v127adI", nm: ["会社の住所", "Company address", "公司地址", "Dirección de la empresa"] }); } catch (e) { err("stepf", e); } return L; };
    }
  } catch (e) { err("goal", e); }
  if (fn("bmStatus")) { const o = W.bmStatus; const w = async function () { const r = await o.apply(this, arguments); try { label(); } catch (e) { err("st", e); } return r; }; Object.keys(o).forEach((k) => { w[k] = o[k]; }); W.bmStatus = w; }

  /* ───── qa-03・04・10・12：新しい同期サーバーの答え ───── */
  const fmtB = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + "MB" : Math.max(1, Math.round((+n || 0) / 1024)) + "KB");
  const day = (at) => { try { return fn("bmTime") ? W.bmTime(at) : new Date(at).toLocaleString(); } catch (e) { return ""; } };
  const nm = (th) => { try { const b = fn("myBuyers") ? W.myBuyers().find((x) => x && x.id === th.id) : null; return (b && b.co) || [th.cty, th.biz].filter(Boolean).join(" "); } catch (e) { return ""; } };
  const leadBy = (id) => { try { const o = fn("v79obLeadByMy") ? W.v79obLeadByMy(id) : null; return (o && o.l) || null; } catch (e) { return null; } };
  const metaQ = {};
  if (fn("syncCall")) {
    const o = W.syncCall;
    W.syncCall = function (op, body, opt) {
      if (op === "mail_send" && body && on("stop")) { // スマホ専用の画面・承認・送り直しなど、どの道から送っても止める
        try { const T = ths(), th = Object.keys(T).map((k) => T[k]).find((t) => t && t.key && t.key === body.key); if (stopped(body.to, th)) { cnt("stopSend"); return Promise.resolve({ ok: false, reason: "optout", msg: stopMsg() }); } } catch (e) { err("stopS", e); }
      }
      if (op === "mail_status" && on("srv")) return Promise.resolve(o.apply(this, arguments)).then((r) => { if (r && typeof r.name === "string") V.name = r.name; return r; });
      if (op !== "mail_pull" || !on("srv") || !body) return o.apply(this, arguments);
      const b = Object.assign({}, body, { mail2: 1 }); if (V.man) b.man = 1;
      return Promise.resolve(o.call(this, op, b, opt)).then((r) => {
        try {
          if (r && r.ok && Array.isArray(r.msgs)) {
            const sys = (m) => !!(m && (m.bounce || m.auto)), x = r.msgs.filter(sys);
            r.msgs.forEach((m) => { if (m && !sys(m) && m.msgId && (m.att || m.nk)) metaQ[m.msgId] = { att: m.att, nk: m.nk }; });
            if (x.length) { V.pend = (V.pend || []).concat(x); r = Object.assign({}, r, { msgs: r.msgs.filter((m) => !sys(m)) }); }
          }
        } catch (e) { err("pull", e); }
        return r;
      });
    };
  }
  // 届かなかった知らせ・自動返信を、やりとりに書く（返事の数・商談の段階には数えない）
  function inbox() {
    const x = V.pend || []; V.pend = []; const T = ths(); let ch = 0;
    Object.keys(metaQ).forEach((id) => { Object.keys(T).forEach((k) => (T[k].msgs || []).forEach((m) => { if (m && m.msgId === id) { if (metaQ[id].att) m.att = metaQ[id].att; if (metaQ[id].nk) m.nk = metaQ[id].nk; ch = 1; } })); delete metaQ[id]; });
    x.forEach((b) => {
      const th = Object.keys(T).map((k) => T[k]).find((t) => t && t.key === b.key); if (!th) return;
      const L = (th.v127in = th.v127in || []), why = String(b.body || "").slice(0, 200), at = +b.at || Date.now(); if (L.some((y) => y.id === b.msgId)) return; ch = 1;
      if (b.auto) { L.push({ id: b.msgId, k: "auto", at, from: mailOf(b.from), body: String(b.body || "").slice(0, 600) }); cnt("auto"); return; }
      const cc = !!(b.to && th.to && String(b.to).toLowerCase() !== String(th.to).toLowerCase());
      const me = [...(th.msgs || [])].reverse().find((m) => m && m.w === "me" && m.st === "sent" && (+m.at || 0) <= at + 60000);
      L.push({ id: b.msgId, k: b.temp ? "temp" : cc ? "cc" : "bounce", at, to: b.to || th.to || "", why, m: me ? +me.at || 0 : 0 }); cnt("bounce");
      if (b.temp || cc) return;
      if (me) { me.st = "bounced"; me.err = why; }
      const l = leadBy(th.id); if (l) { l.v127b = { addr: mailOf(b.to || th.to).toLowerCase(), at, why }; try { if (fn("v79obCloseFollow")) W.v79obCloseFollow(l, "届かない"); } catch (e) { err("lead", e); } }
      const t = ten(); if (t) { t.dmNotifs = [{ t: fn("dmNow") ? W.dmNow() : "", txt: F(M("{b} へのメールが届きませんでした。宛先を直して、送り直してください", "The e-mail to {b} was not delivered. Correct the address and send again", "发给 {b} 的邮件未送达。请更正收件人后重新发送", "El correo a {b} no llegó. Corrija la dirección y reenvíe"), { b: nm(th) }), id: th.id, cty: th.cty, biz: th.biz }].concat(t.dmNotifs || []).slice(0, 12); }
      say(F(M("📮 {b} へのメールが届きませんでした（宛先を確かめてください）", "📮 The e-mail to {b} was not delivered (check the address)", "📮 发给 {b} 的邮件未送达（请确认收件人）", "📮 El correo a {b} no llegó (compruebe la dirección)"), { b: nm(th) }));
    });
    if (ch) { save(); try { if (fn("updateBell")) W.updateBell(); const pn = $("pn"), id = pn && pn.dataset.dmid; if (dwOpen() && $("dmThread") && id && T[id]) W.openDMThread(id); const S = W.V110MOB; if (S && S.st && typeof S.isSp === "function" && S.isSp()) { S.st.sig = ""; S.paint(true); } } catch (e) { err("inb", e); } }
    return ch;
  }
  if (fn("bmPull")) { const o = W.bmPull; W.bmPull = async function (man) { V.man = man ? 1 : 0; let p; try { p = o.apply(this, arguments); } finally { V.man = 0; } const r = await p; try { if (on("srv")) inbox(); } catch (e) { err("inbox", e); } return r; }; }
  if (fn("bmChip")) { const o = W.bmChip; W.bmChip = function (m) { if (on("srv") && m && m.w === "me" && m.st === "bounced") return `<span class="p no" data-noi18n>❌ ${E(M("届きませんでした", "Not delivered", "未送达", "No entregado"))}</span>`; return o.apply(this, arguments); }; }
  function row(x) {
    const p = (s, more) => `<p>${E(s)}${more ? "\n" + E(more) : ""}</p>`;
    if (x.k === "auto") return `<div class="v127m-n">${p(F(M("🕒 不在の自動返信が届きました（{d}）。返事はまだです", "🕒 Automatic out-of-office reply ({d}). No real answer yet", "🕒 收到自动回复（{d}），对方尚未真正回复", "🕒 Respuesta automática ({d}). Aún no hay respuesta real"), { d: day(x.at) }), x.body)}</div>`;
    if (x.k === "temp") return `<div class="v127m-n w">${p(F(M("⏳ {a} に、まだ届いていません。相手のメールサーバーへ自動でやり直しています（{d}）", "⏳ Not delivered to {a} yet. The mail server keeps trying ({d})", "⏳ 尚未送达 {a}，邮件服务器正在自动重试（{d}）", "⏳ Aún no llegó a {a}. El servidor sigue intentándolo ({d})"), { a: x.to, d: day(x.at) }))}</div>`;
    if (x.k === "cc") return `<div class="v127m-n w">${p(F(M("控え（CC）の {a} には届きませんでした。相手への送信には影響ありません", "The copy (CC) to {a} was not delivered. The buyer is not affected", "抄送 {a} 未送达，不影响发给对方的邮件", "La copia (CC) a {a} no llegó. No afecta al comprador"), { a: x.to }))}</div>`;
    return `<div class="v127m-n ng">${p(F(M("❌ {a} に届きませんでした（{d}）", "❌ Not delivered to {a} ({d})", "❌ 未送达 {a}（{d}）", "❌ No llegó a {a} ({d})"), { a: x.to, d: day(x.at) }), x.why)}${x.ok ? "" : `<div class="v127m-a"><input class="sel" type="email" value="${E(x.to)}" aria-label="${E(M("正しい宛先", "Correct address", "正确的收件人", "Dirección correcta"))}"><button type="button" class="btn" data-v127fix="${E(x.id)}">${E(M("この宛先に送り直す", "Resend to this address", "重新发送到此地址", "Reenviar a esta dirección"))}</button></div>`}</div>`;
  }
  function drawIn(id) {
    const c = $("dmThread"), th = ths()[id]; if (!c || !th) return;
    [...c.children].slice(0, (th.msgs || []).length).forEach((b, i) => {
      const m = th.msgs[i], inner = b.lastElementChild; if (!m || !inner || !Array.isArray(m.att) || !m.att.length || inner.querySelector(".v127at")) return;
      inner.insertAdjacentHTML("beforeend", `<div class="v127at" data-noi18n>${m.att.map((a, j) => `<button type="button" class="btn g" data-v127at="${E(m.msgId)}|${j}">📎 ${E(a.n)}（${E(fmtB(a.s))}）${E(M("を開く", " – open", " 打开", " – abrir"))}</button>`).join("")}</div>`);
    });
    const L = (th.v127in || []).slice(-6);
    L.forEach((x) => { const d = DOC.createElement("div"); d.className = "v127in" + (x.k === "auto" ? "" : " me"); d.setAttribute("data-noi18n", "1"); d.innerHTML = row(x); c.appendChild(d); });
    if (L.length) c.scrollTop = c.scrollHeight;
  }
  function fix(id, xid, to) { // 宛先を直して、届かなかった文を送り直す
    const th = ths()[id], x = th && (th.v127in || []).find((y) => y.id === xid), a = mailOf(to); if (!x) return;
    if (!a) { say(M("宛先は name@company.com の形で入れてください", "Enter the address as name@company.com", "请按 name@company.com 的格式输入", "Escriba la dirección como nombre@empresa.com")); return; }
    if (a.toLowerCase() === String(x.to).toLowerCase()) { say(M("前と同じ宛先です。正しい宛先に直してください", "This is the same address. Please correct it", "与之前的收件人相同，请更正", "Es la misma dirección. Corríjala")); return; }
    const m = (th.msgs || []).find((y) => y.w === "me" && (+y.at || 0) === x.m) || [...(th.msgs || [])].reverse().find((y) => y.w === "me" && y.st === "bounced"); if (!m) return;
    const old = String(x.to); x.ok = 1; th.to = a;
    try {
      const b = fn("myBuyers") ? W.myBuyers().find((y) => y && y.id === id) : null;
      if (b) { const s = String(b.contact || ""), i = s.toLowerCase().indexOf(old.toLowerCase()); b.contact = i >= 0 ? s.slice(0, i) + a + s.slice(i + old.length) : a; if (fn("mybSave")) W.mybSave(); }
      const l = leadBy(id); if (l) { l.contact = a; delete l.v127b; if (fn("v71obSave")) W.v71obSave(); }
    } catch (e) { err("fix", e); }
    save(); cnt("fix"); W.bmSend(id, th.cty, th.biz, m.subj || "", m.body, th.lang, a); W.openDMThread(id);
  }
  async function openAtt(key, b) {
    const [id, i] = String(key).split("|"), t0 = b.textContent; let stok = ""; try { stok = (W.V62S && W.V62S.st) || ""; } catch (e) { /* 無い版 */ }
    b.disabled = true; b.textContent = M("受け取っています…", "Downloading…", "正在接收…", "Descargando…");
    try {
      const r = await W.syncCall("mail_att", { kid: kid(), stok, msgId: id, i: +i }, { timeout: 60000 });
      if (!r || !r.ok) { const e = new Error(""); e.u = (r && r.msg) || ""; throw e; }
      const s = atob(r.b64), u = new Uint8Array(s.length); for (let k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
      const a = DOC.createElement("a"); a.href = URL.createObjectURL(new Blob([u], { type: "application/octet-stream" })); a.download = r.n || "file"; DOC.body.appendChild(a); V.lastAtt = { n: a.download, s: u.length }; a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000); cnt("att");
    } catch (e) { say((lang() === 0 && e && e.u) || M("添付を受け取れませんでした。少し待って、もう一度押してください", "Could not get the attachment. Wait a moment and try again", "无法接收附件，请稍后再试", "No se pudo obtener el adjunto. Inténtelo de nuevo")); } finally { b.disabled = false; b.textContent = t0; }
  }
  if (fn("v79obGate")) { const o = W.v79obGate; W.v79obGate = function (L) { try { if (on("srv") && L && L.v127b && fn("v79obEmail") && String(W.v79obEmail(L)).toLowerCase() === L.v127b.addr) return { k: "bounce", t: F(M("前に届かなかった宛先です（{a}）。宛先を直してから送ってください", "This address bounced before ({a}). Correct it first", "该收件人之前未能送达（{a}），请先更正", "Esta dirección falló antes ({a}). Corríjala primero"), { a: L.v127b.addr }) }; } catch (e) { err("gate", e); } return o.apply(this, arguments); }; }
  if (fn("v71obNext")) { const o = W.v71obNext; W.v71obNext = function (L) { try { if (on("srv") && L && L.v127b && !L.optout) return { k: "end", t: F(M("宛先に届きませんでした（{a}）：やり取りを開いて、宛先を直して送り直す", "Not delivered ({a}): open the conversation, correct the address and resend", "未送达（{a}）：打开往来记录，更正收件人后重新发送", "No entregado ({a}): abra la conversación, corrija la dirección y reenvíe"), { a: L.v127b.addr }) }; } catch (e) { err("next", e); } return o.apply(this, arguments); }; }
  if (fn("v71obStTxt")) { const o = W.v71obStTxt; W.v71obStTxt = function (L) { try { if (on("srv") && L && L.v127b) return M("届きませんでした", "Not delivered", "未送达", "No entregado"); } catch (e) { err("st2", e); } return o.apply(this, arguments); }; }
  try { // スマホ専用の画面：添付の名前・届かなかった印を、その文の時刻の行に
    const L = W.V110MOB_LOGIC;
    if (L && typeof L.buyerThreads === "function") {
      const o = L.buyerThreads;
      L.buyerThreads = function () {
        const R = o.apply(this, arguments);
        try { const T = ths(); if (on("srv") && Array.isArray(R)) R.forEach((x) => { const th = T[x.id]; if (th) (th.msgs || []).filter(Boolean).forEach((m, i) => { const y = x.msgs[i]; if (!y) return; if (m.att && m.att.length) y.t = "📎 " + m.att.map((a) => a.n).join("・") + M("（パソコンの画面で開けます）　", " (open on a PC) ", "（请在电脑上打开）　", " (ábralo en un PC) ") + y.t; if (m.st === "bounced") y.t = "❌ " + M("届きませんでした", "Not delivered", "未送达", "No entregado") + "　" + y.t; }); }); } catch (e) { err("mob", e); }
        return R;
      };
    }
  } catch (e) { err("mobW", e); }

  /* ───── 開いた時・押した時 ───── */
  if (fn("openDM")) {
    const o = W.openDM;
    W.openDM = function (id, cty, biz) {
      V.optOff = false; V.adIn = ""; V.cp = { id, cty, biz };
      const r = o.apply(this, arguments);
      try {
        if (first()) {
          drawFirst(); hookSoft(id, cty, biz); label();
          const b = $("dmB"), l = $("dmL");
          if (!b.dataset.v127) { b.dataset.v127 = "1"; b.addEventListener("input", (e) => { const h = hasOpt(b.value); if (e.isTrusted && !V.self && V.hadOpt && !h) V.optOff = true; V.hadOpt = h; }); }
          if (l && !l.dataset.v127) { l.dataset.v127 = "1"; l.addEventListener("change", () => setTimeout(() => { try { reOpt(); } catch (e) { err("lang", e); } }, 0)); }
          ["dmGen", "dmAI"].forEach((k) => { const g = $(k); if (g && typeof g.onclick === "function" && !g.dataset.v127) { g.dataset.v127 = "1"; const c = g.onclick; g.onclick = async function () { const x = await c.apply(this, arguments); try { fin(); } catch (e) { err("gen", e); } return x; }; } });
        }
      } catch (e) { err("odm", e); }
      return r;
    };
  }
  if (fn("openDMThread")) { const o = W.openDMThread; W.openDMThread = function (id) { const r = o.apply(this, arguments); try { if ($("dmThread")) { if (on("srv")) drawIn(id); hookSoft(id); label(); } } catch (e) { err("odt", e); } return r; }; }
  DOC.addEventListener("click", (e) => {
    try {
      const t = e.target && e.target.closest ? e.target : null; if (!t) return;
      if (t.closest("#dmSend,#bmMailto")) { const i = $("v127adI"); if (i && i.value.trim() && !addr()) i.dispatchEvent(new Event("change")); fin(); } // 押した時に、住所と案内を本文に入れてから点検へ
      const pn = $("pn"), id = (pn && pn.dataset.dmid) || "";
      if (t.closest("#dmRgo,#bmMailto2,#v72ok")) { const th = id && ths()[id]; if (th && stopped(th.to || (fn("bmAddr") ? W.bmAddr(id) : ""), th)) { e.preventDefault(); e.stopImmediatePropagation(); cnt("stop"); say(stopMsg()); return; } }
      const f = t.closest("[data-v127fix]"); if (f) { const i = f.parentElement.querySelector("input"); fix(id, f.dataset.v127fix, i && i.value); return; }
      const a = t.closest("[data-v127at]"); if (a) openAtt(a.dataset.v127at, a);
    } catch (x) { err("click", x); }
  }, true);
  try {
    const st = DOC.createElement("style"); st.id = "v127mail-css";
    st.textContent = `.v127m-n{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:10px;font-size:16px;line-height:1.7;color:#14223a;background:#eef4fb;border:1px solid #bcd0e8}
.v127m-n.ng{background:#fdeeee;border-color:#e6a3a3}.v127m-n.w{background:#fff5e0;border-color:#e3bd6b}.v127m-n p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.v127m-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.v127m-a .btn,.v127at .btn{box-sizing:border-box;height:auto!important;min-height:46px!important;font-size:16px;white-space:normal;text-align:left}
.v127m-a input{flex:1 1 240px;min-width:0;min-height:46px;box-sizing:border-box;font-size:16px}.v127at{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.v127in{display:flex;margin:0 0 10px}.v127in.me{justify-content:flex-end}#v127ms{margin:10px 0}#v127ad .lbl{font-size:16px}#v127adI{min-height:46px;font-size:16px}
@media (max-width:767px){.v127m-n,.v127m-a .btn,.v127m-a input,.v127at .btn,#v127ad .lbl,#v127adI{font-size:17px}}`;
    (DOC.head || DOC.documentElement).appendChild(st);
  } catch (e) { err("css", e); }
})();
