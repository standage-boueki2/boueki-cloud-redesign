(function () {
  "use strict";
  if (window.__S26UI && typeof window.__S26UI.v === "string") return;
  var W = window, LS = W.localStorage, SS = W.sessionStorage, P = W.__S26P || null, SU = W.crypto && W.crypto.subtle;
  var U = (W.__S26UI = { v: "s26-ui-1", n: {}, err: [], LOCK: 30 * 60000, LOCKA: 15 * 60000 });
  function note(k, d) { U.n[k] = (U.n[k] || 0) + 1; }
  function bad(k, e) { note("err"); if (U.err.length < 30) U.err.push(k + ": " + String((e && e.message) || e).slice(0, 160)); }
  function has(f) { return typeof W[f] === "function"; }
  function ses() { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }
  function sync() { try { return typeof SYNC !== "undefined" ? SYNC : null; } catch (e) { return null; } }
  function trial() { var s = ses(); return !!(s && s.t === "trial"); }
  function shared() { try { return LS.getItem("bc20_s26sh") === "1"; } catch (e) { return false; } }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var SP = Storage.prototype, RAW = P ? P.raw : { g: SP.getItem, s: SP.setItem, d: SP.removeItem, k: SP.key };
  function rg(k) { return RAW.g.call(LS, k); } function rs(k, v) { return RAW.s.call(LS, k, v); } function rd(k) { return RAW.d.call(LS, k); }
  function rkeys(st) { var L = [], i; st = st || LS; for (i = 0; i < st.length; i++) L.push(RAW.k.call(st, i)); return L; }
  function hx(u) { return Array.prototype.map.call(u, function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join(""); }
  function rnd(n) { return W.crypto.getRandomValues(new Uint8Array(n)); }
  var te = new TextEncoder(), td = new TextDecoder();
  async function sha(s, n) { return hx(new Uint8Array(await SU.digest("SHA-256", te.encode(s)))).slice(0, n || 32); }
  var X = {
    sh: ["共用のパソコン・スマホです（終わったら、この端末に何も残しません）", "This is a shared device (leave nothing on it when I finish)", "这是共用设备（结束后不在本设备保留任何内容）", "Es un dispositivo compartido (no dejar nada al terminar)"],
    shn: ["ログアウトか、タブを閉じると消えます。次のログインでは確認コードを求めることがあります。", "Everything is removed when you log out or close the tab. You may be asked for a verification code next time.", "退出登录或关闭标签页后会清除。下次登录可能需要验证码。", "Todo se borra al cerrar sesión o la pestaña. La próxima vez puede pedirse un código."],
    back: ["この端末に預かっていた、まだ送っていない物を戻しました（資料 {n}件）", "Restored items kept on this device that had not been sent yet ({n} document(s))", "已恢复暂存在本设备上尚未发送的内容（资料{n}件）", "Se restauraron elementos aún no enviados guardados en este dispositivo ({n} documento(s))"],
    lt: ["画面に鍵をかけました", "Screen locked", "屏幕已锁定", "Pantalla bloqueada"],
    lb: ["{m}分間 操作がなかったため、画面を隠しています。入力中の内容や、作成中・送信中の物は消えていません。", "The screen is hidden after {m} minutes without activity. What you were typing, creating or sending has not been lost.", "因{m}分钟无操作，已隐藏屏幕。正在输入、生成或发送的内容不会丢失。", "La pantalla se ocultó tras {m} minutos sin actividad. No se ha perdido lo que escribía, creaba o enviaba."],
    lpw: ["パスワード", "Password", "密码", "Contraseña"], lcd: ["アクセスコード", "Access code", "访问码", "Código de acceso"],
    lgo: ["続ける", "Continue", "继续", "Continuar"], lout: ["ログアウト", "Log out", "退出登录", "Cerrar sesión"],
    lng: ["違います。あと{n}回まで試せます。", "Incorrect. {n} attempt(s) left.", "不正确。还可尝试{n}次。", "Incorrecto. Quedan {n} intento(s)."],
    lre: ["この画面では確かめられません。「ログアウト」を押して、もう一度ログインしてください（保存した内容は残ります）。", "This cannot be checked here. Press “Log out” and log in again (saved work is kept).", "此处无法验证。请按“退出登录”后重新登录（已保存的内容会保留）。", "No se puede comprobar aquí. Pulse «Cerrar sesión» y vuelva a entrar (lo guardado se conserva)."],
    lwho: ["{w} さん", "{w}", "{w}", "{w}"],
    rb: ["このページは、リンクの中に入っている文をそのまま表示しています。貿易クラウド・STANDAGE が中身を確かめたものではありません。振込先・パスワードの入力を求められたら、応じないでください。", "This page shows text contained in the link itself. Boueki Cloud and STANDAGE have not checked it. Do not respond if it asks for bank details or a password.", "本页面仅原样显示链接中包含的文字，贸易云及 STANDAGE 未对内容进行确认。如被要求提供收款账户或密码，请勿理会。", "Esta página muestra el texto incluido en el propio enlace. Boueki Cloud y STANDAGE no lo han verificado. No responda si le pide datos bancarios o contraseñas."],
    rby: ["リンクを作った人が書いた名前", "Name written by the person who made the link", "链接创建者填写的名称", "Nombre escrito por quien creó el enlace"],
    rd: ["書かれている発行日", "Date written in it", "所写的发布日期", "Fecha escrita"], re: ["有効期限", "Valid until", "有效期至", "Válido hasta"],
    rt: ["共有リンクのレポート（中身は未確認）", "Report from a shared link (not verified)", "共享链接的报告（内容未经确认）", "Informe de un enlace compartido (sin verificar)"],
    rx: ["Excelでダウンロード", "Download as Excel", "下载 Excel", "Descargar en Excel"],
    ov: ["安全のため、このリンクは開けません（画面全体を覆う、外のサイトへのリンクです）", "Blocked for safety: this link covers the whole screen and leads to an external site", "出于安全考虑，无法打开此链接（覆盖整个屏幕的外部链接）", "Bloqueado por seguridad: el enlace cubre toda la pantalla y lleva a un sitio externo"],
    ext: ["外のサイト：", "External site: ", "外部网站：", "Sitio externo: "],
    mt: ["ただいま、安全のため保存と読み込みを止めています。書いた内容はこの端末に残り、再開したら自動で保存します（このタブは閉じないでください）。", "Saving and loading are paused for safety. Your work stays on this device and is saved automatically when we resume (please keep this tab open).", "为了安全，目前暂停保存和读取。您输入的内容保留在本设备上，恢复后会自动保存（请不要关闭此标签页）。", "Por seguridad, guardar y cargar está en pausa. Su trabajo queda en este dispositivo y se guardará automáticamente al reanudar (no cierre esta pestaña)."],
    tabout: ["この端末の別のタブでログアウトしたため、このタブもログアウトしました。続けるときは、もう一度ログインしてください。", "This tab was signed out because you signed out in another tab on this device. Please sign in again to continue.", "由于您在本设备的另一个标签页中退出了登录，此标签页也已退出。如需继续，请重新登录。", "Esta pestaña se cerró porque cerró sesión en otra pestaña de este dispositivo. Vuelva a iniciar sesión para continuar."],
    ask: ["STANDAGE が、電話・チャット・メールで確認コードやパスワードをお聞きすることはありません。聞かれたら、教えずにご連絡ください。", "STANDAGE will never ask for a code or password by phone, chat or email. If someone does, do not share it and contact us.", "STANDAGE 绝不会通过电话、聊天或邮件询问验证码或密码。如有人询问，请勿告知并与我们联系。", "STANDAGE nunca le pedirá un código ni una contraseña por teléfono, chat o correo. Si alguien lo hace, no lo comparta y contáctenos."],
    p12: ["12文字以上にしてください。", "Use at least 12 characters.", "请使用至少12个字符。", "Use al menos 12 caracteres."],
    pco: ["会社名やメールアドレスの一部は使えません。", "Do not use your company name or part of your email address.", "不能使用公司名称或邮箱地址的一部分。", "No use el nombre de su empresa ni parte de su correo."],
    pcm: ["よく使われる言葉や並びだけのパスワードは使えません。関係のない言葉を3つ以上つなげるのがおすすめです。", "Passwords made only of common words or sequences are not allowed. Try joining three or more unrelated words.", "不能仅使用常见词语或顺序字符作为密码。建议连接三个以上不相关的词。", "No se permiten contraseñas formadas solo por palabras o secuencias comunes. Pruebe a unir tres o más palabras sin relación."],
    pn: ["12文字以上。関係のない言葉を3つ以上つなげた長いパスワードがおすすめです（貼り付け・パスワード管理の自動入力も使えます）。よく使われる言葉・会社名・メールアドレスの一部・同じ文字や連番だけのものは使えません。", "At least 12 characters. A long password joining three or more unrelated words is recommended (pasting and password managers work). Common words, your company name, part of your email address, repeated characters and sequences are not allowed.", "至少12个字符。建议使用连接三个以上不相关词语的长密码（可粘贴，也可使用密码管理器）。不能使用常见词语、公司名称、邮箱地址的一部分、重复字符或连续数字。", "Mínimo 12 caracteres. Se recomienda una contraseña larga que una tres o más palabras sin relación (se puede pegar o usar un gestor). No se permiten palabras comunes, el nombre de la empresa, parte del correo, repeticiones ni secuencias."]
  };
  function lang() { var l = "ja"; try { l = (typeof I18N !== "undefined" && I18N && I18N.lang) || LS.getItem("bc20_lang") || "ja"; } catch (e) { l = "ja"; } return Math.max(0, ["ja", "en", "zh", "es"].indexOf(l)); }
  function T(k, v) { var s = X[k][lang()] || X[k][0]; return v ? s.replace(/\{(\w+)\}/g, function (_, q) { return v[q]; }) : s; }
  function el(t, a, kids) {
    var e = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { if (k === "text") e.textContent = a[k]; else if (k === "css") e.style.cssText = a[k]; else if (k === "on") Object.keys(a.on).forEach(function (n) { e.addEventListener(n, a.on[n]); }); else e.setAttribute(k, a[k]); });
    e.setAttribute("data-noi18n", "1"); e.setAttribute("data-ai18n-skip", "1");
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  var EC = { name: "ECDH", namedCurve: "P-256" };
  function db() {
    return new Promise(function (res, rej) {
      var r = W.indexedDB.open("bc20_s26u", 1);
      r.onupgradeneeded = function () { ["k", "b", "a"].forEach(function (n) { r.result.createObjectStore(n, { keyPath: "id" }); }); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.onblocked = function () { rej(new Error("blocked")); };
    });
  }
  async function tx(st, mode, fn) {
    var d = await db();
    try {
      return await new Promise(function (res, rej) {
        var t = d.transaction(st, mode), out, q = fn(t.objectStore(st));
        if (q) q.onsuccess = function () { out = q.result; };
        t.oncomplete = function () { res(out); }; t.onerror = t.onabort = function () { rej(t.error || new Error("tx")); };
      });
    } finally { d.close(); }
  }
  async function enc(key, u8, aad) { var iv = rnd(12); return { iv: iv, ct: new Uint8Array(await SU.encrypt({ name: "AES-GCM", iv: iv, additionalData: te.encode(aad) }, key, u8)) }; }
  async function dec(key, w, aad) { return new Uint8Array(await SU.decrypt({ name: "AES-GCM", iv: w.iv, additionalData: te.encode(aad) }, key, w.ct)); }
  async function ecKey(priv, pubRaw, ep) {
    var bits = await SU.deriveBits({ name: "ECDH", public: await SU.importKey("raw", pubRaw, EC, false, []) }, priv, 256), hk = await SU.importKey("raw", bits, "HKDF", false, ["deriveKey"]);
    return SU.deriveKey({ name: "HKDF", hash: "SHA-256", salt: ep, info: te.encode("bc20-s26box") }, hk, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  function kh(kid) { return sha("bc20-s26own|" + String(kid).slice(0, 16)); }
  function owns() { return String(rg("bc20_s26own") || "").split(" ").filter(function (x) { return /^[0-9a-f]{16}\.[0-9a-f]{32}(?:\.h[0-9a-z]+)?$/.test(x); }); }
  function idOf(v) { return String(v || "").split(".")[0]; }
  function phKey(v) { return "bc20_s26ph." + idOf(v); }
  function ownPut(L) { if (L.length) rs("bc20_s26own", L.join(" ")); else rd("bc20_s26own"); rkeys().forEach(function (k) { if (/^bc20_s26ph\./.test(k || "") && !L.some(function (x) { return phKey(x) === k; })) rd(k); }); }
  function unKey(v) { return "bc20_s26un." + idOf(v); }
  async function owner(kid, key) {
    var L = (await tx("k", "readonly", function (s) { return s.getAll(); })) || [], i;
    for (i = 0; i < L.length; i++) { try { return { id: L[i].id, priv: await SU.importKey("pkcs8", await dec(key, L[i].w, "own|" + L[i].id), EC, false, ["deriveBits"]) }; } catch (e) {  } }
    var kp = await SU.generateKey(EC, true, ["deriveBits"]), id = hx(rnd(8)), pub = new Uint8Array(await SU.exportKey("raw", kp.publicKey));
    var w = await enc(key, new Uint8Array(await SU.exportKey("pkcs8", kp.privateKey)), "own|" + id);
    await tx("k", "readwrite", function (s) { return s.put({ id: id, pub: pub, w: w, at: Date.now() }); });
    return { id: id, priv: kp.privateKey };
  }
  async function forget(id) {
    if (!id) return; var B = (await tx("b", "readonly", function (s) { return s.getAll(); })) || [], a = await tx("a", "readonly", function (s) { return s.get(id); });
    if (!a && !B.some(function (b) { return b.own === id; })) await tx("k", "readwrite", function (s) { return s.delete(id); });
  }
  async function seal(own, obj) {
    var k = own && (await tx("k", "readonly", function (s) { return s.get(own); })); if (!k) return false;
    var e = await SU.generateKey(EC, false, ["deriveBits"]), ep = new Uint8Array(await SU.exportKey("raw", e.publicKey)), id = hx(rnd(8));
    var w = await enc(await ecKey(e.privateKey, k.pub, ep), te.encode(JSON.stringify(obj)), "box|" + own);
    await tx("b", "readwrite", function (s) { return s.put({ id: id, own: own, ep: ep, w: w, at: Date.now() }); });
    var b = await tx("b", "readonly", function (s) { return s.get(id); });
    return !!(b && b.w.ct.length === w.ct.length && b.w.ct[0] === w.ct[0] && b.w.ct[w.ct.length - 1] === w.ct[w.ct.length - 1]);
  }
  async function openBoxes(me) {
    var L = ((await tx("b", "readonly", function (s) { return s.getAll(); })) || []).filter(function (b) { return b.own === me.id; }).sort(function (a, b) { return a.at - b.at; }), out = [], i;
    for (i = 0; i < L.length; i++) { try { out.push({ id: L[i].id, o: JSON.parse(td.decode(await dec(await ecKey(me.priv, L[i].ep, L[i].ep), L[i].w, "box|" + me.id))) }); } catch (e) { bad("open", e); } }
    return out;
  }
  U.box = { owner: owner, seal: seal, open: openBoxes, tx: tx };
  var APP = /^(?:bc20_|bc_v|v\d|rd_)/, APPS = /^(?:bc20_|bc_v|v\d|rd_|k-v\d)/, MINE = /^bc20_(?:s26|v65a_pm$|dev$)/;
  var KEEP = /^(?:bc20_(?:lang|zoom|dens|norail|mob_manual|sync_url|v65a_codeopen|autolo|dww|guide_min|upd|srv_rel_v1|fxecb_v1|cs|cs_src|v83view|dk15fold|k30ui|b30ui|t30p|v801lv|v100_site|stdkb|v54adm|v33admdel|act_admin|llm_v1\w*|llm_shared\w*|llm_air|pplx_v1|v57demo\w*|v65a_msg|v61msg|v84k_note)|rd_(?:cl|dmin|fav|jnymin|navall|v\d+\w*(?:sort|view|full|tab|lgf|self))|v100f_pgall|v104f_smp|bc_vc25_(?:cu|term|dev))$/;
  var KEEPA = /^bc20_(?:\w*adm\w*|trial_v1\w*|plan_v1|fwdplan_v1|cost_v1|llm\w*|pplx_v1|v80sec\w*|v58llm\w*|v80llmh\w*)$/;
  var MARK = /k[0-9a-f]{16}|(?=[0-9a-f]*[a-f])[0-9a-f]{10,}|(?:^|[^A-Za-z0-9])h(?=[0-9a-z]*\d)[0-9a-z]{9,12}(?![A-Za-z0-9])/;
  function adm() { try { return has("v54sAdmDev") && !!W.v54sAdmDev(); } catch (e) { return false; } }
  function harmless(k, v, a, words) {
    if (a && KEEPA.test(k)) return true;
    if (words && words.some(function (w) { return v.indexOf(w) >= 0 || k.indexOf(w) >= 0; })) return false;
    if (KEEP.test(k)) return true;
    return !MARK.test(k) && !MARK.test(v) && /^[\w.:\-]{0,40}$/.test(v) && !/(?:ten|corp|fwd|buyer|mail|key|tok|code)/.test(k.slice(4));
  }
  if (has("v54sAdmDev")) W.v54sAdmDev = function () {
    try {
      if (rg("bc20_v54adm") === "1" || rg("bc20_v33admdel")) return true;
      var A = JSON.parse(rg("bc20_trial_v1") || "null"); return !!(A && Array.isArray(A.accounts) && A.accounts.length > 3);
    } catch (e) { return false; }
  };
  var NMK = /^(?:co|coEn|item|itemEn|name|nameEn|buyer|to|from|email|mail|contact|person|who|title|product|sku)$/;
  function words() {
    var S0 = Object.create(null), n = 0, s = ses(), y = sync();
    function add(v) { v = String(v == null ? "" : v).trim(); if (v.length >= 3 && v.length <= 80 && n < 3000 && !S0[v]) { S0[v] = 1; n++; } }
    function walk(o, d) { if (!o || typeof o !== "object" || d > 8 || n >= 3000) return; Object.keys(o).forEach(function (k) { var v = o[k]; if (typeof v === "string") { if (NMK.test(k)) add(v); } else walk(v, d + 1); }); }
    try { if (s && s.code) { add(s.code); add(encodeURIComponent(s.code)); if (has("secKey")) add(W.secKey(s.code)); } if (s) add(s.who); } catch (e) {  }
    try { if (y && y.kid) add(String(y.kid).slice(0, 10)); } catch (e) {  }
    try { if (has("acct")) walk(W.acct(), 0); } catch (e) {  }
    try { if (typeof TEN !== "undefined") walk(TEN, 0); } catch (e) {  }
    try { rkeys().forEach(function (k) { if (/^bc20_(?:ten_|v30_|v33_)/.test(k)) walk(JSON.parse(rg(k)), 0); }); } catch (e) {  }
    return Object.keys(S0);
  }
  function kidIn(k) { var m = /^(?!bc20_ck_).*?(?:k|@|_)([0-9a-f]{16})(?![0-9a-f])/.exec(k || ""); return m ? m[1] : ""; }
  function skIn(k) { var m = /(?:^|[^A-Za-z0-9])(h(?=[0-9a-z]*\d)[0-9a-z]{9,12})(?![A-Za-z0-9])/.exec(k || ""); return m ? m[1] : ""; }
  function skMe() { try { return has("secKey") && ses() && ses().code ? String(W.secKey(ses().code)) : ""; } catch (e) { return ""; } }
  function lids() { var o = {}; rkeys().forEach(function (k) { var m = kidIn(k) || (/^bc20_ck_([0-9a-f]{16})$/.exec(k || "") || [])[1]; if (m) o[m] = 1; }); return Object.keys(o); }
  function ledger(a) {
    if (a) return 0; var c = trial() && !U.guard && !U.bye ? ses().code : "", ok = function (x) { return !!x && ((W.BCPUB && W.BCPUB.is(x.code)) || (c && x.code === c)); }, n = 0;
    try { if (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) { n = ADB.accounts.length; ADB.accounts = ADB.accounts.filter(ok); } } catch (e) {  }
    try { var A = JSON.parse(LS.getItem("bc20_trial_v1") || "null"); if (A && Array.isArray(A.accounts)) { var z = A.accounts.length; A.accounts = A.accounts.filter(ok); if (A.accounts.length !== z) LS.setItem("bc20_trial_v1", JSON.stringify(A)); } } catch (e) { rd("bc20_trial_v1"); }
    return n;
  }
  function sweep(o) {
    var me = String(o.kid || "").slice(0, 16), a = o.adm, n = 0, left = {}, oth = owns().filter(function (x) { return x !== o.own; }).map(function (x) { return x.split(".")[2]; });
    rkeys().forEach(function (k) {
      if (!k || !APP.test(k) || MINE.test(k) || k === "bc20_sync_meta") return;
      var m = kidIn(k), q = skIn(k);
      if ((m && me && m !== me) || (q && oth.indexOf(q) >= 0)) { if (m) left[m] = 1; return; }
      if (k === "bc20_trial_v1" && !a) return;
      var v = rg(k) || "";
      if (harmless(k, v, a, o.words)) return;
      rd(k); n++;
    });
    U.bye = 1; ledger(a); U.bye = 0;
    try { var M = JSON.parse(rg("bc20_sync_meta") || "{}") || {}, M2 = {}; Object.keys(M).forEach(function (x) { if (left[x.slice(0, 16)]) M2[x] = M[x]; }); if (Object.keys(M2).length) rs("bc20_sync_meta", JSON.stringify(M2)); else rd("bc20_sync_meta"); } catch (e) { rd("bc20_sync_meta"); }
    ["bc20_v65a_last", "bc20_lastkid"].forEach(rd);
    if (o.own) { rd(unKey(o.own)); ownPut(owns().filter(function (x) { return x !== o.own; })); }
    if (o.manual || shared()) ["bc20_v65a_pm", "bc20_dev", "bc20_s26d"].forEach(rd);
    sweepSs(); return n;
  }
  function sweepSs() { try { rkeys(SS).forEach(function (k) { if (APPS.test(k || "") && !/^bc20_(?:v65a_msg|v61msg|v84k_note|v57demo\w*|ses_v1|autolo|s26lk|s26bye)$/.test(k)) RAW.d.call(SS, k); }); } catch (e) {  } }
  async function imgClear() {
    if (!has("dk3HiDb")) return;
    var d = await W.dk3HiDb(); await new Promise(function (res) { var t = d.transaction("img", "readwrite"); t.objectStore("img").clear(); t.oncomplete = t.onerror = t.onabort = res; });
  }
  async function prefKeep(kid, who) {
    var k10 = String(kid).slice(0, 10), o = { w: rg("bc20_wel_k_" + k10) ? 1 : 0 }, nk = "bc20_navl_k_" + k10 + "_" + (has("v54sH") ? W.v54sH(who || "") : ""), v = null;
    try { v = JSON.parse(rg(nk) || "null"); } catch (e) { v = null; }
    if (v && /^[\w.\-]{1,24}$/.test(String(v.cur || ""))) o.c = String(v.cur);
    if (!shared() && (o.w || o.c)) rs("bc20_s26p_" + (await sha("bc20-s26p|" + kid + "|" + (who || ""), 4)), JSON.stringify(o));
  }
  if (has("v54sRestore")) { var vr0 = W.v54sRestore; W.v54sRestore = function () {
    try { var y = sync(), s = ses(), k10 = String(y.kid).slice(0, 10), o = U.pref; U.pref = null;
      if (o) { if (o.w) rs("bc20_wel_k_" + k10, "1"); if (o.c) rs("bc20_navl_k_" + k10 + "_" + W.v54sH(s.who || ""), JSON.stringify({ cur: o.c, at: Date.now() })); } } catch (e) {  }
    var r = vr0.apply(this, arguments);
    try { rd("bc20_wel_k_" + String(sync().kid).slice(0, 10)); } catch (e) {  }
    return r;
  }; }
  function unMark() { try { var y = sync(); if (!U.ownV || !trial()) return; if (y && (y.dirty || y.fwdDirty)) { var t = Date.now(); if (t - (U.unAt || 0) > 800) { U.unAt = t; rs(unKey(U.ownV), String(t)); } } else if (y && y.started) { U.unAt = 0; rd(unKey(U.ownV)); } } catch (e) {  } }
  if (has("syncSchedule")) { var sc0 = W.syncSchedule; W.syncSchedule = function () { var r = sc0.apply(this, arguments); unMark(); return r; }; }
  ["syncPushAcct", "syncPushFwd"].forEach(function (f) { if (has(f)) { var f0 = W[f]; W[f] = async function () { try { return await f0.apply(this, arguments); } finally { unMark(); } }; } });
  async function decks() { try { return has("dk14LocalAll") ? (await W.dk14LocalAll()) || [] : []; } catch (e) { return []; } }
  async function leave(v, opt) {
    opt = opt || {};
    var own = idOf(v), h = String(v || "").split(".")[1], sk = String(v || "").split(".")[2] || "-", rec = own && (await tx("k", "readonly", function (s) { return s.get(own); })); if (!rec || !h) return false;
    var cu = v !== U.ownV && trial() ? ses().code : "", cue = encodeURIComponent(cu), a = adm(), L = lids(), mine = {}, i, o = { v: 1, at: Date.now(), un: +rg(unKey(v)) || 0, ls: {}, decks: [] }, drop = [], ck = {};
    var oth = owns().filter(function (x) { return x !== v; }).map(function (x) { return x.split(".")[2]; });
    for (i = 0; i < L.length; i++) mine[L[i]] = (await kh(L[i])) === h;
    if (!opt.decksOnly) rkeys().forEach(function (k) {
      if (!k || !APP.test(k) || MINE.test(k)) return;
      var c = /^bc20_ck_([0-9a-f]{16})$/.exec(k); if (c && mine[c[1]]) { try { ck = JSON.parse(rg(k)) || {}; } catch (e) { ck = {}; } drop.push(k); return; }
      var m = kidIn(k), q = skIn(k); if (m ? !mine[m] : q !== sk && (opt.own || (q && oth.indexOf(q) >= 0))) return;
      if (/^bc20_(?:ck_|v65a_last$|lastkid$)/.test(k)) { drop.push(k); return; }
      if (k === "bc20_trial_v1") return;
      var v = rg(k) || ""; if (harmless(k, v, a)) return;
      if (cu && (k.indexOf(cu) >= 0 || k.indexOf(cue) >= 0 || v.indexOf(cu) >= 0)) return;
      o.ls[k] = v; drop.push(k);
    });
    Object.keys(ck).forEach(function (k) { if (typeof ck[k] === "string" && APP.test(k) && o.ls[k] == null && !harmless(k, ck[k], a)) o.ls[k] = ck[k]; });
    var D0 = await decks(), dl = [];
    for (i = 0; i < D0.length; i++) { var x = D0[i], ac = String(x.acct || ""); if (!(x.pending || x.local) && !opt.decksOnly) { if ((await kh(ac)) === h) dl.push(x.id); continue; } if (!(x.pending || x.local)) continue; if ((await kh(ac)) === h || (opt.code && ac === "c:" + opt.code)) { o.decks.push(x); dl.push(x.id); } }
    if (Object.keys(o.ls).length || o.decks.length) { if (!(await seal(own, o))) return false; note("sealed"); }
    if (!opt.decksOnly) { drop.forEach(rd); if (opt.own) pickOut(mine, sk, a); else ledger(a); rd(unKey(v)); ownPut(owns().filter(function (x) { return x !== v; })); }
    for (i = 0; i < dl.length; i++) await W.dk14LocalDel(dl[i]);
    return true;
  }
  U.leave = leave;
  function pickOut(mine, sk, a) {
    var hit = function (x) { x = String(x || ""); return x === sk || !!mine[(/^k?([0-9a-f]{16})/.exec(x) || [])[1]] || (sk.length > 9 && has("secKey") && W.secKey(x) === sk); }, row = function (x) { return !x || !hit(x.code); };
    try { if (!a && typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ADB.accounts = ADB.accounts.filter(row); } catch (e) {  }
    rkeys().forEach(function (k) {
      if (!k || !APP.test(k) || MINE.test(k) || kidIn(k) || skIn(k) || (a && KEEPA.test(k))) return; var t = rg(k) || "", n = 0; if (t.charAt(0) !== "{" || !MARK.test(t)) return;
      try { var o = JSON.parse(t);
        if (k === "bc20_trial_v1") { if (Array.isArray(o.accounts)) { n = o.accounts.length; o.accounts = o.accounts.filter(row); n -= o.accounts.length; } }
        else Object.keys(o).forEach(function (x) { if (hit(x)) { delete o[x]; n++; } });
        if (n) { if (Object.keys(o).length) rs(k, JSON.stringify(o)); else rd(k); }
      } catch (e) {  }
    });
  }
  var LP = null, LK = "";
  function loginOnce() {
    var y = sync(); if (!y || !y.kid || !y.key || !trial() || !SU || !W.indexedDB) return Promise.resolve(0);
    if (!LP || LK !== y.kid) { LK = y.kid; LP = Promise.race([login(y.kid, y.key).catch(function (e) { bad("login", e); return 0; }), wait(9000)]); }
    return LP;
  }
  async function login(kid, key) {
    if (U.tidyP) await Promise.race([U.tidyP, wait(5000)]);
    var me = await owner(kid, key), sk = skMe(), v = me.id + "." + (await kh(kid)) + (sk ? "." + sk : ""), B0 = owns(), last = B0[B0.length - 1] || "", n = 0, i;
    U.own = me.id; U.ownV = v; await Promise.race([live(me.id), wait(3000)]); rd(phKey(v)); try { RAW.s.call(SS, "bc20_s26id", me.id); } catch (e) {  }
    B0 = B0.filter(function (x) { return x === v || idOf(x) !== me.id; }); ownPut(B0.filter(function (x) { return x !== v; }).concat(v));
    var gone = await tidy(last, { ms: 2500 });
    if (last && last !== v && gone.indexOf(last) >= 0) { note("switch"); try { W.__SEC92.fill = String(kid).slice(0, 16); } catch (e) {  } }
    else if (U.swap && swap0 && last !== v) swap0(kid);
    U.swap = 0; ckDrop();
    try { U.pref = JSON.parse(rg("bc20_s26p_" + (await sha("bc20-s26p|" + kid + "|" + ((ses() || {}).who || ""), 4))) || "null"); } catch (e) { U.pref = null; }
    var B = await openBoxes(me);
    for (i = 0; i < B.length; i++) {
      var o = B[i].o, mg = {}, m = 0;
      Object.keys(o.ls || {}).forEach(function (k) { if (rg(k) == null) rs(k, o.ls[k]); else if (/^bc20_ten_/.test(k) && rg(k) !== o.ls[k]) { mg[unmap(k)] = unmap(o.ls[k]); m = 1; } });
      if (m && has("v16MergeIntoLocal")) { try { W.v16MergeIntoLocal({ at: o.at, items: mg }); } catch (e) { bad("merge", e); } }
      if (o.un) { try { var M = JSON.parse(rg("bc20_sync_meta") || "{}") || {}; M[kid] = { at: Math.max((M[kid] && +M[kid].at) || 0, o.un) }; rs("bc20_sync_meta", JSON.stringify(M)); rs(unKey(v), String(o.un)); U.push = 1; } catch (e) { bad("meta", e); } }
      for (var j = 0; j < (o.decks || []).length; j++) { await W.dk14LocalPut(Object.assign({}, o.decks[j], { acct: kid })); n++; }
      await tx("b", "readwrite", (function (id) { return function (s) { return s.delete(id); }; })(B[i].id)); note("opened");
    }
    if (n) setTimeout(function () { try { toast(T("back", { n: n })); } catch (e) {  } }, 2500);
    if (B.length && sync().started) { try { W.syncReloadState(); } catch (e) {  } }
    if (U.push) setTimeout(function () { U.push = 0; try { var y = sync(); if (y && y.kid === kid) { W.syncSchedule("acct"); if (rg("bc20_fwd_v1")) W.syncSchedule("fwd"); } } catch (e) {  } }, 6000);
    (P && Object.keys(P.aiBag()).length ? aiKeep(P.aiBag()) : aiBack(me.id, key)).catch(function (e) { bad("ai", e); });
    imgSeal().catch(function (e) { bad("img", e); }); unMark();
    return n;
  }
  function ckDrop() {
    if (owns().some(function (x) { return x !== U.ownV; })) return;
    rkeys().forEach(function (k) { if (/^bc20_ck_/.test(k || "")) rd(k); });
    try { var h = String((sync() || {}).kid || "").slice(0, 16), D = JSON.parse(rg("bc20_s26d") || "[]"), E = D.filter(function (x) { return String(x).slice(3, 19) === h; }); if (h && E.length !== D.length) { if (E.length) rs("bc20_s26d", JSON.stringify(E)); else rd("bc20_s26d"); } } catch (e) { rd("bc20_s26d"); }
  }
  function unmap(s) { try { var c = ses().code, l = "k" + String(sync().kid).slice(0, 16); return String(s).split(l).join(c); } catch (e) { return s; } }
  var swap0 = has("secKidSwap") ? W.secKidSwap : null;
  if (swap0) W.secKidSwap = function () { U.swap = 1; return 0; };
  if (has("syncCall")) { var call0 = W.syncCall; W.syncCall = async function (op, body) {
    var y = sync(), mine = op === "login" && body && y && body.kid === y.kid && trial();
    if (mine) await loginOnce();
    var r = await call0.apply(this, arguments);
    if (mine && r && r.ok === false && !y.started && U.ownV) { LP = null; leave(U.ownV).then(function () { return forget(U.own); }).catch(function (e) { bad("leave", e); }); }
    return r;
  }; }
  function resume() {
    if (!trial()) return; var n = 0, t = setInterval(function () { var y = sync(); if ((y && y.kid && y.key) || ++n > 60) { clearInterval(t); loginOnce(); } }, 250);
  }
  resume();
  if (has("enterApp")) { var en0 = W.enterApp; W.enterApp = function () { var r = en0.apply(this, arguments); resume(); return r; }; }
  var LV = {};
  function live(id) {
    if (!navigator.locks) return Promise.resolve(); if (LV[id]) return LV[id].p;
    var o = (LV[id] = {});
    return (o.p = new Promise(function (res) { navigator.locks.request("bc20_s26l." + id, { mode: "shared" }, function () { res(); return new Promise(function (off) { o.off = off; if (LV[id] !== o) off(); }); }).catch(function () { if (LV[id] === o) LV[id] = null; res(); }); }));
  }
  W.addEventListener("pagehide", function () {
    if (trial() && U.ownV && !U.guard && !shared()) { try { rs(phKey(U.ownV), String(Date.now())); } catch (e) {  } }
    Object.keys(LV).forEach(function (id) { var o = LV[id]; LV[id] = null; if (o && o.off) o.off(); });
  });
  W.addEventListener("pageshow", function (e) { if (e.persisted && U.ownV && trial()) { live(U.own); rd(phKey(U.ownV)); } });
  async function tidy(last, o) {
    var L = owns().filter(function (x) { return x !== U.ownV; }).reverse(), out = [], i; o = o || {}; if (!navigator.locks || (ses() && !U.ownV)) return out;
    for (i = 0; i < L.length; i++) {
      if (o.soft && Date.now() - (+rg(phKey(L[i])) || 0) < 8000) { note("soon"); continue; }
      var q = { mode: "exclusive" }, t = 0, ac = o.ms && L[i] === last && W.AbortController ? new AbortController() : null;
      if (ac) { q.signal = ac.signal; t = setTimeout(ac.abort.bind(ac), o.ms); } else q.ifAvailable = true;
      try { await navigator.locks.request("bc20_s26l." + idOf(L[i]), q, (function (v, t) { return async function (lk) { clearTimeout(t); if (!lk) note("busy"); else if (await leave(v, { own: v !== last })) out.push(v); }; })(L[i], t)); }
      catch (e) { if (!ac || !ac.signal.aborted) throw e; note("busy"); }
    }
    return out;
  }
  U.tidy = tidy;
  function again() {
    var s = ses(), L = owns(); if (U.tb || U.out || !navigator.locks || (s ? !U.ownV || !(sync() || {}).started || !L.some(function (x) { return x !== U.ownV; }) : !L.length)) return;
    U.tb = 1; U.tidyP = tidy(s ? "" : L[L.length - 1], { soft: 1 }).then(function (g) { if (s && g.length) ckDrop(); }).catch(function (e) { bad("tidy", e); }).then(function () { U.tb = 0; });
  }
  if (!ses()) again(); setInterval(again, 4000);
  async function wipe(code, kid, who, w) {
    var o = { code: code, kid: kid, own: U.ownV, adm: adm(), words: w, manual: !!U.hard || (!W.__v2129out && !(sync() || {}).kicked) };
    await prefKeep(kid, who).catch(function (e) { bad("pref", e); });
    if (!shared() && o.own) await leave(o.own, { code: code }).catch(function (e) { bad("rest", e); });
    U.last = sweep(o); U.guard = o; RAW.s.call(SS, "bc20_s26bye", String(kid || "").slice(0, 16));
    await (shared() ? imgClear() : imgSeal()).catch(function (e) { bad("img", e); });
    if (shared()) await tx("a", "readwrite", function (s) { return s.clear(); }).catch(function () {  });
    if (P) P.aiPut({}, true);
    await forget(U.own).catch(function (e) { bad("forget", e); });
  }
  if (has("v54sClear")) { var cl0 = W.v54sClear; W.v54sClear = async function (code, kid, who) {
    U.out = 1; try { if (bc) bc.postMessage({ t: "out", k: String(kid || "").slice(0, 16) }); } catch (e) {  }
    var w = words(), r = await cl0.apply(this, arguments);
    try { await wipe(code, kid, who, w); } catch (e) { bad("wipe", e); }
    return r;
  }; }
  function bindOut() { try { var b = document.getElementById("lgout"), y = sync(); if (b && trial() && y && y.on && has("v54sLogout") && b.onclick !== W.v54sLogout) { b.onclick = W.v54sLogout; note("bind"); } } catch (e) {  } }
  bindOut();
  if (has("syncKicked")) { var sk0 = W.syncKicked; W.syncKicked = function (by, reason) {
    var r = sk0.apply(this, arguments);
    try { var q = document.querySelector("#synckick p"); if (!reason && q && U.outAt && Date.now() - U.outAt < 600000) q.textContent = T("tabout"); } catch (e) {  }
    return r; }; }
  if (has("syncCall") && has("syncPushFwd")) { var scl0 = W.syncCall, rtT = 0; W.syncCall = async function (op, body) {
    var r = await scl0.apply(this, arguments), y;
    try { if (op === "push" && body && body.ns === "fwd" && r && r.ok === false && /^(rate|busy|maint)$/.test(r.reason || "") && !rtT) rtT = setTimeout(function () { rtT = 0; y = sync(); if (y && y.on && !y.kicked && y.fwdDirty) Promise.resolve(W.syncPushFwd()).catch(function () {  }); }, 20000 + Math.floor(Math.random() * 20000)); } catch (e) { bad("retry", e); }
    return r; }; }
  function late() { if (U.guard) { try { sweep(U.guard); } catch (e) {  } } }
  W.addEventListener("pagehide", late); document.addEventListener("visibilitychange", function () { if (document.hidden) late(); });
  (function () { try { var k = P && P.bye != null ? P.bye : RAW.g.call(SS, "bc20_s26bye"); if (k == null) return; RAW.d.call(SS, "bc20_s26bye"); if (!ses()) sweep({ kid: k, own: "", adm: adm(), words: [] }); } catch (e) { bad("bye", e); } })();
  if (has("v54sSend")) { var sd0 = W.v54sSend; W.v54sSend = async function () {
    var r = await sd0.apply(this, arguments);
    if (r && !r.ok && r.why === "deck") { try { if (await leave(U.ownV, { decksOnly: 1, code: (ses() || {}).code })) { note("deckbox"); return { ok: true, box: 1 }; } } catch (e) { bad("deck", e); } }
    return r;
  }; }
  async function boxAll() { var s = ses() || {}, y = sync() || {}, w = words(), ok = false; if (!U.ownV) return false; ok = await leave(U.ownV, { code: s.code }); if (ok) await wipe(s.code, y.kid, s.who, w); return ok; }
  if (has("v54sFlushAll")) { var fl0 = W.v54sFlushAll; W.v54sFlushAll = async function () {
    var r = await fl0.apply(this, arguments);
    if (r && !r.ok && (W.__v2129out || (sync() || {}).kicked)) { try { if (await boxAll()) return { ok: true, box: 1 }; } catch (e) { bad("box", e); } }
    return r;
  }; }
  if (has("v54sAsk")) { var ak0 = W.v54sAsk; W.v54sAsk = async function () { var go = await ak0.apply(this, arguments); if (go) { try { await boxAll(); } catch (e) { bad("ask", e); } } return go; }; }
  function dataKey() { var y = sync(); return trial() && y && y.key && y.kid ? y.key : null; }
  if (has("dk3HiPut") && has("dk3HiGet")) {
    var hp0 = W.dk3HiPut, hg0 = W.dk3HiGet;
    W.dk3HiPut = async function (id, o) { var k = dataKey(); if (k && o && o.b64 && !o.s26) { try { o = { s26: 1, w: await enc(k, te.encode(JSON.stringify(o)), "img|" + id) }; } catch (e) { return false; } } return hp0.call(this, id, o); };
    W.dk3HiGet = async function (id) { var o = await hg0.apply(this, arguments); if (!o || !o.s26) return o; var k = dataKey(); if (!k) return null; try { return JSON.parse(td.decode(await dec(k, o.w, "img|" + id))); } catch (e) { return null; } };
  }
  async function imgSeal() {
    if (!has("dk3HiDb")) return; var d = await W.dk3HiDb(), L = await new Promise(function (res) { var q = d.transaction("img", "readonly").objectStore("img").getAllKeys(); q.onsuccess = function () { res(q.result || []); }; q.onerror = function () { res([]); }; });
    for (var i = 0; i < L.length; i++) { var o = await hg0(L[i]); if (o && o.b64) await W.dk3HiPut(L[i], o); }
  }
  function askNote() {
    [["v61otpTo", "nn"], ["v65asetTo", "v65a-note"]].forEach(function (x) {
      var p = document.getElementById(x[0]), q = p && p.nextElementSibling; if (!p) return;
      if (q && q.classList.contains("s26ask")) { if (q.textContent !== T("ask")) q.textContent = T("ask"); return; }
      p.insertAdjacentElement("afterend", el("p", { class: x[1] + " s26ask", text: T("ask") }));
    });
  }
  function shPaint() {
    try {
      if (ses()) return;
      ["v65a-go", "lg-go"].forEach(function (id) {
        var go = document.getElementById(id), bx = go && go.parentElement; if (!bx || [].some.call(bx.children, function (e) { return e.classList.contains("s26sh"); })) return;
        var i = el("input", { type: "checkbox", css: "all:revert;flex:none;width:18px;height:18px;margin:2px 0 0;cursor:pointer;accent-color:#0B4DB8" }), n = el("span", { css: "display:block;margin:2px 0 0 26px;font-size:12px;line-height:1.6", text: T("shn") });
        i.checked = shared(); n.hidden = !i.checked;
        i.addEventListener("change", function () { try { if (i.checked) rs("bc20_s26sh", "1"); else rd("bc20_s26sh"); } catch (e) {  } document.querySelectorAll(".s26sh").forEach(function (b) { b.querySelector("input").checked = i.checked; b.lastElementChild.hidden = !i.checked; }); });
        go.insertAdjacentElement("afterend", el("div", { class: "s26sh", css: "margin:10px 0 0;font-size:max(13px,calc(18*var(--u,1px)));line-height:1.5;color:inherit;text-align:left" }, [el("label", { css: "display:flex;gap:8px;align-items:flex-start;cursor:pointer;min-height:24px" }, [i, el("span", { text: T("sh") })]), n]));
      });
      document.querySelectorAll(".s26sh").forEach(function (b) { var t = b.querySelector("label span"), x = T("sh"); if (t && t.textContent !== x) { t.textContent = x; b.lastElementChild.textContent = T("shn"); } });
    } catch (e) { bad("sh", e); }
  }
  function tabs(f) { try { var o = JSON.parse(rg("bc20_s26tabs") || "{}") || {}, t = Date.now(); Object.keys(o).forEach(function (k) { if (t - o[k] > 130000) delete o[k]; }); f(o, t); if (Object.keys(o).length) rs("bc20_s26tabs", JSON.stringify(o)); else rd("bc20_s26tabs"); return o; } catch (e) { return {}; } }
  var TAB = hx(rnd(4));
  function beat() { if (ses()) tabs(function (o, t) { o[TAB] = t; }); }
  beat(); setInterval(beat, 20000);
  var ADK = /^bc20_(?:trial_v1\w*|v70adm_us\w*|v33admdel)$/;
  function isAdm() { var s = ses(); return !!s && s.t === "admin"; }
  if (has("v213AdmStamp")) { var as0 = W.v213AdmStamp; W.v213AdmStamp = function () { var c = as0.apply(this, arguments); if (c && isAdm()) rs("bc20_s26adu", String(Date.now())); return c; }; }
  if (has("syncAdminPush")) { var ap0 = W.syncAdminPush; W.syncAdminPush = async function () { var r = await ap0.apply(this, arguments); if (r && r.ok) rd("bc20_s26adu"); return r; }; }
  function admClean() { if (ses() || !adm() || rg("bc20_s26adu") || Object.keys(tabs(function () {  })).length) return; rs("bc20_v54adm", "1"); ledger(0); rkeys().forEach(function (k) { if (ADK.test(k || "") && k !== "bc20_trial_v1") rd(k); }); }
  try { admClean(); } catch (e) { bad("adm", e); }
  W.addEventListener("pagehide", function () {
    var o = tabs(function (o) { delete o[TAB]; }), sh = shared(), ad = isAdm() && !rg("bc20_s26adu"), b = {}, n = 0;
    if ((!ad && !(sh && trial())) || U.guard || Object.keys(o).length || (!ad && U.ownV && rg(unKey(U.ownV))) || !P) return;
    try {
      var a = adm();
      rkeys().forEach(function (k) { if (!k || !APP.test(k) || MINE.test(k)) return; if (ad) { if (ADK.test(k)) { b[k] = rg(k); n++; } return; }
        var v = rg(k) || ""; if (k !== "bc20_trial_v1" && harmless(k, v, a)) return; if (k === "bc20_trial_v1" && a) return; b[k] = v; n++; });
      if (!n) return;
      RAW.s.call(SS, "bc20_s26st", JSON.stringify(b)); if (!RAW.g.call(SS, "bc20_s26st")) return;
      if (ad) rs("bc20_v54adm", "1");
      Object.keys(b).forEach(rd);
      if (!ad) ["bc20_s26own", "bc20_v65a_last", "bc20_lastkid", "bc20_s26d"].forEach(rd);
    } catch (e) { Object.keys(b).forEach(function (k) { try { if (rg(k) == null && b[k] != null) rs(k, b[k]); } catch (x) {  } }); }
  });
  W.addEventListener("pageshow", function (e) { if (e.persisted && P && P.unstash) P.unstash(); });
  var LKK = "bc20_s26lk", bc = null; try { bc = new BroadcastChannel("bc20_s26ui"); } catch (e) { bc = null; }
  function demo() { try { return (typeof V57DEMO !== "undefined" && !!V57DEMO.on) || !!(W.BCPUB && ses() && W.BCPUB.is(ses().code)); } catch (e) { return false; } }
  function can() { var s = ses(); return !!s && !document.body.classList.contains("locked") && !demo() && !!((s.t === "trial" && s.code) || pvMe().length); }
  function limit() { var s = ses(); return s && s.t === "admin" ? U.LOCKA : U.LOCK; }
  function tag() { var s = ses() || {}, y = sync() || {}; return s.t === "admin" ? "adm|" + ((s.v57 && s.v57.id) || "") : (y.kid || s.code || "") + "|" + (s.who || ""); }
  function touch(f) { var t = Date.now(); if (f || t - (U.act || 0) > 5000) { U.act = t; try { rs("bc20_s26act", String(t)); } catch (e) {  } } }
  function idle() { return Date.now() - Math.max(U.act || 0, +rg("bc20_s26act") || 0); }
  function keepOwn() {
    try { var y = sync(); if (U.kb || U.out || U.guard || !trial() || !U.ownV || !y || !y.started || !y.key || owns().indexOf(U.ownV) >= 0) return;
      U.kb = 1; owner(y.kid, y.key).then(function (me) { if (U.out || U.guard || !trial()) return; U.own = me.id; U.ownV = me.id + U.ownV.slice(16); ownPut(owns().concat(U.ownV)); RAW.s.call(SS, "bc20_s26id", me.id); note("keep"); return live(me.id); }).catch(function (e) { bad("keep", e); }).then(function () { U.kb = 0; });
    } catch (e) {  }
  }
  async function pwh(pw, salt) { pw = String(pw); try { pw = pw.normalize("NFKC"); } catch (e) {  } return hx(new Uint8Array(await SU.deriveBits({ name: "PBKDF2", salt: salt, iterations: 310000, hash: "SHA-256" }, await SU.importKey("raw", te.encode(pw), "PBKDF2", false, ["deriveBits"]), 256))); }
  function pvGet() { try { var r = RAW.g.call(SS, "bc20_s26pv"); return U.pv || (U.pv = r ? [].concat(JSON.parse(r)) : []); } catch (e) { return []; } }
  function pvMe() { var t = tag(); return pvGet().filter(function (p) { return p && p.t === t; }); }
  if (!ses()) ["bc20_s26pv", "bc20_s26lk", "bc20_s26mi"].forEach(function (k) { try { RAW.d.call(SS, k); } catch (e) {  } });
  function pvPut(who) { var c = U.cand, s = rnd(16); U.cand = null; if (!c) return Promise.resolve(); return pwh(c, s).then(function (h) { U.pv = [{ s: hx(s), h: h, t: who || tag() }].concat(pvGet()).slice(0, 2); RAW.s.call(SS, "bc20_s26pv", JSON.stringify(U.pv));  }).catch(function (e) { bad("pv", e); }); }
  function cand(v) { U.cand = String(v || ""); clearTimeout(U.candT); U.candT = setTimeout(function () { U.cand = null; }, 600000); }
  if (has("v65authKeys")) { var vk0 = W.v65authKeys; W.v65authKeys = function (m, pw) { cand(pw); return vk0.apply(this, arguments); }; }
  if (has("v42AdminGo")) { var ag0 = W.v42AdminGo; W.v42AdminGo = function () { try { cand((document.getElementById("ad-pw") || {}).value); } catch (e) {  } return ag0.apply(this, arguments); }; }
  if (has("v57CoEnter")) { var ce0 = W.v57CoEnter; W.v57CoEnter = function (r) {
    var a = arguments, me = this; touch(1); return Promise.race([pvPut("adm|" + String((((r || {}).me) || {}).id || "")), wait(4000)]).then(function () { return ce0.apply(me, a); });
  }; }
  ["enterApp", "v42AdminEnter"].forEach(function (f) { if (has(f)) { var e0 = W[f]; W[f] = function () { touch(1); var r = e0.apply(this, arguments); setTimeout(function () { var s = ses(); if (s && s.t === "admin") pvPut(); else if (!s || s.pw !== 1) U.cand = null; }, 1500); return r; }; } });
  function css() { if (document.getElementById("s26lkc")) return; document.head.appendChild(el("style", { id: "s26lkc", text: "html.s26lk body>*:not(#s26lock),html.s26lk body>*:not(#s26lock) *{visibility:hidden!important}#s26lock{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;margin:0;border:0;overflow:auto;z-index:2147483000;background:var(--canvas,#f4f5f7);color:var(--ink,#1a2230);display:grid;place-items:center;padding:20px;visibility:visible!important}#s26lock *{visibility:visible!important}#s26lock .c0{width:min(420px,100%);box-sizing:border-box;background:var(--surface,#fff);border:1px solid var(--line,#d9dde3);border-radius:14px;padding:26px 24px}#s26lock h2{font-size:17px;margin:0 0 8px}#s26lock p{font-size:13px;line-height:1.8;margin:0 0 12px}#s26lock input{width:100%;box-sizing:border-box;min-height:44px;font-size:16px;padding:8px 12px;border:1px solid var(--line,#c9ced6);border-radius:8px;background:var(--surface,#fff);color:inherit}#s26lock .r{display:flex;gap:8px;margin-top:12px}#s26lock .r button{flex:1;min-height:44px}#s26lock .e{color:var(--crit,#b3261e);min-height:1.4em;margin:8px 0 0}@media print{html.s26lk body>*{display:none!important}}" })); }
  function inert(on) { Array.prototype.forEach.call(document.body.children, function (e) { if (e === U.lk) return; if (on) { if (!e.hasAttribute("inert")) { e.setAttribute("inert", ""); e.setAttribute("data-s26in", "1"); } } else if (e.hasAttribute("data-s26in")) { e.removeAttribute("inert"); e.removeAttribute("data-s26in"); } }); }
  function onTop() {
    var b = U.lk; if (!b || !b.showModal) return; var f = b.firstElementChild.getBoundingClientRect(), i = b.querySelector("input");
    if (b.open && b.contains(document.elementFromPoint(f.left + f.width / 2, f.top + 8))) return;
    try { if (b.open) b.close(); b.showModal(); if (i) i.focus(); } catch (e) { bad("top", e); }
  }
  function lock(quiet) {
    if (U.locked || !can()) return; U.locked = 1; U.miss = +RAW.g.call(SS, "bc20_s26mi") || 0; css();
    try { RAW.s.call(SS, LKK, "1"); } catch (e) {  }
    document.documentElement.classList.add("s26lk");
    var s = ses(), pw = !!s.pw || s.t === "admin", i = el("input", { type: "password", id: "s26lki", autocomplete: pw ? "current-password" : "off", "aria-label": T(pw ? "lpw" : "lcd"), placeholder: T(pw ? "lpw" : "lcd") }), e1 = el("p", { class: "e", id: "s26lke", role: "alert" });
    var who = (s.t === "admin" ? (s.v57 && s.v57.name) || "" : s.who) || "", go = el("button", { class: "btn", type: "submit", id: "s26lkg", text: T("lgo") }), out = el("button", { class: "btn g", type: "button", id: "s26lko", text: T("lout"), on: { click: leaveNow } });
    var f = el("form", { class: "c0" }, [el("h2", { id: "s26lkt", text: "🔒 " + T("lt") }), el("p", { text: T("lb", { m: Math.round(limit() / 60000) }) }), who ? el("p", { text: T("lwho", { w: who }) }) : null, i, e1, el("div", { class: "r" }, [out, go])]);
    f.addEventListener("submit", function (ev) { ev.preventDefault(); tryOpen(i.value, e1, go).then(function (ok) { if (!ok) { i.value = ""; i.focus(); } }); });
    var b = el("dialog", { id: "s26lock", "aria-labelledby": "s26lkt" }, [f]);
    b.addEventListener("cancel", function (ev) { ev.preventDefault(); }); b.addEventListener("close", function () { if (U.locked && !b.open) onTop(); });
    ["pointerdown", "keydown", "wheel", "touchstart", "input", "click"].forEach(function (n) { b.addEventListener(n, function (ev) { ev.stopPropagation(); }); });
    U.lk = b; document.body.appendChild(b); onTop(); inert(true); U.title = document.title; document.title = "🔒 " + T("lt");
    U.mo = new MutationObserver(function () { inert(true); if (!b.isConnected && U.locked) { document.body.appendChild(b); onTop(); } }); U.mo.observe(document.body, { childList: true });
    setTimeout(function () { i.focus(); }, 30); note("lock");
    if (!quiet && bc) bc.postMessage({ t: "lock" });
  }
  function unlock(quiet) {
    if (!U.locked) return; U.locked = 0; touch(1); try { W.v2129Touch(); } catch (e) {  }
    try { RAW.d.call(SS, LKK); RAW.d.call(SS, "bc20_s26mi"); } catch (e) {  }
    if (U.mo) U.mo.disconnect(); inert(false); document.documentElement.classList.remove("s26lk");
    var b = U.lk; U.lk = null; if (b) { try { b.close(); } catch (e) {  } b.remove(); } if (U.title) document.title = U.title; note("unlock");
    if (!quiet && bc) bc.postMessage({ t: "unlock", g: tag() });
  }
  async function tryOpen(v, e1, go) {
    var s = ses() || {}, ok = false, pv = pvMe(); v = String(v || ""); if (!v) return false; go.disabled = true;
    try {
      if (s.t === "trial" && s.code) { var n = has("v65authCodeN") ? W.v65authCodeN : function (x) { return String(x).replace(/\s+/g, "").toUpperCase(); }; ok = n(v) === n(s.code); }
      for (var i = 0; i < pv.length && !ok; i++) ok = (await pwh(v, new Uint8Array(pv[i].s.match(/../g).map(function (x) { return parseInt(x, 16); })))) === pv[i].h;
    } catch (e) { bad("open", e); } finally { go.disabled = false; }
    if (ok) { unlock(); return true; }
    if (!pv.length && s.pw) { e1.textContent = T("lre"); return false; }
    U.miss++; try { RAW.s.call(SS, "bc20_s26mi", String(U.miss)); } catch (e) {  } if (U.miss >= 5) { leaveNow(); return false; }
    e1.textContent = T("lng", { n: 5 - U.miss }); return false;
  }
  function leaveNow() {
    try { RAW.d.call(SS, LKK); SS.removeItem("bc20_autolo"); } catch (e) {  }
    U.hard = 1; W.__v2129out = 1; inert(false);
    var b = document.getElementById("lgout"); if (b) b.click(); else { SS.removeItem("bc20_ses_v1"); location.reload(); }
  }
  U.lock = lock; U.unlock = unlock; U.check = check;
  if (has("v2129Touch")) { var vt0 = W.v2129Touch; W.v2129Touch = function () { if (U.locked) return; return vt0.apply(this, arguments); }; }
  function check() { try { if (U.locked) return true; if (!can()) return false; if (!U.act && !(+rg("bc20_s26act"))) touch(1); if (idle() >= limit()) { lock(); return true; } } catch (e) { bad("check", e); } return false; }
  var mvAt = 0;
  ["pointerdown", "keydown", "wheel", "touchstart", "input", "mousemove"].forEach(function (n) { W.addEventListener(n, function (ev) {
    if (n === "mousemove") { if (Date.now() - mvAt < 1000) return; mvAt = Date.now(); if (!U.locked && !check() && can()) touch(); return; }
    if (U.locked) { var b = U.lk; if (b && !b.contains(ev.target)) { ev.stopImmediatePropagation(); if (ev.cancelable && n !== "wheel" && n !== "touchstart") ev.preventDefault(); } return; }
    if (check()) { ev.stopImmediatePropagation(); if (ev.cancelable && n === "keydown") ev.preventDefault(); return; }
    if (can()) touch();
  }, { capture: true, passive: n === "wheel" || n === "touchstart" || n === "mousemove" }); });
  setInterval(function () { if (check()) onTop(); shPaint(); askNote(); bindOut(); keepOwn(); var s = ses(); if (U.cand && s && s.t === "trial" && s.pw === 1) pvPut();  }, 1000);
  ["focus", "pageshow"].forEach(function (n) { W.addEventListener(n, check); }); document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
  if (bc) bc.onmessage = function (e) { var d = e.data || {}; if (d.t === "out" && d.k && d.k === String((sync() || {}).kid || "").slice(0, 16)) U.outAt = Date.now(); if (d.t === "lock" && can() && idle() >= limit() - 60000) lock(true); if (d.t === "unlock" && U.locked && d.g === tag()) unlock(true); };
  if (P && P.locked) { if (can()) lock(true); else if (ses()) { var lt = setInterval(function () { if (can()) { clearInterval(lt); lock(true); } else if (!ses()) { clearInterval(lt); document.documentElement.classList.remove("s26lk"); } }, 200); } else document.documentElement.classList.remove("s26lk"); }
  if (ses()) U.act = +rg("bc20_s26act") || Date.now();
  W.addEventListener("s26maint", function (e) { var b = document.getElementById("s26mt"), y = sync();
    if (!e.detail) { if (b) b.remove(); try { if (y && y.dirty) W.syncSchedule("acct"); if (y && y.fwdDirty) W.syncSchedule("fwd"); } catch (x) { bad("mt", x); } return; }
    if (!b && ses() && document.body) document.body.appendChild(el("div", { id: "s26mt", role: "status", css: "position:fixed;left:0;right:0;top:0;z-index:2147483000;padding:9px 14px;background:#fff4e5;color:#5f3b00;border-bottom:2px solid #f8951d;font-size:13px;line-height:1.6;text-align:center", text: T("mt") })); });
  var KILL = "script,style,link,meta,base,iframe,frame,object,embed,form,input,textarea,select,option,button,img,picture,video,audio,source,canvas,dialog,foreignObject,image,use,animate,set";
  function calm(root) {
    root.querySelectorAll(KILL).forEach(function (e) { e.remove(); });
    root.querySelectorAll("a,area").forEach(function (a) { var s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
    [root].concat(Array.prototype.slice.call(root.querySelectorAll("*"))).forEach(function (e) {
      Array.prototype.slice.call(e.attributes).forEach(function (x) { if (/^(?:on|data-on|data-act|data-k|data-v|data-rd|href$|xlink:href$|src$|srcset$|action$|formaction$|contenteditable$|tabindex$)/i.test(x.name)) e.removeAttribute(x.name); });
      calmCss(e);
    });
  }
  function calmCss(e) { if (!e.style || !e.getAttribute("style")) return; ["position", "z-index", "inset", "top", "left", "right", "bottom", "transform", "translate", "background-image", "cursor", "content"].forEach(function (p) { e.style.removeProperty(p); }); }
  function repFix(j) {
    var w = document.getElementById("repview"); if (!w || w.__s26) return; w.__s26 = 1; j = j || {};
    var rep = W.__shRep, dl = !!w.querySelector("button"), body = w.firstElementChild, hm = "";
    if (body) { var hd = body.firstElementChild, sp = hd && hd.querySelector("span"); hm = sp ? sp.textContent : ""; if (hd) hd.remove(); calm(body); }
    var meta = j.by != null || j.at != null ? [T("rby") + "：" + String(j.by || "—").slice(0, 80), T("rd") + "：" + String(j.at || "—").slice(0, 20), j.exp ? T("re") + "：" + String(j.exp).slice(0, 20) : ""] : [T("rby") + "：" + String(U.repBy || hm || "—").slice(0, 160)];
    var band = el("div", { id: "s26rep", role: "note", css: "position:sticky;top:-26px;z-index:3;max-width:860px;margin:0 auto 14px;padding:14px 16px;border:2px solid #b3261e;border-radius:10px;background:#fff4f2;color:#5f1410;font-size:13.5px;line-height:1.8;box-shadow:0 2px 10px rgba(0,0,0,.12)" }, [el("b", { css: "display:block;font-size:14px", text: "⚠ " + T("rt") }), el("span", { text: T("rb") }), el("span", { id: "s26repby", css: "display:block;margin-top:6px;font-size:12px;overflow-wrap:anywhere", text: meta.filter(Boolean).join(" ／ ") })]);
    w.insertBefore(band, w.firstChild);
    if (dl && rep && body) body.insertBefore(el("div", { css: "margin:12px 0 0;font-size:12px" }, [el("button", { class: "btn g", type: "button", id: "s26repx", text: "⬇ " + T("rx"), on: { click: function () { try { DREP = W.__shRep; W.dashRepXlsx(); } catch (e) { bad("xlsx", e); } } } })]), body.lastElementChild);
    w.setAttribute("data-s26", "1"); note("rep");
  }
  U.repFix = repFix;
  if (has("dashShareRender")) { var sr0 = W.dashShareRender; W.dashShareRender = function (j) { var r = sr0.apply(this, arguments); try { repFix(j || {}); } catch (e) { bad("rep", e); var w = document.getElementById("repview"); if (w) w.remove(); } return r; }; }
  repFix();
  function shCode() { var A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "", u; while (s.length < 16) { u = rnd(1)[0]; if (u < 248) s += A.charAt(u % 31); } return s.replace(/(.{4})(?=.)/g, "$1-"); }
  function shFix() {
    var on = document.getElementById("shPassOn"), p = document.getElementById("shPass"), x = document.getElementById("shExp"), go = document.getElementById("shGo"), i; if (!on || !p || !go || go.__s26) return; go.__s26 = 1;
    on.checked = true; on.disabled = true; p.disabled = false; p.placeholder = T("p12"); p.value = shCode();
    if (x) { for (i = x.options.length - 1; i >= 0; i--) if (!(+x.options[i].value > 0 && +x.options[i].value <= 30)) x.remove(i); if (!(+x.value > 0)) x.value = "30"; }
    go.parentNode.addEventListener("click", function (e) { if (e.target !== go || String(p.value || "").trim().length >= 12) return; e.stopPropagation(); e.preventDefault(); toast(T("p12")); p.focus(); }, true);
  }
  if (has("dashShareOpen")) { var dso0 = W.dashShareOpen; W.dashShareOpen = function () { var r = dso0.apply(this, arguments); try { shFix(); } catch (e) { bad("share", e); var g = document.getElementById("shGo"); if (g) g.disabled = true; } return r; }; }
  function flat(o) { try { var c = JSON.parse(JSON.stringify(o)); if (W.__SEC92 && W.__SEC92.normAiData) W.__SEC92.normAiData(c); strict(c); return c; } catch (e) { return null; } }
  if (has("v75tcDetailHtml")) { var tc0 = W.v75tcDetailHtml; W.v75tcDetailHtml = function (R, peek) {
    var c = flat(R) || {};
    try { ((c.pkg && c.pkg.thread && c.pkg.thread.msgs) || []).forEach(function (m) { m.w = m && m.w === "by" ? "by" : "me"; }); if (c.pkg && c.pkg.thread) c.pkg.thread.n = +c.pkg.thread.n || 0; } catch (e) { bad("tc", e); }
    return tc0.call(this, c, peek);
  }; }
  var PR = [], PF = [], PN = -1, PZ = null, PW = new WeakSet(), SC = new Map(), LC = new Map();
  function cut(q, set) { var o = [], b = "", d = 0; for (var i = 0; i < q.length; i++) { var c = q.charAt(i); if (c === "(" || c === "[") d++; else if (c === ")" || c === "]") d--; if (!d && set.indexOf(c) >= 0) { o.push(b); b = ""; } else b += c; } o.push(b); return o; }
  function posTail(q) {
    q = q.replace(/::?(?!(?:is|where|not|has)\()[\w-]+(?:\([^()]*\))?/g, "").replace(/:(?:is|where|not|has)\(\s*\)/g, "").trim();
    var L = cut(q, " >+~"), n = 0; for (var i = L.length - 1; i >= 0; i--) { n += L[i].length; if (/[.\[]/.test(L[i])) return q.slice(q.length - n) || "*"; n++; } return /[.\[]/.test(q) ? q : "";
  }
  function posRules() {
    var L = document.styleSheets, n = L.length, z = L[n - 1], fr, m = PR.length; if (n === PN && z === PZ) return; PN = n; PZ = z; fr = document.createDocumentFragment();
    function walk(R) { for (var i = 0; i < R.length; i++) { var r = R[i]; if (r.cssRules && r.cssRules.length) walk(r.cssRules); if (r.selectorText && r.style && /fixed|absolute|sticky/.test(r.style.position)) cut(r.selectorText, ",").forEach(function (q) { q = posTail(q); if (!q) return; try { fr.querySelector(q); [PR].concat(r.style.position === "fixed" ? [PF] : []).forEach(function (Z) { if (Z.indexOf(q) < 0) Z.push(q); }); } catch (e) {  } }); } }
    for (var i = 0; i < n; i++) if (!PW.has(L[i])) { PW.add(L[i]); try { walk(L[i].cssRules); } catch (e) {  } }
    if (PR.length !== m) { SC.clear(); LC.clear(); }
  }
  function lay(e) { [["position", "relative"], ["inset", "auto"], ["z-index", "auto"], ["transform", "none"]].forEach(function (x) { e.style.setProperty(x[0], x[1], "important"); }); }
  var BADT = /<\s*\/?(?:style|link|dialog|noscript)\b/i;
  var POPS = ["popover", "popovertarget", "popovertargetaction", "command", "commandfor", "interestfor"], NAMES = "[id^='_'],[name^='_'],[id^='s26' i],[name^='s26' i]", END = "s-" + hx(rnd(6));
  var OFF = /^(?:all$|top|right|bottom|left|inset|transform|translate|scale|rotate|zoom|offset|perspective|animation|anchor|position-|filter|-webkit-box-reflect)/, FAR = /^(?:margin|text-indent|box-shadow|text-shadow|outline|-webkit-text-stroke)/;
  function far(p, v) {
    if (v === "" || /(?:calc|min|max|clamp|var|env|attr|if)\(/i.test(v)) return true;
    return (v.match(/^(?:margin|text-indent)/.test(p) ? /-[\d.]+[a-z%]*/gi : /[\d.]+[a-z%]+/gi) || []).some(function (x) { var m = /([\d.]+)([a-z%]*)$/i.exec(x); return +m[1] > 0 && (/^(?:px)?$/i.test(m[2]) ? +m[1] >= 40 : true); });
  }
  var NOSTY = /^(?:position$|z-index|visibility|pointer-events|clip|mask|mix-blend|transition|content$|will-change|contain|--)/;
  function away(e, p) {
    var v = e.style.getPropertyValue(p); if (p.indexOf("border-image") === 0) return v ? /\(/.test(v) : /border-image|\\/i.test(e.getAttribute("style"));
    if (/^(?:auto|none)$/.test(v)) return false;
    return OFF.test(p) || (FAR.test(p) && far(p, v)) || (p.indexOf("--") === 0 && !/^\s*\d{1,3}(?:\.\d+)?(?:px|%)?\s*$/.test(v));
  }
  function set(s) { var o = Object.create(null); s.split(" ").forEach(function (x) { o[x] = 1; }); return o; }
  var HV = { v: set("area base basefont bgsound br col embed frame hr img image input keygen link meta param source track wbr"), f: set("a b big code em font i nobr s small strike strong tt u"), raw: set("title textarea style xmp iframe noembed noframes"),
    odd: set("svg math template select script noscript plaintext applet marquee object"), rank: { table: 1, tbody: 2, thead: 2, tfoot: 2, caption: 2, colgroup: 2, tr: 3, td: 4, th: 4 },
    sp: set("address applet article aside blockquote button caption center colgroup dd details dir div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup iframe li listing main marquee menu nav noembed noframes noscript object ol p plaintext pre script search section select style summary table tbody td template textarea tfoot th thead title tr ul xmp"),
    sc: set("applet caption marquee object table td template th"), scp: set("applet button caption marquee object table td template th"), tb: set("table"),
    pc: set("address article aside blockquote center details dialog dir div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup li dd dt listing main menu nav ol p plaintext pre search section summary table ul xmp"),
    svg: set("g path rect circle line polyline polygon ellipse use stop text tspan defs lineargradient radialgradient clippath mask marker pattern symbol image") };
  HV.ls = set(Object.keys(HV.sp).filter(function (x) { return !/^(?:address|div|p)$/.test(x); }).join(" "));
  function heavy(v) {
    if (v.split("<", 62).length < 62) return false;
    var R = /<!--(?:-?>|[^]*?(?:--!?>|$))|<(?:[!?]|\/[^a-z])[^>]*>?|<(\/?)([a-z][^\t\n\f\r \/>]*)(?:[\t\n\f\r \/]*[^\t\n\f\r \/>][^\t\n\f\r \/>=]*(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:"[^"]*"|'[^']*'|[^\t\n\f\r "'>][^\t\n\f\r >]*)?)?)*([\t\n\f\r \/]*)>?/gi;
    var st = [], C = Object.create(null), K = Object.create(null), F = 0, B = 0, pd = [], c1 = 0, c2 = 0, m1 = 1e5 + 200 * v.length, m2 = 1e5 + 50 * v.length, odd = 0, fo = 0, fs = 0, os = 0, at = 0, x, n, k;
    function fmt(t, d) { var a = K[t[1]] || 0; K[t[1]] = a + d; if (a + (d < 0 ? -1 : 0) < 3) { F += d; B += d * (1 + t[1].length / 100); } }
    function pop(ok) { var t = st.pop(); C[t[0]]--; fo = t[3]; if (!C.option) os = 0; if (t[2]) { K = t[2][0]; F = t[2][1]; B = t[2][2]; pd = t[2][3]; } else if (HV.f[t[0]]) { if (ok) fmt(t, -1); else if (pd.filter(function (y) { return y[1] === t[1]; }).length < 3) pd.push(t); } }
    function put(t) { st.push(t); C[t[0]] = (C[t[0]] || 0) + 1; }
    function back() { if (pd.length) { pd.reverse().forEach(put); pd = []; } }
    function shut(e, stop) { if (C[e]) for (var i = st.length - 1; i >= 0; i--) { if (st[i][0] === e) { while (st.length > i + 1) pop(); pop(!HV.sp[e] && !HV.f[e]); return; } if (stop[st[i][0]]) return; } }
    try {
      while ((x = R.exec(v))) {
        if (pd.length && x.index > at && !(st.length && HV.rank[st[st.length - 1][0]] < 4 && !v.slice(at, x.index).trim())) back(); at = R.lastIndex;
        if (!(n = x[2])) continue; if (/^[\x00-\x7f]*$/.test(n)) n = n.toLowerCase(); if (/^(?:html|head|body|frameset)$/.test(n)) continue; k = HV.rank[n];
        if (x[1]) { if (C[n]) { if (st[st.length - 1][0] === n) pop(1); else if (!odd) shut(n, k ? HV.tb : HV.sp[n] ? HV.sc : HV.sp); } }
        else {
          if (HV.odd[n]) odd = 1; if (fo && HV.svg[n] && /\/$/.test(x[3])) continue;
          if (!odd) {
            if (k > 1) { if (!C.table) continue; while (!(HV.rank[st[st.length - 1][0]] < k)) pop(); }
            if (n === "li") shut("li", HV.ls); if (n === "dd" || n === "dt") { shut("dd", HV.ls); shut("dt", HV.ls); } if (HV.pc[n]) shut("p", HV.scp);
            if (st.length && (C.ruby ? /^(?:h[1-6]>h[1-6]|option>opt.*|r[bpt]c?>r[bpt]c?)$/ : /^(?:h[1-6]>h[1-6]|option>opt.*)$/).test(st[st.length - 1][0] + ">" + n)) pop();
          }
          if (!HV.sp[n] || n === "button" || HV.odd[n]) back();
          if (!odd && HV.raw[n]) { k = new RegExp("</" + n + "(?=[\\t\\n\\f\\r />])", "gi"); k.lastIndex = R.lastIndex; if (!(k = k.exec(v))) break; R.lastIndex = at = k.index; }
          if (odd || !HV.v[n]) {
            k = !odd && /^(?:t[dh]|caption)$/.test(n); put([n, x[0], k ? [K, F, B, pd] : 0, fo]); fo = n === "svg" || (fo && HV.svg[n]) ? 1 : 0;
            if (k) { K = Object.create(null); F = B = 0; pd = []; } else if (HV.f[n]) fmt(st[st.length - 1], 1);
          }
        }
        if (C.fieldset) c1 += ++fs; else fs = 0; if (C.option) c1 += ++os;
        if ((c1 += st.length) > m1 || (c2 += F * B) > m2) return true;
      }
    } catch (e) { return true; }
    return false;
  }
  function level(h) {
    if (h.indexOf("<") < 0) return h; if (BADT.test(h)) { note("level"); return neut(h); } try { posRules(); } catch (e) { bad("pos", e); }
    var c = LC.get(h); if (c !== undefined) return c;
    if (heavy(h)) { note("level"); return neut(h); }
    var t = document.createElement("template"), n = 0, pf = PF.join(","), h1 = h;
    for (;;) { t.innerHTML = h1 + "<" + END + "></" + END + ">"; c = t.content.querySelector(END); if (c) { c.remove(); break; } if (++n > 20 || n * h.length > 3e6) { note("level"); return neut(h); } h1 = h1.replace(/<(?=[^<]*$)/, "＜"); }
    t.content.querySelectorAll("[style]," + NAMES + "," + POPS.map(function (x) { return "[" + x + "]"; }).join(",") + (pf ? "," + pf : "")).forEach(function (e) {
      var st = e.style, q = st.position, L = [], i; for (i = 0; i < st.length; i++) L.push(st[i]);
      L.filter(function (p) { return away(e, p); }).forEach(function (p) { st.removeProperty(p); n++; });
      if ((q && !/^(?:static|relative)$/.test(q)) || (pf && e.matches(pf))) { lay(e); n++; }
      POPS.forEach(function (x) { if (e.hasAttribute(x)) { e.removeAttribute(x); n++; } }); if (e.matches(NAMES)) { e.removeAttribute("id"); e.removeAttribute("name"); n++; }
    });
    if (n) note("level"); c = n ? t.innerHTML : h; if (LC.size > 1500) LC.clear(); LC.set(h, c); return c;
  }
  function who(w) { if (w === "a" || w === "u" || typeof w !== "string") return w; var e = document.createElement("div"); e.className = w; try { posRules(); return PR.length && e.matches(PR.join(",")) ? "a" : w; } catch (x) { return "a"; } }
  ["pushTo", "regAIView"].forEach(function (f, i) { if (!has(f)) return; var f0 = W[f], at = i ? 1 : 2; W[f] = function () { var a = Array.prototype.slice.call(arguments); if (!i) a[1] = who(a[1]); if (typeof a[at] === "string" && a[at].indexOf("<") >= 0) { try { a[at] = level(a[at]); } catch (e) { bad(f, e); a[at] = neut(a[at]); } } return f0.apply(this, a); }; });
  var S = W.__SEC92, OKTAG = /<\/?(?:b|br|i|em|strong|u|s|small|sub|sup|p|ul|ol|li|span|div|table|thead|tbody|tr|td|th|h[1-6]|hr|code|pre|blockquote)\s*\/?>/gi, OKT = /^(?:B|BR|I|EM|STRONG|U|S|SMALL|SUB|SUP|P|UL|OL|LI|SPAN|DIV|TABLE|THEAD|TBODY|TR|TD|TH|H[1-6]|HR|CODE|PRE|BLOCKQUOTE)$/;
  var BODY = /^(?:body|htm|text|txt|b64|mime|md|raw)$/, RAWH = /^(?:h|html|ans)$/, TG = /<(?:[a-z\/!?]|$)/i;
  function neut(v) { return S ? S.neut(v) : String(v).replace(/</g, "＜").replace(/>/g, "＞"); }
  function gad(v) { return !!(S && S.gadget && S.gadget(v)); }
  function kind(v) {
    if (!TG.test(v)) return 0; if (heavy(v)) return 2; if (!TG.test(v.replace(OKTAG, ""))) return 0; if (/<\/?$/.test(v)) return 2;
    var t = document.createElement("template"), r = 0, all = true; t.innerHTML = v + "<" + END + "></" + END + ">";
    if (!t.content || !t.content.querySelector(END)) return 2;
    t.content.querySelectorAll("*").forEach(function (e) {
      if (e.localName === END) return; if (typeof V39_TAGS === "undefined" || !V39_TAGS.has(e.tagName)) all = false;
      if (e instanceof HTMLUnknownElement || !/^[a-z][a-z0-9-]*$/.test(e.localName) ? Array.prototype.some.call(e.attributes, function (a) { return /^[a-z][\w:-]*$/i.test(a.name); }) : e.attributes.length || !OKT.test(e.tagName)) r = 1;
    });
    return r && !all ? 2 : r;
  }
  function clean(v) { return W.v39San(v).replace(/ data-v83ext="(?:link|img)"/g, ""); }
  function one(k, v) {
    if (v.indexOf("<") < 0) return v;
    try {
      if (gad(v)) return neut(v);
      if (RAWH.test(k)) return level(v); var c = BODY.test(k) ? 0 : kind(v);
      return c === 1 && has("v39San") ? clean(v) : c ? neut(v) : v;
    } catch (e) { return neut(v); }
  }
  function strict(o) {
    var n = 0, seen = new WeakSet();
    (function walk(x, d) {
      if (!x || typeof x !== "object" || d > 16 || seen.has(x)) return; seen.add(x);
      Object.keys(x).forEach(function (k) {
        var v = x[k], q = k, nv; if (TG.test(k) && (gad(k) || kind(k))) { q = neut(k); delete x[k]; if (!Object.prototype.hasOwnProperty.call(x, q)) x[q] = v; else v = x[q]; n++; }
        if (typeof v === "string") { nv = one(q, v); if (nv !== v) { x[q] = nv; n++; } } else walk(v, d + 1);
      });
    })(o, 0);
    return n;
  }
  U.strict = strict;
  ["normTen", "normRm", "normFwd"].forEach(function (f) { if (!S || typeof S[f] !== "function") return; var n0 = S[f]; S[f] = function (t) { return n0(t) + (t && typeof t === "object" ? strict(t) : 0); }; });
  function items(I) {
    Object.keys(I).forEach(function (k) { var v = I[k], w = null; if (typeof v !== "string" || !/<|\\u003c/i.test(v)) return;
      try { w = { v: JSON.parse(v) }; } catch (e) { w = null;  }
      try { if (!w) I[k] = one("", v); else if (S.normTen(w)) I[k] = JSON.stringify(w.v); } catch (e) { bad("dec", e); }
    });
  }
  ["syncDec", "v16DecWith"].forEach(function (f) { if (!has(f)) return; var sd1 = W[f]; W[f] = async function () { var o = await sd1.apply(this, arguments); if (S && o && o.items && typeof o.items === "object") items(o.items); return o; }; });
  if (has("v39San")) { var sn0 = W.v39San; W.v39San = function (v) {
    if (typeof v === "string" && heavy(v)) return neut(v);
    var out = sn0.apply(this, arguments);
    if (typeof out !== "string" || out.indexOf("<") < 0 || !/style\s*=|class\s*=|name\s*=|href\s*=\s*["']?\s*[\/\\]{2}/i.test(out)) return out;
    try { posRules(); } catch (e) { bad("pos", e); }
    var hit = SC.get(out); if (hit !== undefined) return hit;
    try {
      var t = document.createElement("template"), n = 0; t.innerHTML = out;
      t.content.querySelectorAll("[style]").forEach(function (e) {
        var st = e.style, i, L = [], raw = /\\|url|image|src\s*\(/i.test(e.getAttribute("style")); for (i = 0; i < st.length; i++) L.push(st[i]);
        L = L.filter(function (p) { var v = st.getPropertyValue(p); return away(e, p) || (NOSTY.test(p) && !(p === "position" ? /^(?:static|relative)$/ : /^auto$/).test(v)) || (p === "cursor" && !/^(?:pointer|default|help|auto|text)$/.test(v)) || (p === "opacity" && !(+v >= 0.3)) || /url\(|image-set|src\(|expression/i.test(v) || (raw && (v === "" || /var\(/i.test(v))) || (/^(?:margin|text-indent)/.test(p) && /-(?![0-7]px$)[\d.]/.test(v)); });
        if (!L.length && st.length) return; n++; L.forEach(function (p) { st.removeProperty(p); }); L = st.cssText; if (L) e.setAttribute("style", L); else e.removeAttribute("style");
      });
      t.content.querySelectorAll("a[href]").forEach(function (a) { if (/^\s*[\/\\]{2}/.test(a.getAttribute("href"))) { n++; a.setAttribute("href", "https:" + a.getAttribute("href").trim().replace(/\\/g, "/")); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener noreferrer"); a.setAttribute("data-v83ext", "link"); } });
      if (PR.length) t.content.querySelectorAll(PR.join(",")).forEach(function (e) { n++; lay(e); }); t.content.querySelectorAll(NAMES).forEach(function (e) { n++; e.removeAttribute("name"); e.removeAttribute("id"); });
      hit = n ? t.innerHTML : out;
    } catch (e) { hit = String(out).replace(/<[^>]*>/g, " "); }
    if (SC.size > 1500) SC.clear(); SC.set(out, hit); return hit;
  }; }
  function ext(a) { try { var u = new URL(a.getAttribute("href") || "", location.href); return /^https?:$/.test(u.protocol) && u.origin !== location.origin ? u : null; } catch (e) { return null; } }
  function cover(a) {
    var q = a.getBoundingClientRect(), S0 = innerWidth * innerHeight, big = q.width * q.height > S0 * 0.2;
    for (var e = a; e && e !== document.body; e = e.parentElement) { if (/fixed|absolute|sticky/.test(getComputedStyle(e).position)) { var r = e.getBoundingClientRect(); if (r.width * r.height > S0 * 0.5 && (e === a || big)) return true; } } return false;
  }
  ["click", "auxclick"].forEach(function (n) { W.addEventListener(n, function (ev) { try {
    var a = ev.target && ev.target.closest && ev.target.closest("a[href],area[href]"), u = a && ext(a); if (!u) return;
    if (cover(a)) { ev.preventDefault(); ev.stopImmediatePropagation(); note("cover"); try { toast(T("ov")); } catch (e) {  } return; }
    var r = a.getAttribute("rel") || ""; if (!/noopener/i.test(r)) a.setAttribute("rel", (r + " noopener noreferrer").trim());
  } catch (e) { bad("link", e); } }, true); });
  ["pointerover", "focusin"].forEach(function (n) { document.addEventListener(n, function (ev) { try { var a = ev.target && ev.target.closest && ev.target.closest("a[href]"); if (a && !a.title && !a.hasAttribute("data-s26t")) { var u = ext(a); if (u) { a.title = T("ext") + u.hostname; a.setAttribute("data-s26t", "1"); } } } catch (e) {  } }, { passive: true }); });
  var CW = ("password passwort passcode pass word contrasena clave secret login logon admin administrator administrador root user guest test sample demo trial welcome hello letmein access account master manager system server online internet computer iphone android google yahoo gmail microsoft windows office amazon apple facebook instagram twitter line zoom slack " +
    "qwerty qwertyui qwertyuiop asdf asdfgh asdfghjkl zxcv zxcvbn zxcvbnm qazwsx wsxedc abcd abcdef abcdefg iloveyou monkey dragon sunshine princess football baseball soccer basketball tennis hockey superman batman pokemon doraemon naruto onepiece dragonball gundam starwars shadow summer winter spring autumn january february march april june july august september october november december monday friday " +
    "japan tokyo osaka kyoto nagoya fukuoka sapporo yokohama kobe hiroshima sendai nihon nippon sakura fujisan ninja samurai arigato konnichiwa ohayo sushi matcha china beijing shanghai korea seoul taiwan taipei thailand bangkok vietnam hanoi singapore america newyork london paris " +
    "company corporation kaisha kabushiki kabusikigaisha shacho eigyo keiri soumu boueki bouekicloud boekicloud trade tradecloud trading export import yushutsu yunyu shosha shosyaman standage digitrad cloud business sales global " +
    "sato suzuki takahashi tanaka watanabe ito itou yamamoto nakamura kobayashi kato yoshida yamada sasaki yamaguchi matsumoto inoue kimura hayashi shimizu yamazaki mori abe ikeda hashimoto ishikawa ogawa takashi hiroshi yuki michael jordan charlie daniel andrew matthew george robert thomas jennifer jessica ashley killer hunter ranger " +
    "love lovely happy lucky money power freedom forever family friend baby angel star music game player change changeme default temp temporary himitsu angou pasuwado").split(" ").filter(function (x) { return x.length >= 4; }).sort(function (a, b) { return b.length - a.length; });
  var ROW = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "abcdefghijklmnopqrstuvwxyz", "1qaz2wsx3edc4rfv5tgb6yhn7ujm", "qazwsxedcrfvtgbyhnujm"], CORP = /^(?:co|ltd|inc|corp|corporation|company|limited|llc|gmbh|kabushiki|kaisha|group|holdings|japan|trading|foods?|the|and)$/;
  function strip(s) {
    CW.forEach(function (w) { s = s.split(w).join(" "); });
    ROW.forEach(function (r) { [r, r.split("").reverse().join("")].forEach(function (q) { for (var n = q.length; n >= 4; n--) for (var i = 0; i + n <= q.length; i++) s = s.split(q.substr(i, n)).join(" "); }); });
    return s.replace(/[^a-z]/g, "");
  }
  function pwWhy(pw, mail, co) {
    pw = String(pw || ""); try { pw = pw.normalize("NFKC"); } catch (e) {  }
    if (Array.from(pw).length < 12) return "p12";
    var low = pw.toLowerCase(), sq = low.replace(/[\s_\-.]+/g, ""), leet = low.replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/7/g, "t").replace(/8/g, "b").replace(/@/g, "a").replace(/\$/g, "s").replace(/!/g, "i"), L = [], m = String(mail || "").toLowerCase().split("@");
    if (m[0].length >= 4) L.push(m[0]); m[0].split(/[._+\-]/).forEach(function (x) { if (x.length >= 5) L.push(x); });
    (m[1] || "").split(".").forEach(function (x) { if (x.length >= 4 && !/^(?:gmail|yahoo|outlook|hotmail|icloud|live|mail|docomo|softbank|ezweb|info)$/.test(x)) L.push(x); });
    (Array.isArray(co) ? co : [co]).forEach(function (c) { c = String(c || ""); try { c = c.normalize("NFKC"); } catch (e) {  } c = c.toLowerCase(); (c.match(/[a-z0-9]{4,}/g) || []).forEach(function (x) { if (!CORP.test(x)) L.push(x); }); var j = c.replace(/株式会社|有限会社|合同会社|[（(]株[)）]|[a-z0-9\s.,&'\-]/g, ""); if (j.length >= 2) L.push(j); });
    if (L.some(function (x) { return low.indexOf(x) >= 0 || sq.indexOf(x) >= 0 || leet.indexOf(x) >= 0; })) return "pco";
    if (/^(.{1,6})\1+$/.test(sq) || new Set(Array.from(low)).size < 6) return "pcm";
    var other = low.replace(/[\x00-\x7f]/g, "").length, dg = low.replace(/\D/g, ""), free = Math.min(strip(low).length, strip(leet).length), dgOk = /^(?:(?:19|20)\d\d(?:[01]\d)?(?:[0-3]\d)?|0?1234567890?|0?123456789|\d{0,4}|(\d)\1*|(?:\d\d)(?:\d\d)?)$/.test(dg) || "01234567890123456789".indexOf(dg) >= 0 || "98765432109876543210".indexOf(dg) >= 0;
    if (!other && free < 4 && (dgOk || dg.length < 6)) return "pcm";
    if (!other && !/[a-z]/.test(low) && dg.length >= pw.length - 3) return "pcm";
    return "";
  }
  U.pwWhy = pwWhy;
  function coNames() { var L = []; try { var a = has("acct") ? W.acct() : null; if (a) L.push(a.co, a.coEn); } catch (e) {  } try { if (typeof D !== "undefined" && D) L.push(D.co, D.coEn); } catch (e) {  } return L.filter(Boolean); }
  if (has("v65authPwWhy")) { var pw0 = W.v65authPwWhy; W.v65authPwWhy = function (pw, mail) { var k = pwWhy(pw, mail, ses() ? coNames() : []); if (k) return T(k); return pw0.apply(this, arguments); }; }
  if (has("v65authSetOpen")) { var so0 = W.v65authSetOpen; W.v65authSetOpen = function () { var r = so0.apply(this, arguments); try { document.querySelectorAll("#v65asetS2 .v65a-note").forEach(function (p) { if (p.id !== "v65asetTo") { p.textContent = T("pn"); p.setAttribute("data-noi18n", "1"); } }); ["v65asetP1", "v65asetP2"].forEach(function (i) { var x = document.getElementById(i); if (x) { x.setAttribute("minlength", "12"); x.setAttribute("maxlength", "128"); x.setAttribute("passwordrules", "minlength: 12; maxlength: 128; required: lower; required: digit;"); } }); } catch (e) { bad("set", e); } return r; }; }
  var ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function code20() { var b = rnd(20), s = ""; for (var i = 0; i < 20; i++) s += ABC[b[i] & 31]; return "BC-" + s.slice(0, 7) + "-" + s.slice(7, 14) + "-" + s.slice(14); }
  U.code20 = code20;
  if (has("genCode")) W.genCode = function () { var c; do { c = code20(); } while (has("findAcct") && W.findAcct(c)); return c; };
  async function devKey() {
    var r = await tx("k", "readonly", function (s) { return s.get("dev"); }); if (r && r.key) return r.key;
    var k = await SU.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); await tx("k", "readwrite", function (s) { return s.put({ id: "dev", key: k, w: { iv: rnd(12), ct: rnd(4) }, at: Date.now() }); }); return k;
  }
  async function aiKeep(bag) { var c = dataKey() && U.own, id = c || "dev", k = c ? dataKey() : await devKey(); if (!Object.keys(bag).length) return tx("a", "readwrite", function (s) { return s.delete(id); }); var w = await enc(k, te.encode(JSON.stringify(bag)), "ai|" + id); return tx("a", "readwrite", function (s) { return s.put({ id: id, w: w, at: Date.now() }); }); }
  function aiSlot(o) {
    try { var m = o.bc20_llm_v1, j = JSON.parse(rg("bc20_llm_v1") || "null"); if (!m || !j) return; j.keys = j.keys || {}; Object.keys(m).forEach(function (p) { var q = /^\/keys\/(\w+)$/.exec(p); if (q && !j.keys[q[1]]) j.keys[q[1]] = "@s26"; }); rs("bc20_llm_v1", JSON.stringify(j)); } catch (e) {  }
  }
  async function aiBack(own, key) {
    if (!P || Object.keys(P.aiBag()).length) return 0;
    var L = [[own, key], ["dev", null]], i;
    for (i = 0; i < L.length; i++) { if (!L[i][0]) continue; var id = L[i][0], r = await tx("a", "readonly", function (s) { return s.get(id); }); if (!r) continue; try { var o = JSON.parse(td.decode(await dec(L[i][1] || (await devKey()), r.w, "ai|" + id))); P.aiPut(o, true); aiSlot(o); if (LS.getItem("bc20_llm_shared") !== "1" && has("llmReload")) W.llmReload(); if (own && id === "dev" && rg("bc20_v54adm") !== "1") { await aiKeep(o); await tx("a", "readwrite", function (s) { return s.delete("dev"); }); } try { if (ses() && ses().t === "admin" && has("render")) W.render(); } catch (e) {  } note("aiback"); return 1; } catch (e) { bad("aib", e); } }
    return 0;
  }
  if (P) { P.aiSink = function (b) { clearTimeout(U.aiT); var c = JSON.parse(JSON.stringify(b)); U.aiT = setTimeout(function () { aiKeep(c).catch(function (e) { bad("aik", e); }); }, 200); }; var b0 = P.aiBag(); if (Object.keys(b0).length && !trial()) P.aiSink(b0); }
  function admAi() { var s = ses(); if (s && s.t === "admin") aiBack("", null).catch(function (e) { bad("ai", e); }); }
  try { rs("bc20_ten_s26", "{}"); LS.getItem("bc20_ten_s26"); } catch (e) {  } rd("bc20_ten_s26");
  try { if (S && S.normAll && ses() && S.normAll() > 0) { note("load"); if (typeof TEN !== "undefined" && TEN && has("syncTenant")) W.syncTenant(); if (has("render") && !document.body.classList.contains("locked")) W.render(); } } catch (e) { bad("load", e); }
  admAi(); if (has("v42AdminEnter")) { var ae0 = W.v42AdminEnter; W.v42AdminEnter = function () { var r = ae0.apply(this, arguments); setTimeout(admAi, 50); return r; }; }
  U.ready = 1;
})();
