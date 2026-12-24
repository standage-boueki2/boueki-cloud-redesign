/* ═══ 22.04 分野 adm（管理コンソール）の中身：第17回 UAT（11/29・22.03.3）の No.643・645・646・647・667・668・669・682・683・598 と利用状況 CSV の空欄
   見せ方（DOM）は rd_v104adm.js。土台と 22.03 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v104adm・何度通っても1回）。
   データ（台帳・同期サーバー）は変えない。数え方と見せ方だけ。最後のエラーは window.V104ADM.err。
   ── No.645（未解消）端末の控え（kb18bf1ee2c33a77d・k5041edd81a04f18c）が API コスト分析で 体験用コード・体験用コード（物流） と別の行
     原因：端末の控えの名前は「k＋そのコードの鍵（kid）の頭16桁」で、kid はコードから決まる（PBKDF2）。同じ PC で体験用のコードを使うと、端末の保存の値の中の
           コードがこの名前に置き換わり、API の記録（bc20_cost_v1）や台帳の控えに k… の名前で残る。22.03 の束ね（V103admCount の C.of）は、台帳に k… の行があり、
           しかも本物のコードの kid（_kid・V213.kid）を知っているときだけ働く。kid は同期サーバーの台帳を読み終えてから付くので、それより前に描いた API コストの表は
           束ねないまま残り、描き直されなかった（手元の再現：読み込み後に関数を呼ぶと束ねられるが、画面の表は k… の行のまま）。
     直し：台帳・同期サーバーにあるすべての本物のコードの kid を、この端末で同じ決め方（PBKDF2）で先に求めて「端末の控えの名前 → 本物のコード」の表を作る
           （V213.kid にも入れる＝22.00・22.03 の重なりの数え方もこの表で束ねる）。API の記録の利用者が k… なら、台帳に行が無くても本物のコードにまとめる。
           表ができたら・同期サーバーの台帳を読んだら、画面に k… の行が残っている API コストの表を描き直す。直近30日の合計（金額・回数）は変えない。
   ── No.682（新規・中）・No.646（未解消）・No.683（新規・低）人数と役割
     原因：①バナーの見出し（22.03 の V103admPeople）は体験用の共通コードを 体験用コード・体験用コード（物流） の名前でも除くが、同じバナーの開閉（21.96 の v96admPwRows）は
           同期サーバーの印（otpEx）だけで除く。体験用コード（物流） には印が無いので、開閉にだけ大森が1名多く入る（7名↔8名）。理由の一文も見出しの側にしか無い。
           ②メンバー管理の表（tmAdmRows）は台帳の行ごとにメンバーを並べるので、重なりの行（同じコードの行・端末の控え）にいる大森が行の数だけ並ぶ（11名・9行）。
           ③開閉の表は「メンバー管理に名前があるか」を「メンバー」と書き、メンバー管理の表は役割（管理者／メンバー）を書く。大森（役割＝管理者）が画面で違って見える。
     直し：人数を1つの関数（V104admPeople）に：アカウント（重なりの行も同じアカウント）ごとに同じ方は1名。メンバーの値は、操作が書き換える行（そのコードの最初の行）の値。
           除く人（確認コード・パスワードの対象外）はどこでも同じ決め方（v103admExempt）と同じ一文。バナーの見出し・開閉・メンバー管理の見出しと表・重要なお知らせが同じ数。
           メンバー管理の表は、同じアカウントの同じ方を1行にまとめ（まとめた行の数を添える）、役割は1つの関数（V104admRoleLbl）から（代表／管理者／メンバー）。
   ── No.643・669（改善の残り）見出しに「同じコードの重複18行・端末の控えの名前20行」が出たことがある
     原因：アカウント一覧の見出し（#v90accBasis）は 21.90 の v90admMarkAccounts が書く。22.03 はこの関数を包んで書き直すが、読み込みの途中（22.03 の層を読む前）に
           管理コンソールを描くと包む前の関数が古い数え方で書き、その後は誰も書き直さない。
     直し：描いたあと（いつでも）見出しを1つの書き方（V103admCountTxt＝「台帳の行 N件＝アカウント M件＋重なり K行」）に書き直す（rd）。
   ── No.647（改善の残り）取得中の説明文の秒（5秒）とボタンの秒（3秒）が違う
     原因：22.03 は同期サーバーの答えが届いた時点でボタンの秒を止める（完了の秒とそろえるため）が、説明文（21.90 の tick）は復号などの間も数え続ける。
     直し：ボタン・説明文・完了の知らせを1つの時計に：止めずに数え（戻らない）、説明文は同じ数に書き直し、完了は最後に出した数。22.03 の desk の切り替えは使わない。
   ── No.667（改善の残り）初回利用の注記が「要確認」・時系列に「2026/8/13 17:12 初めて使った」が残る
     原因：22.03 の時系列の書き直しは #v73admDet・.tl の中を探すが、時系列は #v70admTl（.v70adm-tl）にある。理由も推し量りの言い方だった。
     直し：時系列でも「アカウントを発行（初回利用はこの日時）」と「発行より前の利用の記録（同期サーバー）」に分けて出す。注記は記録の事実（利用の記録は同期サーバーが
           コードの鍵ごとに持ち、台帳の行とは別に残る・台帳の変更履歴の発行／削除の日時）で書く（「要確認」をやめる）。
   ── No.668（未解消）利用の推移（直近14日）に 11/22 の棒が無い（サーバー経由のグラフでは 11/22 が 1,388回で最多）
     原因：①端末の記録はアカウントごとに新しい80件だけ残るので、11/22 の端末の記録は消えている。②22.03 はサーバーの日別を細い棒で足す作りだが、グラフを先に描くと
           （22.03 の層を読む前・AI の日別を読む前）描き直されず、足されないまま残る。
     直し：利用の推移の棒を、端末の記録（種類ごと）とサーバー経由の AI（同期サーバーの日別＝下のグラフと同じ数）の2本で毎日出す（数は棒の上）。
           端末の記録が残っていない日は点線の枠と理由。データ（日別）が変わったら描き直す。
   ── No.598（確認できず）上限に近いときの警告が無い
     直し：AI 接続の表に、回数とトークンの高い方の割合で 🟡80%・🟠95%・🔴100% の印と、上限に近いアカウントのまとめ・目安・確かめ方（見本で見え方を出す）。
           数字（概要）の下にも1行。お客様の画面は 21.96 から 80% で「上限に近づいています」が出る（同じ目安・この層では足さない）。
   ── 第17回 7章：利用状況 CSV の空欄（51か所。kb18… は最終利用があるのに端末が空欄）
     原因：端末の列は同期サーバーの利用の記録（kid ごと）から取るが、端末の控えの行（k…）は本物のコードの kid が分からず空欄。値の無い欄は空のまま。
     直し：端末の控えの行は本物のコードの記録（端末）で埋め、無い値は「—（記録なし）」「期限なし」などと書く（列は変えない）。
     画面の変更履歴（1つのアカウントで1行）と CSV（項目ごとに1行）の行の数の違いも画面に一言。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104ADM && W.V104ADM.__logic) return;
  const V = (W.V104ADM = W.V104ADM || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { wrap: 0, kid: 0, kick: 0, cost: 0, spark: 0, csv: 0 };
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((W.I18N && W.I18N.lang) || (el && el.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (n) => (+n || 0).toLocaleString("en-US");
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const Z = (n) => String(n).padStart(2, "0");
  const YmdHm = (t) => { if (!(+t > 0)) return "—"; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + Z(d.getHours()) + ":" + Z(d.getMinutes()); };
  const dayKey = (t) => { const d = new Date(+t); return d.getFullYear() + "-" + Z(d.getMonth() + 1) + "-" + Z(d.getDate()); };
  V.M = M; V.F = F; V.E = E; V.YmdHm = YmdHm; V.lang = lang;
  const isLid = (c) => /^k[0-9a-f]{16}$/.test(String(c || ""));
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, "").replace(/様$/, "").toLowerCase();
  V.isLid = isLid;
  const isAdm = () => { try { return typeof SES !== "undefined" && !!SES && SES.t === "admin" && !document.body.classList.contains("locked"); } catch (e) { return false; } };   // eslint-disable-line no-undef
  V.isAdm = isAdm;
  const accts = () => { try { return (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : []; } catch (e) { return []; } };   // eslint-disable-line no-undef
  const srvAccts = () => { try { const D = (typeof V65A !== "undefined" && V65A && V65A.adm) || null; return D && Array.isArray(D.accounts) ? D.accounts : []; } catch (e) { return []; } };   // eslint-disable-line no-undef
  const airR = () => { try { return (typeof V63A !== "undefined" && V63A && V63A.adm && V63A.adm.ok !== false) ? V63A.adm : null; } catch (e) { return null; } };   // eslint-disable-line no-undef
  V.airR = airR;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104adm) return false;
      const f = mk(o);
      f.__v104adm = 1;
      W[name] = f;
      V.n.wrap++;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  /* 22.03 の見せ方のうち、この層が引き取るもの（同じ所を2つの層が書き合わないように） */
  try { if (W.V103ADM_SW) { W.V103ADM_SW.people = 0; W.V103ADM_SW.desk = 0; } } catch (e) { err("sw", e); }

  /* ══════════ No.645：端末の控えの名前（k＋kid の頭16桁）→ 本物のコード ══════════ */
  V.kid = V.kid || {};   /* コード → kid */
  V.lid = V.lid || {};   /* k＋16桁 → コード */
  async function derive(code) {
    const enc = new TextEncoder(), sub = crypto.subtle;
    const base = await sub.importKey("raw", enc.encode(String(code)), "PBKDF2", false, ["deriveBits"]);
    const bits = await sub.deriveBits({ name: "PBKDF2", salt: enc.encode("bc20-kid:" + code), iterations: 120000, hash: "SHA-256" }, base, 256);
    return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
  }
  function knownKid(code) {
    try { const K = (typeof V213 !== "undefined" && V213 && V213.kid) || {}; if (K[code] && /^[0-9a-f]{40}$/.test(String(K[code]))) return String(K[code]); } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
    const s = srvAccts().find((x) => x && x.code === code && x.kid);
    if (s) return String(s.kid);
    const R = airR(); const y = R && (R.accts || []).find((x) => x && x.code === code && x.kid);
    if (y) return String(y.kid);
    const a = accts().find((x) => x && x.code === code && x._kid);
    return a ? String(a._kid) : "";
  }
  function put(code, kid) {
    if (!code || !kid) return;
    V.kid[code] = kid; V.lid["k" + kid.slice(0, 16)] = code;
    try { if (typeof V213 !== "undefined" && V213 && V213.kid && !V213.kid[code]) V213.kid[code] = kid; } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
  }
  V.mapBusy = null;
  V.buildMap = function () {
    if (V.mapBusy) return V.mapBusy;
    V.mapBusy = (async () => {
      let added = 0;
      try {
        const codes = new Set();
        accts().forEach((a) => { if (a && a.code && !isLid(a.code)) codes.add(String(a.code)); });
        srvAccts().forEach((a) => { if (a && a.code && !isLid(a.code)) codes.add(String(a.code)); });
        const R = airR(); (R && R.accts || []).forEach((a) => { if (a && a.code && !isLid(a.code)) codes.add(String(a.code)); });
        for (const c of codes) {
          if (V.kid[c]) continue;
          let k = knownKid(c);
          if (!k && W.crypto && crypto.subtle) { try { k = await derive(c); } catch (e) { err("derive", e); } }
          if (k) { put(c, k); added++; }
        }
      } catch (e) { err("map", e); }
      finally { V.mapBusy = null; }
      if (added) { V.mapAt = Date.now(); V.n.kid += added; }
      return added;
    })();
    return V.mapBusy;
  };
  /* k… → 本物のコード（分からなければ ""） */
  V.lidTo = function (c) {
    c = String(c || "");
    if (!isLid(c)) return "";
    if (V.lid[c]) return V.lid[c];
    try { const C = W.V103admCount ? W.V103admCount() : null; const to = C && C.of[c]; if (to && to !== c && !isLid(to)) return to; } catch (e) { /* 無視 */ }
    return "";
  };
  W.V104admLidTo = V.lidTo;
  /* 同期サーバーの台帳・AI の記録を読んだら、表を作り直して画面を描き直す */
  V.kick = async function () {
    try {
      if (!isAdm()) return;
      V.n.kick++;
      await V.buildMap();
      if (typeof W.v104admPaint === "function") W.v104admPaint(true);
    } catch (e) { err("kick", e); }
  };
  let kickT = 0;
  V.kickSoon = (ms) => { clearTimeout(kickT); kickT = setTimeout(V.kick, ms == null ? 60 : ms); };
  wrap("syncCall", (o) => function (op) {
    const p = o.apply(this, arguments);
    try { if ((op === "admin_get" || op === "air_get") && p && typeof p.then === "function") p.then(() => V.kickSoon(80), () => { /* 失敗は元の画面で出す */ }); } catch (e) { err("sc", e); }
    return p;
  });

  /* API コスト：利用者が k… なら本物のコードにまとめる（台帳に k… の行が無くても） */
  wrap("costAgg", (o) => function () {
    const A = o.apply(this, arguments);
    try {
      if (!A || !A.byUser) return A;
      Object.keys(A.byUser).forEach((k) => {
        const to = V.lidTo(k); if (!to) return;
        const s = A.byUser[k], d = A.byUser[to] || (A.byUser[to] = { usd: 0, calls: 0, ti: 0, to: 0, byProv: {}, last: [] });
        d.usd += s.usd; d.calls += s.calls; d.ti += s.ti; d.to += s.to;
        Object.keys(s.byProv || {}).forEach((p) => { d.byProv[p] = (d.byProv[p] || 0) + s.byProv[p]; });
        d.last = (d.last || []).concat(s.last || []).sort((x, y) => (+x[0] || 0) - (+y[0] || 0)).slice(-60);
        d.v104from = (d.v104from || []).concat([k]);
        delete A.byUser[k];
        V.n.cost++;
      });
    } catch (e) { err("costAgg", e); }
    return A;
  });
  wrap("costUserRows", (o) => function () {
    const rows = o.apply(this, arguments);
    try {
      if (!Array.isArray(rows)) return rows;
      const out = [], by = {};
      rows.forEach((r) => {
        const to = V.lidTo(r.code) || r.code;
        let t = by[to];
        if (!t) { t = by[to] = Object.assign({}, r, { code: to }); out.push(t); return; }
        if (r.cost && !t.cost) { t.cost = r.cost; t.usd = r.usd; t.calls = r.calls; }
        if (!t.acct && r.acct) t.acct = r.acct;
      });
      out.forEach((t) => { if (!t.acct || t.code !== t.acct.code) { const x = W.V103admAcct ? W.V103admAcct(t.code) : null; if (x) { t.aiQ = x.aiQ; t.webQ = x.webQ; t.acct = x.main; } } });
      return out.sort((a, b) => (b.usd - a.usd) || (b.aiQ - a.aiQ));
    } catch (e) { err("costRows", e); return rows; }
  });

  /* ══════════ No.682・646・683：人数と役割（1つの関数） ══════════ */
  V.exempt = function (code) {
    try { if (typeof W.v103admExempt === "function") return !!W.v103admExempt(code); } catch (e) { /* 下へ */ }
    return !!window.BCPUB && /^[tf]$/.test(window.BCPUB.k(code));
  };
  V.roleOf = (m) => { try { if (typeof W.tmRoleOf === "function") return W.tmRoleOf(m); } catch (e) { /* 下へ */ } return (m && m.role === "member") ? "member" : "admin"; };
  /* 役割の書き方（どの画面でも同じ）：代表（メンバー管理に名前が無い方）／管理者／メンバー */
  W.V104admRoleLbl = V.roleLbl = function (p) {
    if (p && p.rep) return M("代表（メンバー管理には未登録）", "Representative (not in member list)", "代表（未登记在成员管理中）", "Representante (no está en la lista)");
    return (p && p.role === "member") ? M("メンバー", "Member", "成员", "Miembro") : M("管理者", "Admin", "管理员", "Administrador");
  };
  W.V104admPeople = V.people = function () {
    const C = W.V103admCount ? W.V103admCount() : { groups: [] };
    const D = (typeof V65A !== "undefined" && V65A && V65A.adm) || null;   // eslint-disable-line no-undef
    const has = (D && D.pw && D.pw.has) || {};
    const list = [];
    let rows = 0;
    (C.groups || []).forEach((g) => {
      const main = g.main || {}, code = String(g.code || "");
      const srv = srvAccts().find((x) => x && x.code === code) || null;
      const kid = String((srv && srv.kid) || V.kid[code] || main._kid || "");
      const H = new Set(has[kid] || []);
      const ex = V.exempt(code) || g.rows.some((r) => !isLid(r.a.code) && V.exempt(r.a.code));
      const active = main.st === "active";
      /* メンバー：同じアカウントの同じ方は1名。値は操作が書き換える行（そのコードの最初の行＝findAcct）の値 */
      const first = (typeof W.findAcct === "function" ? W.findAcct(code) : null) || main;
      const by = new Map();
      g.rows.forEach((r) => (r.a.members || []).forEach((m) => {
        if (!m || !m.name) return;
        if (!(m.del === 1 || m.del === true)) rows++;
        const k = norm(m.name);
        let x = by.get(k);
        if (!x) { x = { m, a: r.a, n: 0 }; by.set(k, x); } else if (r.a === first && x.a !== first) { x.m = m; x.a = r.a; }
        x.n++;
      }));
      by.forEach((x) => {
        const m = x.m, del = m.del === 1 || m.del === true;
        list.push({ code, co: main.co || "", name: m.name, target: m.name, rep: 0, mail: String(m.mail || "").trim(), made: H.has(m.name), ex, active, stop: m.st === "disabled", inv: m.st === "invited" ? 1 : 0, del, role: V.roleOf(m), rows: x.n, a: x.a, m });
      });
      const rep = String((srv && srv.who) || main.who || "").replace(/様$/, "").trim();
      if (rep && rep !== "—" && rep !== "-" && !by.has(norm(rep))) {
        const wm = String((typeof V61 !== "undefined" && V61 && V61.wm && V61.wm[code] != null ? V61.wm[code] : (srv && srv.wm)) || "").trim();   // eslint-disable-line no-undef
        list.push({ code, co: main.co || "", name: rep, target: "@rep", rep: 1, mail: wm, made: H.has("@rep"), ex, active, stop: false, inv: 0, del: false, role: "rep", rows: 1, a: main, m: null });
      }
    });
    const live = list.filter((p) => !p.del && !p.stop && p.active);
    const tgt = live.filter((p) => !p.ex);
    const notList = tgt.filter((p) => !p.made);
    const exm = live.filter((p) => p.ex);
    const mem = list.filter((p) => !p.rep && !p.del);
    return {
      rows, people: mem.length, names: new Set(mem.map((p) => norm(p.name))).size,
      folded: Math.max(0, rows - mem.length),
      exempt: exm.length, exemptRows: exm.reduce((s, p) => s + p.rows, 0), exemptCodes: [...new Set(exm.map((p) => p.code))],
      made: tgt.filter((p) => p.made).length, not: notList.length,
      noMail: notList.filter((p) => !p.mail).length,
      memNoMail: notList.filter((p) => !p.rep && !p.mail).length,
      repNoMail: notList.filter((p) => p.rep && !p.mail).length,
      list, notList
    };
  };
  W.V103admPeople = V.people;   /* 22.03 の数えを呼ぶ所も同じ数に */
  /* 除いた人の一文（どの画面でも同じ） */
  V.exTxt = function (P) {
    P = P || V.people();
    if (!P.exempt) return "";
    return M(`体験用の共通コード（${P.exemptCodes.join("・")}）の ${F(P.exempt)}名は、確認コードとパスワードが要らないので「まだの人」に数えていません。`,
      `${F(P.exempt)} people on shared trial codes (${P.exemptCodes.join(", ")}) need no sign-in code or password, so they are not counted as “not yet”.`,
      `共用体验代码（${P.exemptCodes.join("・")}）的 ${F(P.exempt)} 人不需要验证码和密码，因此不计入“尚未设置”。`,
      `${F(P.exempt)} personas con códigos de prueba compartidos (${P.exemptCodes.join(", ")}) no necesitan código ni contraseña y no se cuentan como «pendientes».`);
  };
  V.basisTxt = () => M("人数はアカウントごとの実人数です（台帳の重なりの行にいる同じ方は1名）。", "People are counted per account (the same person on overlapping ledger rows counts once).", "人数按账户计实际人数（台账重叠行中的同一人计 1 人）。", "Se cuentan personas por cuenta (la misma persona en filas superpuestas cuenta una vez).");
  /* パスワード・メールがまだの人の一覧（21.96）＝同じ数え方の「まだの人」 */
  wrap("v96admPwRows", (o) => function () {
    try {
      const P = V.people();
      return P.notList.map((p) => ({ code: p.code, co: p.co, name: p.name, target: p.target, rep: p.rep, mail: p.mail, inv: p.inv, role: p.role, rows: p.rows }));
    } catch (e) { err("pwRows", e); return o.apply(this, arguments); }
  });
  wrap("v96admPwHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (typeof h !== "string" || !h) return h;
      const P = V.people();
      const L = P.notList, order = L.filter((p) => !p.mail).concat(L.filter((p) => p.mail));
      let i = 0;
      h = h.replace(/(<td><b>[^<]*<\/b><br><small>)(代表|メンバー|Representative|Member)/g, (m0, a) => { const p = order[i++]; return a + E(p ? V.roleLbl(p) : m0.slice(a.length)); });
      const ex = V.exTxt(P);
      if (ex) h = h.replace(/(<\/summary>)/, `$1<p class="v96adm-note v104adm-exn" data-noi18n>${E(ex)}</p>`);
    } catch (e) { err("pwHtml", e); }
    return h;
  });
  /* メンバー管理の表：同じアカウントの同じ方を1行に */
  V.memFold = {};
  wrap("tmAdmRows", (o) => function () {
    const R0 = o.apply(this, arguments);
    try {
      if (!isAdm() || !W.V103admCount) return R0;
      const P = V.people();
      const fold = {};
      const out = P.list.filter((p) => !p.rep && p.m).map((p) => { fold[p.a.code + "|" + p.name] = p.rows; return { a: p.a, m: p.m }; });
      V.memFold = fold;
      V.memRaw = R0.length;
      return out;
    } catch (e) { err("memRows", e); return R0; }
  });

  /* ══════════ No.647：商社デスクの取得中の秒（ボタン・説明文・完了を1つの時計で） ══════════ */
  const DK = V.desk = V.desk || { t0: 0, p: null, shown: -1, last: null };
  const dkSec = () => Math.max(0, Math.round((Date.now() - DK.t0) / 1000));
  wrap("v75tcAdmLoad", (o) => function () {
    if (DK.p) return DK.p;   /* 取得中にまた押されたら、動いている取得を待つ（重ねない） */
    DK.t0 = Date.now(); DK.shown = -1;
    const self = this, args = arguments;
    DK.p = (async () => { try { return await o.apply(self, args); } finally { DK.last = { t0: DK.t0, t1: Date.now(), s: DK.shown }; DK.p = null; } })();
    return DK.p;
  });
  function deskSync(n) {
    try {
      const out = document.getElementById("v75admOut");
      const p = out && out.querySelector("p.nn");
      if (!p) return;
      const t = p.textContent || "";
      if (/取得中…（[^）]*・\d+秒）$/.test(t)) { const u = t.replace(/・\d+秒）$/, "・" + n + "秒）"); if (u !== t) p.textContent = u; }
    } catch (e) { err("deskSync", e); }
  }
  wrap("v90admBusyBtn", (o) => function (b, on, txt) {
    try {
      if (on && b && b.id === "v75admGo" && DK.p && typeof txt === "string" && /^取得中…（\d+秒）$/.test(txt)) {
        const n = Math.max(DK.shown, dkSec());
        DK.shown = n; txt = "取得中…（" + n + "秒）";
        const q = () => deskSync(n);
        if (typeof queueMicrotask === "function") queueMicrotask(q); else Promise.resolve().then(q);   /* 説明文はこのあと同じ処理の中で書かれるので、書いた直後にそろえる */
      }
    } catch (e) { err("busy", e); }
    return o.call(this, b, on, txt);
  });
  wrap("v90admDone", (o) => function (out, msg) {
    try {
      if (typeof msg === "string" && out && out.id === "v75admOut" && DK.t0) {
        const m = /^(✓ 一覧を取得しました（.*・依頼 \d+件・)(\d+)秒）$/.exec(msg);
        if (m) msg = m[1] + Math.max(1, DK.shown >= 0 ? DK.shown : dkSec()) + "秒）";
      }
    } catch (e) { err("done", e); }
    return o.call(this, out, msg);
  });

  /* ══════════ No.667：初回利用（台帳の発行より前の利用の記録） ══════════ */
  V.firstInfo = function (code) {
    try {
      const a = (typeof W.findAcct === "function" ? W.findAcct(code) : null) || {};
      const X = W.V103admAcct ? W.V103admAcct(code) : null;
      const created = +a.created || 0, first = (X && X.first) || +((a.usage || {}).first) || 0;
      if (!(created > 0 && first > 0 && first < created)) return null;
      const key = (X && X.code) || code;
      const L = ((typeof V214 !== "undefined" && V214 && V214.log) || []);   // eslint-disable-line no-undef
      const adds = [], dels = [];
      L.forEach((e) => (e && e.ch || []).forEach((c) => { if (!c || (c.code !== key && c.code !== code)) return; if (c.add) adds.push(+e.t || 0); if (c.del) dels.push(+e.t || 0); }));
      return { code: key, created, first, adds: adds.sort((x, y) => x - y), dels: dels.sort((x, y) => x - y) };
    } catch (e) { err("first", e); return null; }
  };
  V.firstWhy = function (I) {
    if (!I) return "";
    const del = I.dels.filter((t) => t <= I.created).pop() || 0;
    const add = I.adds.filter((t) => Math.abs(t - I.created) < 864e5).pop() || I.adds[I.adds.length - 1] || 0;
    const logTxt = del ? M(`台帳の変更履歴には、${YmdHm(del)} の削除と ${YmdHm(add || I.created)} の発行があります（同じコードを発行し直しています）。`, `The ledger history has a deletion at ${YmdHm(del)} and an issue at ${YmdHm(add || I.created)} (the same code was re-issued).`)
      : add ? M(`台帳の変更履歴では ${YmdHm(add)} に発行しています。`, `The ledger history shows it was issued at ${YmdHm(add)}.`)
        : M("台帳の変更履歴には、この発行の記録がありません（変更履歴を残し始める前の発行です）。", "The ledger history has no record of this issue (issued before the history started).");
    return M(`利用の記録の最初は ${YmdHm(I.first)}、台帳の発行は ${YmdHm(I.created)} です。${logTxt}利用の記録は同期サーバーがコードの鍵ごとに持ち、台帳の行とは別に残るので、台帳の行ができる前の利用も入っています。初回利用は発行日にそろえ、${YmdHm(I.first)} の記録は時系列に「発行より前の利用の記録」として出しています。`,
      `The first usage record is ${YmdHm(I.first)}; the ledger issue date is ${YmdHm(I.created)}. ${logTxt} Usage records are kept by the sync server per code key, separately from ledger rows, so they include use before the ledger row existed. “First used” is aligned to the issue date; the ${YmdHm(I.first)} record is shown in the timeline as “usage record before issue”.`);
  };
  wrap("v70admTimeline", (o) => function (code) {
    const r = o.apply(this, arguments);
    try { V.tlFix(code); } catch (e) { err("tl", e); }
    return r;
  });
  V.tlFix = function (code) {
    const box = document.getElementById("v70admTl");
    if (!box) return;
    const I = V.firstInfo(code);
    if (!I) return;
    const a1 = M("アカウントを発行（初回利用はこの日時として出しています）", "Account issued (shown as “first used”)");
    const f1 = M("発行より前の利用の記録（同期サーバーがこのコードの鍵ごとに残した記録の最初）", "Usage record before issue (first record kept by the sync server for this code's key)");
    box.querySelectorAll(".v70adm-tl > div > span").forEach((s) => {
      const t = (s.textContent || "").trim();
      if (/^(初めて使った|First used|首次使用|Primer uso)$/.test(t) || /^初めて使った（/.test(t)) { if (s.textContent !== f1) s.textContent = f1; s.classList.add("v104adm-tlpre"); }
      else if (/^(アカウントを発行|Account issued|发放账户|Cuenta emitida)$/.test(t)) { if (s.textContent !== a1) s.textContent = a1; }
    });
    let n = document.getElementById("v104admTlNote");
    if (!n || n.parentNode !== box) { if (n) n.remove(); n = document.createElement("p"); n.id = "v104admTlNote"; n.className = "nn v104adm-tlnote"; n.setAttribute("data-noi18n", ""); const L0 = box.querySelector(".v70adm-tl"); if (L0) L0.after(n); else box.appendChild(n); }
    const t = V.firstWhy(I);
    if (n.textContent !== t) n.textContent = t;
  };

  /* ══════════ No.668：利用の推移（端末の記録とサーバー経由の AI を同じ日に並べる） ══════════ */
  const K4 = { login: "login", upload: "upload", ai: "ai", web: "web" };
  const EVN = { fill: "入力", deck: "営業資料", doc: "書類", connect: "AI の接続", fwd: "物流会社とのやりとり", learn: "学習", member: "メンバー", reg: "登録", sec: "セキュリティ" };
  V.days = function () {
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 13; i >= 0; i--) { const d = new Date(t0.getTime() - i * 864e5); days.push({ k: dayKey(d), lbl: (d.getMonth() + 1) + "/" + d.getDate(), login: 0, upload: 0, ai: 0, web: 0, other: 0, otherT: {}, srv: null }); }
    const idx = {}; days.forEach((d, i) => { idx[d.k] = i; });
    accts().forEach((a) => (a && a.usage && a.usage.events || []).forEach((e) => { const i = idx[dayKey(+e[0] || 0)]; if (i == null) return; const t = String(e[1] || ""); if (t === "screen") return; if (K4[t]) days[i][K4[t]]++; else { days[i].other++; days[i].otherT[t] = (days[i].otherT[t] || 0) + 1; } }));
    try { /* 21.70：管理コンソールを開いた日の累計の差（端末の記録より多ければそちら） */
      if (typeof W.v70admDaily === "function") { const D = W.v70admDaily(); days.forEach((d) => { const o = D && D.out && D.out[d.k]; if (!o) return; d.login = Math.max(d.login, +o[0] || 0); d.upload = Math.max(d.upload, +o[1] || 0); d.ai = Math.max(d.ai, +o[2] || 0); d.web = Math.max(d.web, +o[3] || 0); }); }
    } catch (e) { err("days70", e); }
    const R = airR();
    if (R) { (R.hist || []).forEach((h) => { if (h && idx[h.d] != null) days[idx[h.d]].srv = +h.all || 0; }); const T = R.today || {}; if (T && idx[T.d] != null) days[idx[T.d]].srv = +T.all || 0; }
    days.forEach((d) => { d.dev = d.login + d.upload + d.ai + d.web + d.other; });
    return days;
  };
  V.sparkSig = (days) => days.map((d) => d.k + ":" + d.dev + ":" + (d.srv == null ? "-" : d.srv)).join("|") + "|" + lang();
  V.sparkSvg = function (days) {
    const H = 110, top = 16, base = H - 13, CW = 40, W0 = days.length * CW;
    const mxD = Math.max(1, ...days.map((d) => d.dev)), hasSrv = days.some((d) => d.srv != null), mxS = Math.max(1, ...days.map((d) => +d.srv || 0));
    const body = days.map((d, i) => {
      const x0 = i * CW + 3, dw = hasSrv ? 16 : 26;
      let y = base, s = "";
      const seg = (n, col, nm, op) => { if (!n) return ""; const h = n / mxD * (base - top); y -= h; return `<rect x="${x0}" y="${y.toFixed(1)}" width="${dw}" height="${h.toFixed(1)}" rx="2" fill="${col}"${op ? ` opacity="${op}"` : ""}><title>${E(d.lbl + " " + nm + " " + n)}</title></rect>`; };
      const oT = Object.entries(d.otherT).map(([k, n]) => (EVN[k] || k) + " " + n).join("・");
      s += seg(d.login, "var(--ink-3)", M("ログイン", "sign-ins")) + seg(d.upload, "var(--good)", M("解析", "analyses")) + seg(d.ai, "var(--or)", M("AI質問", "AI questions")) + seg(d.web, "var(--bl)", M("Web検索", "web searches")) + (d.other ? seg(d.other, "var(--ink-2)", M("そのほかの操作（", "other (") + oT + M("）", ")"), ".45") : "");
      if (d.dev) s += `<text x="${x0 + dw / 2}" y="${(y - 2).toFixed(1)}" text-anchor="middle" font-size="8" fill="var(--ink-2)">${F(d.dev)}</text>`;
      else if (+d.srv > 0) s += `<rect x="${x0 + .5}" y="${top}" width="${dw - 1}" height="${base - top}" rx="2" fill="none" stroke="var(--ink-3)" stroke-dasharray="2 2" opacity=".6" class="v104adm-nodev"><title>${E(M(`${d.lbl} 端末の記録なし（端末はアカウントごとに新しい80件だけ残すため、この日の記録は残っていません）`, `${d.lbl} no device records (devices keep only the newest 80 per account)`))}</title></rect>`;
      if (hasSrv && +d.srv > 0) {
        const h = Math.max(2, d.srv / mxS * (base - top)), xs = x0 + dw + 2;
        s += `<rect x="${xs}" y="${(base - h).toFixed(1)}" width="15" height="${h.toFixed(1)}" rx="2" fill="var(--or)" opacity=".35" stroke="var(--or)" stroke-width=".8" class="v104adm-srvbar"><title>${E(M(`${d.lbl} サーバー経由の AI ${F(d.srv)}回`, `${d.lbl} AI via server ${F(d.srv)}`))}</title></rect><text x="${xs + 7.5}" y="${(base - h - 2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="var(--or)">☁${F(d.srv)}</text>`;
      }
      return s + `<text x="${x0 + 16}" y="${H - 2}" text-anchor="middle" font-size="8" fill="var(--ink-3)">${E(d.lbl)}</text>`;
    }).join("");
    return `<svg viewBox="0 0 ${W0} ${H}" style="width:${W0}px;height:${H}px;display:block" data-v104spark="1" data-sig="${E(V.sparkSig(days))}" role="img" aria-label="${E(M("利用の推移（直近14日）", "Usage trend (last 14 days)"))}">${body}</svg>`;
  };
  V.sparkSum = function (days) {
    const dev = days.reduce((s, d) => s + d.dev, 0), other = days.reduce((s, d) => s + d.other, 0);
    const sd = days.filter((d) => +d.srv > 0), srv = sd.reduce((s, d) => s + d.srv, 0);
    const top = sd.slice().sort((p, q) => q.srv - p.srv)[0];
    const gap = days.filter((d) => !d.dev && +d.srv > 0).map((d) => d.lbl);
    return {
      dev, other, srv, n: sd.length, top, gap,
      txt: M(`この14日間：端末の記録 ${F(dev)}件${other ? `（うち そのほかの操作 ${F(other)}件）` : ""}${sd.length ? `・サーバー経由の AI ${F(srv)}回（${sd.length}日・いちばん多い日は ${top.lbl} の ${F(top.srv)}回）` : ""}。`,
        `Last 14 days: ${F(dev)} device records${other ? ` (incl. ${F(other)} other operations)` : ""}${sd.length ? ` · ${F(srv)} AI requests via the server (${sd.length} days; busiest ${top.lbl}: ${F(top.srv)})` : ""}.`),
      leg: M(`棒は日ごとに2本：左＝端末の記録（■ログイン・■解析・■AI質問・■Web検索・■そのほかの操作）、右の薄い棒と ☁ の数＝サーバー経由の AI（同期サーバーの日別の記録。下の「サーバー経由の AI」のグラフと同じ数）。棒の高さは、それぞれのいちばん多い日を上端にしています。${gap.length ? `点線の枠（${gap.join("・")}）＝端末の記録が残っていない日（端末はアカウントごとに新しい80件だけ残します）。` : ""}`,
        `Two bars per day: left = device records (sign-ins, analyses, AI questions, web searches, other), right pale bar and ☁ = AI via the server (the sync server's daily record; same numbers as the graph below). Each series is scaled to its own busiest day.${gap.length ? ` Dashed boxes (${gap.join(", ")}) = days with no device records left (devices keep only the newest 80 per account).` : ""}`)
    };
  };
  V.sparkPatch = function (h) {
    if (typeof h !== "string" || !isAdm()) return h;
    const days = V.days();
    const S = V.sparkSum(days);
    const re = /<svg viewBox="0 0 \d+ \d+" style="width:\d+px;height:\d+px;display:block"[^>]*>[\s\S]*?<\/svg>/;
    if (!re.test(h)) return h;
    let out = h.replace(re, () => V.sparkSvg(days) + `<p class="v104adm-spk" data-noi18n>${E(S.leg)}</p>`);
    out = out.replace(/<p class="v103adm-spk"[^>]*>[\s\S]*?<\/p>/, "");
    out = out.replace(/この14日間の記録 \d+件(（うち そのほかの操作 \d+件）)?(・サーバー経由の AI [\d,]+回（\d+日）)?/, () => M(`この14日間の記録 ${S.dev}件`, `This 14-day period: ${S.dev} records`) + (S.other ? M(`（うち そのほかの操作 ${S.other}件）`, ` (incl. ${S.other} other)`) : "") + (S.n ? M(`・サーバー経由の AI ${F(S.srv)}回（${S.n}日）`, ` · AI via server ${F(S.srv)} (${S.n} days)`) : ""));
    if (S.n && out.indexOf("v104adm-spsum") < 0) out = out.replace(/(<p class="v104adm-spk")/, `<p class="nn v104adm-spsum" data-noi18n>${E(S.txt)}</p>$1`);
    V.n.spark++;
    return out;
  };
  wrap("admSparkHtml", (o) => function () {
    const h = o.apply(this, arguments);
    try { return V.sparkPatch(h); } catch (e) { err("spark", e); return h; }
  });

  /* ══════════ No.598：AI の上限に近いとき ══════════ */
  V.TH = [80, 95, 100];
  V.pctOf = function (a) {
    if (!a) return null;
    const tc = +a.tokCap || 0, tu = +a.tokUsed || 0, cc = +a.cap || 0, cu = +a.used || 0;
    const pt = tc > 0 ? tu / tc * 100 : null, pc = cc > 0 ? cu / cc * 100 : null;
    if (pt == null && pc == null) return null;
    const by = pt != null && (pc == null || pt >= pc) ? "tok" : "cnt";
    return { pct: Math.max(pt || 0, pc || 0), by, pt, pc, tc, tu, cc, cu };
  };
  V.lvOf = (pct) => pct >= 100 ? 3 : pct >= 95 ? 2 : pct >= 80 ? 1 : 0;
  V.lvTxt = (lv) => lv === 3 ? M("🔴 上限に届きました（0時まで内蔵エンジンで答えます）", "🔴 Limit reached (built-in engine until midnight)") : lv === 2 ? M("🟠 まもなく上限（95%以上）", "🟠 Almost at the limit (95%+)") : lv === 1 ? M("🟡 上限に近づいています（80%以上）", "🟡 Nearing the limit (80%+)") : "";
  const pct1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  V.pct1 = pct1;
  V.pctDetail = (P) => {
    const t = [];
    if (P.pt != null) t.push(M(`トークン ${F(P.tu)} ÷ ${F(P.tc)}＝${pct1(P.pt)}%`, `tokens ${F(P.tu)} ÷ ${F(P.tc)} = ${pct1(P.pt)}%`));
    if (P.pc != null) t.push(M(`回数 ${F(P.cu)} ÷ ${F(P.cc)}＝${pct1(P.pc)}%`, `requests ${F(P.cu)} ÷ ${F(P.cc)} = ${pct1(P.pc)}%`));
    return t.join(M("・", ", "));
  };
  V.near = function () {
    const R = airR();
    const L = ((R && R.accts) || []).filter((a) => a && a.code).map((a) => { const P = V.pctOf(a); return P ? Object.assign({ code: a.code, co: a.co || "", kid: a.kid || "" }, P, { lv: V.lvOf(P.pct) }) : null; }).filter(Boolean);
    L.forEach((x) => { if (!x.co) { const a = accts().find((y) => y && y.code === x.code); if (a) x.co = a.co || ""; } });
    return { R, all: L, near: L.filter((x) => x.lv > 0).sort((p, q) => q.pct - p.pct), top: L.slice().sort((p, q) => q.pct - p.pct)[0] || null };
  };
  V.nearRule = () => M("知らせる目安：🟡 80% 以上＝上限に近い・🟠 95% 以上＝まもなく止まる・🔴 100%＝止まる（0時まで内蔵エンジンで答えます）。回数（今日／1日の上限）とトークン（今日の利用量／上限）の高い方で決めます。お客様の AI商社マンの画面にも、80% を超えると「1日の上限に近づいています」と出ます（同じ 80% の目安）。",
    "Thresholds: 🟡 80%+ nearing the limit · 🟠 95%+ about to stop · 🔴 100% stopped (built-in engine until midnight). The higher of requests (today / daily limit) and tokens (today / limit) is used. Customers see “close to the daily limit” on the AI screen from 80% (same threshold).");
  V.nearBox = function () {
    const N = V.near();
    if (!N.R) return "";
    const head = N.near.length
      ? `<p class="h">${E(M(`⚠ AI の上限に近いアカウント：${N.near.length}件`, `⚠ Accounts near the AI limit: ${N.near.length}`))}</p><ul>${N.near.map((x) => `<li class="lv${x.lv}"><span class="acode">${E(x.code)}</span> ${E(String(x.co).slice(0, 24))}　<b>${E(V.lvTxt(x.lv))}</b><br><small>${E(V.pctDetail(x))}</small></li>`).join("")}</ul>`
      : `<p class="h ok">${E(N.top ? M(`✓ AI の上限に近いアカウントはありません（いちばん多いのは ${N.top.code} の ${pct1(N.top.pct)}%）`, `✓ No account is near the AI limit (highest: ${N.top.code} at ${pct1(N.top.pct)}%)`) : M("✓ AI の上限に近いアカウントはありません", "✓ No account is near the AI limit"))}</p>`;
    const demo = [[82, 1], [96, 2], [100, 3]].map(([p, lv]) => `<li class="lv${lv}"><span class="acode">${E(M("見本", "Sample"))}</span> <b>${E(V.lvTxt(lv))}</b><br><small>${E(M(`トークン ${F(p * 100000)} ÷ 10,000,000＝${p}.0%`, `tokens ${F(p * 100000)} ÷ 10,000,000 = ${p}.0%`))}</small></li>`).join("");
    return `<div class="v104adm-near" id="v104admNear" data-noi18n>${head}<p class="m">${E(V.nearRule())}</p><details class="v104adm-nearhow" data-zskeep="1"><summary>${E(M("確かめ方", "How to check"))}</summary><p>${E(M("同期サーバーの今日の記録（下の表の「今日のトークン」と回数）で判定し、表を開くたびに計算し直します。上限まで使い切らなくても、下のボタンで3つの段階の見え方を確かめられます（見本の表示で、データは変えません）。", "Judged from the sync server's record for today (tokens and requests in the table below), recalculated each time the table is shown. Use the button to preview the three levels without reaching the limit (sample only; no data changes)."))}</p><button type="button" class="btn g" data-v104adm="neardemo" aria-expanded="false">${E(M("見本で見え方を確かめる", "Preview with samples"))}</button><ul class="v104adm-neardemo" hidden>${demo}</ul></details></div>`;
  };
  wrap("v63aCardHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (typeof h !== "string" || h.indexOf("v104admNear") >= 0) return h;
      const N = V.near();
      if (!N.R) return h;
      N.all.forEach((x) => {
        if (!x.lv || !x.kid) return;
        const kid = String(x.kid).replace(/[^0-9a-zA-Z]/g, "");
        const s = `<small class="v104adm-lv lv${x.lv}" data-noi18n>${E(V.lvTxt(x.lv))}</small>`;
        h = h.replace(new RegExp(`(<tr data-v63a="${kid}">[\\s\\S]*?<td style="white-space:nowrap">[\\s\\S]*?)(</td>)`), (m0, a, b) => a + "<br>" + s + b);
      });
      const box = V.nearBox();
      const k = '<div class="tw" style="max-height:none;margin-top:8px">';
      const i = h.lastIndexOf(k);
      h = i > 0 ? h.slice(0, i) + box + h.slice(i) : h.replace(/<\/div>\s*$/, box + "</div>");
    } catch (e) { err("near", e); }
    return h;
  });
  /* ══════════ 第17回 7章：利用状況 CSV の空欄・変更履歴の行の数 ══════════ */
  V.csvFill = function (rows) {
    if (!Array.isArray(rows) || rows.length < 2) return rows;
    const h = rows[0] || [], ix = (n) => h.indexOf(n);
    const iC = ix("コード"), iCo = ix("会社"), iExp = ix("期限"), iMade = ix("発行"), iLast = ix("最終利用"), iDev = ix("端末");
    if (iC < 0) return rows;
    const U = ((typeof V33ADM !== "undefined" && V33ADM && V33ADM.last && V33ADM.last.usage) || {});   // eslint-disable-line no-undef
    const devOf = (code) => {
      const to = V.lidTo(code) || code, kid = V.kid[to] || knownKid(to);
      const u = kid ? U[kid] : null;
      const L = (u && Array.isArray(u.devs) ? u.devs : []).map((d) => d && d.name).filter(Boolean);
      if (!L.length) accts().filter((a) => a && (a.code === to || a.code === code) && Array.isArray(a._devs)).forEach((a) => a._devs.forEach((d) => { if (d && d.name && L.indexOf(d.name) < 0) L.push(d.name); }));
      return { L, to };
    };
    let filled = 0;
    const out = rows.map((r, i) => {
      if (!i || !Array.isArray(r)) return r;
      const x = r.slice(), code = String(x[iC] || "");
      const blank = (j) => j >= 0 && (x[j] == null || String(x[j]).trim() === "");
      if (blank(iCo)) { x[iCo] = M("（会社名 未登録）", "(no company name)"); filled++; }
      if (blank(iExp)) { x[iExp] = M("期限なし", "no expiry"); filled++; }
      if (blank(iMade)) { x[iMade] = M("—（記録なし）", "— (not recorded)"); filled++; }
      const noUse = blank(iLast), twin = isLid(code) ? V.lidTo(code) : "";
      if (noUse) { x[iLast] = twin ? M(`—（端末の控えの行・利用の記録は ${twin} の行）`, `— (device-copy row; usage is on the ${twin} row)`) : M("—（まだ使っていません）", "— (not used yet)"); filled++; }
      if (blank(iDev)) {
        const D = devOf(code);
        x[iDev] = D.L.length ? D.L.join(" / ") + (twin ? M(`（${twin} の端末）`, ` (devices of ${twin})`) : "")
          : noUse && !twin ? M("—（まだ使っていません）", "— (not used yet)") : M("—（端末の記録なし）", "— (no device record)");
        filled++;
      }
      for (let j = 0; j < x.length; j++) if (x[j] == null || String(x[j]).trim() === "") { x[j] = "—"; filled++; }
      return x;
    });
    V.csvFilled = filled;
    return out;
  };
  wrap("v33Csv", (o) => function (rows, name) {
    try { if (/^admin_usage_/.test(String(name || "")) && Array.isArray(rows)) { rows = V.csvFill(rows); V.n.csv++; } } catch (e) { err("csv", e); }
    return o.call(this, rows, name);
  });
  wrap("v90admLogHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (typeof h !== "string" || h.indexOf("v104adm-logcsv") >= 0 || typeof W.V103admLogCsvRows !== "function" || typeof W.V103admLogRows !== "function") return h;
      const n = Math.max(0, W.V103admLogCsvRows().length - 1), r = W.V103admLogRows().length;
      if (!n || n === r) return h;
      const t = M(`CSV（台帳の変更履歴）は1つのアカウントの1つの項目（状態・期限など）ごとに1行なので ${F(n)}行になります（この画面は1つのアカウントで1行の ${F(r)}行）。中身は同じです。`, `The CSV has one row per account per item (status, expiry, …), so it has ${F(n)} rows (this screen: ${F(r)} rows, one per account). Same content.`);
      const p = `<p class="v90mute v104adm-logcsv" data-noi18n>${E(t)}</p>`;
      h = /<p class="v90mute v103adm-logcap"[^>]*>[\s\S]*?<\/p>/.test(h) ? h.replace(/(<p class="v90mute v103adm-logcap"[^>]*>[\s\S]*?<\/p>)/, "$1" + p) : p + h;
    } catch (e) { err("logHtml", e); }
    return h;
  });

  /* 表をすぐ作り始める（管理コンソールを開いているとき） */
  setTimeout(() => { try { if (isAdm()) V.kickSoon(0); } catch (e) { err("start", e); } }, 0);
  setInterval(() => { try { if (isAdm() && !V.mapBusy) { const need = accts().some((a) => a && a.code && !isLid(a.code) && !V.kid[a.code]); if (need) V.kickSoon(0); } } catch (e) { /* 次の回で */ } }, 5000);
})();
