(function() {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.LG29) return;
  const ME = D.currentScript, BASE = String(ME && ME.src || "login/lg29.js").replace(/[^/]*$/, ""), Q = "?v=" + (ME && ME.getAttribute("data-a") || "1");
  const S = W.LG29 = { m: "mail", err: [], n: 0 };
  const err = (k, e) => {
    try {
      S.err.push(k + ": " + String(e && e.message || e).slice(0, 160));
      if (S.err.length > 20) S.err.shift();
    } catch (x) {
    }
  };
  const $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => Array.from((r || D).querySelectorAll(s)), G = (id) => D.getElementById(id);
  const LN = () => {
    try {
      return Math.max(0, ["ja", "en", "zh", "es"].indexOf(typeof I18N !== "undefined" && I18N && I18N.lang || "ja"));
    } catch (e) {
      return 0;
    }
  };
  const TEL = "03-6435-3371", MAIL = "sales_domestic@standage.co.jp";
  const TX = {
    c1: ["貿易業務を、もっと", "Global trade,", "让贸易业务", "Su comercio exterior,"],
    c2: ["かんたん・スマートに。", "made simple and smart.", "更简单、更智能。", "más simple e inteligente."],
    help: ["ヘルプ", "Help", "帮助", "Ayuda"],
    admin: ["管理者ログイン", "Admin login", "管理员登录", "Administración"],
    member: ["会員ログイン", "Member login", "会员登录", "Acceso de miembros"],
    hcode: ["アクセスコードでログイン", "Log in with an access code", "使用访问码登录", "Entrar con código de acceso"],
    go: ["ログイン", "Log in", "登录", "Entrar"],
    forgot: ["パスワードをお忘れの方", "Forgot your password?", "忘记密码", "¿Olvidó su contraseña?"],
    first: ["初めてログインする方", "First time logging in?", "首次登录", "¿Primera vez?"],
    ortry: ["体験・デモをご利用の方", "Trial and demo users", "体验・演示用户", "Prueba y demostración"],
    ormem: ["アカウントをお持ちの方", "Already have an account?", "已有账号的用户", "¿Ya tiene una cuenta?"],
    lost: ["コードが分からないとき", "Don't know your code?", "不知道访问码时", "¿No tiene el código?"],
    lostT: ["STANDAGE の担当者からのご案内（招待状）に書かれています。見つからないときは、会社名を添えてお問い合わせください。", "It is in the invitation from your STANDAGE representative. If you cannot find it, contact us with your company name.", "写在 STANDAGE 负责人发给您的邀请函中。找不到时，请告知公司名称并与我们联系。", "Está en la invitación de su responsable de STANDAGE. Si no la encuentra, contáctenos indicando el nombre de su empresa."],
    more: ["期限が切れたとき・お申し込み", "Expired code or new application", "访问码过期・申请使用", "Código caducado o nueva solicitud"],
    tel: ["電話", "Tel.", "电话", "Tel."],
    mail: ["メール", "Email", "邮箱", "Correo"],
    desk: ["お問い合わせ（株式会社STANDAGE）", "Contact (STANDAGE Inc.)", "咨询（STANDAGE 股份有限公司）", "Contacto (STANDAGE Inc.)"],
    guide: ["使い方を見る", "How to use", "使用方法", "Cómo se usa"],
    g3: ["3分でわかるスタートガイド", "3-minute start guide", "3分钟入门指南", "Guía de inicio en 3 minutos"],
    gf: ["くわしい版（はじめてガイド・別のタブ）", "Full guide (opens in a new tab)", "详细版（新标签页）", "Guía completa (otra pestaña)"],
    code: ["アクセスコード", "Access code", "访问码", "Código de acceso"],
    rule: ["ログインの安全の決まり", "Login security rules", "登录安全规则", "Reglas de seguridad del acceso"],
    safe: ["データの取り扱い", "How your data is handled", "数据的处理", "Tratamiento de los datos"],
    sync: ["クラウド同期", "Cloud sync", "云同步", "Sincronización en la nube"],
    close: ["閉じる", "Close", "关闭", "Cerrar"],
    lmail: ["メールアドレス", "Email address", "邮箱地址", "Correo electrónico"],
    lpw: ["パスワード", "Password", "密码", "Contraseña"],
    lname: ["ご担当者名", "Your name", "负责人姓名", "Su nombre"],
    ladm: ["メールアドレス（または管理者ID）", "Email address (or admin ID)", "邮箱地址（或管理员ID）", "Correo electrónico (o ID de administrador)"],
    show: ["パスワードを表示", "Show password", "显示密码", "Mostrar contraseña"],
    powered: ["Powered by", "Powered by", "Powered by", "Powered by"]
  };
  const T = (k) => TX[k][LN()];
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const mk = (t, c, h) => {
    const e = D.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    e.setAttribute("data-noi18n", "1");
    e.setAttribute("data-ai18n-skip", "1");
    return e;
  };
  const set = (e, t) => {
    if (e && e.textContent !== t) e.textContent = t;
  };
  const at = (e, k, v) => {
    if (e && e.getAttribute(k) !== v) e.setAttribute(k, v);
  };
  const lang = (r) => {
    $$("[data-x]", r).forEach((e) => set(e, T(e.getAttribute("data-x"))));
  };
  const fine = () => {
    try {
      return !matchMedia("(pointer:coarse)").matches && innerWidth > 860;
    } catch (e) {
      return true;
    }
  };
  const ARC = [
    ["M0 316C7.5 314.3 30 308.2 45 306C60 303.8 74.2 303 90 303C105.8 303 123.3 304 140 306C156.7 308 171.7 310.2 190 315C208.3 319.8 230 327.7 250 335C270 342.3 289 348.7 310 359C331 369.3 359 385.2 376 397C393 408.8 406 424.5 412 430", 1, 0.15, 9, 0],
    ["M0 440C5 437.3 18.8 430 30 424C41.2 418 55.3 412.7 67 404C78.7 395.3 87.8 382.7 100 372C112.2 361.3 126.7 349.8 140 340C153.3 330.2 165 321.8 180 313C195 304.2 213.3 293.8 230 287C246.7 280.2 263.3 275.3 280 272C296.7 268.7 315 267.7 330 267C345 266.3 358 267 370 268C382 269 388.7 270.7 402 273C415.3 275.3 433.7 278.2 450 282C466.3 285.8 491.7 293.7 500 296", 1, 0, 8, -3],
    ["M0 440C11.2 434 48.7 412.5 67 404C85.3 395.5 94.5 393.5 110 389C125.5 384.5 141.7 379.8 160 377C178.3 374.2 200 372.2 220 372C240 371.8 261.7 373.8 280 376C298.3 378.2 314 381.5 330 385C346 388.5 361 393.7 376 397C391 400.3 412.7 403.7 420 405", 0.7, 0.2, 10, -6],
    ["M280 390C285 383.7 300 364 310 352C320 340 330 328 340 318C350 308 359.7 299.5 370 292C380.3 284.5 390.3 279.3 402 273C413.7 266.7 427 259 440 254C453 249 466.7 245.2 480 243C493.3 240.8 506.7 240.2 520 241C533.3 241.8 546.7 244.5 560 248C573.3 251.5 589.2 257.5 600 262C610.8 266.5 620.8 272.8 625 275", 0, 0, 8.5, -1.5],
    ["M535 941C538.3 930.8 549.2 895.8 555 880C560.8 864.2 564.2 857.7 570 846C575.8 834.3 581.3 821.8 590 810C598.7 798.2 610.3 786.5 622 775C633.7 763.5 645.3 752.7 660 741C674.7 729.3 693.3 714.2 710 705C726.7 695.8 741.8 691.2 760 686C778.2 680.8 809.2 676 819 674", 0, 1, 7.5, -4],
    ["M240 941C255 930.8 301.7 897.7 330 880C358.3 862.3 380 850.5 410 835C440 819.5 480 800 510 787C540 774 565 764.7 590 757C615 749.3 640 745.7 660 741C680 736.3 693.3 731.7 710 729C726.7 726.3 741.8 725.2 760 725C778.2 724.8 809.2 727.5 819 728", 0, 1, 11, -7]
  ];
  function arcs() {
    const ns = "http://www.w3.org/2000/svg", el = (t, a) => {
      const e = D.createElementNS(ns, t);
      Object.keys(a).forEach((k) => e.setAttribute(k, a[k]));
      return e;
    };
    const s = el("svg", { viewBox: "0 0 820 941", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", class: "lg29-arcs" }), df = el("defs", {});
    s.appendChild(df);
    const box = [[0, 412], [0, 500], [0, 420], [280, 625], [535, 819], [240, 819]];
    ARC.forEach((a, i) => {
      const g = el("linearGradient", { id: "lg29g" + i, gradientUnits: "userSpaceOnUse", x1: box[i][0], x2: box[i][1], y1: 0, y2: 0 });
      [[0, a[1]], [0.22, 1], [0.72, 1], [1, a[2]]].forEach((p) => g.appendChild(el("stop", { offset: p[0], "stop-color": "#fff", "stop-opacity": p[1] })));
      df.appendChild(g);
      s.appendChild(el("path", { d: a[0], class: "lg29-arc", stroke: `url(#lg29g${i})` }));
      const f = el("path", { d: a[0], class: "lg29-run", pathLength: 1e3 });
      f.style.animationDuration = a[3] + "s";
      f.style.animationDelay = a[4] + "s";
      s.appendChild(f);
    });
    const rg = el("radialGradient", { id: "lg29n" });
    [[0, "#fff3dc", 1], [0.14, "#ffb347", 0.95], [0.38, "#ff8a00", 0.42], [1, "#ff8a00", 0]].forEach((p) => rg.appendChild(el("stop", { offset: p[0], "stop-color": p[1], "stop-opacity": p[2] })));
    df.appendChild(rg);
    [[67, 404], [402, 273], [376, 397], [660, 742]].forEach((p, i) => {
      const g = el("g", { transform: `translate(${p[0]} ${p[1]})` }), c = el("circle", { r: 17, fill: "url(#lg29n)", class: "lg29-glow" });
      c.style.animationDelay = -i * 0.9 + "s";
      g.append(c, el("circle", { r: 3.6, fill: "#fff" }));
      s.appendChild(g);
    });
    return s;
  }
  let SEA = null;
  function seaMake() {
    const el = mk("div", "", `<p class="lg29-cat"><span data-x="c1"></span><span data-x="c2"></span></p>`);
    el.id = "lg29sea";
    el.style.setProperty("--lg29-still", `url("${BASE}still.webp${Q}")`);
    el.prepend(arcs());
    SEA = { el, w: null, on: false, st: "still" };
    S.sea = SEA;
    let still = false;
    try {
      still = matchMedia("(prefers-reduced-motion: reduce)").matches || !!(navigator.connection && navigator.connection.saveData);
    } catch (e) {
    }
    if (!still) seaRun(SEA);
    return el;
  }
  function seaRun(X) {
    try {
      const cv = D.createElement("canvas");
      cv.className = "lg29-cv";
      cv.setAttribute("aria-hidden", "true");
      if (!cv.transferControlToOffscreen || typeof Worker !== "function") {
        X.st = "nosupport";
        return;
      }
      X.el.prepend(cv);
      const dim = () => {
        const r = X.el.getBoundingClientRect(), k = Math.min(W.devicePixelRatio || 1, 1.5);
        return { w: Math.max(2, Math.round(r.width * k)), h: Math.max(2, Math.round(r.height * k)), fy: r.width > r.height ? 0.56 : 0.5 };
      };
      const off = cv.transferControlToOffscreen(), w = X.w = new Worker(BASE + "sea.js" + Q), d = dim();
      const drop = (m) => {
        X.st = m;
        X.on = false;
        try {
          w.terminate();
        } catch (e) {
        }
        X.w = null;
        cv.classList.remove("on");
        setTimeout(() => cv.remove(), 900);
      };
      w.onmessage = (e) => {
        const k = (e.data || {}).k;
        if (k === "ready") {
          X.st = "run";
          X.on = true;
          cv.classList.add("on");
        } else if (k === "err") {
          err("sea", e.data.m);
          drop("err");
        } else if (k === "slow") drop("slow");
      };
      w.onerror = (e) => {
        err("sea w", e.message);
        drop("err");
      };
      w.postMessage({ k: "init", cv: off, o: { base: new URL(BASE, location.href).href, q: Q, w: d.w, h: d.h, fy: d.fy } }, [off]);
      let ot = 0;
      X.ro = new ResizeObserver(() => {
        clearTimeout(ot);
        ot = setTimeout(() => {
          if (X.w && X.el.isConnected) {
            const n = dim();
            if (n.w > 4) X.w.postMessage({ k: "size", w: n.w, h: n.h, fy: n.fy });
          }
        }, 120);
      });
      X.ro.observe(X.el);
      let gone = 0, was = true;
      X.tm = setInterval(() => {
        if (!X.el.isConnected || !G("lgv")) {
          if (++gone > 3) {
            seaStop();
            return;
          }
        } else gone = 0;
        let see = false;
        if (!gone) {
          const r = X.el.getBoundingClientRect(), y0 = Math.max(0, r.top), y1 = Math.min(innerHeight, r.bottom);
          if (y1 - y0 > 8 && r.width > 8) {
            const p = D.elementFromPoint(r.left + r.width * 0.5, (y0 + y1) / 2);
            see = !!p && X.el.contains(p);
          }
        }
        if (see !== was && X.w) {
          was = see;
          X.w.postMessage({ k: "run", v: see });
        }
      }, 700);
    } catch (e) {
      err("seaRun", e);
      X.st = "err";
    }
  }
  function seaStop() {
    const X = SEA;
    if (!X) return;
    SEA = null;
    clearInterval(X.tm);
    try {
      X.ro && X.ro.disconnect();
    } catch (e) {
    }
    try {
      if (X.w) {
        X.w.postMessage({ k: "stop" });
        setTimeout(() => X.w && X.w.terminate(), 300);
      }
    } catch (e) {
    }
    X.st = "stop";
  }
  const LB = { "v65a-mail": "lmail", "v65a-pw": "lpw", "lg-code": "code", "lg-name": "lname", "ad-id": "ladm", "ad-pw": "lpw" };
  function labels() {
    Object.keys(LB).forEach((id) => {
      const i = G(id);
      if (!i || !i.closest("#lgv")) return;
      let l = G("lg29-l-" + id);
      if (!l) {
        l = mk("label", "lg29-l");
        l.id = "lg29-l-" + id;
        l.htmlFor = id;
      }
      if (l.parentNode !== i.parentNode) i.before(l);
      set(l, T(LB[id]));
      if (/^ad-/.test(id) && l.style.display !== i.style.display) l.style.display = i.style.display;
    });
    at(G("v65a-mail"), "placeholder", "name@example.com");
    ["v65a-pw", "ad-id", "ad-pw"].forEach((id) => at(G(id), "placeholder", ""));
    D.querySelectorAll("#lgv :is(#r9bLgHint,.v95pub-note,#v84knote,.lgerr,.v92e-err,#lgsync,.v97ai-lgh)").forEach((e) => {
      if (e.style.getPropertyPriority("font-size")) e.style.removeProperty("font-size");
    });
  }
  const GO_OLD = ["ログインする", "会員ログイン", "Sign in", "Member login", "登录", "会员登录", "Iniciar sesión", "Acceso de miembros"];
  function face(b, k, re) {
    if (!b) return;
    const t = (b.textContent || "").trim();
    if (re(t)) {
      at(b, "data-lg29", T(k));
      at(b, "aria-label", T(k));
    } else if (b.hasAttribute("data-lg29")) {
      b.removeAttribute("data-lg29");
      b.removeAttribute("aria-label");
    }
  }
  function eye(id) {
    const l = $("label.v65a-show", G("v65a-box") || D);
    if (!l) return;
    const c = $("input", l);
    if (!c) return;
    at(l, "title", T("show"));
    at(c, "aria-label", T("show"));
    const p = G("v65a-pw");
    if (p && p.nextElementSibling !== l && l.parentNode === p.parentNode) p.after(l);
  }
  function link(first, go2) {
    if (!first || !go2) return;
    let r = first.closest(".lg29-lk");
    if (!r) {
      r = mk("div", "lg29-lk", `<button type="button" class="lg29-a" data-lg29a="first"></button>`);
      r.removeAttribute("data-noi18n");
      r.removeAttribute("data-ai18n-skip");
      const n = $("[data-lg29a=first]", r);
      n.setAttribute("data-noi18n", "1");
      n.setAttribute("data-ai18n-skip", "1");
      go2.before(r);
      r.appendChild(first);
    }
    set($(".lg29-a", r), T("first"));
    face(first, "forgot", () => true);
  }
  function topBar(v) {
    let t = $(":scope > .lg29-top", v);
    if (!t) {
      t = mk("header", "lg29-top", `<img class="lg29-logo" src="${BASE}logo.svg${Q}" alt="貿易クラウド AI商社マン" width="356" height="87"><nav><button type="button" data-lg29a="help" class="lg29-t"><i class="lg29-i lgi-q"></i><span data-x="help"></span></button><button type="button" data-lg29a="adm" class="lg29-t"><span data-lg29t></span><i class="lg29-i lgi-ne"></i></button></nav>`);
      v.prepend(t);
    }
    lang(t);
    return t;
  }
  const telA = `<a class="lg29-tel" href="tel:${TEL.replace(/-/g, "")}"><i class="lg29-i lgi-tel"></i><span><span data-x="tel"></span> ${TEL}</span></a>`;
  function panel(c) {
    let h = $(":scope > .lg29-h", c);
    if (!h) {
      h = mk("h1", "lg29-h");
      h.tabIndex = -1;
      c.prepend(h);
    }
    let a = $(":scope > .lg29-alt", c);
    if (!a) {
      a = mk("div", "lg29-alt", `<section class="lg29-lost"><div><h2 data-x="lost"></h2><button type="button" class="lg29-a" data-lg29a="help:code" data-x="more"></button></div><p data-x="lostT"></p><div class="lg29-ct">${telA}<a class="lg29-ml" href="mailto:${MAIL}"><i class="lg29-i lgi-mail"></i><span>${MAIL}</span></a></div></section>
        <p class="lg29-or"><span data-lg29o></span></p><button type="button" class="lg29-b2" data-lg29a="swap"><i class="lg29-i"></i><span data-lg29s></span></button>
        <p class="lg29-q"><button type="button" class="lg29-a" data-lg29a="help:code" data-x="lost"></button>${telA}</p>`);
      c.appendChild(a);
    }
    let f = $(":scope > .lg29-ft", c);
    if (!f) {
      f = mk("footer", "lg29-ft", `<p class="lg29-pw"><span data-x="powered"></span><img src="${BASE}standage.webp${Q}" alt="STANDAGE" width="336" height="86"></p><div class="lg29-mini"><span class="lg29-cp">Copyright © 2026, STANDAGE, Inc.</span></div>`);
      c.appendChild(f);
    }
    lang(a);
    lang(f);
    const mini = $(".lg29-mini", f), l2 = G("lang2"), rw = l2 && l2.closest(".rw"), ver = G("v103admVer");
    const kv = $(".k-lgver", c.parentNode), kx = kv && !H.classList.contains("v105prod") ? kv.textContent : "";
    let vt = $(".lg29-ver", mini);
    if (kx) {
      if (!vt) {
        vt = mk("span", "lg29-ver");
        mini.appendChild(vt);
      }
      set(vt, kx);
    } else if (vt) vt.remove();
    if (rw && rw.parentNode !== mini) mini.prepend(rw);
    if (ver && ver.parentNode !== mini) $(".lg29-cp", mini).before(ver);
    return h;
  }
  function syncBad() {
    const s = G("lgsync");
    if (!s) return;
    let o = "";
    try {
      o = [...s.childNodes].map((n) => I18N.orig && I18N.orig.get(n) || n.nodeValue || n.textContent || "").join("");
    } catch (e) {
      o = s.textContent;
    }
    s.classList.toggle("lg29-warn", !/クラウド同期：有効|Cloud sync: (on|enabled|active)|云同步：已启用|Sincronización: activa/i.test(o) && !!o.trim());
  }
  function mode(v, c) {
    if (G("ad-id")) return "adm";
    const b = G("v65a-box");
    return !b || b.hidden ? "code" : S.m === "code" ? "code" : "mail";
  }
  function arrange() {
    const v = G("lgv"), c = v && $(".lgc", v);
    if (!c) return;
    S.n++;
    if (!H.classList.contains("lg29on")) H.classList.add("lg29on");
    if (!v.classList.contains("lg29")) v.classList.add("lg29");
    topBar(v);
    if (!SEA) seaMake();
    if (SEA.el.parentNode !== v) $(":scope > .lg29-top", v).after(SEA.el);
    lang(SEA.el);
    const h = panel(c), m = mode(v, c), only = m === "code" && (!G("v65a-box") || G("v65a-box").hidden);
    at(v, "data-m", m);
    v.classList.toggle("lg29-only", only);
    set(h, T(m === "adm" ? "admin" : m === "code" ? "hcode" : "member"));
    const al = $(".lg29-alt", c);
    set($("[data-lg29o]", al), T(m === "mail" ? "ortry" : "ormem"));
    set($("[data-lg29s]", al), T(m === "mail" ? "hcode" : "member"));
    const ic = $(".lg29-b2 .lg29-i", al), icn = "lg29-i lgi-" + (m === "mail" ? "key" : "user");
    if (ic.className !== icn) ic.className = icn;
    set($("[data-lg29t]", v), T(m === "adm" ? "member" : "admin"));
    labels();
    eye();
    link(G("v65a-first"), G("v65a-go"));
    link(G("v65a-adml"), G("ad-go"));
    face(G("v65a-go"), "go", (t) => GO_OLD.indexOf(t) >= 0);
    const cd = G("v65a-code");
    if (cd && !cd.open) cd.open = true;
    syncBad();
    if (!c.__lg29) {
      c.__lg29 = 1;
      top0 = 0;
      [0, 60, 260, 700].forEach((t) => setTimeout(() => first1(v), t));
    }
    if (HELP && HELP.isConnected) helpBody();
  }
  let top0 = 0;
  ["pointerdown", "touchstart", "wheel", "keydown"].forEach((k) => W.addEventListener(k, () => {
    top0 = 1;
  }, { capture: true, passive: true }));
  function first1(v) {
    if (top0 || !v.isConnected) return;
    focus1(v);
    if (!fine() && v.scrollTop) v.scrollTop = 0;
  }
  const F1 = { mail: "v65a-mail", code: "lg-code", adm: "ad-id" };
  function focus1(v, force) {
    try {
      const a = D.activeElement, e = G(F1[v.getAttribute("data-m")]);
      if (!fine()) {
        if (a && a.matches && a.matches("#lgv input") && !force) a.blur();
        return;
      }
      if (e && (force || !a || a === D.body || a.closest && a.closest("#lgv") && !a.getClientRects().length)) e.focus({ preventScroll: true });
    } catch (x) {
      err("focus", x);
    }
  }
  function go(m) {
    const v = G("lgv");
    if (!v) return;
    grab();
    const e = G("lg-err");
    if (e && !e.hidden && !/^☁/.test(e.textContent || "")) {
      e.textContent = "";
      e.hidden = true;
    }
    const cur = v.getAttribute("data-m");
    if (m === "adm" !== (cur === "adm")) {
      const b = $(`.lgtabs [data-t="${m === "adm" ? "admin" : "trial"}"]`, v);
      S.m = m === "code" ? "code" : "mail";
      if (b) b.click();
    } else S.m = m;
    arrange();
    const t = $(".lg29-h", v);
    if (!fine() && t) {
      try {
        t.scrollIntoView({ block: "start" });
        t.focus({ preventScroll: true });
      } catch (x) {
      }
    }
    focus1(v, true);
  }
  S.go = go;
  let HELP = null, BACK = null;
  const KEEP = {};
  const clean = (el) => {
    const x = el.cloneNode(true);
    $$("[id]", x).forEach((e) => e.removeAttribute("id"));
    $$("[style]", x).forEach((e) => e.removeAttribute("style"));
    return x.innerHTML;
  };
  function grab() {
    const l = LN(), k = (n, f) => {
      try {
        const h = f();
        if (h) KEEP[n + l] = h;
      } catch (e) {
        err("grab " + n, e);
      }
    };
    k("code", () => {
      const u = $("#v92e-lghelp ul");
      return u && clean(u);
    });
    k("rule", () => {
      const u = $("#v80lgRule ul") || $("#v80lgRuleA ul");
      if (!u) return "";
      const f = G("v65a-first") || G("v65a-adml"), n = f && (f.textContent || "").trim(), h = clean(u);
      return n ? h.split(E(n)).join(E(T("forgot"))) : h;
    });
    k("safe", () => {
      const p = $("#lgv .k-lgsafe p") || $$("#lgv .lgc > p").find((x) => /暗号化/.test(x.textContent || ""));
      if (!p) return "";
      const h = clean(p), i = h.search(/<br\s*\/?>/i);
      return i >= 0 ? h.slice(i).replace(/^<br\s*\/?>/i, "") : h;
    });
    k("sync", () => {
      const s = G("lgsync"), n = G("v73flgdemo");
      return s && E((s.textContent || "").replace(/^☁\s*(クラウド同期：)?/, "") + (n ? " " + n.textContent : ""));
    });
  }
  const got = (n) => KEEP[n + LN()] || KEEP[n + 0] || "";
  function helpBody() {
    grab();
    const sec = (id, k, h2, t) => h2 ? `<section data-s="${id}"><h3>${E(T(k))}</h3>${t ? `<${t}>${h2}</${t}>` : h2}</section>` : "";
    const h = `<section class="lg29-desk" data-s="desk"><h3>${E(T("desk"))}</h3><div class="lg29-ct"><a class="lg29-tel" href="tel:${TEL.replace(/-/g, "")}"><i class="lg29-i lgi-tel"></i><span>${E(T("tel"))} ${TEL}</span></a><a class="lg29-ml" href="mailto:${MAIL}"><i class="lg29-i lgi-mail"></i><span>${MAIL}</span></a></div></section><section data-s="guide"><h3>${E(T("guide"))}</h3><div class="lg29-gd"><button type="button" class="lg29-b3" data-rdquick="1" data-lg29a="quick"><i class="lg29-i lgi-book"></i>${E(T("g3"))}</button><a class="lg29-b3" href="guide/" target="_blank" rel="noopener"><i class="lg29-i lgi-book"></i>${E(T("gf"))}</a></div></section>` + sec("code", "code", got("code"), "ul") + sec("rule", "rule", got("rule"), "ul") + sec("safe", "safe", got("safe"), "p") + sec("sync", "sync", got("sync"), "p");
    const b = $(".lg29-hb", HELP);
    if (b.__h !== h) {
      b.__h = h;
      b.innerHTML = h;
    }
    lang(HELP);
  }
  function helpOpen(to) {
    const v = G("lgv");
    if (!v) return;
    BACK = D.activeElement;
    HELP = mk("div", "", `<div class="lg29-hw" role="dialog" aria-modal="true" aria-labelledby="lg29ht"><div class="lg29-hh"><h2 id="lg29ht" data-x="help" tabindex="-1"></h2><button type="button" class="lg29-x" data-lg29a="close"><span data-x="close"></span></button></div><div class="lg29-hb"></div></div>`);
    HELP.id = "lg29help";
    helpBody();
    v.appendChild(HELP);
    const s = to && $(`[data-s="${to}"]`, HELP), b = $(".lg29-hb", HELP);
    if (s) b.scrollTop = Math.max(0, s.offsetTop - b.offsetTop - 8);
    G("lg29ht").focus({ preventScroll: true });
  }
  function helpClose() {
    if (!HELP) return;
    HELP.remove();
    HELP = null;
    try {
      if (BACK && BACK.isConnected) BACK.focus({ preventScroll: true });
    } catch (e) {
    }
  }
  W.addEventListener("click", (e) => {
    const t = e.target;
    if (t && t.closest && t.closest("[data-v90qg]")) setTimeout(() => {
      const v = G("lgv");
      if (v) focus1(v, true);
    }, 90);
  }, true);
  D.addEventListener("click", (e) => {
    try {
      const t = e.target;
      if (!t || !t.closest) return;
      if (HELP && t === HELP) return helpClose();
      const b = t.closest("#lgv [data-lg29a]");
      if (!b) return;
      const a = b.getAttribute("data-lg29a"), v = G("lgv"), m = v.getAttribute("data-m");
      if (a === "help") helpOpen();
      else if (a === "help:code") helpOpen("code");
      else if (a === "close" || a === "quick") helpClose();
      else if (a === "adm") go(m === "adm" ? "mail" : "adm");
      else if (a === "swap") go(m === "mail" ? "code" : "mail");
      else if (a === "first") {
        const f = $("#v65a-first, #v65a-adml", b.parentNode);
        if (f) f.click();
      }
    } catch (x) {
      err("click", x);
    }
  });
  D.addEventListener("keydown", (e) => {
    if (!HELP || !HELP.isConnected) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      helpClose();
      return;
    }
    if (e.key !== "Tab") return;
    const L = $$("button,a[href]", HELP).filter((x) => x.getClientRects().length), i = L.indexOf(D.activeElement);
    if (e.shiftKey ? i <= 0 : i === L.length - 1) {
      e.preventDefault();
      L[e.shiftKey ? L.length - 1 : 0].focus();
    }
  }, true);
  let bad = 0;
  const run = () => {
    try {
      arrange();
    } catch (e) {
      err("arrange", e);
      if (++bad > 5) {
        H.classList.remove("lg29on");
        const v = G("lgv");
        if (v) {
          v.classList.remove("lg29");
          $$(".lg29-top,.lg29-h,.lg29-alt,.lg29-l,#lg29sea", v).forEach((x) => x.remove());
        }
        mo.disconnect();
        mv.disconnect();
      }
    }
  };
  const mv = new MutationObserver(run);
  let seen = null;
  const watch = () => {
    const v = G("lgv");
    if (v === seen) return;
    seen = v;
    mv.disconnect();
    if (v) {
      if (HELP && !HELP.isConnected) HELP = null;
      mv.observe(v, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "hidden", "style", "open", "disabled"] });
      run();
    }
  };
  const mo = new MutationObserver(watch);
  const start = () => {
    mo.observe(D.body, { childList: true, subtree: true });
    watch();
  };
  if (D.body) start();
  else D.addEventListener("DOMContentLoaded", start);
})();
