/* ═══ 22.05 分野 adm（管理コンソール）の中身：第18回 UAT（11/30・22.04）の No.708・646・647・667・668・598
   見せ方（DOM）は rd_v105adm.js。土台と 22.04 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v105adm・何度通っても1回）。
   データ（台帳・同期サーバー）は変えない。数え方と見せ方だけ。最後のエラーは window.V105ADM.err。
   切り替え：window.V105ADM.sw.{last, ppl, sec, first, spark, near, wait}（false でその直しを外す＝22.04 の表示）

   ── No.708（新規）体験用コード の「最終利用」が場所で違う（7日以内の内訳 04:39・一覧と詳細 04:35・詳細の時系列の先頭 04:38。体験用コード（物流） は時系列 04:53・一覧 04:43）
     原因：「最終利用」を3つの場所が別の記録から出していた。
           ①一覧・詳細（index.html の renderAdmin・admDetail）＝本物の行の usage.lastActive（端末の操作の時刻・同期サーバーの記録と大きい方）
           ②「7日以内に利用」の内訳（22.03 の V103admAcct）＝重なりの行（端末の控え k…）も含めた lastActive のいちばん新しい時刻。
             注記は「アカウント一覧の『最終利用』と同じ時刻です」と書いていたが、一覧は①なので違う（重なりの行の方が新しいと食い違う）。
           ③詳細の時系列（21.70 の v70admTimeline）＝①に加えて、同期サーバーの端末の記録（usage.devs の at＝その端末が最後に同期サーバーに
             つながった時刻）・メンバーの最終ログインも並べる。操作が無くてもアプリを開いていれば端末の記録は進むので、先頭が①より新しくなる。
           22.04 の adm 層はこの3つに触れていなかった（第17回までの指摘に無かった）ので、そのまま残った。
     直し：「最終利用」の定義を1つ（V105ADM.lastUse）に：このアカウントの利用の記録（台帳の行と重なりの行の操作・同期サーバーの端末の記録・
           メンバーのログイン・同期サーバーの AI の記録）のうち、いちばん新しい時刻。V103admAcct（7日以内の数と内訳・AI アシスタントの集計）を
           この時刻にし、一覧・詳細・内訳・時系列（「＝最終利用」の印）・利用状況 CSV・AI アシスタントの答えの表も同じ時刻に（rd）。
           どの記録の時刻かを短く添え、注記は実態どおりの定義に書き直す。
   ── No.646（改善どまり）メンバー管理「2名（実人数 2名）」とバナー「まだの人 7名」は母集団が違う
     原因：メンバー管理の数＝メンバー管理の一覧に載っている方（代表は入らない・体験用の共通コードも入る）。バナーの数＝確認コード・パスワードの
           対象の方（代表も入る・体験用の共通コードと無効・停止は除く）。22.04 は数え方を1つの関数（V104admPeople）にしたが、見出しでは
           違いが分からず、メンバー管理の見出しは「2名…うち体験用の共通コードの 3名は対象外」（3名に代表が入る＝2名のうち3名に見える）。
     直し：同じ1つの数え（V104admPeople）から「人数の内訳」の表（メンバー管理の方／代表の方／計 × ログインする方・対象外・対象・作った・まだ・
           メール未登録）を作り、バナーとメンバー管理の両方に同じ表を出す。メンバー管理の見出しは「メンバー管理の方の実人数（代表の方は入らない）」と書く。
   ── No.647（改善どまり）CS 横断の完了「9秒」と説明文「かかった時間 9.5秒」（再取得 12秒／11.6秒）
     原因：完了の知らせ（21.90 の admInboxLoad の包み・v90admDone）は内側の時計で四捨五入の整数、説明文（22.00 の rd_v100adm.js・v100admIbPaint）は
           外側の時計（先に読み込む分も待つ）で小数1桁。22.04 は商社デスク（v75tcAdmLoad）だけを1つの時計にし、CS 横断は触れていなかった。
     直し：CS 横断も1つの時計（22.00 の V100ADM.ib の t0〜t1＝いちばん外側）・1つの丸め方（四捨五入の整数・1秒以上）に。完了の知らせと説明文の秒を同じ数に書く。
   ── No.667（改善どまり）初回利用は発行日、利用の記録の最初（2026/8/13 17:12）が発行（2026/8/21 16:51）より前・理由が要確認のまま・時系列にも残る
     原因（コードと記録で確かめた）：①同期サーバーの利用の記録（usage.json）はコードの鍵（kid）ごと。kid はコードの文字だけから決まる（PBKDF2）ので、
           同じコードを使った端末の記録はいつのものでも同じ記録にまとまり、初回は全部の端末のいちばん古い時刻（usageSave_ の first＝min）。
           ②21.46.1（2026/10/12）より前のアプリは、体験用の共通コード（体験用コード・体験用コード（物流）・見本コード1・見本コード2）を各端末が自分の台帳に
           作っていた（aSeed：発行日＝その端末で最初に開いた時刻の2日前／体験用コード（物流） は更新のとき今の時刻）。同期サーバーの台帳の発行日は、その端末が
           付けた日付がそのまま載ったもの（手元の模擬の台帳も 9/15 12:11＝-2日・見本コード1 は -9日・見本コード2 は -20日と aSeed の形）。
           ③体験版は 2026/8/13 から公開（旧 URL）。利用の記録の最初 8/13 17:12 は、台帳に載る前に端末で 体験用コード を使った記録。
           22.04 の注記は①の仕組みだけで、なぜこのコードで起きるか（②）を書いていなかった。時系列も同じ一覧に「発行より前」として並べていた。
     直し：理由を、コードの種類（体験用の共通コード）・台帳の変更履歴（削除と発行し直し）・日数の差から、利用者に分かる言葉で書く（V104ADM.firstWhy を包む）。
           時系列は「台帳に発行」より前の記録を、下の「台帳に載る前の記録（同じコード）」の枠に分けて出す（同じ時系列に並べない）。
   ── No.668（改善どまり）11/22 の端末の棒が無い（サーバー経由は 1,388回で最多）。理由の注記は出たが欠けが残る
     原因：端末の記録はアカウントごとに新しい80件だけ残る（logU）。同期サーバーは日別の AI の回数だけを持つ。22.04 は欠けの日を点線の枠にしただけ。
     直し：端末の記録が残っていない日は、サーバー経由の AI の回数で棒を補う（斜線の棒・「補」の印・日付も色で）。グラフの下に「補った日」を1行で、
           読み上げ（グラフの名前）にも日ごとの数と補った日を入れる（V104ADM.sparkSvg・sparkSum を包む）。
   ── No.598（確認できず）上限に近い（80%・95%・100%）ときの警告と、途中の成果物を失わないこと
     手元の模擬で 80%・95%・100% を作って確かめた（試験 adm\t598adm.mjs・adm\t598_105.mjs）。上限に近いアカウントの印・まとめ・数字（概要）の1行は 22.04 のとおり出る。
     直し：管理者の画面の「お客様の画面の目安」の説明が実際と違っていた（「80% で同じ目安」と書くが、お客様の画面は 70% で残りの目安・80% で
           「上限に近づいています」・90% で自動の AI を止めて取り置き・100% で内蔵エンジン〔作ったものは保存〕）→ 実際の目安に書き直す（V104ADM.nearRule を包む）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V105ADM && W.V105ADM.__logic) return;
  const V = (W.V105ADM = W.V105ADM || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { wrap: 0, last: 0, brain: 0, csv: 0, sec: 0, spark: 0 };
  V.sw = Object.assign({ last: true, ppl: true, sec: true, first: true, spark: true, near: true, wait: true }, V.sw || {});
  V.opt = V.opt || {};
  const on = (k) => { try { return V.opt[k] !== false && V.sw[k] !== false; } catch (e) { return false; } };
  V.on = on;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((W.I18N && W.I18N.lang) || (el && el.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (n) => (+n || 0).toLocaleString("en-US");
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const Z = (n) => String(n).padStart(2, "0");
  const YmdHm = (t) => { if (!(+t > 0)) return "—"; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + Z(d.getHours()) + ":" + Z(d.getMinutes()); };
  const Ymd = (t) => { if (!(+t > 0)) return "—"; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate(); };
  const fd2 = (t) => { try { if (typeof fdate2 === "function") return fdate2(t); } catch (e) { /* 下へ */ } return YmdHm(t); };   // eslint-disable-line no-undef
  V.M = M; V.F = F; V.E = E; V.YmdHm = YmdHm; V.fd2 = fd2; V.lang = lang;
  const isLid = (c) => /^k[0-9a-f]{16}$/.test(String(c || ""));
  V.isLid = isLid;
  const isAdm = () => { try { return typeof SES !== "undefined" && !!SES && SES.t === "admin" && !document.body.classList.contains("locked"); } catch (e) { return false; } };   // eslint-disable-line no-undef
  V.isAdm = isAdm;
  const accts = () => { try { return (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : []; } catch (e) { return []; } };   // eslint-disable-line no-undef
  const airR = () => { try { return (typeof V63A !== "undefined" && V63A && V63A.adm && V63A.adm.ok !== false) ? V63A.adm : null; } catch (e) { return null; } };   // eslint-disable-line no-undef
  const agU = () => { try { const G = (typeof V70ADM !== "undefined" && V70ADM && V70ADM.ag) || null; if (G && G.usage) return G; } catch (e) { /* 下へ */ } try { const L = (typeof V33ADM !== "undefined" && V33ADM && V33ADM.last) || null; if (L && L.usage) return L; } catch (e) { /* 下へ */ } return null; };   // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105adm) return false;
      const f = mk(o);
      f.__v105adm = 1;
      W[name] = f;
      V.n.wrap++;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  /* オブジェクトの関数（V104ADM.xxx）を包む */
  function wrapP(obj, name, mk) {
    try {
      if (!obj) return false;
      const o = obj[name];
      if (typeof o !== "function" || o.__v105adm) return false;
      const f = mk(o);
      f.__v105adm = 1;
      obj[name] = f;
      V.n.wrap++;
      return true;
    } catch (e) { err("wrapP " + name, e); return false; }
  }
  const V4 = W.V104ADM || null;

  /* ══════════ No.708：「最終利用」の定義を1つに ══════════ */
  const ORD = { op: 0, copy: 1, row: 2, mem: 3, ai: 4, dev: 5 };
  function groupOf(code) {
    code = String(code || "");
    let C = null;
    try { C = typeof W.V103admCount === "function" ? W.V103admCount() : null; } catch (e) { C = null; }
    const key = (C && C.of && C.of[code]) || code;
    const g = C && (C.groups || []).find((x) => x && x.code === key);
    if (g) return { key, main: g.main || (g.rows[0] && g.rows[0].a) || null, rows: g.rows.map((r) => ({ a: r.a, lid: !!r.lid })) };
    const a = (typeof W.findAcct === "function" ? W.findAcct(code) : null) || accts().find((x) => x && x.code === code);
    return a ? { key: code, main: a, rows: [{ a, lid: isLid(code) }] } : null;
  }
  function kidOf(code, main) {
    try { const K = (V4 && V4.kid) || {}; if (K[code]) return String(K[code]); } catch (e) { /* 下へ */ }
    if (main && main._kid) return String(main._kid);
    try { const K = (typeof V213 !== "undefined" && V213 && V213.kid) || {}; if (K[code]) return String(K[code]); } catch (e) { /* 下へ */ }   // eslint-disable-line no-undef
    try { const G = agU(); const x = G && (G.accounts || []).find((y) => y && y.code === code && y.kid); if (x) return String(x.kid); } catch (e) { /* 下へ */ }
    return "";
  }
  /* code のアカウントの利用の記録を全部（新しい順） */
  V.lastUse = function (code) {
    try {
      const g = groupOf(code);
      if (!g || !g.main) return null;
      const L = [], seen = new Set();
      const add = (t, k, x) => { t = +t || 0; if (!(t > 0)) return; const s = k + "|" + t + "|" + ((x && x.name) || ""); if (seen.has(s)) return; seen.add(s); L.push(Object.assign({ t, k }, x || {})); };
      g.rows.forEach((r) => {
        const a = r.a || {}, u = a.usage || {};
        add(u.lastActive, a === g.main ? "op" : (r.lid ? "copy" : "row"), { row: String(a.code || "") });
        (a.members || []).forEach((m) => { if (m && m.name && !(m.del === 1 || m.del === true)) add(m.last, "mem", { name: String(m.name) }); });
        (Array.isArray(a._devs) ? a._devs : []).forEach((d) => { if (d) add(d.at, "dev", { name: String(d.name || "—"), kind: d.kind === "mobile" ? "mobile" : "pc" }); });
      });
      const kid = kidOf(g.key, g.main);
      const G = agU();
      const su = kid && G && G.usage ? G.usage[kid] : null;
      (su && Array.isArray(su.devs) ? su.devs : []).forEach((d) => { if (d) add(d.at, "dev", { name: String(d.name || "—"), kind: d.kind === "mobile" ? "mobile" : "pc" }); });
      const R = airR();
      const y = R && (R.accts || []).find((x) => x && (x.code === g.key || (kid && x.kid === kid)));
      if (y) add(y.last, "ai", {});
      L.sort((p, q) => (q.t - p.t) || ((ORD[p.k] || 9) - (ORD[q.k] || 9)));
      V.n.last++;
      return { code: g.key, t: L[0] ? L[0].t : 0, top: L[0] || null, all: L, created: +g.main.created || 0 };
    } catch (e) { err("lastUse", e); return null; }
  };
  /* どの記録の時刻か（長い言い方・短い言い方） */
  V.srcTxt = function (x) {
    if (!x) return "";
    const kind = x.kind === "mobile" ? M("スマホ", "phone", "手机", "móvil") : "PC";
    switch (x.k) {
      case "op": return M("操作の記録（台帳の行）", "operation record (ledger row)", "操作记录（台账行）", "registro de uso (fila del registro)");
      case "copy": return M(`操作の記録（台帳の重なりの行 ${x.row}＝端末の控え）`, `operation record (overlapping ledger row ${x.row} = device copy)`, `操作记录（台账重叠行 ${x.row}＝设备副本）`, `registro de uso (fila superpuesta ${x.row} = copia del equipo)`);
      case "row": return M("操作の記録（同じコードの2行目からの行）", "operation record (another row of the same code)", "操作记录（同一代码的另一行）", "registro de uso (otra fila del mismo código)");
      case "dev": return M(`端末「${x.name}」（${kind}）が同期サーバーにつながった記録`, `device “${x.name}” (${kind}) connected to the sync server`, `设备“${x.name}”（${kind}）连接同步服务器的记录`, `el equipo «${x.name}» (${kind}) se conectó al servidor`);
      case "mem": return M(`${x.name} さんのログインの記録`, `${x.name}'s sign-in`, `${x.name} 的登录记录`, `inicio de sesión de ${x.name}`);
      case "ai": return M("AI に頼んだ記録（同期サーバー）", "AI request (sync server)", "向 AI 请求的记录（同步服务器）", "solicitud a la IA (servidor)");
      default: return "";
    }
  };
  V.srcShort = function (x) {
    if (!x || x.k === "op") return "";
    return ({ copy: M("重なりの行の記録", "overlapping row", "重叠行的记录", "fila superpuesta"), row: M("同じコードの行の記録", "same-code row", "同一代码行的记录", "fila del mismo código"),
      dev: M("端末の記録", "device record", "设备的记录", "registro del equipo"), mem: M("ログインの記録", "sign-in", "登录记录", "inicio de sesión"), ai: M("AI の記録", "AI record", "AI 的记录", "registro de IA") })[x.k] || "";
  };
  V.defTxt = () => M("「最終利用」＝このアカウントの利用の記録（台帳の行と重なりの行の操作・ログイン・AI・端末が同期サーバーにつながった記録）のうち、いちばん新しい時刻です。アカウント一覧・詳細・この内訳・詳細の時系列（「＝最終利用」の印）は同じ時刻です。",
    "“Last used” = the newest of this account's usage records (operations on its ledger rows and overlapping rows, sign-ins, AI, and device connections to the sync server). The account list, the details, this breakdown and the timeline (marked “= last used”) show the same time.",
    "“最后使用”＝该账户的使用记录（台账行和重叠行的操作・登录・AI・设备连接同步服务器的记录）中最新的时间。账户一览・详细・本明细・详细的时间线（“＝最后使用”标记）为同一时间。",
    "«Último uso» = el registro de uso más reciente de la cuenta (uso en sus filas y filas superpuestas, inicios de sesión, IA y conexiones del equipo al servidor). La lista, el detalle, este desglose y la cronología (marca «= último uso») muestran la misma hora.");
  /* 22.03 の V103admAcct（7日以内の数・内訳・AI アシスタントの集計が使う）を、この時刻に */
  wrap("V103admAcct", (o) => function (code) {
    const r = o.apply(this, arguments);
    try {
      if (!r || !on("last")) return r;
      const U = V.lastUse(code);
      if (U && U.t > 0 && U.top) { r.v105last0 = r.lastActive; r.v105lastFrom0 = r.lastFrom; r.lastActive = U.t; r.lastFrom = U.top.k; r.v105last = U; }
    } catch (e) { err("acct", e); }
    return r;
  });
  /* 管理者の AI アシスタントのその場の答え（admBrain）の表の「最終利用」 */
  wrap("admBrain", (o) => function () {
    const r = o.apply(this, arguments);
    try {
      if (!on("last") || !r || typeof r.a !== "string" || r.a.indexOf("acode") < 0) return r;
      r.a = r.a.replace(/<tr>([\s\S]*?)<\/tr>/g, (m0, inner) => {
        const mc = /<span class="acode">([^<]+)<\/span>/.exec(inner);
        if (!mc || isLid(mc[1])) return m0;
        const code = mc[1], U = V.lastUse(code), a = accts().find((x) => x && x.code === code);
        if (!U || !(U.t > 0) || !a) return m0;
        const own = +(a.usage || {}).lastActive || 0, want = fd2(U.t), was = own ? fd2(own) : "未利用";
        if (was === want) return m0;
        const cell = "<td>" + was + "</td>", i = inner.lastIndexOf(cell);
        if (i < 0) return m0;
        V.n.brain++;
        return "<tr>" + inner.slice(0, i) + "<td>" + want + "</td>" + inner.slice(i + cell.length) + "</tr>";
      });
    } catch (e) { err("brain", e); }
    return r;
  });
  /* 利用状況の CSV（admin_usage_…）の「最終利用」：本物のコードの行はアカウントの最終利用（重なりの行の行はその行の記録のまま） */
  wrap("v33Csv", (o) => function (rows, name) {
    try {
      if (on("last") && /^admin_usage_/.test(String(name || "")) && Array.isArray(rows) && rows.length > 1) {
        const h = rows[0] || [], iC = h.indexOf("コード"), iL = h.indexOf("最終利用");
        if (iC >= 0 && iL >= 0) {
          rows = rows.map((r, i) => {
            if (!i || !Array.isArray(r) || isLid(r[iC])) return r;
            const U = V.lastUse(r[iC]);
            if (!U || !(U.t > 0)) return r;
            const x = r.slice(); x[iL] = typeof W.v33DT === "function" ? W.v33DT(U.t) : YmdHm(U.t);
            return x;
          });
          V.n.csv++;
        }
      }
    } catch (e) { err("csv", e); }
    return o.call(this, rows, name);
  });

  /* ══════════ No.646：人数の内訳（バナーとメンバー管理に同じ表） ══════════ */
  V.ppl = function () {
    const P = typeof W.V104admPeople === "function" ? W.V104admPeople() : null;
    if (!P || !Array.isArray(P.list)) return null;
    const L = P.list.filter((p) => p && !p.del);
    const live = (p) => !!p.active && !p.stop;
    const col = (f) => { const m = L.filter((p) => !p.rep && f(p)).length, r = L.filter((p) => p.rep && f(p)).length; return { m, r, t: m + r }; };
    const T = {
      all: col(() => true),
      off: col((p) => !live(p)),
      ex: col((p) => live(p) && p.ex),
      tgt: col((p) => live(p) && !p.ex),
      made: col((p) => live(p) && !p.ex && p.made),
      not: col((p) => live(p) && !p.ex && !p.made),
      noMail: col((p) => live(p) && !p.ex && !p.made && !p.mail)
    };
    T.P = P;
    T.memList = L.filter((p) => !p.rep).length;   /* メンバー管理の一覧の「N名」（V104admPeople の people と同じ） */
    T.ok = T.all.t === T.off.t + T.ex.t + T.tgt.t && T.tgt.t === T.made.t + T.not.t && T.not.t === P.not && T.made.t === P.made && T.noMail.t === P.noMail && T.memList === P.people;
    return T;
  };
  V.pplHtml = function (T, id) {
    if (!T) return "";
    const codes = (T.P.exemptCodes || []).join("・");
    const R = [
      ["all", M("ログインする方（アカウントごとの実人数）", "People who sign in (per account)", "登录的人（按账户计实际人数）", "Personas que inician sesión (por cuenta)"), 0],
      ["off", M("対象外：無効・停止のアカウントやメンバー", "Excluded: disabled or stopped", "不计：已停用・已停止", "Excluidos: desactivados o detenidos"), 1],
      ["ex", M(`対象外：体験用の共通コード${codes ? `（${codes}）` : ""}`, `Excluded: shared trial codes${codes ? ` (${codes})` : ""}`, `不计：体验用共用代码${codes ? `（${codes}）` : ""}`, `Excluidos: códigos de prueba compartidos${codes ? ` (${codes})` : ""}`), 1],
      ["tgt", M("確認コード・パスワードの対象", "Need a sign-in code and password", "需要验证码和密码", "Necesitan código y contraseña"), 1],
      ["made", M("パスワードを作った", "Password created", "已设置密码", "Contraseña creada"), 2],
      ["not", M("まだ（バナーの「まだの人」）", "Not yet (“not yet” in the banner)", "尚未（横幅中的“尚未设置”）", "Aún no («pendientes» del aviso)"), 2],
      ["noMail", M("うちメール未登録", "of which no email", "其中未登记邮箱", "de ellos sin correo"), 3]
    ];
    const th = `<tr><th scope="col"></th><th scope="col">${E(M("メンバー管理の方", "In the member list", "成员管理中的人", "En la lista de miembros"))}</th><th scope="col">${E(M("代表の方（メンバー管理には未登録）", "Representatives (not in the member list)", "代表（未登记在成员管理中）", "Representantes (no están en la lista)"))}</th><th scope="col">${E(M("計", "Total", "合计", "Total"))}</th></tr>`;
    const tr = R.map(([k, lb, lv]) => { const c = T[k]; return `<tr class="lv${lv}" data-v105ppl="${k}"><th scope="row">${E(lb)}</th><td>${F(c.m)}</td><td>${F(c.r)}</td><td><b>${F(c.t)}</b></td></tr>`; }).join("");
    const cap = M(`人数の内訳（メンバー管理とバナーで同じ数え方）`, "Breakdown of people (same count in the member list and the banner)", "人数明细（成员管理与横幅相同的计算方法）", "Desglose de personas (mismo recuento en la lista y el aviso)");
    const note = M(`メンバー管理の一覧の「${F(T.memList)}名」は「メンバー管理の方」の列の「ログインする方」、バナーの「まだの人 ${F(T.not.t)}名」は「まだ」の行の計です。代表の方はメンバー管理の一覧には出ませんが、ログインできるのでバナーでは数えます。`,
      `“${F(T.memList)}” in the member list = “People who sign in” in the member-list column; “${F(T.not.t)} not yet” in the banner = the total of the “Not yet” row. Representatives are not in the member list but can sign in, so the banner counts them.`,
      `成员管理一览的“${F(T.memList)} 人”＝“成员管理中的人”一列的“登录的人”，横幅的“尚未 ${F(T.not.t)} 人”＝“尚未”一行的合计。代表不在成员管理一览中，但可以登录，所以横幅中计入。`,
      `«${F(T.memList)}» en la lista = «Personas que inician sesión» de la columna de miembros; «${F(T.not.t)} pendientes» del aviso = total de la fila «Aún no». Los representantes no están en la lista pero pueden entrar, por eso el aviso los cuenta.`);
    return `<div class="v105adm-ppl" id="${E(id)}" data-noi18n data-zskeep="1"><table><caption>${E(cap)}</caption><thead>${th}</thead><tbody>${tr}</tbody></table><p class="nn v105adm-pplnote">${E(note)}</p></div>`;
  };
  V.memBasisTxt = (T) => M(`（メンバー管理の方の実人数＝アカウントごとに同じ方は1名${T && T.P.folded ? `・台帳の重なりの行にいた ${F(T.P.folded)}行をまとめて表示` : ""}。代表の方 ${F(T ? T.all.r : 0)}名はこの一覧に入りません。バナーの人数との関係は下の「人数の内訳」）`,
    `(members in this list, per account${T && T.P.folded ? `; ${F(T.P.folded)} overlapping rows grouped` : ""}. ${F(T ? T.all.r : 0)} representatives are not in this list. See “Breakdown of people” below for how it relates to the banner)`,
    `（成员管理中的实际人数＝同一账户的同一人计 1 人${T && T.P.folded ? `・合并显示台账重叠行中的 ${F(T.P.folded)} 行` : ""}。代表 ${F(T ? T.all.r : 0)} 人不在此一览中。与横幅人数的关系见下方“人数明细”）`,
    `(miembros de esta lista, por cuenta${T && T.P.folded ? `; ${F(T.P.folded)} filas superpuestas agrupadas` : ""}. ${F(T ? T.all.r : 0)} representantes no están en esta lista. Ver «Desglose de personas»)`);

  /* ══════════ No.647：CS 横断の秒を1つの時計・1つの丸め方に ══════════ */
  V.ibSec = function () {
    try {
      const I = (typeof V100ADM !== "undefined" && V100ADM && V100ADM.ib) || null;   // eslint-disable-line no-undef
      if (!I || I.busy || !(+I.t1 > 0) || !(+I.ms >= 0)) return 0;
      return Math.max(1, Math.round(+I.ms / 1000));
    } catch (e) { return 0; }
  };
  V.secFix = function () {
    if (!on("sec")) return 0;
    const n = V.ibSec();
    if (!n) return 0;
    let ch = 0;
    try {
      const out = document.getElementById("adminboxOut");
      if (!out) return 0;
      out.querySelectorAll(":scope > p.v90done").forEach((p) => {
        const t = p.textContent || "";
        const u = t.replace(/^(✓ 最新の状態を取得しました（[^）]*・)(\d+)秒）$/, (m0, a) => a + n + "秒）");
        if (u !== t) { p.textContent = u; ch++; }
      });
      const s = document.querySelector("#v100admIbStat > p");
      if (s) {
        const t = s.textContent || "";
        const u = t.replace(/かかった時間 [\d.]+秒/, "かかった時間 " + n + "秒").replace(/\(took [\d.]+ s;/, "(took " + n + " s;").replace(/耗时 [\d.]+ 秒/, "耗时 " + n + " 秒").replace(/^(⏱ Obtenido a las [^(]*\()[\d.]+ s;/, (m0, a) => a + n + " s;");
        if (u !== t) { s.textContent = u; ch++; }
      }
      if (ch) V.n.sec++;
    } catch (e) { err("secFix", e); }
    return ch;
  };

  /* ══════════ No.667：発行より前の利用の記録の理由（利用者に分かる言葉で） ══════════ */
  V.BUILTIN = { test: (s) => !!(window.BCPUB && window.BCPUB.is(s)) };
  V.firstWhyBody = function (I) {
    if (!I) return "";
    const del = (I.dels || []).filter((t) => t <= I.created).pop() || 0;
    const add = (I.adds || []).filter((t) => Math.abs(t - I.created) < 864e5).pop() || 0;
    const dd = Math.max(0, Math.round((I.created - I.first) / 864e5));
    const tail = M(`初回利用は台帳の発行日（${YmdHm(I.created)}）で出し、それより前の記録は時系列の下の「台帳に載る前の記録」に分けています。`,
      ` “First used” shows the ledger issue date (${YmdHm(I.created)}); earlier records are listed separately under “Records before the ledger” below the timeline.`,
      `首次使用显示台账发放日（${YmdHm(I.created)}），更早的记录单独列在时间线下方的“登记台账之前的记录”中。`,
      ` «Primer uso» muestra la fecha de emisión (${YmdHm(I.created)}); los registros anteriores se listan aparte en «Registros antes del registro».`);
    const key = M("同期サーバーの利用の記録は、コードの文字から決まる鍵ごとにまとまるので、同じコードを使った端末の記録は、台帳の行ができる前のものも入ります。", "The sync server keeps usage per key derived from the code text, so records from any device that used the same code are included, even from before the ledger row existed.", "同步服务器的使用记录按由代码文字决定的密钥汇总，因此使用同一代码的设备记录（包括台账行建立之前的）都会计入。", "El servidor agrupa el uso por una clave derivada del texto del código, así que incluye registros de cualquier equipo que usó el mismo código, incluso antes de existir la fila.");
    if (V.BUILTIN.test(String(I.code || ""))) {
      return M(`21.46.1（2026/10/12）より前のアプリは、このコードを各端末が自分の台帳に作っていました（台帳の発行日 ${YmdHm(I.created)} も、端末が自動で付けた日付です）。利用の記録はコードの文字から決まる鍵ごとにまとまるので、台帳に載る前の利用（最初は ${YmdHm(I.first)}・発行日の ${dd}日前${window.BCPUB && window.BCPUB.k(I.code) === "t" ? "・体験版は 2026/8/13 から公開" : ""}）も入ります。`,
        `Before 21.46.1 (2026/10/12) the app created this code in each device's own ledger (the ledger issue date ${YmdHm(I.created)} was also set automatically by a device). Usage is grouped per key derived from the code text, so use before the ledger (first: ${YmdHm(I.first)}, ${dd} days before issue${window.BCPUB && window.BCPUB.k(I.code) === "t" ? "; the trial has been public since 2026/8/13" : ""}) is included.`,
        `21.46.1（2026/10/12）之前的应用会在各设备自己的台账中创建此代码（台账发放日 ${YmdHm(I.created)} 也是设备自动设置的日期）。使用记录按由代码文字决定的密钥汇总，因此包括登记台账之前的使用（最早 ${YmdHm(I.first)}・发放日前 ${dd} 天${window.BCPUB && window.BCPUB.k(I.code) === "t" ? "・体验版自 2026/8/13 起公开" : ""}）。`,
        `Antes de 21.46.1 (2026/10/12) la app creaba este código en el registro de cada equipo (la fecha de emisión ${YmdHm(I.created)} también la puso un equipo). El uso se agrupa por una clave derivada del código, así que incluye el uso anterior al registro (primero: ${YmdHm(I.first)}, ${dd} días antes${window.BCPUB && window.BCPUB.k(I.code) === "t" ? "; la prueba es pública desde 2026/8/13" : ""}).`);
    }
    if (del) {
      return M(`このコードは ${YmdHm(del)} に台帳から削除し、${YmdHm(add || I.created)} に同じコードで発行し直しています（台帳の変更履歴）。${key}削除する前の利用の記録（最初は ${YmdHm(I.first)}）も残っています。`,
        `This code was deleted from the ledger at ${YmdHm(del)} and issued again with the same code at ${YmdHm(add || I.created)} (ledger history). ${key} Records from before the deletion (first: ${YmdHm(I.first)}) remain.`,
        `此代码于 ${YmdHm(del)} 从台账删除，并于 ${YmdHm(add || I.created)} 以同一代码重新发放（台账变更记录）。${key}删除前的使用记录（最早 ${YmdHm(I.first)}）也保留着。`,
        `Este código se eliminó del registro el ${YmdHm(del)} y se volvió a emitir con el mismo código el ${YmdHm(add || I.created)}. ${key} Se conservan los registros anteriores (primero: ${YmdHm(I.first)}).`) + tail;
    }
    const clock = I.created - I.first < 864e5;
    return M(`利用の記録の最初（${YmdHm(I.first)}）は、台帳の発行（${YmdHm(I.created)}）の${clock ? "少し" : ` ${dd}日`}前です。台帳の変更履歴に、このコードを削除・発行し直した記録はありません${add ? "" : "（変更履歴を残し始める前の発行です）"}。${key}${clock ? "差が1日より短いので、記録した端末の時計のずれでも起きます（端末の操作の時刻は端末の時計、台帳の発行は同期サーバーの時計）。" : "台帳に載る前に、同じコードを入れて使った端末の記録です。"}`,
      `The first usage record (${YmdHm(I.first)}) is ${clock ? "slightly" : `${dd} days`} before the ledger issue (${YmdHm(I.created)}). The ledger history has no deletion or re-issue of this code${add ? "" : " (issued before the history started)"}. ${key} ${clock ? "Since the gap is under a day, a device clock difference can also cause this (device times use the device clock; the issue date uses the server clock)." : "It is a record from a device that used the same code before it was in the ledger."}`,
      `最早的使用记录（${YmdHm(I.first)}）比台账发放（${YmdHm(I.created)}）早${clock ? "一点" : ` ${dd} 天`}。台账变更记录中没有删除或重新发放此代码的记录${add ? "" : "（在开始保留变更记录之前发放）"}。${key}${clock ? "差距不到一天，也可能是设备时钟的偏差（设备操作时间按设备时钟，发放按服务器时钟）。" : "是登记台账之前使用同一代码的设备的记录。"}`,
      `El primer registro (${YmdHm(I.first)}) es ${clock ? "algo" : `${dd} días`} anterior a la emisión (${YmdHm(I.created)}). El historial no muestra eliminación ni reemisión${add ? "" : " (emitido antes de iniciar el historial)"}. ${key} ${clock ? "Con menos de un día de diferencia, también puede deberse al reloj del equipo." : "Es un registro de un equipo que usó el mismo código antes del registro."}`) + tail;
  };
  /* 先頭の1文に結論（引き算の層が長い注記を「1行＋ⓘ」にたたんでも、理由が見えるように） */
  V.firstWhy = function (I) {
    if (!I) return "";
    const del = (I.dels || []).filter((t) => t <= I.created).pop() || 0;
    const head = V.BUILTIN.test(String(I.code || ""))
      ? M(`理由：${I.code} は体験用の共通コードで、台帳に載る前から端末で使えたためです（記録の誤りではありません）。`, `Reason: ${I.code} is a shared trial code that devices could use before it was in the ledger (not a recording error). `, `原因：${I.code} 是体验用共用代码，在登记台账之前设备就能使用（并非记录错误）。`, `Motivo: ${I.code} es un código de prueba compartido que los equipos podían usar antes del registro (no es un error). `)
      : del ? M("理由：このコードを削除して、同じコードで発行し直したためです（記録の誤りではありません）。", "Reason: this code was deleted and issued again with the same code (not a recording error). ", "原因：此代码被删除后以同一代码重新发放（并非记录错误）。", "Motivo: el código se eliminó y se volvió a emitir con el mismo código (no es un error). ")
        : M("理由：台帳に載る前に、同じコードを使った端末の記録です。", "Reason: records from a device that used the same code before it was in the ledger. ", "原因：登记台账之前使用同一代码的设备的记录。", "Motivo: registros de un equipo que usó el mismo código antes del registro. ");
    return head + V.firstWhyBody(I);
  };
  V.preLbl = (I) => (I && V.BUILTIN.test(String(I.code || "")))
    ? M("このコードを最初に使った記録（台帳に載る前・各端末がこのコードを作っていた頃の体験版）", "First use of this code (before the ledger; when devices created the code themselves)", "首次使用此代码的记录（登记台账之前・各设备自行创建此代码的体验版时期）", "Primer uso de este código (antes del registro; cuando los equipos creaban el código)")
    : M("このコードを最初に使った記録（台帳の発行より前）", "First use of this code (before the ledger issue)", "首次使用此代码的记录（台账发放之前）", "Primer uso de este código (antes de la emisión)");
  if (V4) {
    wrapP(V4, "firstWhy", (o) => function (I) { try { if (on("first") && I) return V.firstWhy(I); } catch (e) { err("firstWhy", e); } return o.apply(this, arguments); });
  }

  /* ══════════ No.668：端末の記録が残っていない日を、サーバー経由の AI の回数で補う ══════════ */
  const EVN = { fill: "入力", deck: "営業資料", doc: "書類", connect: "AI の接続", fwd: "物流会社とのやりとり", learn: "学習", member: "メンバー", reg: "登録", sec: "セキュリティ" };
  V.gapDays = (days) => (days || []).filter((d) => d && !d.dev && +d.srv > 0);
  V.sparkSvg = function (days) {
    const H = 122, top = 16, base = H - 24, CW = 40, W0 = days.length * CW;
    const mxD = Math.max(1, ...days.map((d) => d.dev)), hasSrv = days.some((d) => d.srv != null), mxS = Math.max(1, ...days.map((d) => +d.srv || 0));
    const sig = V4 && typeof V4.sparkSig === "function" ? V4.sparkSig(days) : "";
    const body = days.map((d, i) => {
      const x0 = i * CW + 3, dw = hasSrv ? 16 : 26;
      let y = base, s = "";
      const seg = (n, col, nm, op) => { if (!n) return ""; const h = n / mxD * (base - top); y -= h; return `<rect x="${x0}" y="${y.toFixed(1)}" width="${dw}" height="${h.toFixed(1)}" rx="2" fill="${col}"${op ? ` opacity="${op}"` : ""}><title>${E(d.lbl + " " + nm + " " + n)}</title></rect>`; };
      const oT = Object.entries(d.otherT || {}).map(([k, n]) => (EVN[k] || k) + " " + n).join("・");
      s += seg(d.login, "var(--ink-3)", M("ログイン", "sign-ins")) + seg(d.upload, "var(--good)", M("解析", "analyses")) + seg(d.ai, "var(--or)", M("AI質問", "AI questions")) + seg(d.web, "var(--bl)", M("Web検索", "web searches")) + (d.other ? seg(d.other, "var(--ink-2)", M("そのほかの操作（", "other (") + oT + M("）", ")"), ".45") : "");
      const gap = !d.dev && +d.srv > 0;
      const hS = +d.srv > 0 ? Math.max(2, d.srv / mxS * (base - top)) : 0;
      if (d.dev) s += `<text x="${x0 + dw / 2}" y="${(y - 2).toFixed(1)}" text-anchor="middle" font-size="8" fill="var(--ink-2)">${F(d.dev)}</text>`;
      else if (gap) {
        s += `<rect x="${x0}" y="${(base - hS).toFixed(1)}" width="${dw}" height="${hS.toFixed(1)}" rx="2" fill="url(#v105admHatch)" stroke="var(--or)" stroke-width=".8" class="v105adm-fill"><title>${E(M(`${d.lbl} 端末の記録が残っていない日：サーバー経由の AI ${F(d.srv)}回で補った棒（端末はアカウントごとに新しい80件だけ残すため、この日の内訳は分かりません）`, `${d.lbl} no device records left: bar filled with ${F(d.srv)} AI requests via the server (devices keep only the newest 80 per account)`))}</title></rect>`
          + `<text x="${x0 + dw / 2}" y="${(base - hS - 2).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" fill="var(--or)">${E(M("補", "fill"))}</text>`;
      }
      if (hasSrv && +d.srv > 0) {
        const xs = x0 + dw + 2;
        s += `<rect x="${xs}" y="${(base - hS).toFixed(1)}" width="15" height="${hS.toFixed(1)}" rx="2" fill="var(--or)" opacity=".35" stroke="var(--or)" stroke-width=".8" class="v104adm-srvbar"><title>${E(M(`${d.lbl} サーバー経由の AI ${F(d.srv)}回`, `${d.lbl} AI via server ${F(d.srv)}`))}</title></rect><text x="${xs + 7.5}" y="${(base - hS - 2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="var(--or)">☁${F(d.srv)}</text>`;
      }
      s += `<text x="${x0 + 16}" y="${H - 12}" text-anchor="middle" font-size="8"${gap ? ' font-weight="700" fill="var(--or)"' : ' fill="var(--ink-3)"'}>${E(d.lbl)}</text>`;
      if (gap) s += `<text x="${x0 + 16}" y="${H - 2}" text-anchor="middle" font-size="7.5" font-weight="700" fill="var(--or)">${E(M("▲補った日", "▲filled"))}</text>`;
      return s;
    }).join("");
    const al = M("利用の推移（直近14日）。", "Usage trend (last 14 days). ") + days.map((d) => {
      const g = !d.dev && +d.srv > 0;
      if (!d.dev && !(+d.srv > 0)) return "";
      return g ? M(`${d.lbl} 端末の記録なし→サーバー経由の AI ${F(d.srv)}回で補った`, `${d.lbl} no device records → filled with ${F(d.srv)} AI requests via server`)
        : M(`${d.lbl} 端末 ${F(d.dev)}件${+d.srv > 0 ? `・サーバー経由の AI ${F(d.srv)}回` : ""}`, `${d.lbl} device ${F(d.dev)}${+d.srv > 0 ? ` · AI via server ${F(d.srv)}` : ""}`);
    }).filter(Boolean).join(M("、", "; "));
    const defs = `<defs><pattern id="v105admHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="4" fill="var(--or)" opacity=".55"></rect></pattern></defs>`;
    const gl = V.gapDays(days);
    const gp = gl.length ? `<p class="v105adm-gap" data-noi18n data-zskeep="1">${E(M(`▲ 端末の記録が残っていない日：${gl.map((d) => `${d.lbl}（サーバー経由の AI ${F(d.srv)}回で補った斜線の棒）`).join("・")}。端末はアカウントごとに新しい80件だけ残すので、その日の内訳（ログイン・解析など）は分かりません。`, `▲ Days with no device records left: ${gl.map((d) => `${d.lbl} (hatched bar filled with ${F(d.srv)} AI requests via the server)`).join(", ")}. Devices keep only the newest 80 records per account, so that day's breakdown is unknown.`))}</p>` : "";
    V.n.spark++;
    return `<svg viewBox="0 0 ${W0} ${H}" style="width:${W0}px;height:${H}px;display:block" data-v104spark="1" data-v105spark="1" data-sig="${E(sig)}" role="img" aria-label="${E(al)}">${defs}${body}</svg>${gp}`;
  };
  if (V4) {
    wrapP(V4, "sparkSvg", (o) => function (days) { try { if (on("spark") && Array.isArray(days)) return V.sparkSvg(days); } catch (e) { err("sparkSvg", e); } return o.apply(this, arguments); });
    wrapP(V4, "sparkSum", (o) => function (days) {
      const S = o.apply(this, arguments);
      try {
        if (!on("spark") || !S) return S;
        const gl = V.gapDays(days);
        if (!gl.length) return S;
        const lbl = gl.map((d) => d.lbl).join("・");
        S.leg = String(S.leg || "").replace(/点線の枠（[^）]*）＝端末の記録が残っていない日（端末はアカウントごとに新しい80件だけ残します）。/, "")
          .replace(/ Dashed boxes \([^)]*\) = days with no device records left \(devices keep only the newest 80 per account\)\./, "")
          + M(`斜線の棒（${lbl}）＝端末の記録が残っていない日を、サーバー経由の AI の回数（右の薄い棒と同じ数）で補った棒です。`, ` Hatched bars (${gl.map((d) => d.lbl).join(", ")}) = days with no device records, filled with the AI requests via the server (same number as the pale bar).`);
        S.txt = String(S.txt || "").replace(/。$/, "") + M(`。端末の記録が残っていない日（${lbl}）は、サーバー経由の AI の回数で棒を補っています。`, `. Days with no device records (${gl.map((d) => d.lbl).join(", ")}) are filled with AI requests via the server.`);
      } catch (e) { err("sparkSum", e); }
      return S;
    });
  }

  /* ══════════ No.598：お客様の画面の目安を、実際の目安どおりに書く ══════════ */
  V.nearRule = () => M("知らせる目安（この画面）：🟡 80% 以上＝上限に近い・🟠 95% 以上＝まもなく止まる・🔴 100%＝止まる（0時まで内蔵エンジンで答えます）。回数（今日／1日の上限）とトークン（今日の利用量／上限）の高い方で決めます。お客様の AI商社マンの画面では、70% で「AI の今日の残りは約 N%」の帯、80% で「1日の上限に近づいています」、90% で残りを取り置き（気づき・提案などの自動の AI を止める）、100% で内蔵エンジンに切り替わります（途中まで作ったものは保存し、0時以降に続きから作れます）。",
    "Thresholds (this screen): 🟡 80%+ nearing the limit · 🟠 95%+ about to stop · 🔴 100% stopped (built-in engine until midnight). The higher of requests (today / daily limit) and tokens (today / limit) is used. On the customer's AI screen: at 70% a banner shows how much is left, at 80% “close to the daily limit”, at 90% the rest is reserved (automatic AI such as suggestions stops), at 100% the built-in engine takes over (work in progress is saved and can be continued after midnight).",
    "提示标准（本画面）：🟡 80% 以上＝接近上限・🟠 95% 以上＝即将停止・🔴 100%＝停止（0 点前由内置引擎回答）。取次数（今天／每日上限）和令牌（今天用量／上限）中较高者。客户的 AI 商社员画面：70% 显示“今天 AI 剩余约 N%”横幅，80% 显示“接近每日上限”，90% 保留剩余（停止建议等自动 AI），100% 切换为内置引擎（已做到一半的内容会保存，0 点后可继续）。",
    "Umbrales (esta pantalla): 🟡 80%+ cerca del límite · 🟠 95%+ a punto de parar · 🔴 100% detenido (motor integrado hasta medianoche). Se usa el mayor entre solicitudes y tokens. En la pantalla del cliente: al 70% un aviso con lo que queda, al 80% «cerca del límite diario», al 90% se reserva el resto (se detiene la IA automática), al 100% pasa al motor integrado (lo hecho se guarda y se puede continuar tras medianoche).");
  if (V4) wrapP(V4, "nearRule", (o) => function () { try { if (on("near")) return V.nearRule(); } catch (e) { err("nearRule", e); } return o.apply(this, arguments); });
  /* お客様の画面の AI のメーター（21.96 の v96aiMeter）：同期サーバーの今日の量が上限（100%）に届いているのに「上限に近づいています（100%・あと 0）」と
     出ていた（上の帯は「⛔ 上限に達しました」＝同じ画面で食い違う）。同期サーバーは「今日の量 ≧ 上限」で断るので、100% は「上限に達しました」にそろえる。
     （本物の同期サーバーの air_me の答えの形のまま、端末の中だけで 100% にして見つけた：adm\prod598.mjs） */
  wrap("v96aiMeter", (o) => function () {
    const G = o.apply(this, arguments);
    try {
      if (!on("near") || !G || G.lim) return G;
      const t = G.tok, c = G.cnt;
      if (t && t.cap > 0 && t.used >= t.cap) { G.lim = "tok"; G.near = ""; G.v105full = 1; }
      else if (c && c.cap > 0 && c.used >= c.cap) { G.lim = "cnt"; G.near = ""; G.v105full = 1; }
    } catch (e) { err("meter", e); }
    return G;
  });
})();
