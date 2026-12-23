/* 22.26 dat（12/21・2つのレポート〔Muse の 2版比較 UAT・CODEX の比較 UAT〕の直し：見本のデータ・日付・数）
   両版（トライアル版・刷新版）に入る共通の層。最上位 window.V126DAT・印 __v126dat・最後のエラー V126DAT.err・数 V126DAT.n。
   切り替え：読み込む前に window.V126DAT = false で入れない。V126DAT.sw = false で 22.25 のまま。V126DAT.opt.<名> = false で1つずつ外せる。
   受け持ち
     F10【中】受注を記録する窓（見積書〔PI〕の内容で受注を記録します）と「受注内容を編集（ステップ1）」の窓の 納期（希望着荷）が空（No.820）。
         空の日付の欄は「年/月/日」の印だけになり、UAT では「0/0/0」と読まれた。食品・化粧品・工業部品だけ（日用品・中古品・アパレル・家具・酒類は出ない）。
         原因：食品・化粧品・工業部品の見本（PRODUCTS）の出荷の案件は、希望着荷を「2027年1月6日」の形の文字で持つ（V107BUY が今日に合わせて動かした後の日付）。
               22.07 ord の piOf は「2027-01-06」の形の時だけ日付の欄に入れ（isoOk）、ほかは空にする。土台の受注内容の編集（openStepEdit）も同じ文字を
               日付の欄（type=date）にそのまま入れるので空になる。ほかの業種の見本（SAMPLES2）は「2027-01-28」の形で持つので出ない。
         直し（opt.want）：見本のデータは書き換えない。日付の欄に入れる時だけ「2027年1月6日」「2027/1/6」を「2027-01-06」に読み替える
               （V107ORD.piOf を包む・受注内容の編集の窓を開いた後に空の欄だけ埋める）。読めない文字・空の時は今のまま（日付を作らない）。
               日付は見本の日付（V107BUY が端末の今日から動かした日）。固定の日付は入れない。受注一覧の入金期日（v56docPayDue）も同じ読み替え。
         もう1つの原因と直し（opt.base）：出荷・受注の画面を開くと、22.20 rule が元の案件を「今日に合わせる前の物」（希望着荷 2026年8月20日）に戻す
               → 読み替えだけでは 8/20（受注日より前）になる。下の F10-2 で、その物の元のままの欄だけを 22.07 と同じ日数動かす（切り替えは読み込む前に）。
     F11【中】案件の詳細のタスクに「完了・12/25」（食品 MD-2608-01 の相手 Golden Leaf）。今日（12/21）より先の完了に見える（No.825）。
         原因：タスクの日付は 2025-12-25（去年）。案件の詳細（rd_case・rd_v92all）と「つないだタスク」（22.03 v1）は日付を「月/日」だけで出す（年を落とす）。
               22.25 C11 の直し（今日より先の「済」を今日に）は、本当に今日より先の日付だけを直したので、去年の日付は残っていた。
         直し（opt.year・画面は rd_v126dat.js）：同じ画面のメッセージの日付（今年なら月/日・ほかの年は年から）と同じ物差しで、今年でないタスクの日付に年を付ける
               （「完了・2025/12/25」）。タスクのデータは変えない。今年の日付は今のまま（文字を増やさない）。
     F12【軽】AI の回数が環境で違う・成長度がログインごとに戻る（② で報告）。「今月・これまで」は端末（ブラウザ）と名前ごとの数（22.17）、
         成長度は体験用のアカウントではログインのたびに初めに戻る（22.20 R803）＝設計どおり。数は変えず、言い方だけ（opt.q・画面は rd_v126dat.js）。
   守ること：画面の文字は増やさない（言い直し）・CSP（eval なし）・常時の見張りなし（土台の動き〔描画の後〕に乗る）・前の層の opt は外さない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V126DAT === false) return;
  const V = (W.V126DAT = Object.assign({ ver: "22.26 dat" }, W.V126DAT && typeof W.V126DAT === "object" ? W.V126DAT : {}));
  if (V.__v126dat) return;
  V.__v126dat = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ want: true, base: true, year: true, q: true }, V.opt || {});
  V.n = {}; V.err = null; V.errs = [];
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (k, e) => { const m = k + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  V.on = on; V.cnt = cnt; V.e = err;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;

  /* ══════ 日付の道具 ══════ */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const isoOk = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
  // 「2027年1月6日」「2027/1/6」「2027-1-6」「2027.1.6」→「2027-01-06」。読めない・ありえない日は ""（日付を作らない）
  function isoOf(s) {
    s = String(s == null ? "" : s).trim();
    if (!s) return "";
    if (isoOk(s)) return s;
    const m = /^(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日$/.exec(s) || /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(s);
    if (!m) return "";
    const y = +m[1], mo = +m[2], d = +m[3];
    if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31)) return "";
    const dt = new Date(y, mo - 1, d);
    if (dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
    return iso(dt);
  }
  V.isoOf = isoOf;

  /* ══════ F10-2 見本の元の案件（食品・化粧品・工業部品）の日付を、今日に合わせた世界にそろえる ══════
     原因：22.07 buy（V107BUY.dtProducts）は、見本の世界の日付を今日に合わせる時、PRODUCTS[k].ship を「動かした写し」に入れ替える。
           22.20 rule の fix2 base（V120RULE）は、読み込んだ時の元の案件（動かす前の物）を控えて、出荷・受注の画面を開くたびに元に戻す。
           → 出荷・受注の画面では、元の案件だけ 8月の日付（希望着荷 2026年8月20日・出港 8月13日・入金期日 9月16日）に戻り、
             ホーム・案件の一覧（動かした写し）と日付が食い違う。受注の窓の 納期 も、読み替えるだけでは 8/20（今日より前）になる。
     直し（opt.base）：控えの物（同じ物のまま＝22.20 の決めは変えない）の、元のままの欄だけに、22.07 と同じ日数だけ動かした値を入れる。
           利用者が直した欄（元と違う欄）は触らない。日数は 22.07 の dtP（端末の今日から計算）。元の写し（V107BUY.orig）は変えない。 */
  const BASEV = new WeakMap(); // 控えの物 → { dt, set: { 欄: 入れた値の JSON } }
  const js = (x) => { try { return JSON.stringify(x); } catch (e) { return "?"; } };
  function syncBase() {
    if (!on("base")) return 0;
    const B = W.V107BUY, R = W.V120RULE;
    if (!B || !B.orig || !B.dtP || typeof B.shiftDeep !== "function" || !R || typeof R.baseOf !== "function") return 0;
    let n = 0;
    try {
      const P = typeof PRODUCTS !== "undefined" ? PRODUCTS : null; // eslint-disable-line no-undef
      Object.keys(B.orig).forEach((k) => {
        const G = B.orig[k], dt = B.dtP[k];
        if (!G || !G.o || !G.o.ship || typeof G.o.ship !== "object" || !dt) return;
        const O = R.baseOf(k);
        if (!O || typeof O !== "object") return;
        const st = BASEV.get(O);
        if (st && st.dt === dt) return;
        const W0 = +String(dt).split("|")[0] || 0;
        const N = P && P[k] && P[k].ship;
        // 22.07 が作った「動かした写し」があればその値、無ければ元の写しを同じ日数だけ動かす
        const S = N && N !== O ? N : B.shiftDeep(JSON.parse(js(G.o.ship)), W0, 2026);
        const set = {};
        Object.keys(G.o.ship).forEach((f) => {
          if (/^(no|poNo|buyer|country|qty|unitPrice|total|term|pay|cargo|pol|pod|mode|currency)$/.test(f)) return; // 日付でない欄は見ない
          if (!(f in S)) return;
          const cur = js(O[f]);
          const untouched = cur === js(G.o.ship[f]) || (st && st.set[f] === cur);
          if (!untouched) return;
          const nv = js(S[f]);
          if (nv !== cur) { O[f] = JSON.parse(nv); n++; }
          set[f] = nv;
        });
        BASEV.set(O, { dt, set });
      });
    } catch (e) { err("base", e); }
    if (n) cnt("base");
    return n;
  }
  V.syncBase = syncBase;

  /* ══════ F10 受注の窓・受注内容の編集の窓の 納期（希望着荷） ══════ */
  const did = {};
  function wrapPi() {
    if (did.pi) return true;
    const O = W.V107ORD;
    if (!O || typeof O.piOf !== "function") return false;
    if (!O.piOf.__v126dat) {
      const o = O.piOf;
      const f = function (S) {
        const P = o.apply(this, arguments);
        try {
          if (on("want") && P && typeof P === "object" && !P.want && S && S.want) {
            const x = isoOf(S.want);
            if (x) { P.want = x; cnt("piWant"); }
          }
        } catch (e) { err("piOf", e); }
        return P;
      };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126dat = 1; f.__v126orig = o;
      O.piOf = f;
    }
    did.pi = 1;
    return true;
  }
  // 受注内容の編集（ステップ1）の窓：開いた後に、空の日付の欄だけ見本の日付で埋める（保存は土台のまま＝押した時だけ）
  function fillSeW() {
    try {
      if (!on("want")) return;
      const i = document.getElementById("seW");
      if (!i || i.value) return;
      const S = (typeof D !== "undefined" && D && D.ship) || null; // eslint-disable-line no-undef
      const x = S ? isoOf(S.want) : "";
      if (x) { i.value = x; cnt("seW"); }
    } catch (e) { err("seW", e); }
  }
  V.fillSeW = fillSeW;
  function wrapStep() {
    if (did.step) return true;
    const o = fn("openStepEdit");
    if (!o) return false;
    if (!o.__v126dat) {
      const f = function () { const r = o.apply(this, arguments); fillSeW(); return r; };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126dat = 1; f.__v126orig = o;
      W.openStepEdit = f;
    }
    did.step = 1;
    return true;
  }

  /* ══════ F11 タスクの日付の年（画面は rd_v126dat.js） ══════ */
  // いまの商品のタスク（子の作業も）を、名前と「月-日」から探して元の日付（年つき）を返す
  function taskDate(name, mmdd) {
    try {
      const d = typeof D !== "undefined" ? D : null; // eslint-disable-line no-undef
      const L = [];
      ((d && d.tasks) || []).forEach((t) => { if (!t) return; L.push(t); (t.kids || []).forEach((c) => { if (c) L.push(c); }); });
      const nm = String(name || "").trim();
      const hit = L.filter((t) => String(t.n || "").trim() === nm && typeof t.e === "string" && t.e.slice(5, 10) === mmdd);
      if (!hit.length) return "";
      const ys = Array.from(new Set(hit.map((t) => t.e.slice(0, 4))));
      return ys.length === 1 ? hit[0].e.slice(0, 10) : ""; // 同じ名前・同じ月日で年が違うものが2つあれば決めない
    } catch (e) { err("taskDate", e); return ""; }
  }
  V.taskDate = taskDate;

  /* ══════ 包む（読み込みの順の都合で、まだ無い関数は少し待つ） ══════ */
  // 入金期日（受注一覧）：土台の v56docPayDue も「2027-01-06」の形の時だけ数える（食品・化粧品・工業部品は「—」）→ 読み替えて渡す（opt.want）
  function wrapDue() {
    if (did.due) return true;
    const o = fn("v56docPayDue");
    if (!o) return false;
    if (!o.__v126dat) {
      const f = function (pay, want) {
        try { if (on("want") && want && !isoOk(want)) { const x = isoOf(want); if (x) { cnt("due"); return o.call(this, pay, x); } } } catch (e) { err("due", e); }
        return o.apply(this, arguments);
      };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126dat = 1; f.__v126orig = o;
      W.v56docPayDue = f;
    }
    did.due = 1;
    return true;
  }
  // 出荷・受注の画面を開く時（22.20 rule が元の案件に戻した後）と、見本の切り替え・同期の後に、元の案件の日付をそろえる
  function wrapSync() {
    if (did.sync) return true;
    let ok = true;
    ["shipEnsure", "tenantFromSample", "switchTen", "syncReloadState"].forEach((nm) => {
      const o = fn(nm); if (!o) { ok = false; return; }
      if (o.__v126datB) return;
      const f = function () { try { syncBase(); } catch (e) { err(nm, e); } const r = o.apply(this, arguments); try { syncBase(); } catch (e) { err(nm, e); } return r; };
      Object.keys(o).forEach((k) => { try { if (!(k in f)) f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v126datB = 1; f.__v126orig = o;
      W[nm] = f;
    });
    if (ok) did.sync = 1;
    return ok;
  }
  function wrapAll() {
    let ok = true;
    [wrapPi, wrapStep, wrapDue, wrapSync].forEach((f) => { try { if (!f()) ok = false; } catch (e) { err("wrap " + f.name, e); ok = false; } });
    try { syncBase(); } catch (e) { err("sync0", e); }
    return ok;
  }
  V.wrapAll = wrapAll;
  // 土台と前の層は先に読まれているので、ふつうはここで包める。まだの時だけ 1秒おきに 20回まで（常時の見張りではない）
  if (!wrapAll()) { let k = 0; const t = setInterval(() => { if (wrapAll() || ++k > 20) clearInterval(t); }, 1000); }
})();
