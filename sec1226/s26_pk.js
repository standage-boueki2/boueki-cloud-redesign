(function () {
  "use strict";
  var W = window, D = document, N = navigator;
  if (W.__S26PK || typeof W.syncCall !== "function") return;
  var P = (W.__S26PK = { v: "s26-pk-1", err: [] }), MK = "bc20_s26pk", L = null, CH = {}, NM = null, busy = 0, seen = null;
  function nop() {  }
  function bad(k, e) { if (P.err.length < 20) P.err.push(k + ":" + String((e && (e.name || e.message)) || e).slice(0, 60)); }
  var TX = {
    enter: ["パスキーで入る", "Log in with a passkey", "用通行密钥登录", "Entrar con clave de acceso"],
    wait: ["確かめています…", "Checking…", "正在确认…", "Comprobando…"],
    nt: ["パスキーで確かめます", "Confirm with your passkey", "用通行密钥确认", "Confirme con su clave de acceso"],
    nb: ["この管理者のログインには、パスキー（端末の顔・指・PIN）が要ります。「パスキーで続ける」を押して、端末の案内どおりに進んでください。", "This admin account needs a passkey (your device's face, fingerprint or PIN). Press “Continue with passkey” and follow your device.", "此管理员登录需要通行密钥（设备的面容・指纹・PIN）。请按“用通行密钥继续”，并按设备提示操作。", "Esta cuenta de administrador necesita una clave de acceso (rostro, huella o PIN del dispositivo). Pulse «Continuar» y siga las indicaciones."],
    go: ["パスキーで続ける", "Continue with passkey", "用通行密钥继续", "Continuar"],
    no: ["やめる", "Cancel", "取消", "Cancelar"],
    stop: ["パスキーを確かめられませんでした（途中でやめた・時間切れ・この端末に登録が無い、のどれかです）。もう一度お試しください。", "The passkey was not confirmed (cancelled, timed out, or not registered on this device). Please try again.", "未能确认通行密钥（已取消・超时・或此设备未登记）。请重试。", "No se confirmó la clave (cancelada, tiempo agotado o no registrada en este dispositivo). Inténtelo de nuevo."],
    nosup: ["このブラウザーでは、パスキーを使えません。パスキーを登録した端末の Chrome・Edge・Safari で開いてください。", "Passkeys do not work in this browser. Open this page in Chrome, Edge or Safari on the device with your passkey.", "此浏览器不支持通行密钥。请在已登记的设备上用 Chrome・Edge・Safari 打开。", "Este navegador no admite claves de acceso. Abra la página en Chrome, Edge o Safari en el dispositivo registrado."],
    site: ["この住所（URL）の画面では、パスキーを使えません。いつもの公開サイトを開いてください。", "Passkeys do not work at this address. Please open the usual public site.", "此网址无法使用通行密钥。请打开平时使用的公开网站。", "Las claves no funcionan en esta dirección. Abra el sitio público habitual."],
    net: ["通信できませんでした。通信状況を確認して、もう一度お試しください。", "Could not connect. Check your connection and try again.", "无法连接。请检查网络后重试。", "Sin conexión. Compruebe la red e inténtelo de nuevo."],
    ng: ["パスキーを確かめられませんでした。もう一度お試しください。", "The passkey could not be verified. Please try again.", "未能验证通行密钥。请重试。", "No se pudo verificar la clave. Inténtelo de nuevo."],
    ut: ["もう一度、本人を確かめます", "Confirm it's you", "请再次确认本人", "Confirme que es usted"],
    ub: ["安全のため、登録済みのパスキーで確かめてから進みます。", "For safety, confirm with a passkey you already registered.", "为了安全，请先用已登记的通行密钥确认。", "Por seguridad, confirme con una clave ya registrada."],
    tap: ["端末の案内を出すため、もう一度ボタンを押してください。", "Press the button once more to open your device's prompt.", "请再按一次按钮以显示设备提示。", "Pulse el botón otra vez para abrir la indicación del dispositivo."],
    ct: ["パスキー（端末の顔・指・PIN でログイン）", "Passkeys (log in with face, fingerprint or PIN)", "通行密钥（用面容・指纹・PIN 登录）", "Claves de acceso (rostro, huella o PIN)"],
    nav: ["パスキー", "Passkeys", "通行密钥", "Claves de acceso"],
    cb: ["端末の顔・指・PIN で管理コンソールに入れるようにします。偽のサイトでは使えないので、だまし取られません。登録した後は、パスワードとメールの確認コードだけでは入れなくなります。1台をなくしても入れるように、2台以上での登録をおすすめします。", "Log in to the admin console with your device's face, fingerprint or PIN. A passkey does not work on fake sites. Once registered, a password and an email code alone no longer let you in. Register two or more devices in case you lose one.", "可用设备的面容・指纹・PIN 登录管理控制台。通行密钥在假网站上无效。登记后，仅凭密码和邮件验证码将无法登录。建议登记两台以上设备，以防丢失。", "Entre en la consola con el rostro, la huella o el PIN del dispositivo. No funciona en sitios falsos. Tras registrarla, la contraseña y el código por correo ya no bastan. Registre dos o más dispositivos."],
    lost: ["登録した端末を全部なくしたときは、STANDAGE の担当にご連絡ください。", "If you lose every registered device, contact your STANDAGE representative.", "若丢失全部已登记的设备，请联系 STANDAGE 负责人。", "Si pierde todos los dispositivos, contacte con su responsable de STANDAGE."],
    name: ["名前（あとで見分けるため）", "Name (to tell devices apart)", "名称（便于区分）", "Nombre (para distinguirlos)"],
    add: ["この端末でパスキーを登録", "Register a passkey on this device", "在此设备登记通行密钥", "Registrar una clave en este dispositivo"],
    zero: ["まだ登録がありません。", "No passkeys yet.", "尚未登记。", "Aún no hay claves."],
    at: ["登録", "Registered", "登记", "Registro"], last: ["最後に使った日時", "Last used", "最后使用", "Último uso"], never: ["まだ使っていません", "not used yet", "尚未使用", "sin usar"],
    cur: ["いま使用中", "In use now", "正在使用", "En uso"], syn: ["同じアカウントの端末でも使えます", "Synced to your other devices", "可在同账号的设备上使用", "Sincronizada con sus dispositivos"],
    del: ["外す", "Remove", "移除", "Quitar"], dt: ["このパスキーを外しますか？", "Remove this passkey?", "要移除此通行密钥吗？", "¿Quitar esta clave?"],
    d0: ["外すと、このパスキーでは入れなくなります。", "You will no longer be able to log in with it.", "移除后将无法用它登录。", "Ya no podrá entrar con ella."],
    d1: ["登録が無くなるので、次からはパスワードとメールの確認コードで入ります。", "No passkeys will remain, so you will log in with your password and an email code.", "移除后没有登记，之后将用密码和邮件验证码登录。", "No quedará ninguna; entrará con contraseña y código por correo."],
    d2: ["いまの画面で使っているパスキーです。外すと、すぐにログアウトします。", "This screen is using it. Removing it logs you out.", "当前画面正在使用它。移除后会立即退出登录。", "Esta pantalla la está usando. Al quitarla se cerrará la sesión."],
    done: ["登録しました。次からは「パスキーで入る」で入れます（同じ人のほかの画面は、ログアウトになりました）。", "Registered. Next time, use “Log in with a passkey”. Your other screens were logged out.", "已登记。下次可用“用通行密钥登录”（同一人的其他画面已退出）。", "Registrada. La próxima vez use «Entrar con clave de acceso». Sus otras pantallas se cerraron."],
    gone: ["外しました。", "Removed.", "已移除。", "Quitada."], back: ["パスキーで戻る", "Unlock with passkey", "用通行密钥解锁", "Desbloquear con clave"],
    ot: ["ログインし直してください", "Please log in again", "请重新登录", "Vuelva a entrar"], ob: ["いま使っていたパスキーを外したので、この画面は終わりです。", "You removed the passkey this screen was using.", "已移除当前画面使用的通行密钥。", "Quitó la clave que usaba esta pantalla."], og: ["ログイン画面へ", "Go to login", "前往登录", "Ir al acceso"],
    r_old: ["時間が経ちました。もう一度お試しください。", "It took too long. Please try again.", "已超时。请重试。", "Tardó demasiado. Inténtelo de nuevo."],
    r_first: ["", "For safety, the first registration must be within 30 minutes of logging in. Log out, log in again, then register.", "为了安全，首次登记须在登录后30分钟内进行。请退出后重新登录再登记。", "Por seguridad, el primer registro debe hacerse en los 30 minutos tras entrar. Salga, vuelva a entrar y registre."],
    r_full: ["登録できるのは5つまでです。使っていないものを外してから登録してください。", "You can register up to 5. Remove one you do not use first.", "最多可登记5个。请先移除不用的。", "Máximo 5. Quite primero una que no use."],
    r_dup: ["この端末には、もうパスキーが登録されています。", "This device already has a registered passkey.", "此设备已登记通行密钥。", "Este dispositivo ya tiene una clave registrada."],
    r_mail: ["", "Registration is not possible now (the notice email cannot be sent, or today's limit was reached). Please try tomorrow.", "现在无法登记（无法发送通知邮件，或已达到今天的上限）。请明天再试。", "Ahora no se puede registrar (no se puede enviar el aviso por correo o se alcanzó el límite de hoy). Inténtelo mañana."],
    r_em: ["", "You cannot register with this way of logging in. Log out, then log in with your email address and password. If you are also a master admin, choose “STANDAGE マスター”.", "以此方式登录无法登记。请退出后用邮箱和密码登录。兼任主管理员的人请选择“STANDAGE マスター”。", "Con esta forma de acceso no puede registrar. Salga y entre con correo y contraseña. Si también es administrador maestro, elija «STANDAGE マスター»."]
  };
  function lang() { try { return Math.max(0, ["ja", "en", "zh", "es"].indexOf(I18N.lang)); } catch (e) { return 0; } }
  function T(k) { return TX[k][lang()] || TX[k][0]; }
  var RSN = { pk_bad: "ng", none: "ng", count: "ng", pk_old: "r_old", used: "r_old", full: "r_full", dup: "r_dup", mail: "r_mail", em: "r_em", fresh: "r_first" };
  function say(e) {
    if (e && e.r) { var k = RSN[e.r.reason]; return (lang() && k ? T(k) : e.r.msg) || (k && T(k)) || T("ng"); }
    var n = String((e && e.name) || ""); bad("say", e);
    return T(/^(?:NotAllowed|Abort|Timeout)Error$/.test(n) ? "stop" : n === "InvalidStateError" ? "r_dup" : n === "SecurityError" ? "site" : /^(?:NotSupported|Constraint)Error$/.test(n) ? "nosup" : "net");
  }
  function no(r) { var e = new Error("pk"); e.r = r || {}; return e; }
  function el(t, a, c) { var e = D.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === "text") e.textContent = a[k]; else if (k === "click") e.addEventListener("click", a[k]); else e.setAttribute(k, a[k]); }); (c || []).forEach(function (x) { if (x) e.appendChild(x); }); return e; }
  function b64(b) { var u = new Uint8Array(b), s = "", i; for (i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function un(s) { s = atob(String(s).replace(/-/g, "+").replace(/_/g, "/")); var u = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function able() { try { return W.isSecureContext && W.top === W.self && typeof W.PublicKeyCredential === "function" && !!N.credentials && typeof N.credentials.get === "function" && typeof N.credentials.create === "function"; } catch (e) { return false; } }
  function mark(v) { seen = v; try { if (v) localStorage.setItem(MK, "1"); else localStorage.removeItem(MK); } catch (e) { bad("mark", e); } }
  function marked() { if (seen === null) { try { seen = localStorage.getItem(MK) === "1"; } catch (e) { seen = false; } } return seen; }
  function tok(any) { try { return SES && SES.t === "admin" && (any || cur === "adm") && /^tk:/.test(SES.apw) ? SES.apw : ""; } catch (e) { return ""; } }
  var sc0 = W.syncCall;
  function call(op, b) { return sc0(op, Object.assign({ dev: W.syncDev() }, b), { timeout: 45000 }); }
  function chal(use) {
    var pw = use === "login" ? undefined : tok(1), c = CH[use], t = Date.now();
    if (!c || c.pw !== pw || t - c.t > 240000) { c = CH[use] = { t: t, pw: pw }; c.p = call("pk_chal", { use: use, pw: pw }).then(function (r) { if (!r || !r.ok) { if (CH[use] === c) CH[use] = null; } return r; }, function (e) { if (CH[use] === c) CH[use] = null; throw e; }); }
    return c.p;
  }
  async function device(kind, o, sig) {
    var f = function (s) { return N.credentials[kind]({ publicKey: o, signal: s }); }, t = Date.now(), k;
    try { return await f(sig); } catch (e) { if (sig || !e || e.name !== "NotAllowedError" || Date.now() - t > 800 || !N.userActivation || N.userActivation.isActive) throw e; }
    k = await dlg({ t: T("ut"), b: T("tap"), go: T("go"), run: f }); if (!k) throw no({ msg: T("stop") }); return k;
  }
  async function sign(use, sig) {
    var c = await chal(use), o, k, r; if (!c || !c.ok) throw no(c);
    o = { challenge: un(c.ch), rpId: c.rp, userVerification: "required", timeout: 120000 }; if (c.ids) o.allowCredentials = c.ids.map(function (i) { return { type: "public-key", id: un(i) }; });
    k = await device("get", o, sig); r = k.response; CH[use] = null;
    return { ct: c.ct, id: k.id, uh: r.userHandle && r.userHandle.byteLength ? b64(r.userHandle) : "", ad: b64(r.authenticatorData), cd: b64(r.clientDataJSON), sg: b64(r.signature) };
  }
  async function login(as, sig) {
    var b = await sign("login", sig), r; if (as) b.as = as; r = await call("pk_auth", b);
    if (r && r.reason === "choose_adm") { b.as = await W.v65authChooseAdm(r.co || ""); if (!b.as) throw no({ msg: T("stop") }); r = await call("pk_auth", b); }
    if (!r || !r.ok || !/^tk:/.test(String(r.tok || ""))) throw no(r); mark(true); return r;
  }
  async function again(sig) { var b = await sign("up", sig), r; b.pw = tok(1); r = await call("pk_auth", b); if (!r || !r.ok) throw no(r); return r; }
  function dlg(o) {
    return new Promise(function (res) {
      var old = D.getElementById("s26pk-ov"); if (old) old.__no();
      css(); var bk = D.activeElement, ac = new AbortController(), m = el("p", { class: "s26pk-m", id: "s26pk-m", role: "alert" }), go = el("button", { type: "button", class: "btn", id: "s26pk-go", text: o.go, click: press }), x = o.solo ? null : el("button", { type: "button", class: "btn g", id: "s26pk-no", text: T("no"), click: function () { fin(null); } });
      var v = el("div", { id: "s26pk-ov", role: "dialog", "aria-modal": "true", "aria-labelledby": "s26pk-t", "data-noi18n": "1" }, [el("div", { class: "s26pk-c" }, [el("h3", { id: "s26pk-t", text: o.t }), el("p", { text: o.b }), m, el("div", { class: "s26pk-r" }, [x, go])])]);
      function fin(r) { v.remove(); ac.abort(); try { if (bk && bk.isConnected) bk.focus(); } catch (e) { bad("focus", e); } res(r); }
      function press() {
        if (go.disabled) return; if (!o.run) return fin(true);
        go.disabled = true; m.className = "s26pk-m s26pk-w"; m.textContent = T("wait");
        o.run(ac.signal).then(function (r) { if (v.isConnected) fin(r); }, function (e) { go.disabled = false; m.className = "s26pk-m"; m.textContent = say(e); if (v.isConnected) go.focus(); });
      }
      v.__no = function () { fin(null); };
      v.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && x) { e.stopPropagation(); fin(null); }
        if (e.key === "Tab") { var a = [x, go].filter(function (b) { return b && !b.disabled; }), i = a.indexOf(D.activeElement); e.preventDefault(); if (a.length) a[(i + (e.shiftKey ? a.length - 1 : 1)) % a.length].focus(); }
      });
      D.body.appendChild(v); setTimeout(function () { if (v.isConnected) go.focus(); }, 30);
    });
  }
  function css() {
    if (D.getElementById("s26pk-css")) return;
    D.head.appendChild(el("style", { id: "s26pk-css", text: "#s26pk-ov{position:fixed;inset:0;z-index:329;background:rgba(20,26,34,.55);display:grid;place-items:center;padding:16px;box-sizing:border-box}#s26pk-ov .s26pk-c{width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;background:var(--surface,#fff);color:var(--ink,#1a2230);border:1px solid var(--line,#d9dde3);border-radius:14px;padding:22px 22px 18px}#s26pk-ov h3{font-size:16px;margin:0}#s26pk-ov p{font-size:13px;line-height:1.8;margin:8px 0 0;overflow-wrap:anywhere;white-space:pre-line}#s26pk-ov .s26pk-r{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#s26pk-ov .s26pk-r .btn{flex:1 1 auto;min-height:44px;white-space:nowrap!important;padding-left:14px!important;padding-right:14px!important}.s26pk-m{min-height:1.8em;font-weight:600;color:var(--crit,#b3261e)!important}.s26pk-m.s26pk-w{color:var(--ink-2,#4a5463)!important}.s26pk-m.s26pk-k{color:var(--good,#1e7b4a)!important}#s26pk-in{width:100%;margin-top:12px;min-height:44px}html body #lgv#lgv#lgv.lg29 #s26pk-in{margin-top:12px!important}#s26pk-card{margin-bottom:11px}#s26pk-card>h3+.nn{margin-bottom:10px}#s26pk-card .s26pk-i{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between;border-top:1px solid var(--line,#d9dde3);padding:9px 0}#s26pk-card .s26pk-i>div{flex:1 1 200px;min-width:0;overflow-wrap:anywhere;line-height:1.7}#s26pk-card .s26pk-f{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;border-top:1px solid var(--line,#d9dde3);padding-top:11px;margin-top:2px}#s26pk-card .s26pk-f label{flex:1 1 200px;font-size:11.5px;min-width:0}#s26pk-card .s26pk-f input{display:block;width:100%;box-sizing:border-box;margin-top:4px;min-height:38px}#s26pk-card .s26pk-f .btn{min-height:38px}#s26pk-card .s26pk-m{font-size:12.5px;line-height:1.7;margin:8px 0 0}#s26pk-un{margin-top:8px;width:100%}" }));
  }
  async function enter() {
    if (P.busy) return; P.busy = 1;
    try {
      W.v65authErr("☁ " + T("wait"), 1); var r = await login(""); W.v65authErrHide();
      if (r.role === "co") W.v57CoEnter(r); else W.v42AdminEnter(r.tok);
    } catch (e) { W.v65authErr(say(e)); chal("login").catch(nop); } finally { P.busy = 0; }
  }
  W.syncCall = async function (op, body) {
    var r = await sc0.apply(this, arguments), x;
    if (!r || r.ok !== false || r.reason !== "pk" || !/^(?:pw_admin|adm_verify)$/.test(op)) return r;
    if (!able()) return Object.assign({}, r, { msg: T("nosup") });
    chal("login").catch(nop);
    x = await dlg({ t: T("nt"), b: T("nb"), go: T("go"), run: function (s) { return login(op === "adm_verify" ? "co" : (body && body.as) || "", s); } });
    return x || Object.assign({}, r, { msg: T("stop") });
  };
  function paintLogin() {
    var g = D.getElementById("ad-go"), b = D.getElementById("s26pk-in"), t;
    if (!g || !marked() || !able()) { if (b) b.remove(); return; }
    t = T("enter"); if (b && b.parentNode === g.parentNode) { if (b.textContent !== t) b.textContent = t; return; }
    if (b) b.remove(); css(); b = el("button", { type: "button", id: "s26pk-in", class: "btn g lg29-b2", "data-noi18n": "1", "data-ai18n-skip": "1", text: t, click: enter });
    b.addEventListener("pointerdown", function (e) { try { b.setPointerCapture(e.pointerId); } catch (x) { nop(); } });
    g.insertAdjacentElement("afterend", b); chal("login").catch(nop);
  }
  function set(r) { L = { pw: L && L.pw, on: r.on === undefined ? 1 : r.on, items: r.items || [], max: r.max || 5, msg: r.msg || "", st: L && L.st, k: L && L.k }; if (!L.items.length) mark(false); }
  function st(t, k) { if (L) { L.st = t; L.k = k || ""; } paint(); }
  function load() {
    var pw = tok(); if (!pw || !able() || (L && L.pw === pw)) return; var x = (L = { pw: pw });
    call("pk_list", { pw: pw }).then(function (r) { if (L === x && r && r.ok) { set(r); if (L.items.some(function (i) { return i.cur; })) mark(true); paint(); } }, function (e) { if (!/unknown op/i.test(String(e && e.message))) setTimeout(function () { if (L === x) L = null; }, 60000); });
  }
  function when(t) { if (!t) return T("never"); var d = new Date(t), z = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "/" + z(d.getMonth() + 1) + "/" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()); }
  function devName() { var u = N.userAgent, o = /iPhone/.test(u) ? "iPhone" : /iPad/.test(u) || (/Macintosh/.test(u) && N.maxTouchPoints > 1) ? "iPad" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS X/.test(u) ? "Mac" : /CrOS/.test(u) ? "Chromebook" : "PC", b = /Edg/.test(u) ? "Edge" : /Firefox|FxiOS/.test(u) ? "Firefox" : /Chrome|CriOS/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : ""; return o + (b ? "・" + b : ""); }
  function paint() {
    var w = D.getElementById("well"), c = D.getElementById("s26pk-card"), pw = tok(), sg, n, i;
    if (!w || !pw || !L || L.pw !== pw || !L.items || !able()) { if (c) c.remove(); return; }
    sg = JSON.stringify([L.on, L.items, L.max, L.msg, L.st, L.k, busy, lang()]); if (c && w.contains(c) && c.__sg === sg) return; if (NM === null) NM = devName(); css();
    n = el("div", { class: "c", id: "s26pk-card", "data-v84tab": "link", "data-v84nav": T("nav"), "data-noi18n": "1", "data-ai18n-skip": "1" }, [el("h3", { text: T("ct") }), el("p", { class: "nn", text: T("cb") })]);
    if (!L.on) n.appendChild(el("p", { class: "s26pk-m s26pk-w", text: (lang() ? T("r_em") : L.msg) || T("r_em") }));
    else {
      if (!L.items.length) n.appendChild(el("p", { text: T("zero"), style: "font-size:12.5px" }));
      L.items.forEach(function (x) {
        n.appendChild(el("div", { class: "s26pk-i" }, [el("div", {}, [el("b", { text: x.nm || "—" }), x.cur ? el("span", { class: "p hi", text: T("cur"), style: "margin-left:6px" }) : null, el("br"), el("span", { class: "nn", text: T("at") + " " + when(x.at) + " ／ " + T("last") + " " + when(x.last) + (x.sync ? " ／ " + T("syn") : "") })]),
          el("button", Object.assign({ type: "button", class: "btn g", "data-s26pkdel": x.id, "aria-label": T("del") + " " + (x.nm || ""), text: T("del"), click: function () { del(x); } }, busy ? { disabled: "" } : {}))]));
      });
      i = el("input", { class: "sel", id: "s26pk-nm", maxlength: "40", autocomplete: "off" }); i.value = NM; i.addEventListener("input", function () { NM = i.value; });
      n.appendChild(el("div", { class: "s26pk-f" }, [el("label", { text: T("name") }, [i]), el("button", Object.assign({ type: "button", class: "btn", id: "s26pk-add", text: T("add"), click: add }, busy || L.items.length >= L.max ? { disabled: "" } : {}))]));
      n.appendChild(el("p", { class: "s26pk-m" + (L.k ? " s26pk-" + L.k : ""), id: "s26pk-st", role: "status", text: L.st || (L.items.length >= L.max ? T("r_full") : "") }));
      n.appendChild(el("p", { class: "nn", text: T("lost") }));
    }
    n.__sg = sg; if (c) c.replaceWith(n); else w.appendChild(n); try { W.v84AdmNav(); } catch (e) { bad("nav", e); }
  }
  if (typeof W.v84AdmNav === "function") { var nv0 = W.v84AdmNav; W.v84AdmNav = function () { var c = D.getElementById("s26pk-card"); if (c) c.removeAttribute("data-v84sec"); return nv0.apply(this, arguments); }; }
  if (typeof W.renderAdmin === "function") { var ra0 = W.renderAdmin; W.renderAdmin = function () { var r = ra0.apply(this, arguments); try { load(); paint(); } catch (e) { bad("paint", e); } return r; }; }
  async function sure(fn) { var r = await fn(); if (!r || r.ok || r.reason !== "fresh" || r.first) return r; chal("up").catch(nop); return (await dlg({ t: T("ut"), b: T("ub"), go: T("go"), run: again })) ? fn() : null; }
  async function work(fn) { if (busy) return; busy = 1; st(T("wait"), "w"); var m = "", k = ""; try { m = await fn(); k = "k"; } catch (e) { m = say(e); } busy = 0; st(m, k); }
  function add() {
    return work(async function () {
      var c = await sure(function () { return chal("reg"); }), k, r; if (!c) throw no({ msg: T("stop") }); if (!c.ok) throw no(c);
      k = await device("create", { challenge: un(c.ch), rp: { id: c.rp, name: "貿易クラウドAI商社マン" }, user: { id: un(c.user.id), name: c.user.name, displayName: c.user.name }, pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], timeout: 120000, attestation: "none",
        excludeCredentials: c.ids.map(function (i) { return { type: "public-key", id: un(i) }; }), authenticatorSelection: { residentKey: "required", requireResidentKey: true, userVerification: "required" } }); CH.reg = CH.up = null;
      r = await call("pk_reg", { pw: tok(1), ct: c.ct, id: k.id, cd: b64(k.response.clientDataJSON), att: b64(k.response.attestationObject), nm: NM });
      if (!r || !r.ok) { try { W.PublicKeyCredential.signalUnknownCredential({ rpId: c.rp, credentialId: k.id }).catch(nop); } catch (e) {  } throw no(r); }
      set(r); mark(true); return T("done");
    });
  }
  async function del(x) {
    if (busy || !(await dlg({ t: T("dt"), b: (x.nm || "") + "\n" + T(x.cur ? "d2" : L.items.length === 1 ? "d1" : "d0"), go: T("del") }))) return;
    return work(async function () {
      var r = await sure(function () { return call("pk_del", { pw: tok(1), id: x.id }); }); if (!r) throw no({ msg: T("stop") }); if (!r.ok) throw no(r); CH = {}; set(r);
      if (r.out) { await dlg({ t: T("ot"), b: T("ob"), go: T("og"), solo: 1 }); D.getElementById("lgout").click(); } return T("gone");
    });
  }
  if (typeof V42_SEC_NM !== "undefined") Object.assign(V42_SEC_NM, { "adm.fail_pk": "パスキーの確かめに失敗", "adm.pk_reg": "パスキーを登録", "adm.pk_del": "パスキーを外した", "adm.pk_reset": "パスキーを全部外した（エディタ）", "adm.pk_need": "パスキーの無いログインを断った", "adm.pk_count": "パスキーの写しの疑い（断った）", "adm.pk_mail": "パスキーの知らせのメールを送れなかった", "adm.pk_left": "パスキーの記録を消せなかった" });
  function paintLock() {
    var b = D.getElementById("s26lock"), U = W.__S26UI; if (!b || D.getElementById("s26pk-un") || !tok(1) || !L || !L.items || !L.items.some(function (i) { return i.cur; }) || !U || typeof U.unlock !== "function") return;
    css(); var e = D.getElementById("s26lke"), g = el("button", { type: "button", class: "btn g", id: "s26pk-un", text: T("back") }); chal("up").catch(nop);
    g.addEventListener("click", function () { if (g.disabled) return; g.disabled = true; again(new AbortController().signal).then(function () { U.unlock(); }, function (x) { g.disabled = false; if (e) e.textContent = say(x); }); }); (b.querySelector("form") || b).appendChild(g);
  }
  function tick() { try { paintLogin(); load(); paint(); paintLock(); } catch (e) { bad("tick", e); } }
  var lv = D.getElementById("lgv"); if (lv) new MutationObserver(function () { try { paintLogin(); } catch (e) { bad("login", e); } }).observe(lv, { childList: true, subtree: true });
  setInterval(tick, 700); tick();
})();
