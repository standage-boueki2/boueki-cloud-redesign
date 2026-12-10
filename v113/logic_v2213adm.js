/* ═══ 22.13 adm（2026-12-10 第24回 UAT 7章・ログインの数）管理コンソールの中身（最上位 window.V113ADM・最後のエラーは V113ADM.err）
   A1 業種の追加・編集：同期サーバーに業種の表を置く所が無いので、この管理の端末（localStorage v113adm_cat）に置く。効くのは、この端末の管理コンソールの
      「商品・業種」の表（V110MUST_LOGIC.type／types を、管理コンソールを開いている間だけ包む）。お客様の画面・ほかの端末には効かない（画面に1行）。
   A2 AI の月次予算とユーザー別の警戒ライン：推奨の値（今月の見込みから）を見せ、押したときだけ保存（今のアプリの CDB.budget・costSave＝この管理の端末）。
   A3 メール通知の宛先表：「配信状況を取得」の答え（digest_status）と、同期サーバーの送る決まり（gas230 の digestRun_・mailWatch_）から、
      誰に・どの知らせが・いま届くか／止まっているか（理由と次の一手）の表にする（読むだけ・送らない）。
   A4 LINE／WhatsApp・搬出API・メンバーの選ぶ欄：同じ値の行（端末の控え k…が何回も）を1つに。LINE／WhatsApp と搬出API は、本物のコードがある端末の控えを本物のコードにまとめる。
   S2 ログインの待ちの窓の「あと約◯秒」：22.12 spd の目安（V112SPD.est）の数の出どころを直す（本物の 16回の実測・真ん中の値・画面が見えるまでの差）。窓の作りは変えない。
   切り替え：V113ADM.sw = false で直す前。V113ADM.opt.a1／a2／a3／a4／s2／autoDig を false で1つずつ外す。
   土台・ほかの層は書き換えない（前の関数を控えてから包む・印 __v113adm）。同期サーバー（GAS）は変えない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V113ADM && W.V113ADM.__logic) return;
  const V = (W.V113ADM = W.V113ADM || {});
  V.__logic = 1;
  V.v = "22.13-adm";
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ a1: true, a2: true, a3: true, a4: true, s2: true, autoDig: true }, V.opt || {});
  V.err = null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 何もしない */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const safe = (f, d, k) => { try { return f(); } catch (e) { if (k) err(k, e); return d; } };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on; V._err = err; V._cnt = cnt; V._safe = safe;
  const lang = () => { try { const v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ((document.getElementById("lang") || {}).value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.E = E;
  const isAdm = () => safe(() => typeof SES !== "undefined" && !!SES && SES.t === "admin", false); // eslint-disable-line no-undef
  const inAdm = () => isAdm() && safe(() => typeof cur === "undefined" || cur === "adm", true); // eslint-disable-line no-undef
  V.isAdm = isAdm; V.inAdm = inAdm;
  const accts = () => safe(() => ((typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : []), []); // eslint-disable-line no-undef
  function wrapG(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v113adm) return false;
      const f = mk(o); f.__v113adm = 1;
      W[name] = f;
      cnt("wrap");
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  const LID = /^k[0-9a-f]{16}$/;

  /* ════════════ S2：ログインの待ちの窓の目安（V112SPD.est） ════════════
     本物の同期サーバー・12/9〜10 のログイン（荷主 12回・物流会社 9回。22.12 spd の tmp/qa112/spd/res と 22.13 の tmp/qa113/adm/out/s2）。
     tot＝押してから画面が出るまで（試験の unlock）の真ん中＝UAT の人が「終わった」と感じる時。dom＝段階ごとの真ん中（22.12 の記録と同じ数え方）。
     gap＝アプリの段階の記録（①〜④の合計）が終わってから画面が出るまでの差（この端末の記録を tot と同じ物差しにそろえる）。
     目安＝「画面が出るまで」の真ん中（既定の tot＋この端末の記録＋gap・偶数の時は真ん中2つの平均）を、①〜④の段階ごとの真ん中の比で分ける。
     「あと約◯秒」は切り上げで出るので、合計から 0.5秒引く（四捨五入と同じにする）。⑤ 仕上げは gap の分だけ短く（画面が出てから数える）。 */
  V.S2 = { tot: { ship: 18.8, fwd: 23.4 }, dom: { ship: [2.6, 10.2, 0.8, 3.9, 12.2], fwd: [2.8, 9.9, 4.0, 4.2, 6.6] }, gap: { ship: 0.6, fwd: 1.5 }, round: -0.5, n: { ship: 12, fwd: 9 } };
  const med = (a) => { const s = a.slice().sort((x, y) => x - y), n = s.length; return !n ? 0 : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  V.med = med;
  function histOf(role) {
    try { const o = JSON.parse(localStorage.getItem("v112spd_lt") || "{}") || {}; return (Array.isArray(o[role]) ? o[role] : []).filter((x) => Array.isArray(x) && x.length === 5); } catch (e) { return []; }
  }
  V.estNew = function (role) {
    const R = role === "fwd" ? "fwd" : "ship";
    const D = V.S2.dom[R], gap = V.S2.gap[R], H = histOf(R);
    const m = D.map((d, i) => { const xs = [d].concat(H.map((x) => +x[i] || 0)); return { m: Math.max(0.3, med(xs)), mx: Math.max(...xs) }; });
    const ts = [V.S2.tot[R]].concat(H.map((x) => x.slice(0, 4).reduce((a, y) => a + (+y || 0), 0) + gap));
    const T = Math.max(2, med(ts) + V.S2.round);
    const k = T / m.slice(0, 4).reduce((a, x) => a + x.m, 0);
    return m.map((x, i) => { const e = Math.max(0.5, i < 4 ? x.m * k : x.m - gap); return { e, up: Math.max(e * 2, x.mx * 1.3, e + 8) }; });
  };
  function hookS2() {
    const S = W.V112SPD;
    if (!S || typeof S.est !== "function") return false;
    if (S.est.__v113adm) return true;
    const o = S.est;
    const f = function (role) {
      if (!on("s2")) return o.apply(this, arguments);
      try { const r = V.estNew(role); cnt("est"); return r; } catch (e) { err("est", e); return o.apply(this, arguments); }
    };
    f.__v113adm = 1;
    S.est = f;
    return true;
  }
  V.hookS2 = hookS2;
  if (!hookS2()) setTimeout(hookS2, 0);

  /* ════════════ A4：選ぶ欄の重なり ════════════
     ・同じ値（端末の控え k… が何回も・同じコードの2行目）の行は1つに（どれを選んでも同じ値＝動きは変わらない）。
     ・LINE／WhatsApp と搬出API（fold）：本物のコードがある端末の控えは出さない（同じ会社・同じアカウント。控えのコードからは鍵を作れない）。
       本物のコードが分からない控えだけのアカウントは1行だけ残し、「（端末の控え）」と書く。 */
  function groupOf() {
    const of = {};
    try { const C = typeof W.V103admCount === "function" ? W.V103admCount() : null; if (C && C.of) Object.assign(of, C.of); } catch (e) { err("count", e); }
    return of;
  }
  const lidLb = () => M("（端末の控え）", " (device copy)", "（设备副本）", " (copia del dispositivo)");
  V.dedupeOpts = function (inner, fold) {
    const re = /<option\b([^>]*)>([\s\S]*?)<\/option>/g;
    const seen = new Map(), out = [];
    const of = fold ? groupOf() : {};
    let m, n = 0;
    while ((m = re.exec(inner))) {
      n++;
      const attrs = m[1], body = m[2];
      const vm = /\bvalue="([^"]*)"/.exec(attrs);
      const val = vm ? vm[1] : body;
      const sel = /\bselected\b/.test(attrs);
      if (fold && LID.test(val) && of[val] && of[val] !== val) continue;
      if (seen.has(val)) { if (sel) out[seen.get(val)].sel = true; continue; }
      seen.set(val, out.length);
      out.push({ attrs, body: fold && LID.test(val) ? body + E(lidLb()) : body, sel, val });
    }
    if (!n) return inner;
    return out.map((o) => `<option${o.sel && !/\bselected\b/.test(o.attrs) ? o.attrs + " selected" : o.attrs}>${o.body}</option>`).join("");
  };
  function fixSelect(html, id, fold) {
    const re = new RegExp(`(<select\\b[^>]*\\bid="${id}"[^>]*>)([\\s\\S]*?)(<\\/select>)`);
    return String(html).replace(re, (all, a, b, c) => a + V.dedupeOpts(b, fold) + c);
  }
  V.fixSelect = fixSelect;
  wrapG("admV16Html", (o) => function () {
    const h = o.apply(this, arguments);
    if (!on("a4") || typeof h !== "string") return h;
    try { cnt("a4html"); return fixSelect(fixSelect(h, "lwAcc", true), "tokAcc", true); } catch (e) { err("a4", e); return h; }
  });
  wrapG("tmAdmCardHtml", (o) => function () {
    const h = o.apply(this, arguments);
    if (!on("a4") || typeof h !== "string") return h;
    try { return fixSelect(h, "tmaCode", false); } catch (e) { err("a4tm", e); return h; }
  });
  /* 招待の窓（#tmaA）は窓を開いた後に DOM で同じ値の行を外す */
  V.dedupeDom = function (id) {
    const s = document.getElementById(id);
    if (!s || !s.options) return 0;
    const seen = new Set(); let k = 0;
    Array.from(s.options).forEach((op) => { if (seen.has(op.value)) { if (op.selected) { const first = Array.from(s.options).find((x) => x.value === op.value); if (first) first.selected = true; } op.remove(); k++; } else seen.add(op.value); });
    return k;
  };
  wrapG("tmAdmInvite", (o) => function () {
    const r = o.apply(this, arguments);
    if (on("a4")) safe(() => V.dedupeDom("tmaA"), 0, "a4inv");
    return r;
  });

  /* ════════════ A3：メール通知の「実際に届く先」 ════════════
     同期サーバー（gas230）の決まり：
       毎朝8時のまとめ（digestRun_）＝配信ジョブがある・通知が有効・宛先がある・要対応がある・アカウントが有効（st=active・期限内）・体験用の共通コード（PUBLIC_CODES）でない
       バイヤーの返信のお知らせ（mailWatch_・15分ごと）＝ジョブがある・メール中継が ON・通知が有効・宛先がある・アカウントが有効・体験用の共通コードでない
     体験用の共通コードは同期サーバーの PUBLIC_CODES（TRIAL-2026・FWD-2026・BC-MIDORI-24・BC-KAKO-77）。同期サーバーの設定で足したコードはここでは分からない。 */
  V.PUB = ["TRIAL-2026", "FWD-2026", "BC-MIDORI-24", "BC-KAKO-77"];
  V.dig = V.dig || null;   /* { r, at } digest_status の答え */
  V.ping = V.ping || null; /* { r, at } ping の答え（管理者の項目があるとき） */
  wrapG("syncCall", (o) => function (op, body) {
    const p = o.apply(this, arguments);
    try {
      if ((op === "digest_status" || op === "ping") && p && typeof p.then === "function") {
        p.then((r) => {
          try {
            if (!r || typeof r !== "object") return;
            if (op === "digest_status" && r.ok) { V.dig = { r, at: Date.now() }; cnt("dig"); }
            if (op === "ping" && (r.digestTrigger != null || r.mailWatch != null || r.admin)) V.ping = { r, at: Date.now() };
            if (typeof V.onDig === "function") setTimeout(() => safe(() => V.onDig(op), null, "onDig"), 0);
          } catch (e) { err("digcap", e); }
        }, () => { });
      }
    } catch (e) { err("sc", e); }
    return p;
  });
  const kidOf = (a) => safe(() => { if (a && a._kid) return String(a._kid); const K = (typeof V213 !== "undefined" && V213 && V213.kid) || {}; return a && K[a.code] ? String(K[a.code]) : ""; }, ""); // eslint-disable-line no-undef
  function acctOfKid(kid) {
    if (!kid) return null;
    const A = accts();
    let a = A.find((x) => x && !LID.test(String(x.code || "")) && kidOf(x) === kid);
    if (!a) a = A.find((x) => x && kidOf(x) === kid) || null;
    return a;
  }
  const ymdhm = (t) => { if (!(+t > 0)) return ""; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  V.ymdhm = ymdhm;
  /* 1つの宛先の行：{ co, code, to, items, at, sent, dg:{ ok, why, next }, mw:{ ok, why, next } } */
  V.digRows = function () {
    const D = V.dig && V.dig.r;
    if (!D) return null;
    const P = (V.ping && V.ping.r) || {};
    const trig = !!D.trigger, mwTrig = P.mailWatch == null ? null : !!P.mailWatch, relay = P.mailRelay == null ? null : !!P.mailRelay;
    const rows = (D.list || []).map((x) => {
      const a = acctOfKid(String(x.kid || ""));
      const code = a ? String(a.code || "") : "";
      const pub = !!code && V.PUB.indexOf(code.trim().toUpperCase()) >= 0;
      const act = a ? (String(a.st || "active") === "active" && !(+a.expires && +a.expires < Date.now())) : null;
      const base = [];
      if (pub) base.push({ why: M("体験用の共通アカウントには送りません", "Not sent to shared trial accounts", "不向体验用的共用账户发送", "No se envía a cuentas de prueba compartidas"), next: M("お客様ごとのコード（BC-…）で登録してもらう", "Ask the customer to register with their own code (BC-…)", "请客户用各自的代码（BC-…）登记", "Pida al cliente que se registre con su código (BC-…)") });
      if (act === false) base.push({ why: M("アカウントが有効ではありません（止めた・期限切れ）", "The account is not active (stopped or expired)", "账户未生效（已停用・已过期）", "La cuenta no está activa (detenida o vencida)"), next: M("「アカウント」で有効にする・期限を延ばす", "Activate or extend it in “Accounts”", "在「账户」中启用・延长期限", "Actívela o amplíe el plazo en «Cuentas»") });
      if (act === null) base.push({ why: M("台帳にないアカウントです", "This account is not in the registry", "该账户不在台账中", "La cuenta no está en el registro"), next: M("「アカウント」の台帳を読み直す", "Reload the registry in “Accounts”", "在「账户」中重新读取台账", "Vuelva a cargar el registro en «Cuentas»") });
      if (!x.on) base.push({ why: M("お客様が通知を止めています", "The customer turned notifications off", "客户已关闭通知", "El cliente desactivó las notificaciones"), next: M("お客様の通知センターで「メールで受け取る」を ON", "Customer turns on “Receive by email” in their notification center", "客户在通知中心打开「通过邮件接收」", "El cliente activa «Recibir por correo» en su centro de avisos") });
      if (!x.to) base.push({ why: M("宛先がありません", "No address", "没有收件地址", "Sin dirección"), next: M("お客様の通知センターで宛先を保存", "Customer saves an address in their notification center", "客户在通知中心保存收件地址", "El cliente guarda una dirección en su centro de avisos") });
      const dg = base.slice(), mw = base.slice();
      if (!trig) dg.unshift({ why: M("毎朝8時の配信ジョブがありません", "No 8:00 daily delivery job", "没有每天8点的发送任务", "No hay tarea de envío diario a las 8:00"), next: M("上の「毎朝8時の配信ジョブを設定」", "“Set up the 8:00 daily job” above", "上方的「设置每天8点的发送任务」", "«Configurar la tarea de las 8:00» arriba") });
      if (mwTrig === false) mw.unshift({ why: M("15分ごとのお知らせのジョブがありません", "No 15-minute notice job", "没有每15分钟的通知任务", "No hay tarea de aviso cada 15 minutos"), next: M("上の「毎朝8時の配信ジョブを設定」で一緒に作られます", "Created together by “Set up the 8:00 daily job” above", "通过上方的「设置每天8点的发送任务」一并创建", "Se crea con «Configurar la tarea de las 8:00» arriba") });
      if (relay === false) mw.unshift({ why: M("バイヤーへのメール中継が OFF です", "Buyer mail relay is OFF", "买家邮件中转已关闭", "El reenvío de correo a compradores está desactivado"), next: M("「バイヤーへのメール中継」を ON", "Turn on “Buyer mail relay”", "打开「买家邮件中转」", "Active «Reenvío de correo a compradores»") });
      const one = (L, unk) => ({ ok: !L.length && !unk, unk: !L.length && !!unk, why: L.length ? L[0].why : "", next: L.length ? L[0].next : "", more: Math.max(0, L.length - 1) });
      return { co: String(x.co || (a && a.co) || String(x.kid || "").slice(0, 8)), code, to: String(x.to || ""), items: +x.items || 0, at: +x.at || 0, sent: +x.sent || 0, pub, dg: one(dg, false), mw: one(mw, mwTrig == null || relay == null) };
    });
    const ok = rows.filter((x) => x.dg.ok || x.mw.ok).length;
    return { rows, ok, stop: rows.length - ok, trig, mwTrig, relay, quota: D.quota, at: V.dig.at };
  };

  /* ════════════ A2：月次予算・ユーザー別の警戒ライン（押したときだけ保存） ════════════
     推奨の月次予算＝今月の見込み（今月の実コストの日割り×月の日数）の 1.5倍を千円に切り上げ（下限 ¥5,000＝今のアプリの入れ物の例と同じ）。
     推奨のユーザー別の警戒ライン＝月次予算の 2割を 500円に切り上げ（下限 ¥1,000）。保存先は今のアプリと同じ（この管理の端末の bc20_cost_v1）。 */
  const cdb = () => safe(() => { if (typeof CDB !== "undefined" && CDB) return CDB; if (typeof costLoad === "function") return costLoad(); return null; }, null, "cdb"); // eslint-disable-line no-undef
  V.budRec = function () {
    const out = { month: null, user: null, recM: 5000, recU: 1000, land: 0, jpy: 0 };
    try {
      const C = cdb();
      if (C && C.budget) { out.month = +C.budget.month || null; out.user = +C.budget.user || null; }
      /* 今月の見込み（costBudget）は描き直しのたびに数えると重いので 30秒だけ使い回す（予算の値そのものは毎回読む） */
      const now = Date.now();
      if (!V.__land || now - V.__land.at > 30000) {
        let fx = null;
        try { fx = typeof costFx === "function" ? costFx() : null; } catch (e) { fx = null; } // eslint-disable-line no-undef
        const B = typeof costBudget === "function" && C ? costBudget(fx) : null; // eslint-disable-line no-undef
        V.__land = { at: now, land: B ? +B.land || 0 : 0, jpy: B ? +B.jpy || 0 : 0 };
      }
      out.land = V.__land.land; out.jpy = V.__land.jpy;
      out.recM = Math.max(5000, Math.ceil((out.land * 1.5) / 1000) * 1000);
      out.recU = Math.max(1000, Math.ceil((out.recM * 0.2) / 500) * 500);
    } catch (e) { err("budRec", e); }
    return out;
  };
  V.budSet = function (m, u) {
    const C = cdb();
    if (!C) return false;
    C.budget = C.budget || { month: null, user: null };
    C.budget.month = +m > 0 ? Math.round(+m) : null;
    C.budget.user = +u > 0 ? Math.round(+u) : null;
    C.budget.v113at = Date.now();
    safe(() => costSave(), null, "costSave"); // eslint-disable-line no-undef
    safe(() => { if (typeof costRepaint === "function" && document.getElementById("costcard")) costRepaint(); }, null, "costRepaint"); // eslint-disable-line no-undef
    cnt("budSet");
    return true;
  };

  /* ════════════ A1：業種の追加・編集（この管理の端末） ════════════
     { v:1, add:[{ key, label, prof, kw:[..], hs:[..] }], edit:{ <key>:{ label, kw:[..] } }, at } */
  const CK = "v113adm_cat";
  /* 商品ごとの業種の判定（type）から何度も呼ばれるので、読むのは保存したとき・ほかのタブが書いたときだけ（判定は catPeek の読むだけの形・直すときは catLoad の写し） */
  let catObj = null;
  const catPeek = () => { if (!catObj) { let raw = null; try { raw = localStorage.getItem(CK); } catch (e) { raw = null; } catObj = V.catLoad0(raw); } return catObj; };
  safe(() => W.addEventListener("storage", (e) => { if (!e || e.key === CK || e.key == null) catObj = null; }), null, "storage");
  V.catLoad = function () { const o = catPeek(); return { v: 1, add: o.add.map((a) => Object.assign({}, a)), edit: Object.assign({}, o.edit), at: o.at }; };
  V.catLoad0 = function (raw) {
    try { const o = JSON.parse(raw || "null"); if (o && o.v === 1) { o.add = Array.isArray(o.add) ? o.add : []; o.edit = o.edit && typeof o.edit === "object" ? o.edit : {}; return o; } } catch (e) { /* 読めなければ空 */ }
    return { v: 1, add: [], edit: {}, at: 0 };
  };
  V.catSave = function (o) { o.at = Date.now(); localStorage.setItem(CK, JSON.stringify(o)); catObj = null; cnt("catSave"); };
  const words = (s) => String(s || "").split(/[、,，;；\s　]+/).map((x) => x.trim()).filter(Boolean).slice(0, 20).map((x) => x.slice(0, 30));
  V.words = words;
  const base = () => safe(() => (W.V110MUST_LOGIC && V.__ml && V.__ml.types ? V.__ml.types() : (W.V110MUST_LOGIC && W.V110MUST_LOGIC.types ? W.V110MUST_LOGIC.types() : [])), []);
  /* 保存（key が無ければ足す・あれば直す）。足した業種は c_ で始まる key */
  V.catPut = function (x) {
    const o = V.catLoad();
    const label = String(x.label || "").trim().slice(0, 40);
    const kw = words(x.kw), hs = words(x.hs).map((h) => h.replace(/[^0-9]/g, "")).filter(Boolean).slice(0, 10);
    if (!label) return { ok: false, why: "label" };
    const B = base();
    if (x.key && B.some((t) => t.key === x.key)) {
      o.edit[x.key] = { label, kw };
    } else {
      const key = x.key && /^c_/.test(x.key) ? x.key : "c_" + Date.now().toString(36);
      const prof = B.some((t) => t.key === x.prof && !t.sub) ? x.prof : "other";
      if (!kw.length && !hs.length) return { ok: false, why: "kw" };
      const i = o.add.findIndex((t) => t.key === key);
      const rec = { key, label, prof, kw, hs };
      if (i >= 0) o.add[i] = rec; else o.add.push(rec);
      x.key = key;
    }
    V.catSave(o);
    return { ok: true, key: x.key };
  };
  V.catDel = function (key) {
    const o = V.catLoad();
    const n0 = o.add.length;
    o.add = o.add.filter((t) => t.key !== key);
    const had = !!o.edit[key];
    delete o.edit[key];
    if (o.add.length === n0 && !had) return false;
    V.catSave(o);
    return true;
  };
  /* 管理コンソールを開いている間だけ、業種の表（types）と商品の業種（type）に、この端末の足し・直しを入れる */
  const hit = (t, rule) => {
    const nm = String((t && (t.item || t.file)) || "") + " " + String((t && t.cat) || "");
    const hs = String((t && t.hs) || "").replace(/[^0-9]/g, "");
    return (rule.kw || []).some((k) => k && nm.indexOf(k) >= 0) || (rule.hs || []).some((h) => h && hs.indexOf(h) === 0);
  };
  V.catTypes = function (T) {
    const o = catPeek();
    const L = (T || []).map((t) => (o.edit[t.key] && o.edit[t.key].label ? Object.assign({}, t, { label: o.edit[t.key].label, v113ed: 1 }) : t));
    o.add.forEach((a) => L.push({ key: a.key, prof: a.prof, sub: a.key, label: a.label, v113add: 1 }));
    return L;
  };
  V.catType = function (t, r) {
    const o = catPeek();
    if (!o.add.length && !Object.keys(o.edit).length) return r;
    const lbOf = (k) => { const x = V.catTypes(base()).find((y) => y.key === k); return x ? x.label : k; };
    for (const a of o.add) if (hit(t, a)) return Object.assign({}, r || {}, { type: a.key, sub: a.key, prof: a.prof, label: a.label, labelJa: a.label, by: "管理" });
    for (const k of Object.keys(o.edit)) { const e = o.edit[k]; if (e.kw && e.kw.length && hit(t, e)) return Object.assign({}, r || {}, { type: k, label: lbOf(k), labelJa: lbOf(k), by: "管理" }); }
    if (r && o.edit[r.type] && o.edit[r.type].label) return Object.assign({}, r, { label: o.edit[r.type].label, labelJa: o.edit[r.type].label });
    return r;
  };
  function hookML() {
    const L = W.V110MUST_LOGIC;
    if (!L || typeof L.type !== "function" || typeof L.types !== "function") return false;
    if (L.type.__v113adm) return true;
    const t0 = L.type, ts0 = L.types;
    V.__ml = { type: t0, types: ts0 };
    const f = function (t) { const r = t0.apply(this, arguments); if (!on("a1") || !inAdm() || !t) return r; return safe(() => V.catType(t, r), r, "catType"); };
    const g = function () { const r = ts0.apply(this, arguments); if (!on("a1") || !inAdm()) return r; return safe(() => V.catTypes(r), r, "catTypes"); };
    f.__v113adm = 1; g.__v113adm = 1;
    L.type = f; L.types = g;
    return true;
  }
  V.hookML = hookML;
  if (!hookML()) setTimeout(hookML, 0);
})();
