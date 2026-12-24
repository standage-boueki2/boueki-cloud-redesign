/* ═══ 22.03 分野 adm（管理者の画面・数え方）の中身：改修一覧 No.643・644・645・646・647・648・666・667・668・669・670・671
   ・数え方は1つの関数にまとめる（643・646・648・669）：
       V103admCount()  … 台帳の行・アカウント・重なり（行の数＝アカウント＋重なり。端末の控え〔k＋16桁〕は本物のコードのアカウントにまとめる）
       V103admAcct(c)  … 1つのアカウント（重なりの行も含めた最終利用・初回利用・累計）
       V103admActive7() … 7日以内に使ったアカウント（重なりを除く・内訳つき）（644）
       V103admPeople() … メンバー・代表の人数（アカウントごとの実人数・体験用の共通コードは確認コードの対象外として別に数える）（646）
   ・ほかの関数は元を控えてから包む（何度包んでも同じ結果。包んだ印 __v103adm）。データは変えない（表示の数え方だけ）。
   ・第16回 UAT 7章の観察も：操作の記録（CSV）＝V103admLogRows・V103admLogCsvRows・書き出しの知らせ／STANDAGE の担当への割り当て＝知らせる先・担当者の決め方・内訳（v61AdmBody を包む）
   ・見せ方（DOM）は rd_v103adm.js。決め（切り替え）は window.V103ADM_SW。
   ・同期サーバー（GAS）は変えない。サーバーに要ることは RESULT.md の「同期サーバーに要ること」。 */
var V103ADM = window.V103ADM = window.V103ADM || { v: "22.03", err: null, errs: [], n: { wrap: 0, paint: 0 } };
/* 決め（推奨＝既定）。外すときは、読み込みの前か後に window.V103ADM_SW.<名前> = 0 */
window.V103ADM_SW = Object.assign({
  count: 1,      /* 643・669：重なりの数え方を「アカウントに重なる行」の1つにそろえる */
  act7: 1,       /* 644：7日以内に利用は重なりを除いたアカウントの数＋内訳 */
  cost: 1,       /* 645：API コスト分析のユーザー別で端末の控えの名前を本物のコードにまとめる */
  people: 1,     /* 646：人数はアカウントごとの実人数。体験用の共通コードは別に数える */
  desk: 1,       /* 647：取得中の秒と完了の秒を同じ時計で */
  kpiWhy: 1,     /* 648：重なりを除いた集計の内訳とログインが変わらない理由 */
  ver: 1,        /* 666：ログイン前の画面にも版・build */
  first: 1,      /* 667：初回利用が発行日より前なら発行日にそろえ、記録の値は注記に */
  spark: 1,      /* 668：推移グラフに AI 以外の操作も数え、サーバー経由の AI の日別も同じ日に並べる */
  tot: 1,        /* 670：累計はサーバーの累計（tot）があればそれで数え、今日と同じ数え方にする */
  otp: 1,        /* 671：送り直したときの「（N分間有効）」を同期サーバーの答え（ttl）からにする */
  log: 1,        /* 第16回 7章：操作の記録（CSV）＝書き出した知らせ・日時に年・変更の前後・アカウントごとの行 */
  fs: 1          /* 第16回 7章：STANDAGE の担当への割り当て＝知らせる先（担当）・担当者の決め方・行の内訳 */
}, window.V103ADM_SW || {});
function v103admErr(k, e) { try { const m = k + ": " + String((e && e.message) || e).slice(0, 160); V103ADM.err = m; V103ADM.errs.push(m); if (V103ADM.errs.length > 30) V103ADM.errs.shift(); } catch (x) { /* 無視 */ } }
function v103admOn(k) { try { return !!(window.V103ADM_SW && window.V103ADM_SW[k]); } catch (e) { return false; } }
function v103admLang() { try { const el = document.getElementById("lang"); const v = String((typeof I18N !== "undefined" && I18N && I18N.lang) || (el && el.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }   // eslint-disable-line no-undef
function v103admM(ja, en, zh, es) { const l = v103admLang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
function v103admE(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function v103admF(n) { return (+n || 0).toLocaleString("en-US"); }
function v103admZ(n) { return String(n).padStart(2, "0"); }
function v103admYmdHm(t) { if (!(+t > 0)) return "—"; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + v103admZ(d.getHours()) + ":" + v103admZ(d.getMinutes()); }
function v103admMdHm(t) { if (!(+t > 0)) return "—"; const d = new Date(+t); return (d.getMonth() + 1) + "/" + d.getDate() + " " + v103admZ(d.getHours()) + ":" + v103admZ(d.getMinutes()); }
function v103admMd(t) { if (!(+t > 0)) return "—"; const d = new Date(+t); return (d.getMonth() + 1) + "/" + d.getDate(); }
function v103admIs() { try { return typeof SES !== "undefined" && !!SES && SES.t === "admin" && !document.body.classList.contains("locked"); } catch (e) { return false; } }   // eslint-disable-line no-undef
function v103admAccts() { try { return (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : []; } catch (e) { return []; } }   // eslint-disable-line no-undef
const V103ADM_LID = /^k[0-9a-f]{16}$/;
function v103admIsLid(c) { return V103ADM_LID.test(String(c || "")); }
function v103admNorm(s) { return String(s == null ? "" : s).replace(/[\s　]+/g, "").replace(/様$/, "").toLowerCase(); }
/* 包む（何度通っても1回だけ） */
function v103admWrap(name, mk) {
  try {
    const o = window[name];
    if (typeof o !== "function" || o.__v103adm) return false;
    const f = mk(o); f.__v103adm = 1;
    window[name] = f;   /* 関数の宣言（グローバル）は window の名前で呼ばれる */
    V103ADM.n.wrap++;
    return true;
  } catch (e) { v103admErr("wrap " + name, e); return false; }
}

/* ══════════ 643・669・648：台帳の重なりの数え方を1つに ══════════
   行の数 ＝ アカウントの数 ＋ 重なりの行の数。重なり＝同じアカウント（本物のコード）に重なる行（端末の控え k…・同じコードの2行目から）。
   22.00 の v100admGroups があればそれをそのまま使う（画面の「台帳の重なり：33行のうち18行」と同じ数）。 */
function v103admKidOf(a) {
  try { if (a && a._kid) return String(a._kid); const K = (typeof V213 !== "undefined" && V213 && V213.kid) || {}; return a && K[a.code] ? String(K[a.code]) : ""; } catch (e) { return ""; }   // eslint-disable-line no-undef
}
function v103admGroupsOwn() {
  const A = v103admAccts(), tw = {}, G = new Map(), order = [];
  A.forEach((a) => { if (!a || v103admIsLid(a.code)) return; const k = v103admKidOf(a); if (k) tw["k" + k.slice(0, 16)] = a.code; });
  A.forEach((a, i) => {
    if (!a) return;
    const c = String(a.code || ""), lid = v103admIsLid(c), to = lid ? (tw[c] || c) : c;
    let g = G.get(to); if (!g) { g = { code: to, main: null, rows: [], lid: 0, same: 0, extra: 0 }; G.set(to, g); order.push(to); }
    g.rows.push({ a, i, lid }); if (!lid && !g.main) g.main = a;
  });
  let lidRows = 0, sameRows = 0, folded = 0;
  order.forEach((k) => { const g = G.get(k); g.lid = g.rows.filter((r) => r.lid).length; g.same = Math.max(0, g.rows.filter((r) => !r.lid).length - 1); if (!g.main) g.main = g.rows[0].a; g.extra = g.rows.length - 1; lidRows += g.lid; sameRows += g.same; folded += g.extra; });
  return { groups: order.map((k) => G.get(k)), rows: A.length, lidRows, sameRows, folded, real: order.filter((k) => !v103admIsLid(k)).length };
}
window.V103admCount = function () {
  let G = null;
  try { G = typeof window.v100admGroups === "function" ? window.v100admGroups() : null; } catch (e) { G = null; }
  if (!G || !Array.isArray(G.groups)) G = v103admGroupsOwn();
  const by = G.groups.filter((g) => g.extra > 0).map((g) => ({ code: g.code, extra: g.extra, lid: g.lid, same: g.same, lidOnly: v103admIsLid(g.code) }));
  const of = {}; G.groups.forEach((g) => g.rows.forEach((r) => { of[String(r.a.code || "")] = g.code; }));
  const lidOnly = G.groups.filter((g) => v103admIsLid(g.code)).length;   /* 本物のコードが分からない端末の控え（まとめ先が無い） */
  return { rows: G.rows, accounts: G.groups.length, real: G.real, lidOnly, overlap: G.folded, lid: G.lidRows, same: G.sameRows, by, of, groups: G.groups };
};
/* 画面のどこでも同じ書き方：「台帳の行 33件＝アカウント 15件＋重なり 18行」 */
window.V103admCountTxt = function (C, long) {
  C = C || window.V103admCount();
  const parts = C.by.map((b) => v103admM(`${b.code} に ${v103admF(b.extra)}行`, `${v103admF(b.extra)} on ${b.code}`, `${b.code} ${v103admF(b.extra)} 行`, `${v103admF(b.extra)} en ${b.code}`));
  const lo = C.lidOnly ? v103admM(`（うち本物のコードが分からない端末の控え ${v103admF(C.lidOnly)}件）`, ` (incl. ${v103admF(C.lidOnly)} device copies whose real code is unknown)`, `（其中不知真实代码的设备副本 ${v103admF(C.lidOnly)} 个）`, ` (incl. ${v103admF(C.lidOnly)} copias sin código real)`) : "";
  const base = v103admM(`台帳の行 ${v103admF(C.rows)}件＝アカウント ${v103admF(C.accounts)}件${lo}＋重なり ${v103admF(C.overlap)}行`,
    `${v103admF(C.rows)} ledger rows = ${v103admF(C.accounts)} accounts${lo} + ${v103admF(C.overlap)} overlapping rows`,
    `台账 ${v103admF(C.rows)} 行＝账户 ${v103admF(C.accounts)} 个${lo}＋重叠 ${v103admF(C.overlap)} 行`,
    `${v103admF(C.rows)} filas = ${v103admF(C.accounts)} cuentas${lo} + ${v103admF(C.overlap)} filas superpuestas`);
  return long && parts.length ? base + v103admM(`（${parts.join("・")}）`, ` (${parts.join(", ")})`, `（${parts.join("・")}）`, ` (${parts.join(", ")})`) : base;
};

/* ══════════ 1つのアカウント（重なりの行も含める）＝最終利用・初回利用・累計 ══════════
   累計（ログイン・解析・AI 質問）は、22.00 の「重なりを除くと」と同じく本物のコードの行の値（重なりの行は写し）。
   最終利用は、重なりの行を含めていちばん新しい時刻（写しの行でも、その時刻に使った記録なので）。 */
window.V103admAcct = function (code) {
  const C = window.V103admCount();
  const key = C.of[String(code || "")] || String(code || "");
  const g = C.groups.find((x) => x.code === key);
  if (!g) return null;
  const main = g.main || {}, u = main.usage || {};
  let last = +u.lastActive || 0, lastFrom = "main", first = +u.first || 0;
  g.rows.forEach((r) => { const x = (r.a && r.a.usage) || {}; if (+x.lastActive > last) { last = +x.lastActive; lastFrom = r.lid ? "copy" : "row"; } if (+x.first > 0 && (!first || +x.first < first)) first = +x.first; });
  return { code: key, main, rows: g.rows.length, extra: g.extra, lastActive: last, lastFrom, first, created: +main.created || 0, logins: +u.logins || 0, uploads: +u.uploads || 0, aiQ: +u.aiQ || 0, webQ: +u.webQ || 0 };
};
/* ══════════ 644：7日以内に利用（重なりを除いたアカウントの数・内訳） ══════════ */
window.V103admActive7 = function () {
  const C = window.V103admCount(), now = Date.now(), D7 = 7 * 864e5;
  const L = C.groups.map((g) => window.V103admAcct(g.code)).filter((x) => x && x.lastActive && now - x.lastActive < D7).sort((p, q) => q.lastActive - p.lastActive);
  const rowsN = v103admAccts().filter((a) => a && a.usage && a.usage.lastActive && now - a.usage.lastActive < D7).length;   /* 行で数えた数（直す前の数え方） */
  return { n: L.length, list: L, rowsN };
};

/* ══════════ 646：メンバー・代表の人数（1つの数え方） ══════════
   ・人数＝アカウントごとの実人数（同じアカウント〔重なりの行も同じアカウント〕の同じ名前は1名）
   ・対象：有効なアカウントの、削除・停止していないメンバーと、メンバーに名前の無い代表
   ・体験用・デモ用の共通コード（確認コード・パスワードの対象外。同期サーバーの otpEx・pub・demo）は「対象外」として別に数える
   ・パスワードを作ったか＝同期サーバーの pw.has（アカウントの kid ごと）。メールの有無＝メンバーのメール（どの行かにあれば有り）・代表は台帳のメール（wm） */
function v103admSrvAcct(code) {
  try { const D = (typeof V65A !== "undefined" && V65A && V65A.adm) || null; return D && Array.isArray(D.accounts) ? D.accounts.find((x) => x && x.code === code) || null : null; } catch (e) { return null; }   // eslint-disable-line no-undef
}
function v103admExempt(code) {
  try {
    if (typeof V61 !== "undefined" && V61 && V61.ex && V61.ex[code] === 1) return true;   // eslint-disable-line no-undef
    const x = v103admSrvAcct(code);
    if (x && (+x.otpEx === 1 || +x.pub === 1 || +x.demo === 1)) return true;
    const R = (typeof V63A !== "undefined" && V63A && V63A.adm) || null;   // eslint-disable-line no-undef
    const y = R && (R.accts || []).find((z) => z && z.code === code);
    if (y && (y.pub || y.demo)) return true;
    return !!window.BCPUB && /^[tf]$/.test(window.BCPUB.k(code));
  } catch (e) { return false; }
}
window.V103admPeople = function () {
  const C = window.V103admCount();
  const D = (typeof V65A !== "undefined" && V65A && V65A.adm) || null;   // eslint-disable-line no-undef
  const has = (D && D.pw && D.pw.has) || {};
  const now = Date.now();
  const P = new Map();
  let rows = 0;
  C.groups.forEach((g) => {
    const main = g.main || {}, code = g.code;
    const srv = v103admSrvAcct(code);
    const kid = String((srv && srv.kid) || main._kid || v103admKidOf(main) || "");
    const H = new Set(has[kid] || []);
    const ex = v103admExempt(code) || g.rows.some((r) => v103admExempt(r.a.code) && !v103admIsLid(r.a.code));
    const active = main.st === "active" && (!(+main.expires > 0) || +main.expires > now || true);
    const names = new Set();
    g.rows.forEach((r) => (r.a.members || []).forEach((m) => {
      if (!m || !m.name || m.del === 1 || m.del === true) return;
      rows++;
      const k = code + "|" + v103admNorm(m.name);
      names.add(v103admNorm(m.name));
      let p = P.get(k);
      if (!p) { p = { code, name: m.name, rep: 0, rows: 0, mail: "", made: H.has(m.name), ex, active: main.st === "active", stop: m.st === "disabled" }; P.set(k, p); }
      p.rows++; if (!p.mail && String(m.mail || "").trim()) p.mail = String(m.mail).trim(); if (m.st !== "disabled") p.stop = false;
    }));
    const rep = String(main.who || "").replace(/様$/, "").trim();
    if (rep && rep !== "—" && rep !== "-" && !names.has(v103admNorm(rep))) {
      const wm = String((typeof V61 !== "undefined" && V61 && V61.wm && V61.wm[code] != null ? V61.wm[code] : (srv && srv.wm)) || "").trim();   // eslint-disable-line no-undef
      P.set(code + "|@rep", { code, name: rep, rep: 1, rows: 1, mail: wm, made: H.has("@rep"), ex, active: main.st === "active", stop: false });
    }
    void active;
  });
  const all = [...P.values()];
  const tgt = all.filter((p) => !p.ex && p.active && !p.stop);
  const exm = all.filter((p) => p.ex && !p.rep);
  const mem = all.filter((p) => !p.rep);
  const o = {
    rows,                                   /* メンバー管理の行（削除を除く） */
    people: mem.length,                     /* メンバーの実人数（アカウントごと） */
    names: new Set(mem.map((p) => v103admNorm(p.name))).size,   /* 名前だけで数えた人数（参考） */
    exempt: exm.length, exemptRows: exm.reduce((s, p) => s + p.rows, 0),
    exemptCodes: [...new Set(exm.map((p) => p.code))],
    made: tgt.filter((p) => p.made).length,
    not: tgt.filter((p) => !p.made).length,
    noMail: tgt.filter((p) => !p.made && !p.mail).length,
    memNoMail: tgt.filter((p) => !p.rep && !p.mail).length,
    repNoMail: tgt.filter((p) => p.rep && !p.mail).length,
    list: all
  };
  return o;
};

/* ══════════ 643・669：v90 の重なりの数（「同じコードの重複」と「端末の控えの名前」を別々に数えて足していた）を1つの数に ══════════ */
v103admWrap("v90admDupInfo", (o) => function () {
  const r = o.apply(this, arguments);
  try {
    if (!v103admOn("count") || !r) return r;
    const C = window.V103admCount();
    r.v103 = C;
    r.dupRows = C.overlap;   /* 「アカウントの状況」の「重なりの印」はこの数だけ（34＝16＋18 にしない） */
    r.lid = 0;
    r.codes = C.real;
  } catch (e) { v103admErr("dupInfo", e); }
  return r;
});
v103admWrap("v90admMarkAccounts", (o) => function (w) {
  const r = o.apply(this, arguments);
  try {
    if (!v103admOn("count")) return r;
    const b = document.getElementById("v90accBasis");
    if (b) {
      const t = "（" + window.V103admCountTxt() + "）";
      if (b.textContent !== t) b.textContent = t;
      b.setAttribute("data-noi18n", "");
      b.title = v103admM("台帳の行は、アカウント（本物のアクセスコード）の行と、同じアカウントに重なる行（端末の控え「k＋16桁」・同じコードの2行目から）でできています。重なりの行は消さずに、アカウントの行にまとめています",
        "Ledger rows = account rows (real access codes) + rows overlapping the same account (device copies “k + 16 characters”, second and later rows of the same code). Overlapping rows are kept and grouped under the account row");
    }
  } catch (e) { v103admErr("markAcc", e); }
  return r;
});
/* 646：メンバー管理の見出し（v90 の「招待の行の数…実人数」）を同じ数え方に */
v103admWrap("v90admMarkMembers", (o) => function (w) {
  const r = o.apply(this, arguments);
  try {
    if (!v103admOn("people")) return r;
    const b = document.getElementById("v90memBasis");
    if (b) {
      const P = window.V103admPeople();
      const t = v103admM(`（実人数 ${v103admF(P.people)}名＝アカウントごとに同じ方は1名・招待の行 ${v103admF(P.rows)}行${P.exempt ? `・うち体験用の共通コード（${P.exemptCodes.join("・")}）の ${v103admF(P.exempt)}名は、確認コードとパスワードの対象外` : ""}）`,
        `(${v103admF(P.people)} people = the same person in one account counts once · ${v103admF(P.rows)} invitation rows${P.exempt ? ` · ${v103admF(P.exempt)} on shared trial codes (${P.exemptCodes.join(", ")}) need no code or password` : ""})`,
        `（实际人数 ${v103admF(P.people)} 人＝同一账户中的同一人计 1 人・邀请行 ${v103admF(P.rows)} 行${P.exempt ? `・其中共用体验代码（${P.exemptCodes.join("・")}）的 ${v103admF(P.exempt)} 人不需要验证码和密码` : ""}）`,
        `(${v103admF(P.people)} personas = la misma persona en una cuenta cuenta una vez · ${v103admF(P.rows)} filas${P.exempt ? ` · ${v103admF(P.exempt)} en códigos de prueba compartidos (${P.exemptCodes.join(", ")}) sin código ni contraseña` : ""})`);
      if (b.textContent !== t) b.textContent = t;
      b.setAttribute("data-noi18n", "");
    }
  } catch (e) { v103admErr("markMem", e); }
  return r;
});

/* ══════════ 645：API コスト分析のユーザー別（端末の控えの名前を本物のコードにまとめる・AI 質問の累計はアカウント一覧と同じ） ══════════ */
v103admWrap("costAgg", (o) => function () {
  const A = o.apply(this, arguments);
  try {
    if (!v103admOn("cost") || !A || !A.byUser) return A;
    const C = window.V103admCount();
    Object.keys(A.byUser).forEach((k) => {
      if (!v103admIsLid(k)) return;
      const to = C.of[k];
      if (!to || to === k) return;
      const s = A.byUser[k], d = A.byUser[to] || (A.byUser[to] = { usd: 0, calls: 0, ti: 0, to: 0, byProv: {}, last: [] });
      d.usd += s.usd; d.calls += s.calls; d.ti += s.ti; d.to += s.to;
      Object.keys(s.byProv || {}).forEach((p) => { d.byProv[p] = (d.byProv[p] || 0) + s.byProv[p]; });
      d.last = d.last.concat(s.last || []).sort((x, y) => (+x[0] || 0) - (+y[0] || 0)).slice(-60);
      d.v103from = (d.v103from || []).concat([k]);
      delete A.byUser[k];
    });
  } catch (e) { v103admErr("costAgg", e); }
  return A;
});
v103admWrap("costUserRows", (o) => function () {
  const rows = o.apply(this, arguments);
  try {
    if (!v103admOn("cost") || !Array.isArray(rows)) return rows;
    const C = window.V103admCount();
    const out = [], by = {};
    rows.forEach((r) => {
      const to = C.of[r.code] || r.code;
      const x = window.V103admAcct(to);
      let t = by[to];
      if (!t) { t = by[to] = Object.assign({}, r, { code: to }); out.push(t); }
      else if (r.cost && !t.cost) { t.cost = r.cost; t.usd = r.usd; t.calls = r.calls; }
      if (x) { t.aiQ = x.aiQ; t.webQ = x.webQ; t.acct = x.main; }   /* アカウント一覧の「AI質問」と同じ数 */
    });
    return out.sort((a, b) => (b.usd - a.usd) || (b.aiQ - a.aiQ));
  } catch (e) { v103admErr("costRows", e); return rows; }
});

/* ══════════ 670：AI 質問の累計と今日（サーバー）の数え方をそろえる ══════════
   同期サーバー v2.30（d2201 A5）から air_get の accts に tot（AI に頼んだ回数の累計・日をまたいでも消えない）・totSince がある。
   それがあるときは、累計もサーバーの数え方（AI に頼んだ回数）で出す＝今日 ≦ 累計 になり ⚠ は出ない。 */
function v103admAir(code) {
  try { const R = (typeof V63A !== "undefined" && V63A && V63A.adm) || null; return R ? (R.accts || []).find((y) => y && y.code === code) || null : null; } catch (e) { return null; }   // eslint-disable-line no-undef
}
window.V103admTot = function (code) {
  const x = v103admAir(code);
  if (!x) return null;
  const today = +x.used || 0;
  const has = x.tot != null && isFinite(+x.tot);
  return { today, tot: has ? Math.max(+x.tot, today) : null, since: +x.totSince || 0, has };
};
v103admWrap("v100admCum", (o) => function (code) {
  const C = o.apply(this, arguments);
  try {
    if (!v103admOn("tot") || !C) return C;
    const T = window.V103admTot(code);
    if (T && T.has) { C.srvTot = T.tot; C.totSince = T.since; C.lt = false; }
    else if (C.lt) { C.v103lt = 1; C.lt = false; }   /* サーバーが累計を返さないとき：矛盾の ⚠ は出さず、数え方の違いを rd の注記で出す */
  } catch (e) { v103admErr("cum", e); }
  return C;
});

/* ══════════ 647：商社デスクの依頼の「取得中…（N秒）」と「一覧を取得しました（…N秒）」を同じ数に ══════════
   原因：index.html の v75tcAdmLoad（v90 の包み）は、取得中にまた呼ばれると、もう1本の取得を始め、ボタンの秒（500ms ごと・四捨五入）は後から始めた取得の時計に切り替わる。
         完了の秒は別の取得の時計・別の時刻で数えるので、ボタンの最後の秒と完了の秒がずれる（UAT：3秒 ↔ 5秒。手元でも 4秒 ↔ 6秒）。
   直し：①取得中に呼ばれたら、動いている取得を待つ（重ねない）②ボタンの秒は戻らない（大きくなるだけ）③同期サーバーの答えが届いたらボタンの秒を止め、
         完了の秒は「ボタンに最後に出した秒」をそのまま使う（画面に出た2つの数がいつも同じ）。 */
V103ADM.desk = { t0: 0, tResp: 0, p: null, n: 0, joined: 0, last: null, shown: -1 };
function v103admDeskSec(t) { const D = V103ADM.desk; return Math.max(0, Math.round(((t || Date.now()) - D.t0) / 1000)); }
function v103admDeskFinal() { const D = V103ADM.desk; return D.shown >= 0 ? D.shown : Math.max(1, v103admDeskSec(D.tResp || Date.now())); }
v103admWrap("v75tcAdmLoad", (o) => function () {
  const D = V103ADM.desk;
  if (!v103admOn("desk")) return o.apply(this, arguments);
  if (D.p) { D.joined++; return D.p; }
  D.t0 = Date.now(); D.tResp = 0; D.shown = -1; D.n++;
  const self = this, args = arguments;
  D.p = (async () => { try { return await o.apply(self, args); } finally { if (!D.tResp) D.tResp = Date.now(); D.last = { t0: D.t0, t1: D.tResp, s: v103admDeskFinal() }; D.p = null; } })();
  return D.p;
});
/* 同期サーバーの答えが届いた時刻を控える（商社デスクの読み込みは v75tcCall → syncCall の tc_list・tc_staff） */
function v103admDeskResp(op) {
  try { const D = V103ADM.desk; if (D.p && (op === "tc_list" || op === "tc_staff") && !D.tResp) D.tResp = Date.now(); } catch (e) { v103admErr("deskResp", e); }
}
v103admWrap("v75tcCall", (o) => async function (op) { const r = await o.apply(this, arguments); v103admDeskResp(op); return r; });
v103admWrap("syncCall", (o) => async function (op) { const r = await o.apply(this, arguments); v103admDeskResp(op); return r; });
v103admWrap("v90admBusyBtn", (o) => function (b, on, txt) {
  try {
    const D = V103ADM.desk;
    if (v103admOn("desk") && on && b && b.id === "v75admGo" && D.t0 && typeof txt === "string" && /^取得中…（\d+秒）$/.test(txt)) {
      const n = D.tResp ? (D.shown >= 0 ? D.shown : v103admDeskSec(D.tResp)) : Math.max(D.shown, v103admDeskSec());
      D.shown = n; txt = "取得中…（" + n + "秒）";
    }
  } catch (e) { v103admErr("busy", e); }
  return o.call(this, b, on, txt);
});
v103admWrap("v90admDone", (o) => function (out, msg) {
  try {
    const D = V103ADM.desk;
    if (v103admOn("desk") && typeof msg === "string" && out && out.id === "v75admOut" && D.t0) {
      const m = /^(✓ 一覧を取得しました（.*・依頼 \d+件・)(\d+)秒）$/.exec(msg);
      if (m) { if (!D.tResp) D.tResp = Date.now(); msg = m[1] + v103admDeskFinal() + "秒）"; }
    }
  } catch (e) { v103admErr("done", e); }
  return o.call(this, out, msg);
});

/* ══════════ 671：管理者の確認コードを送り直したときの「（5分間有効）」を、同期サーバーの答えの有効期間（ttl 秒）に ══════════
   同期サーバー v2.31 の管理者の確認コードは V95D_ADM_OTP_SEC＝600秒（10分）。答えに ttl:600 と「（10分間有効）」がある。 */
function v103admOtpMin() {
  try {
    const o = window.V95AI && V95AI.otp;
    if (o && o.kind === "master" && +o.ttl >= 60) return Math.round(+o.ttl / 60);
    const v = +localStorage.getItem("bc20_v95_admttl");
    if (v >= 60 && v <= 3600) return Math.round(v / 60);
  } catch (e) { /* 無視 */ }
  return 10;
}
v103admWrap("v70admInfo", (o) => function (m) {
  try {
    if (v103admOn("otp") && typeof m === "string" && /（5分間有効）/.test(m)) {
      const n = v103admOtpMin();
      const t = v103admM(`新しい確認コードをメールで送りました（${n}分間有効）。前のコードは使えません。`, `We emailed you a new code (valid for ${n} minutes). The previous code no longer works.`, `已通过邮件发送新的验证码（${n}分钟内有效）。之前的验证码已失效。`, `Le enviamos un código nuevo por correo (válido ${n} minutos). El código anterior ya no sirve.`);
      if (typeof v42Err === "function") v42Err(t);   // eslint-disable-line no-undef
      const e = document.getElementById("lg-err"); if (e) { e.classList.add("lgwait"); e.setAttribute("data-noi18n", ""); }
      V103ADM.otpMsg = t;
      return;
    }
  } catch (e) { v103admErr("otpInfo", e); }
  return o.apply(this, arguments);
});

/* ══════════ 666：版と build（ログインの前でも） ══════════ */
window.V103admVer = function () {
  try { if (typeof v90docVer === "function") { const V = v90docVer(); if (V && (V.v || V.b)) return V; } } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
  let v = "", b = "";
  try { v = (typeof BC20_VER !== "undefined" && BC20_VER) || ""; } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
  try { b = (typeof BC20_BUILD !== "undefined" && BC20_BUILD) || ""; } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
  return { v: String(v), b: String(b) };
};

/* ══════════ 668：利用の推移（日ごとの数）＝端末の記録の全部の操作＋同期サーバーの日別（サーバー経由の AI） ══════════ */
function v103admDay(t) { const d = new Date(+t); return d.getFullYear() + "-" + v103admZ(d.getMonth() + 1) + "-" + v103admZ(d.getDate()); }
const V103ADM_K4 = { login: 1, ai: 1, web: 1, upload: 1 };
window.V103admDays = function (codes) {
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(t0.getTime() - i * 864e5); days.push({ k: v103admDay(d), lbl: (d.getMonth() + 1) + "/" + d.getDate(), other: 0, otherT: {}, srv: null }); }
  const idx = {}; days.forEach((d, i) => { idx[d.k] = i; });
  const want = codes ? new Set(codes) : null;
  v103admAccts().forEach((a) => {
    if (!a || (want && !want.has(a.code))) return;
    (a.usage && a.usage.events || []).forEach((e) => { const i = idx[v103admDay(+e[0] || 0)]; if (i == null) return; const t = String(e[1] || ""); if (V103ADM_K4[t] || t === "screen") return; days[i].other++; days[i].otherT[t] = (days[i].otherT[t] || 0) + 1; });
  });
  try {
    const R = (typeof V63A !== "undefined" && V63A && V63A.adm) || null;   // eslint-disable-line no-undef
    if (R && !codes) {
      (R.hist || []).forEach((h) => { if (h && idx[h.d] != null) days[idx[h.d]].srv = +h.all || 0; });
      const T = R.today || {};
      if (T && /^\d{4}-\d{2}-\d{2}$/.test(String(T.d || "")) && idx[T.d] != null) days[idx[T.d]].srv = +T.all || 0;
    }
  } catch (e) { v103admErr("days", e); }
  return days;
};

/* ══════════ 第16回 7章：操作の記録（台帳の変更履歴・利用状況の CSV） ══════════
   症状：①CSV のボタンを押しても、書き出したかどうかが画面に出ない ②画面の変更履歴の日時に年が無い（期限の「8/21→11/21」も年なし）
         ③変更の前後の値が無い行がある ④1回の操作で複数のアカウントを変えた行が、画面では1行にまとまっている。
   原因：v33Csv（書き出し）・v33AdmCsvLog（台帳の変更履歴の CSV）・v90admLogHtml（画面の表）・v214Hm／v214Md（年なしの日時）・v214LogText（前後を出さない）。
   直し：同期サーバーの記録（reglog の ch：st0・exp0 がある）から、分かる前後は出し、分からない項目は「前の値は記録なし」と書く。
         画面の表は1つのアカウントで1行。CSV は1つのアカウントの1つの項目で1行（同じ操作の印つき）。日時と期限は年つき。書き出したら件数とファイル名を出す。 */
function v103admYmd(t) { if (!(+t > 0)) return ""; const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate(); }
const V103ADM_NOREC = () => v103admM("前の値は記録なし", "previous value not recorded", "未记录之前的值", "valor anterior no registrado");
const V103ADM_NOREC2 = () => v103admM("後の値も記録なし", "new value not recorded either", "之后的值也未记录", "valor nuevo tampoco registrado");
function v103admStLbl(s) { return s === "active" ? v103admM("有効", "active", "有效", "activa") : s === "disabled" ? v103admM("無効", "disabled", "停用", "desactivada") : String(s || "—"); }
function v103admRoleLbl(r) { return r === "fwd" ? v103admM("物流会社", "logistics company", "物流公司", "empresa logística") : r === "stg" ? v103admM("STANDAGE 社員", "STANDAGE staff", "STANDAGE 员工", "personal de STANDAGE") : v103admM("荷主", "shipper", "货主", "cargador"); }
function v103admExpLbl(t) { return +t > 0 ? v103admYmd(t) : v103admM("期限なし", "no expiry", "无期限", "sin vencimiento"); }
function v103admAiLbl(all) { return all ? v103admM("全社版", "company-wide", "全公司版", "toda la empresa") : v103admM("個社版", "per-company", "单独版", "por empresa"); }
/* 1つの変更（ch の1つ）を項目ごとに {k: 項目, b: 前, a: 後, known: 前が分かるか} に */
window.V103admLogItems = function (c) {
  const out = []; if (!c) return out;
  const NR = V103ADM_NOREC(), NR2 = V103ADM_NOREC2();
  const has = (k) => Object.prototype.hasOwnProperty.call(c, k) && c[k] != null;
  if (c.add) out.push({ k: v103admM("発行", "issued", "发放", "emitida"), b: v103admM("—（まだ無い）", "— (did not exist)", "—（尚不存在）", "— (no existía)"), a: v103admStLbl(c.st || "active") + v103admM("・期限 ", ", expires ", "・期限 ", ", vence ") + v103admExpLbl(c.exp), known: 1 });
  if (c.del) out.push({ k: v103admM("削除", "deleted", "删除", "eliminada"), b: NR, a: v103admM("—（台帳から外した）", "— (removed from the ledger)", "—（已从台账移除）", "— (quitada del registro)"), known: 0 });
  if (has("st") && !c.add) out.push({ k: v103admM("状態", "status", "状态", "estado"), b: has("st0") ? v103admStLbl(c.st0) : NR, a: v103admStLbl(c.st), known: has("st0") ? 1 : 0 });
  if (has("exp") && !c.add) out.push({ k: v103admM("期限", "expiry", "期限", "vencimiento"), b: has("exp0") ? v103admExpLbl(c.exp0) : NR, a: v103admExpLbl(c.exp), known: has("exp0") ? 1 : 0 });
  if (has("role")) out.push({ k: v103admM("種類", "type", "类型", "tipo"), b: has("role0") ? v103admRoleLbl(c.role0) : NR, a: v103admRoleLbl(c.role), known: has("role0") ? 1 : 0 });
  if (c.co) out.push({ k: v103admM("会社名・担当者", "company / contact", "公司名・负责人", "empresa / contacto"), b: NR, a: NR2, known: 0 });
  if (c.ai) out.push({ k: v103admM("AI商社マン", "AI Trading Partner", "AI 商社员", "Socio comercial IA"), b: v103admAiLbl(c.ai !== "all"), a: v103admAiLbl(c.ai === "all"), known: 1 });
  if (has("web")) out.push({ k: v103admM("Web検索", "web search", "网页搜索", "búsqueda web"), b: c.web ? "OFF" : "ON", a: c.web ? "ON" : "OFF", known: 1 });
  if (c.appr) out.push({ k: v103admM("承認者", "approver", "审批人", "aprobador"), b: NR, a: NR2, known: 0 });
  if (has("fx")) out.push({ k: v103admM("追加機能", "add-ons", "附加功能", "funciones extra"), b: NR, a: Array.isArray(c.fx) ? (c.fx.length ? c.fx.map((f) => (f && typeof f === "object") ? String(f.k || f.id || f.nm || JSON.stringify(f)) : String(f)).join("・") : v103admM("なし", "none", "无", "ninguna")) : String(c.fx), known: 0 });
  if (!out.length) out.push({ k: v103admM("変更", "change", "变更", "cambio"), b: NR, a: NR2, known: 0 });
  return out;
};
/* 台帳の変更履歴（新しい順）：1つのアカウントで1行（op＝操作の番号〔古い順に1から〕・of＝同じ操作のアカウント数） */
window.V103admLogRows = function () {
  const L = ((typeof V214 !== "undefined" && V214 && V214.log) || []);   // eslint-disable-line no-undef
  const out = [];
  L.forEach((e, i) => { const ch = (e && e.ch) || []; ch.forEach((c, j) => out.push({ t: +e.t || 0, by: String(e.by || ""), code: String((c && c.code) || ""), items: window.V103admLogItems(c), op: i + 1, of: ch.length, j: j + 1 })); });
  return out.reverse();
};
function v103admOpTxt(r) {
  return r.of > 1 ? v103admM(`操作 #${r.op}（${r.of}件のうち ${r.j}件目）`, `operation #${r.op} (${r.j} of ${r.of})`, `操作 #${r.op}（共 ${r.of} 个中的第 ${r.j} 个）`, `operación #${r.op} (${r.j} de ${r.of})`) : v103admM(`操作 #${r.op}`, `operation #${r.op}`, `操作 #${r.op}`, `operación #${r.op}`);
}
/* CSV：1つのアカウントの1つの項目で1行（同じ操作の印つき・日時は年つき） */
window.V103admLogCsvRows = function () {
  const R = window.V103admLogRows();
  const rows = [[v103admM("日時", "Date & time", "日期时间", "Fecha y hora"), v103admM("端末・版", "Device / version", "设备・版本", "Dispositivo / versión"), v103admM("アカウント", "Account", "账户", "Cuenta"), v103admM("変更", "Change", "变更", "Cambio"), v103admM("変更前", "Before", "变更前", "Antes"), v103admM("変更後", "After", "变更后", "Después"), v103admM("同じ操作", "Same operation", "同一操作", "Misma operación")]];
  R.forEach((r) => r.items.forEach((it) => rows.push([v103admYmdHm(r.t), r.by, r.code, it.k, it.b, it.a, v103admOpTxt(r)])));
  return rows;
};
V103ADM.csv = null;   /* 最後に書き出した CSV：{name, n, t, kind, none} */
function v103admCsvKind(name) { return /^admin_ledger_log_/.test(String(name || "")) ? "log" : /^admin_usage_/.test(String(name || "")) ? "use" : "other"; }
window.V103admCsvNote = function (x) {
  if (!x) return "";
  const lbl = x.kind === "log" ? v103admM("台帳の変更履歴", "ledger change history", "台账变更记录", "historial del registro") : x.kind === "use" ? v103admM("利用状況", "usage", "使用情况", "uso") : "CSV";
  if (x.none) return v103admM(`${lbl}：書き出す行がまだありません（サーバーの台帳を取り込むと出ます）。ファイルは作っていません。`, `${lbl}: nothing to export yet (it appears after importing the server ledger). No file was created.`, `${lbl}：还没有可导出的行（导入服务器台账后会出现）。未生成文件。`, `${lbl}: aún no hay filas (aparecen al importar el registro). No se creó archivo.`);
  return v103admM(`✓ ${v103admMdHm(x.t)} に「${x.name}」を書き出しました（${lbl}・${v103admF(x.n)}行）。ブラウザのダウンロード（保存先のフォルダ）に入ります。`, `✓ Exported “${x.name}” at ${v103admMdHm(x.t)} (${lbl}, ${v103admF(x.n)} rows). It is in your browser's downloads folder.`, `✓ 已于 ${v103admMdHm(x.t)} 导出“${x.name}”（${lbl}・${v103admF(x.n)} 行）。在浏览器的下载文件夹中。`, `✓ Exportado «${x.name}» a las ${v103admMdHm(x.t)} (${lbl}, ${v103admF(x.n)} filas). Está en la carpeta de descargas.`);
};
function v103admCsvDone(x) {
  V103ADM.csv = x;
  try { if (typeof toast === "function") toast(window.V103admCsvNote(x)); } catch (e) { /* 無視 */ }   // eslint-disable-line no-undef
  try { if (typeof window.v103admCsvPaint === "function") window.v103admCsvPaint(); } catch (e) { v103admErr("csvPaint", e); }
}
v103admWrap("v33Csv", (o) => function (rows, name) {
  const r = o.apply(this, arguments);
  try { if (v103admOn("log")) v103admCsvDone({ name: String(name || ""), n: Array.isArray(rows) ? Math.max(0, rows.length - 1) : 0, t: Date.now(), kind: v103admCsvKind(name) }); } catch (e) { v103admErr("csv", e); }
  return r;
});
v103admWrap("v33AdmCsvLog", (o) => function () {
  if (!v103admOn("log")) return o.apply(this, arguments);
  try {
    const rows = window.V103admLogCsvRows();
    if (rows.length < 2) { const r = o.apply(this, arguments); v103admCsvDone({ name: "", n: 0, t: Date.now(), kind: "log", none: 1 }); return r; }
    const d = new Date(), ymd = d.getFullYear() + "-" + v103admZ(d.getMonth() + 1) + "-" + v103admZ(d.getDate());
    return window.v33Csv(rows, "admin_ledger_log_" + ymd + ".csv");
  } catch (e) { v103admErr("csvLog", e); return o.apply(this, arguments); }
});
/* 画面の変更履歴の表（v90）：1つのアカウントで1行・日時と期限に年・変更の前 → 後 */
v103admWrap("v90admLogHtml", (o) => function () {
  if (!v103admOn("log")) return o.apply(this, arguments);
  try {
    const R = window.V103admLogRows();
    const nOp = ((typeof V214 !== "undefined" && V214 && V214.log) || []).length;   // eslint-disable-line no-undef
    if (!R.length) return o.apply(this, arguments);
    const E = v103admE;
    const ops = new Set(), keep = [];
    for (const r of R) { if (!ops.has(r.op)) { if (ops.size >= 100) break; ops.add(r.op); } keep.push(r); }
    const cap = v103admM(`操作 ${v103admF(nOp)}件を、アカウントごとに分けて ${v103admF(R.length)}行で出しています（新しい順）。`, `${v103admF(nOp)} operations shown as ${v103admF(R.length)} rows, one per account (newest first).`, `${v103admF(nOp)} 次操作按账户分为 ${v103admF(R.length)} 行显示（按时间倒序）。`, `${v103admF(nOp)} operaciones en ${v103admF(R.length)} filas, una por cuenta (más recientes primero).`);
    const th = [v103admM("日時", "Date & time", "日期时间", "Fecha y hora"), v103admM("端末・版", "Device / version", "设备・版本", "Dispositivo / versión"), v103admM("アカウント", "Account", "账户", "Cuenta"), v103admM("変更", "Change", "变更", "Cambio"), v103admM("変更前 → 変更後", "Before → after", "变更前 → 变更后", "Antes → después")];
    const body = keep.map((r) => `<tr data-v103log="${r.op}"><td class="n">${E(v103admYmdHm(r.t))}${r.of > 1 ? `<br><small class="v103adm-op">${E(v103admM(`同じ操作 ${r.of}件の ${r.j}`, `${r.j} of ${r.of} in one operation`, `同一操作 ${r.of} 个中的第 ${r.j} 个`, `${r.j} de ${r.of} en una operación`))}</small>` : ""}</td><td>${E(r.by || "—")}</td><td><span class="acode">${E(r.code || "—")}</span></td>`
      + `<td>${r.items.map((it) => E(it.k)).join("<br>")}</td><td>${r.items.map((it) => `<span class="${it.known ? "v103adm-rec" : "v103adm-norec"}">${E(it.b)}</span> → ${E(it.a)}`).join("<br>")}</td></tr>`).join("");
    return `<p class="v90mute v103adm-logcap" data-noi18n>${E(cap)}</p><div class="tw v90logtw"><table class="v90logt v103adm-logt" data-noi18n><thead><tr>${th.map((x) => `<th>${E(x)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`
      + (nOp > 100 ? `<p class="v90mute" data-noi18n>${E(v103admM(`新しい100件の操作を出しています（全${nOp}件は CSV で）。`, `Showing the newest 100 operations (all ${nOp} in the CSV).`, `显示最新的 100 次操作（全部 ${nOp} 次请看 CSV）。`, `Se muestran las 100 operaciones más recientes (las ${nOp} en el CSV).`))}</p>` : "")
      + `<p class="v90mute v103adm-norecnote" data-noi18n>${E(v103admM("「前の値は記録なし」＝同期サーバーが変更前の値を残していない項目です（会社名・担当者・承認者など）。", "“Previous value not recorded” = the sync server did not keep the old value (company name, contact, approver, etc.).", "“未记录之前的值”＝同步服务器未保留变更前的值（公司名・负责人・审批人等）。", "«Valor anterior no registrado» = el servidor no guardó el valor anterior (empresa, contacto, aprobador, etc.)."))}</p>`;
  } catch (e) { v103admErr("logHtml", e); return o.apply(this, arguments); }
});
/* 同期の欄の「台帳の変更履歴（サーバーに記録・新しい順）」も、日時と期限に年を（v214AdmLine〔v73 の包みも含む〕の中だけ） */
V103ADM.yr = 0;
v103admWrap("v214Hm", (o) => function (t) { if (V103ADM.yr > 0 && v103admOn("log") && +t > 0) return v103admYmdHm(t); return o.apply(this, arguments); });
v103admWrap("v214Md", (o) => function (t) { if (V103ADM.yr > 0 && v103admOn("log") && +t > 0) return v103admYmd(t); return o.apply(this, arguments); });
v103admWrap("v214AdmLine", (o) => function () { V103ADM.yr++; try { return o.apply(this, arguments); } finally { V103ADM.yr--; } });

/* ══════════ 第16回 7章：STANDAGE の担当への割り当て（fs_list の画面） ══════════
   症状：知らせる先が「宛先：（メールアドレス）（既定…）」の1行だけで、担当者の名前・選び方が分からない。全部の行が「送っていません」でも理由の内訳が無い。
   原因：v61AdmBody（同期サーバー v2.24 の fs_list の答えを描く）。同期サーバーは宛先（NOTIFY_FS_TO・5件まで）だけを持ち、担当者の名前・担当者ごとの宛先を持たない。
   直し（同期サーバーは変えない）：①「知らせる先（担当）」を枠で見せる（宛先・既定か設定か・名前は持っていないこと）②担当者の決め方を1行＋くわしく ③行の内訳（送信済み・まとめ待ち・送っていない理由ごと）。
         アカウントの欄は 21.81 のセキュリティの決め（アクセスコードは出さず番号の先頭10桁）のまま。担当者を画面で選んで保存するのは「同期サーバーに要ること」。 */
window.V103admFsSum = function (x) {
  const rows = (x && Array.isArray(x.rows)) ? x.rows : [];
  const s = { n: rows.length, sent: 0, wait: 0, skip: 0, hold: 0, fail: 0, why: {} };
  rows.forEach((r) => { const st = String((r && r.st) || ""); if (st === "sent") s.sent++; else if (st === "wait") s.wait++; else if (st === "hold") s.hold++; else if (st === "fail") s.fail++; else { s.skip++; const w = String((r && r.why) || "?"); s.why[w] = (s.why[w] || 0) + 1; } });
  return s;
};
const V103ADM_FSWHY = { public: ["体験用の共通アカウント", "shared trial account", "共用体验账户", "cuenta de prueba compartida"], demo: ["デモ用のアカウント", "demo account", "演示账户", "cuenta de demostración"], internal: ["社内のデモ用のアカウント", "internal demo account", "内部演示账户", "cuenta interna de demostración"], fwd: ["物流会社のアカウント", "logistics company account", "物流公司账户", "cuenta de empresa logística"], off: ["通知を止めている", "notifications off", "已停止通知", "avisos desactivados"], many: ["1日の国の数の上限", "daily country limit", "每日国家数上限", "límite diario de países"], unknown: ["台帳に無いアカウント", "not in the ledger", "台账中没有的账户", "no está en el registro"] };
function v103admFsBox(x) {
  const E = v103admE, M = v103admM;
  const to = String((x && x.to) || "").split(/[,、\s]+/).filter(Boolean);
  const S = window.V103admFsSum(x);
  const whys = Object.keys(S.why).map((k) => (V103ADM_FSWHY[k] ? M(...V103ADM_FSWHY[k]) : k) + " " + v103admF(S.why[k]));
  if (S.hold) whys.push(M("送信の上限", "daily send limit", "发送上限", "límite de envío") + " " + S.hold);
  if (S.fail) whys.push(M("送信の失敗", "send failed", "发送失败", "envío fallido") + " " + S.fail);
  const ns = S.skip + S.hold + S.fail;
  const sum = S.n ? M(`一覧 ${v103admF(S.n)}行：送信済み ${S.sent}・まとめ待ち ${S.wait}・送っていません ${ns}${whys.length ? `（${whys.join("・")}）` : ""}`,
    `${v103admF(S.n)} rows: sent ${S.sent}, waiting ${S.wait}, not sent ${ns}${whys.length ? ` (${whys.join(", ")})` : ""}`,
    `共 ${v103admF(S.n)} 行：已发送 ${S.sent}・等待合并 ${S.wait}・未发送 ${ns}${whys.length ? `（${whys.join("・")}）` : ""}`,
    `${v103admF(S.n)} filas: enviadas ${S.sent}, en espera ${S.wait}, no enviadas ${ns}${whys.length ? ` (${whys.join(", ")})` : ""}`) : "";
  return `<div class="v103adm-fsbox" data-noi18n><dl><dt>${E(M("知らせる先（担当）", "Notified (staff)", "通知对象（负责人）", "Se avisa a (personal)"))}</dt><dd>${to.length ? to.map((m) => `<span class="v103adm-fsto">📧 ${E(m)}</span>`).join(" ") : E(M("（同期サーバーが宛先を返していません）", "(the sync server returned no address)", "（同步服务器未返回地址）", "(el servidor no devolvió dirección)"))}`
    + `<small>${E(x && x.toSet ? M("同期サーバーで設定した宛先", "address set on the sync server", "同步服务器中设置的地址", "dirección configurada en el servidor") : M("既定の宛先（まだ設定していません）", "default address (not set yet)", "默认地址（尚未设置）", "dirección predeterminada (aún no configurada)"))}・${E(M("担当者の名前は持っていません（宛先のメールだけ）", "no staff names are stored (email address only)", "不保存负责人姓名（仅邮箱）", "no se guardan nombres (solo el correo)"))}</small></dd>`
    + `<dt>${E(M("担当者を選ぶ・変える", "Choose / change staff", "选择・更改负责人", "Elegir / cambiar personal"))}</dt><dd>${E(M("いまは画面ではできません。宛先は同期サーバーの設定（NOTIFY_FS_TO・5件まで）で決まります。", "Not on this screen yet. The address is set on the sync server (NOTIFY_FS_TO, up to 5).", "目前无法在画面上操作。地址由同步服务器的设置（NOTIFY_FS_TO・最多 5 个）决定。", "Aún no desde esta pantalla. La dirección se define en el servidor (NOTIFY_FS_TO, hasta 5)."))}`
    + `<details class="v103adm-fshow" data-zskeep="1"><summary>${E(M("くわしく", "Details", "详细", "Detalles"))}</summary><p>${E(M("宛先を変えたいときは、システムの担当に NOTIFY_FS_TO の変更を頼んでください（カンマ区切りで5件まで・全部の割り当てが同じ宛先に届きます）。お客様の依頼ごとに担当の社員を決めるときは「商社デスクの依頼」の「担当」で、社員のアカウント（種類「STANDAGE 社員」）に割り当てます。", "To change the address, ask the system administrator to change NOTIFY_FS_TO (up to 5, comma-separated; every assignment goes to the same addresses). To assign a staff member per customer request, use “Owner” in “Trading desk requests” with a STANDAGE staff account.", "要更改地址，请联系系统负责人修改 NOTIFY_FS_TO（逗号分隔，最多 5 个；所有分配都发送到相同地址）。如需按客户请求指定负责员工，请在“商社服务台的请求”的“负责人”中分配给员工账户。", "Para cambiar la dirección, pida al administrador del sistema que cambie NOTIFY_FS_TO (hasta 5). Para asignar personal por solicitud, use «Responsable» en «Solicitudes al escritorio comercial»."))}</p></details></dd>`
    + (sum ? `<dt>${E(M("内訳", "Breakdown", "明细", "Desglose"))}</dt><dd class="v103adm-fssum">${E(sum)}</dd>` : "") + `</dl></div>`;
}
v103admWrap("v61AdmBody", (o) => function () {
  let x = null;
  try { x = (typeof V61N !== "undefined" && V61N && V61N.adm) ? V61N.adm.list : null; } catch (e) { x = null; }   // eslint-disable-line no-undef
  const h = o.apply(this, arguments);
  try {
    if (!v103admOn("fs") || typeof h !== "string" || !x) return h;   /* 古い同期サーバー・読み込み中・失敗のときは元のまま */
    let A = null; try { A = V61N.adm; } catch (e) { A = null; }   // eslint-disable-line no-undef
    if (A && (A.old || (A.err && !A.list))) return h;
    const box = v103admFsBox(x);
    const q = (x.quota != null || !x.on) ? `<p class="nn v103adm-fsq" data-noi18n>${x.quota != null ? v103admE(v103admM(`今日の残りの送信枠：${x.quota}通（確認コードのために ${x.reserve}通は残します）`, `Emails left today: ${x.quota} (${x.reserve} kept for sign-in codes)`, `今天剩余发送数：${x.quota} 封（为验证码保留 ${x.reserve} 封）`, `Correos restantes hoy: ${x.quota} (${x.reserve} reservados para códigos)`)) : ""}${x.on ? "" : `　<span style="color:var(--warn)">${v103admE(v103admM("通知を止めています（FS_NOTIFY=off）", "Notifications are off (FS_NOTIFY=off)", "已停止通知（FS_NOTIFY=off）", "Avisos desactivados (FS_NOTIFY=off)"))}</span>`}</p>` : "";
    const m = /^<p class="nn" style="margin:2px 0 6px">[\s\S]*?<\/p>/.exec(h);
    return m ? box + q + h.slice(m[0].length) : box + h;
  } catch (e) { v103admErr("fsBody", e); return h; }
});

/* ══════════ 644 の続き：管理者の AI アシスタントに渡す集計（admContext）と、その場の答え（admBrain）の「7日以内に利用」も同じ数え方に ══════════
   原因：index.html の admContext・admBrain も台帳の行（重なりを含む）で数えていた（画面の数字（概要）と同じ形）。 */
v103admWrap("admContext", (o) => function () {
  const r = o.apply(this, arguments);
  try {
    if (!v103admOn("act7") || typeof r !== "string") return r;
    const A = window.V103admActive7();
    return r.replace(/7日以内に利用 \d+件/, "7日以内に利用 " + A.n + "件（重なりを除いたアカウント：" + (A.list.map((x) => x.code).join("・") || "なし") + "）");
  } catch (e) { v103admErr("admContext", e); return r; }
});
v103admWrap("admBrain", (o) => function () {
  const r = o.apply(this, arguments);
  try {
    if (!v103admOn("act7") || !r || typeof r.a !== "string") return r;
    if (!/7日以内に利用があったのは <b>\d+件<\/b>/.test(r.a)) return r;
    const A = window.V103admActive7();
    r.a = r.a.replace(/7日以内に利用があったのは <b>\d+件<\/b>/, "7日以内に利用があったのは <b>" + A.n + "件</b>（重なりを除いたアカウント）");
  } catch (e) { v103admErr("admBrain", e); }
  return r;
});
