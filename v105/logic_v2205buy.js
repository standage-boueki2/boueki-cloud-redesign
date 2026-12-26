/* 22.05 buy（2026-11-30 第18回 UAT〔刷新版 22.04・build 21a842ec784b〕の直し）：STEP05 AI バイヤー開拓（バイヤーリスト・公式サイトの確かめ）の中身。見せ方は rd_v105buy.js
   土台・22.04 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v105buy・何度通っても同じ結果）。最後のエラーは window.V105BUY.err。
   切り替え：window.V105BUY.opt.{sum, cap, auto, fix, ord, top, fast}（中身）・{keep, inert, thru, nav, src}（見せ方・rd）。false でその直しを外す＝直す前の動き。
             window.V105BUY.sw は opt と同じもの。
   No.702（文面を見る：1回目で開かない）の中身の直しは、このファイルの「No.702」の所（中継の状態の読み直しを待たない）。見せ方の直しは rd_v105buy.js。

   No.622・676・703 件数・内訳・行の理由が合わない（H 台湾・シンガポール：要約「URL なし／まだ確かめていない」・各行「今日の確かめの上限のため」）
     原因：要約（22.04 buy の sumLine・V104BUY.counts）と各行の理由（22.01 buyer の whyNot）が、別々の数え方をしていた。
           whyNot は「今日の上限に当たったリストか」を「URL があるか」より先に見るため、URL の無い会社まで「今日の確かめの上限のため」と書き、
           要約は同じ会社を「URL なし」と数えていた（URL なしの会社が表のどこにも見当たらない）。
           また、確かめの答えが「none・bad」（URL の形が読めない）の会社を、要約は「確かめられず」、行は「URL がありません」と書いていた。
     直し：会社ごとの状態を1つの関数（V105BUY.stOf）で決め、要約・各行の理由・件数の全部をそこから作る。
           状態と言葉（要約と行で同じ言葉）：確認済み／宛先は要確認／別のサイトへ転送／URL なし／今日の上限のため未確認／今日の残りが少ないため後回し／
           確かめられず／まだ確かめていない／確かめています。要約の分母はいつも「表の行数」。
   No.622（件数が国・実行で変わる：頼んだ 10社に E 台湾 4社・G シンガポール 6社・H シンガポール 7社）
     原因：AI が1回の答えで挙げた数だけを表に出していた（22.04 で「業種の違う会社で数を埋めない」決まりを足したので、少ない国はさらに少なくなる）。
     直し：AI が頼んだ数より 2社以上少なく挙げたら、同じ条件で「まだ挙げていない会社を、あと k社」を1回だけ聞き直し、合わせて表に出す（業種の決まりはそのまま）。
           それでも少ないときは、頼んだ数・1回目・追加の数と理由を表の上に出す（run.v105top）。AI の残りが少ない日（取り置き）は聞き直さない。
   No.700 点数が作成後に変わり、並びも移る（G 台湾・H 香港）。理由の一部（残り 3点分）が不明
     原因：22.04 buy は、業種の合い方が読み取れない会社の「合い方の点」を 10点下げる。それをリストの作成と公式サイトの確かめ（1〜2分）が
           全部終わってから当てていたため、作った直後の点から 13点下がり（見込みは 75点満点を 100点に換算するので 10点＝13点）、並びも変わった。
           札は「合い方の点 −10」だけで、−13点との差の 3点が説明されていなかった。
     直し：下げは「リストを作って最初に表に出す前」（v79obRescore の中）に当て、作った後で点を変えない（確かめでも変えない）。
           札に「見込み −13点（合い方 −10点を 100点に換算）・作ったときに反映済み」と全部の内訳を出す（22.04 で作ったリストは、作った直後の点→いまの点も）。
           同じ点の並びは「AI が挙げた順」で固定（確かめの結果で入れ替わらない）。
   No.699 公式サイトの確かめの1日の上限で、複数社が未確認のまま
     原因：上限・取り置き（残りが少ない日は上位 3社だけ）に当たった会社は、行に「0時以降に「確かめ直す」」と書くだけで、何日の何時からか、
           今日の残りがいくつか、を出していなかった。翌日になっても、利用者が気づいて押さない限り確かめなかった。
     直し：上限に当たったリストに run.v105cap（日付・今日の残り・まだの社数）を残し、要約と各行に、今日の残り・再開の日時（例：12/1〔火〕0:00 日本時間）を出す。
           日付が変わってからその画面（バイヤーの画面）を開くと、まだの会社だけを自動で続きから確かめる（1日1回まで・rd）。
   書き方：前の関数を控えてから包む・二重に包んでも同じ結果（__v105buy の印）・例外は V105BUY.err に残す */
(function () {
  "use strict";
  const W = window;
  if (W.V105BUY && W.V105BUY.__logic) return;
  const V = (W.V105BUY = W.V105BUY || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  V.opt = Object.assign({ sum: true, cap: true, auto: true, fix: true, ord: true, top: true, fast: true, keep: true, inert: true, thru: true, nav: true, src: true }, V.opt || {});
  V.sw = V.opt;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  V.cnt = cnt;
  const lang = () => { try { const v = String((typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  V.fn = fn;
  const ob = () => { try { return typeof V71OB !== "undefined" ? V71OB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ob79 = () => { try { return typeof V79OB !== "undefined" ? V79OB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ob = ob;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105buy) return false;
      const g = mk(o);
      g.__v105buy = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  const save = () => { try { if (fn("v71obSave")) W.v71obSave(); } catch (e) { /* 無視 */ } };
  const paint = () => { try { if (fn("v71obPaint")) W.v71obPaint(); } catch (e) { /* 無視 */ } };
  V.save = save; V.paint = paint;

  /* ══════════ 日付（日本時間） ══════════ */
  V.now = V.now || (() => Date.now()); // 試験で日付を進めるときだけ差し替える
  const dayJ = (ts) => new Date((ts || V.now()) + 9 * 3600e3).toISOString().slice(0, 10);
  V.dayJ = dayJ;
  // 再開の日時：上限に当たった日の次の 0:00（日本時間）。「12/1（火）0:00」
  function nextDayLabel(day) {
    try {
      const d = new Date(String(day || dayJ()) + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + 1);
      const m = d.getUTCMonth() + 1, dd = d.getUTCDate(), w = d.getUTCDay();
      const WJ = ["日", "月", "火", "水", "木", "金", "土"], WE = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], WZ = ["日", "一", "二", "三", "四", "五", "六"], WS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
      return M(m + "/" + dd + "（" + WJ[w] + "）0:00（日本時間）", WE[w] + " " + m + "/" + dd + " 0:00 JST", m + "/" + dd + "（周" + WZ[w] + "）0:00（日本时间）", WS[w] + " " + dd + "/" + m + " 0:00 (hora de Japón)");
    } catch (e) { return M("翌日 0:00（日本時間）", "0:00 JST tomorrow", "次日 0:00（日本时间）", "mañana 0:00 (hora de Japón)"); }
  }
  V.nextDayLabel = nextDayLabel;
  const dayLabel = (day) => { try { const d = new Date(String(day) + "T00:00:00Z"); return (d.getUTCMonth() + 1) + "/" + d.getUTCDate(); } catch (e) { return String(day || ""); } };
  V.dayLabel = dayLabel;

  /* ══════════ 会社ごとの状態（要約・行の理由・件数の全部が使う、ただ1つの数え方） ══════════ */
  function grp(l) {
    try { if (W.V104BUY && typeof W.V104BUY.grp === "function") return W.V104BUY.grp(l); } catch (e) { /* 下へ */ }
    try { if (W.V101BUYER && typeof W.V101BUYER.grp === "function") return W.V101BUYER.grp(l); } catch (e) { /* 下へ */ }
    if (!l || l.smp) return 0;
    if (l.v79x) return 9;
    const st = l.v79u && l.v79u.st;
    return st === "ok" ? 0 : st === "redir" ? 2 : 3;
  }
  V.grp = grp;
  function busyRun(run) {
    try { if (W.V101BUYER && typeof W.V101BUYER.busyRun === "function" && W.V101BUYER.busyRun(run)) return true; } catch (e) { /* 下へ */ }
    try { const O = ob79(); return !!(O && O.busy && run && (run === (fn("v71obRun") ? W.v71obRun() : null))); } catch (e) { return false; }
  }
  V.busyRun = busyRun;
  // 上限・取り置きに当たったリストか（今日の残り left：0＝上限・1以上＝取り置き）
  function capOf(run) {
    if (!run) return null;
    const C = run.v105cap;
    if (C && C.n > 0) return C;
    const c1 = run.v100chk, c2 = run.v79chk;
    if ((c1 && c1.capped) || (c2 && c2.st !== "ok" && c2.why === "cap")) {
      const left = (c1 && c1.left != null) ? +c1.left : null;
      return { day: dayJ((c1 && c1.at) || (c2 && c2.at) || Date.now()), at: (c1 && c1.at) || (c2 && c2.at) || 0, left, kind: left > 0 ? "reserve" : "cap", n: 0, old: 1 };
    }
    return null;
  }
  V.capOf = capOf;
  const hasUrl = (l) => !!String((l && l.url) || "").trim();
  function stOf(l, run) {
    if (!l || l.smp) return "smp";
    if (l.v79x) return "gone";
    const g = grp(l);
    if (g === 0) return "ok";
    if (g === 1) return "mid";
    if (g === 2) return "redir";
    const st = String((l.v79u && l.v79u.st) || "");
    if (!st && busyRun(run)) return "busy";
    if (!hasUrl(l)) return "noUrl";              // URL が無い会社は、上限かどうかに関係なく「URL なし」（確かめに行けない）
    if (st) return "fail";                       // 確かめに行ったが、届いたと言えない（時間切れ・エラー・URL の形が読めない など）
    const C = capOf(run);
    if (C) return C.kind === "reserve" ? "reserve" : "cap";
    return "yet";
  }
  V.stOf = stOf;
  // 状態の言葉（要約と行で同じ）
  const LAB = {
    ok: () => M("確認済み", "verified", "已确认", "verificada"),
    mid: () => M("宛先は要確認", "address to check", "收件地址待确认", "dirección por confirmar"),
    redir: () => M("別のサイトへ転送", "redirected", "跳转到其他网站", "redirigida"),
    noUrl: () => M("URL なし", "no URL", "无网址", "sin URL"),
    cap: () => M("今日の上限のため未確認", "not checked: today's limit", "因今日上限未核实", "sin verificar: límite de hoy"),
    reserve: () => M("今日の残りが少ないため後回し", "postponed: little left today", "今日剩余少，延后核实", "pospuesta: queda poco hoy"),
    fail: () => M("確かめられず", "could not check", "无法核实", "no se pudo verificar"),
    yet: () => M("まだ確かめていない", "not checked yet", "尚未核实", "aún sin verificar"),
    busy: () => M("確かめています", "checking", "正在核实", "verificando"),
  };
  V.LAB = LAB;
  V.UN = ["noUrl", "cap", "reserve", "fail", "yet", "busy"];
  function rowsOf(run) { return ((run && run.leads) || []).filter((l) => l && !l.smp && !l.v79x); }
  V.rowsOf = rowsOf;
  function counts(run) {
    const c = { n: 0, gone: 0, ok: 0, mid: 0, redir: 0, noUrl: 0, cap: 0, reserve: 0, fail: 0, yet: 0, busy: 0, un: 0 };
    ((run && run.leads) || []).forEach((l) => {
      const s = stOf(l, run);
      if (s === "smp") return;
      if (s === "gone") { c.gone++; return; }
      c.n++; c[s]++;
      if (V.UN.indexOf(s) >= 0) c.un++;
    });
    return c;
  }
  V.counts = counts;
  // 行の理由（「⚠ 公式サイト未確認：」の後ろ）。言葉の頭は要約と同じ
  function whyText(l, run, base) {
    const s = stOf(l, run);
    const C = capOf(run);
    const nd = C ? nextDayLabel(C.day) : "";
    switch (s) {
      case "noUrl": {
        const w = l.v101url && l.v101url.why;
        return LAB.noUrl() + (w === "nosearch" || w === "noname"
          ? M("（AI が公式サイトの URL を挙げませんでした）。会社名で調べてください", " (the AI gave no website URL). Search by the company name", "（AI 未给出官网网址）。请按公司名称查找", " (la IA no dio la URL). Busque por el nombre")
          : M("（AI が挙げず、検索でも見つかりませんでした）。会社名で調べてください", " (not given by the AI and not found by search). Search by the company name", "（AI 未给出，搜索也未找到）。请按公司名称查找", " (ni la IA ni la búsqueda la encontraron). Busque por el nombre"));
      }
      case "cap":
        return LAB.cap() + F(M("（{d} の確かめの上限に達しました。{n}から、この画面を開くと続きから自動で確かめます）", " (the daily check limit for {d} was reached; from {n}, opening this screen continues the checks automatically)", "（已达到 {d} 的核实上限。{n} 起，打开本页面会自动继续核实）", " (se alcanzó el límite del {d}; desde {n}, al abrir esta pantalla se continúa automáticamente)"), { d: dayLabel(C.day), n: nd });
      case "reserve":
        if (C.left == null) return LAB.reserve() + F(M("（{d} は確かめられる数の残りが少ないため、上の会社から先に確かめました。表の上の「確かめ直す」で今日も確かめられます。{n}以降は、この画面を開くと自動で続きを確かめます）", " (little was left on {d}, so higher rows were checked first. Use “Check again” today, or from {n} it continues automatically when you open this screen)", "（{d} 剩余较少，已先核实排名靠前的公司。今天可按“重新核实”。{n} 以后打开本页面会自动继续）", " (quedaba poco el {d}; se verificaron primero las de arriba. Use «Verificar de nuevo» hoy, o desde {n} continúa al abrir esta pantalla)"), { d: dayLabel(C.day), n: nd });
        return LAB.reserve() + F(M("（{d} の残りは {k}社。上の会社から先に確かめました。表の上の「確かめ直す」で今日も確かめられます。{n}以降は、この画面を開くと自動で続きを確かめます）", " ({k} checks left on {d}; higher rows were checked first. Use “Check again” above the table today, or from {n} it continues automatically when you open this screen)", "（{d} 剩余 {k} 家。已先核实排名靠前的公司。今天可按表格上方的“重新核实”。{n} 以后打开本页面会自动继续）", " (quedan {k} el {d}; se verificaron primero las de arriba. Use «Verificar de nuevo» hoy, o desde {n} continúa al abrir esta pantalla)"), { d: dayLabel(C.day), k: C.left == null ? "?" : C.left, n: nd });
      case "fail": {
        let d = "";
        try { d = typeof base === "function" ? String(base(l, run) || "") : ""; } catch (e) { d = ""; }
        d = d.replace(/^公式サイトを確かめられませんでした[（(]?|[）)]?。表の上の「確かめ直す」を押してください$/g, "");
        if (/今日の確かめの上限|まだ確かめていません|URL がありません/.test(d) || !d) {
          const st = String((l.v79u && l.v79u.st) || "");
          d = st === "bad" ? M("URL の形が正しくありません", "the URL is not valid", "网址格式不正确", "la URL no es válida") : st === "none" ? M("確かめの答えに、サイトの情報がありませんでした", "the check returned no site information", "核实结果中没有网站信息", "la verificación no devolvió datos del sitio") : M("公式サイトに届いたと確かめられませんでした", "could not confirm the website was reached", "无法确认能访问官网", "no se confirmó el acceso al sitio");
        }
        return LAB.fail() + M("（", " (", "（", " (") + d.replace(/[。.]\s*$/, "") + M("）。表の上の「確かめ直す」で、もう一度確かめられます", "). Use “Check again” above the table", "）。可按表格上方的“重新核实”再试", "). Use «Verificar de nuevo» encima de la tabla");
      }
      case "yet":
        return LAB.yet() + M("（表の上の「確かめ直す」で確かめます）", " (use “Check again” above the table)", "（请按表格上方的“重新核实”）", " (use «Verificar de nuevo» encima de la tabla)");
      case "busy":
        return M("公式サイトを確かめています…", "Checking the website…", "正在核实官网…", "Verificando el sitio web…");
      default: return "";
    }
  }
  V.whyText = whyText;
  // 22.01 buyer の行の理由（rd の tableAug が V101BUYER.whyNot を呼ぶ）を、同じ数え方に置き換える
  function hookWhy() {
    try {
      const B = W.V101BUYER;
      if (!B || typeof B.whyNot !== "function" || B.whyNot.__v105buy) return false;
      const o = B.whyNot;
      B.whyNot = function (l, run) {
        if (!V.opt.sum) return o.apply(this, arguments);
        try { if (!l || l.smp || l.v79x) return ""; return whyText(l, run, o); } catch (e) { err("why", e); return o.apply(this, arguments); }
      };
      B.whyNot.__v105buy = 1;
      return true;
    } catch (e) { err("hookWhy", e); return false; }
  }
  V.hookWhy = hookWhy;
  hookWhy();
  setTimeout(hookWhy, 1500);

  /* ══════════ 表の上の要約（v79obCheckHtml・22.04 buy の包みの外） ══════════ */
  function sumText(run) {
    const c = counts(run);
    if (!c.n && !c.gone) return null;
    const S = M("・", ", ", "・", ", ");
    const parts = [F(M("✓ {l} {a}社", "✓ {l} {a}", "✓ {l} {a} 家", "✓ {l} {a}"), { l: LAB.ok(), a: c.ok })];
    if (c.mid) parts.push(F(M("{l} {b}社", "{l} {b}", "{l} {b} 家", "{l} {b}"), { l: LAB.mid(), b: c.mid }));
    if (c.redir) parts.push(F(M("{l} {b}社", "{l} {b}", "{l} {b} 家", "{l} {b}"), { l: LAB.redir(), b: c.redir }));
    parts.push(F(M("未確認 {u}社", "unverified {u}", "未确认 {u} 家", "sin verificar {u}"), { u: c.un }));
    let t = F(M("公式サイトの確認（表の {n}社）：", "Website check (the {n} in the table): ", "官网确认（表中 {n} 家）：", "Verificación web (las {n} de la tabla): "), { n: c.n }) + parts.join(S);
    const sub = V.UN.filter((k) => c[k]).map((k) => F(M("{l} {x}社", "{l} {x}", "{l} {x} 家", "{l} {x}"), { l: LAB[k](), x: c[k] }));
    if (c.un && sub.length) t += M("（", " (", "（", " (") + sub.join(S) + M("）", ")", "）", ")");
    t += M("。", ".", "。", ".");
    if (c.un) t += M("未確認の会社は、各行に同じ言葉で理由を書いています（「要確認」のまま）。", " Each unverified row gives the reason in the same words (still “to be confirmed”).", "未确认的公司在各行用相同的说法写明原因（仍为“需确认”）。", " Cada fila sin verificar da el motivo con las mismas palabras (sigue «por confirmar»).");
    const C = capOf(run);
    let capTxt = "";
    if (C && (c.cap || c.reserve) && C.day !== dayJ()) {
      capTxt = F(M("{d} に公式サイトの確かめの上限に当たり、{x}社がまだです。日付が変わったので、この画面を開いたときに続きから確かめます（表の上の「確かめ直す」でも確かめられます）。", "The website-check limit was reached on {d} and {x} are still unchecked. The date has changed, so the checks continue when you open this screen (or use “Check again”).", "{d} 达到官网核实上限，还有 {x} 家未核实。日期已变更，打开本页面时会继续核实（也可按“重新核实”）。", "El {d} se alcanzó el límite y quedan {x}. Como cambió la fecha, se continúa al abrir esta pantalla (o use «Verificar de nuevo»)."), { d: dayLabel(C.day), x: c.cap + c.reserve });
    } else if (C && (c.cap || c.reserve)) {
      const shared = (() => { try { return !!(window.BCPUB && window.BCPUB.shared(String((typeof SES !== "undefined" && SES && SES.code) || ""))); } catch (e) { return false; } })(); // eslint-disable-line no-undef
      capTxt = C.left == null
        ? F(M("{d} の公式サイトの確かめの上限に当たりました。", "The daily website-check limit for {d} was reached.", "已达到 {d} 的官网核实上限。", "Se alcanzó el límite diario de verificación del {d}."), { d: dayLabel(C.day) })
        : F(M("{d} の公式サイトの確かめの上限に当たりました（今日の残り {k}社）。", "The daily website-check limit for {d} was reached ({k} left today).", "已达到 {d} 的官网核实上限（今日剩余 {k} 家）。", "Se alcanzó el límite diario de verificación del {d} (quedan {k} hoy)."), { d: dayLabel(C.day), k: C.left });
      if (c.reserve) capTxt += M("残りが少ない日は、ほかのリストの分を残すため、上の会社から先に確かめます。", " On days with little left, higher rows are checked first to save some for other lists.", "剩余较少的日子，为给其他名单留出余量，先核实排名靠前的公司。", " Con poco margen, se verifican primero las de arriba para dejar para otras listas.");
      capTxt += F(M("まだの {x}社は、{n}から、この画面（AI バイヤー開拓）を開くと続きから自動で確かめます。", " The remaining {x} will be checked automatically from {n} when you open this screen (AI buyer outreach).", "其余 {x} 家将在 {n} 起打开本页面（AI 买家开拓）时自动继续核实。", " Las {x} restantes se verificarán automáticamente desde {n} al abrir esta pantalla."), { x: c.cap + c.reserve, n: nextDayLabel(C.day) });
      if (shared) capTxt += M("体験用のコードは、使う人全員で1日の上限を分け合っています。", " Trial codes share one daily limit among all users.", "体验用代码由所有使用者共享每日上限。", " Los códigos de prueba comparten el límite diario entre todos.");
      if (C.auto && C.auto === dayJ()) capTxt += M("（今日の分は、この画面を開いたときに続きを確かめました）", " (today's continuation already ran when you opened this screen)", "（今天打开本页面时已继续核实）", " (hoy ya se continuó al abrir esta pantalla)");
    }
    if (c.gone) t += F(M("ほかに、公式サイトに届かず外した会社 {g}社（表の下で理由を見て、戻せます）。", " Plus {g} removed because the website could not be reached (see below the table; you can put them back).", "另有 {g} 家因官网无法访问而移除（可在表格下方查看原因并恢复）。", " Además, {g} retiradas porque su web no respondía (ver debajo de la tabla; puede restaurarlas)."), { g: c.gone });
    const left = C ? C.left : null;
    const today = dayJ();
    const capToday = C && C.day === today && C.kind === "cap";
    const re = c.fail + c.yet + (C && C.day === today && C.kind === "cap" ? 0 : c.cap) + c.reserve;
    return { t, capTxt, c, re, capToday, left };
  }
  V.sumText = sumText;
  function sumHtml(run) {
    const x = sumText(run);
    if (!x) return "";
    const st = x.c.un ? (x.c.cap || x.c.reserve ? "cap" : "un") : "ok";
    const btn = x.re ? `<button type="button" class="btn g" data-v79chk="1" data-v100chkbtn="1" data-v105b-re="1">${E(F(M("確かめ直す（{k}社）", "Check again ({k})", "重新核实（{k} 家）", "Verificar de nuevo ({k})"), { k: x.re }))}</button>` : "";
    return `<div class="v79chk v100ai-chk v104b-chk v105b-chk" data-v105b-chk="${st}" data-v104b-chk="1" data-v100chk="1" role="status" data-noi18n="1" data-zskeep="1"><span>🔎 ${E(x.t)}</span>${x.capTxt ? `<span class="v105b-cap" data-v105b-cap="1">⏰ ${E(x.capTxt)}</span>` : ""}${x.top ? "" : ""}${btn}</div>`;
  }
  V.sumHtml = sumHtml;
  wrap("v79obCheckHtml", (o) => function (run) {
    const h = o.apply(this, arguments);
    try {
      if (!V.opt.sum || !run || run.how === "smp" || run.v100smp) return h;
      if (busyRun(run)) return h;
      if (!run.v79chk && !run.v100chk && !capOf(run)) return h; // まだ一度も確かめていないリスト（土台の「公式サイトを確かめる」）はそのまま
      const s = sumHtml(run);
      if (s) { cnt("sum"); return s; }
    } catch (e) { err("sum", e); }
    return h;
  });

  /* ══════════ No.699 上限：確かめのあとで、上限に当たった印（日付・今日の残り・まだの社数）を残す ══════════ */
  function capMark(run) {
    if (!run || run.how === "smp" || !Array.isArray(run.leads)) return;
    const pend = rowsOf(run).filter((l) => hasUrl(l) && !(l.v79u && l.v79u.st) && grp(l) >= 3);
    const c1 = run.v100chk, c2 = run.v79chk;
    const capped = !!((c1 && c1.capped) || (c2 && c2.st !== "ok" && c2.why === "cap"));
    const A = W.V100AI && W.V100AI.ob;
    const today = dayJ();
    if (capped && pend.length) {
      const left = A && A.day === today && A.left != null ? +A.left : (c1 && c1.left != null ? +c1.left : null);
      const prev = run.v105cap || {};
      run.v105cap = { day: today, at: Date.now(), left, kind: left > 0 ? "reserve" : "cap", n: pend.length, auto: prev.auto || "", first: prev.first || today };
      cnt("capMark");
    } else if (run.v105cap) {
      run.v105capDone = { at: Date.now(), from: run.v105cap.first || run.v105cap.day, n: run.v105cap.n };
      delete run.v105cap;
    }
  }
  V.capMark = capMark;
  wrap("v79obCheck", (o) => async function (run, quiet) {
    if (!run || run.how === "smp") return o.apply(this, arguments);
    let r;
    try { r = await o.apply(this, arguments); }
    finally {
      try { if (V.opt.cap) { capMark(run); save(); paint(); } } catch (e) { err("capMark", e); }
    }
    return r;
  });
  // 日付が変わってから、上限で残った会社の続きを確かめる（rd がバイヤーの画面を開いたときに呼ぶ）。1日1回まで
  V.autoCont = function (run) {
    try {
      if (!V.opt.auto || !V.opt.cap || !run || run.how === "smp") return false;
      if (!run.v105cap) {
        // 22.05 より前に上限に当たったリストも、同じように続きを確かめる
        const C0 = capOf(run);
        const pend = rowsOf(run).filter((l) => hasUrl(l) && !(l.v79u && l.v79u.st) && grp(l) >= 3).length;
        if (!C0 || !pend) return false;
        run.v105cap = { day: C0.day, at: C0.at, left: C0.left, kind: C0.kind, n: pend, auto: "", first: C0.day, old: 1 };
      }
      const C = run.v105cap, today = dayJ();
      if (C.day >= today || C.auto === today) return false;
      const O = ob(), O79 = ob79();
      if ((O && O.busy) || (O79 && O79.busy) || busyRun(run)) return false;
      if (!rowsOf(run).some((l) => hasUrl(l) && !(l.v79u && l.v79u.st))) { delete run.v105cap; save(); return false; }
      C.auto = today;
      save();
      cnt("auto");
      try { if (fn("v71obToast")) W.v71obToast(F(M("前の日に上限で確かめられなかった {n}社を、続きから確かめます", "Continuing the website checks for the {n} left by yesterday's limit", "继续核实因前一天上限未核实的 {n} 家", "Se continúan las verificaciones de las {n} pendientes por el límite"), { n: C.n })); } catch (e) { /* 無視 */ }
      Promise.resolve(W.v79obCheck(run, true)).catch((e) => err("auto", e));
      return true;
    } catch (e) { err("autoCont", e); return false; }
  };

  /* ══════════ No.700 点は作った時に決め、作った後で変えない ══════════ */
  V.building = null;
  V.seen = typeof WeakSet === "function" ? new WeakSet() : null;
  function isNewRun(run) {
    if (!run || !V.building || run.how !== "ai" || run.v105) return false;
    if (V.seen && V.seen.has(run)) return false;
    return true;
  }
  wrap("v79obRescore", (o) => function (run) {
    const fresh = V.opt.fix && isNewRun(run);
    if (fresh) {
      try { (run.leads || []).forEach((l, i) => { if (l && l.v105o == null) l.v105o = i; }); } catch (e) { err("ord0", e); }
    }
    const r = o.apply(this, arguments);
    if (fresh) {
      try {
        const B = W.V104BUY;
        run.v105 = { v: V.v, at: Date.now() };
        if (B && typeof B.indApply === "function") {
          if (!run.v104) run.v104 = B.v || "22.04";
          (run.leads || []).forEach((l) => { if (l && !l.smp) l.v105p0 = l.pts; });
          B.indApply(run, true);   // 業種の合い方の下げを、最初に表に出す前に当てる（22.04 は確かめの後だった）
          (run.leads || []).forEach((l) => { if (l && !l.smp && l.v104ind && l.v104ind.adj) { l.v105adj = { fit: l.v104ind.adj, pts: (+l.v105p0 || 0) - (+l.pts || 0), at: "make" }; } delete l.v105p0; });
          run.leads.sort((a, b) => ((+b.pts || 0) - (+a.pts || 0)) || ((a.v105o == null ? 1e6 : a.v105o) - (b.v105o == null ? 1e6 : b.v105o)));
        }
        cnt("fixMake");
        return true;
      } catch (e) { err("fixMake", e); }
    }
    return r;
  });
  // 22.04 で作ったリスト（確かめの後で下げた）：作った直後の点（v104ind.pts0）→ いまの点、を説明に使う
  V.adjOf = function (l) {
    if (!l || !l.v104ind || !l.v104ind.adj) return null;
    if (l.v105adj) return { fit: l.v105adj.fit, pts: l.v105adj.pts, at: "make" };
    const p0 = +l.v104ind.pts0, p1 = +l.pts;
    return { fit: l.v104ind.adj, pts: isFinite(p0) ? p0 - p1 : null, p0: isFinite(p0) ? p0 : null, p1, at: "after" };
  };
  // 並び：見込みの点の高い順。同じ点は AI が挙げた順（確かめの結果で入れ替えない）
  function hookOrder() {
    try {
      const B = W.V104BUY;
      if (!B || typeof B.order !== "function" || B.order.__v105buy) return false;
      const o = B.order;
      B.order = function (leads) {
        if (!V.opt.ord) return o.apply(this, arguments);
        try {
          const L = (Array.isArray(leads) ? leads : []);
          if (!L.length || L.some((l) => !l || l.v105o == null)) return o.apply(this, arguments); // 22.05 より前のリストは 22.04 の並べ方
          const pts = (l) => { const p = +l.pts; return isFinite(p) ? p : 0; };
          return L.map((l, i) => ({ l, i })).sort((a, b) => (pts(b.l) - pts(a.l)) || (a.l.v105o - b.l.v105o) || (a.i - b.i)).map((x) => x.l);
        } catch (e) { err("order", e); return o.apply(this, arguments); }
      };
      B.order.__v105buy = 1;
      return true;
    } catch (e) { err("hookOrder", e); return false; }
  }
  V.hookOrder = hookOrder;
  hookOrder();
  setTimeout(hookOrder, 1500);

  /* ══════════ No.622 件数：頼んだ数より少ないときは、同じ条件で足りない分を1回だけ聞き直す ══════════ */
  V.top = null;
  const normName = (s) => String(s || "").toLowerCase().replace(/\(test\)|\[見本\]/g, "").replace(/\b(co|ltd|limited|inc|corp|corporation|company|pte|pvt|llc|gmbh|sdn|bhd|group|holdings?)\b\.?/g, "").replace(/[^a-z0-9぀-ヿ㐀-鿿]+/g, "");
  const hostOf = (u) => { try { return new URL(String(u || "")).hostname.toLowerCase().replace(/^www\./, ""); } catch (e) { return ""; } };
  V.normName = normName;
  function parseJ(t) { t = String(t || "").replace(/```json|```/g, "").trim(); const a = t.indexOf("{"), b = t.lastIndexOf("}"); if (a < 0 || b <= a) return null; try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; } }
  V.parseJ = parseJ;
  function reserveOn() { try { return !!(W.V100AI && typeof W.V100AI.reserveOn === "function" && W.V100AI.reserveOn()); } catch (e) { return false; } }
  V.topMin = 2; // 足りない数がこれ以上のときだけ聞き直す
  function topAsk(o, self, q, mx, opts, r) {
    const asked = +((ob() && ob().f && ob().f.n) || 10) || 10;
    const j = parseJ(r && r.txt);
    if (!j || !Array.isArray(j.leads)) return null;
    const first = j.leads.filter((x) => x && String(x.name || "").trim());
    const k = asked - first.length;
    V.top = { asked, first: first.length, add: 0, at: Date.now(), st: "" };
    if (k < V.topMin) { V.top.st = "enough"; return null; }
    if (reserveOn()) { V.top.st = "reserve"; return null; }
    const names = first.map((x) => "- " + String(x.name).slice(0, 80)).join("\n");
    const q2 = String(q) + "\n\n## 追加のお願い【v105top】\n上の条件で、次の会社はもう挙げました（同じ会社・同じグループの会社は挙げない）：\n" + names +
      "\nこの条件に合う会社を、あと最大 " + k + " 社挙げてください。商品カテゴリーを実際に扱う会社だけを挙げ、数を埋めるために業種の違う会社を挙げない。" +
      "条件に合う会社がもう無ければ leads は空 [] にし、insight にその理由を書く。答えの形は上と同じ JSON。";
    const o2 = Object.assign({}, opts, { v105top: 1 });
    V.top.st = "asking";
    try { const O = ob(); if (O && O.busy) { O.msg = F(M("AI が挙げた会社が頼んだ数より {k}社少ないため、同じ条件で足りない分を探しています…（〜1分）", "The AI listed {k} fewer than requested; looking for more under the same conditions… (up to 1 min)", "AI 列出的公司比请求少 {k} 家，正在按相同条件补充…（约1分钟）", "La IA listó {k} menos de lo pedido; buscando más con las mismas condiciones… (hasta 1 min)"), { k }); paint(); } } catch (e) { /* 無視 */ }
    return Promise.resolve(o.call(self, q2, mx, o2)).then((r2) => {
      const j2 = parseJ(r2 && r2.txt);
      const have = new Set(first.map((x) => normName(x.name)));
      const hosts = new Set(first.map((x) => hostOf(x.url)).filter(Boolean));
      const add = [];
      ((j2 && Array.isArray(j2.leads)) ? j2.leads : []).forEach((x) => {
        if (!x || !String(x.name || "").trim() || add.length >= k) return;
        const nn = normName(x.name), hh = hostOf(x.url);
        if (!nn || have.has(nn) || (hh && hosts.has(hh))) return;
        have.add(nn); if (hh) hosts.add(hh);
        add.push(Object.assign({}, x, { note: String(x.note || "").slice(0, 60) }));
      });
      V.top.add = add.length; V.top.st = "done"; V.top.why2 = String((j2 && j2.insight) || "").slice(0, 200);
      cnt("top");
      if (!add.length) return r;
      const merged = Object.assign({}, j, { leads: first.concat(add) });
      const cits = [].concat((r && r.cits) || [], (r2 && r2.cits) || []);
      return Object.assign({}, r, { txt: JSON.stringify(merged), cits, v105top: { first: first.length, add: add.length } });
    }, (e) => { V.top.st = "err"; V.top.err = String((e && e.message) || e).slice(0, 120); err("top2", e); return r; });
  }
  (function () {
    try {
      const o = W.llmAsk;
      if (typeof o !== "function" || o.__v105buy) return;
      const g = function (q, mx, opts) {
        try {
          if (V.opt.top && V.building && opts && opts.task === "ob" && !opts.v105top && typeof opts.sys === "string" && /アウトバウンド担当/.test(opts.sys) && /アプローチ先リスト/.test(opts.sys)) {
            const self = this;
            const p = o.apply(this, arguments);
            return Promise.resolve(p).then((r) => { try { const p2 = topAsk(o, self, q, mx, opts, r); return p2 || r; } catch (e) { err("top", e); return r; } });
          }
        } catch (e) { err("llmAsk", e); }
        return o.apply(this, arguments);
      };
      g.__v105buy = 1;
      W.llmAsk = g;
      try { llmAsk = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("llmAskW", e); }
  })();

  /* ══════════ No.702 「文面を見る」を押したら、すぐ窓を開く（メール中継の状態の読み直しを待たない） ══════════
     原因：22.02 flow（v102・No.577）は、文面の窓を開く前に中継の状態を読み直す（bmStatus(true)・最長 4秒）まで待ってから窓を開く。
           本番の同期サーバーでは 1回 2.6〜3.6秒かかる（11/30 計測）ため、押しても3秒ほど何も起きず、もう一度押すと開いて見える（1回目は開かない）。
     直し：窓を開くとき（v71obOpen）だけ、読み直しを裏で走らせて、いまの状態ですぐに窓を開く。60秒より古い状態で「中継あり」のときは
           「確かめられていない」として中継の文を出さない（No.577 の決まりのまま）。読み直しの答えで中継の有無が変わったら、開いている窓を出し直す。 */
  V.opening = null;
  function reopenIfSame(id) {
    try {
      const d = document.getElementById("dw");
      const ta = document.getElementById("v71obBody");
      if (!d || d.dataset.open !== "true" || !ta || ta.getAttribute("data-lead") !== id) return;
      cnt("relayReopen");
      W.v71obOpen(id, +(ta.getAttribute("data-i") || 0));
    } catch (e) { err("reopen", e); }
  }
  (function () {
    try {
      const o = W.bmStatus;
      if (typeof o !== "function" || o.__v105buy) return;
      // 窓を開いている間（押してから 3秒まで）は、22.02 flow の読み直し（force）も、21.79 の読み直し（5分より古いとき）も待たない
      const g = function (force) {
        if (V.opt.fast !== false && V.opening && Date.now() - V.opening.at < 3000) {
          const id = V.opening.id;
          let B = null; try { B = typeof BM !== "undefined" ? BM : null; } catch (e) { B = null; } // eslint-disable-line no-undef
          const age = Date.now() - (+((B && B.stAt) || 0));
          const fresh = !!(B && B.st && age < 60000);
          const shown = !!(B && B.st && B.st.configured && fresh);
          if ((force || !(B && B.st && age < 300000)) && !V.bmBg) {
            const self = this;
            V.bmBg = Promise.resolve(o.call(self, true)).then((st) => { V.bmBg = null; try { if (!!(st && st.configured) !== shown) reopenIfSame(id); } catch (e) { /* 無視 */ } }, () => { V.bmBg = null; });
          }
          if (B && B.st && B.st.configured && !fresh) B.st = Object.assign({}, B.st, { configured: false, reason: "unconfirmed" });
          cnt("relayFast");
          return Promise.resolve((B && B.st) || { configured: false, reason: "unconfirmed" });
        }
        return o.apply(this, arguments);
      };
      g.__v105buy = 1;
      W.bmStatus = g;
      try { bmStatus = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("bmW", e); }
  })();
  wrap("v71obOpen", (o) => function (id) {
    V.opening = { id, at: Date.now() };
    let r;
    try { r = o.apply(this, arguments); } catch (e) { V.opening = null; throw e; }
    Promise.resolve(r).then(() => { if (V.opening && V.opening.id === id) V.opening = null; }, () => { V.opening = null; });
    return r;
  });

  /* ══════════ リストを作る（いちばん外側）：作っている間の印・作った後の記録 ══════════ */
  wrap("v71obBuild", (o) => async function () {
    if (V.building) return o.apply(this, arguments);
    const S0 = fn("v71obSt") ? W.v71obSt() : null;
    try { if (V.seen && S0 && Array.isArray(S0.runs)) S0.runs.forEach((r) => { if (r) V.seen.add(r); }); } catch (e) { /* 無視 */ }
    const n0 = S0 && Array.isArray(S0.runs) ? S0.runs.length : 0;
    const last0 = n0 ? S0.runs[n0 - 1] : null;
    V.building = { at: Date.now() };
    V.top = null;
    let r;
    try { r = await o.apply(this, arguments); }
    finally {
      const T = V.top;
      V.building = null;
      try {
        const S = fn("v71obSt") ? W.v71obSt() : null;
        const run = S && S.runs && S.runs[S.runs.length - 1];
        if (run && run !== last0 && run.how === "ai") {
          if (T) run.v105top = { asked: T.asked, first: T.first, add: T.add, st: T.st, why2: T.why2 || "", at: T.at };
          if (!run.v105) run.v105 = { v: V.v, at: Date.now(), late: 1 };
          save(); paint();
        }
      } catch (e) { err("buildAfter", e); }
    }
    return r;
  });
  // 件数の説明（rd が表の上に出す）：頼んだ数・1回目・追加・表の数
  V.topText = function (run) {
    try {
      const T = run && run.v105top;
      const c = counts(run);
      if (!T || !T.asked) return "";
      const all = c.n + c.gone;
      if (T.add > 0) return F(M("件数：頼んだ {a}社 → AI に2回たずねて {t}社（1回目 {f}社・足りない分を同じ条件で追加 {d}社）→ 表に {n}社", "Count: asked {a} → {t} after asking the AI twice (first {f}, {d} added under the same conditions) → {n} in the table", "数量：请求 {a} 家 → 两次询问 AI 得到 {t} 家（第一次 {f} 家・按相同条件补充 {d} 家）→ 表中 {n} 家", "Cantidad: pedidas {a} → {t} tras preguntar dos veces ({f} + {d} añadidas) → {n} en la tabla"), { a: T.asked, t: all, f: T.first, d: T.add, n: c.n }) + (c.gone ? F(M("（公式サイトに届かず外した {g}社を除く）", " (excluding {g} removed: website unreachable)", "（不含官网无法访问而移除的 {g} 家）", " (sin las {g} retiradas)"), { g: c.gone }) : "") + (all < T.asked ? M("。条件に合う会社を、AI はそれ以上挙げませんでした", ". The AI found no more companies matching the conditions", "。AI 没有找到更多符合条件的公司", ". La IA no encontró más empresas que cumplan") : "");
      if (T.st === "done" && all < T.asked) return F(M("件数：頼んだ {a}社 → AI が挙げたのは {f}社（足りない分を同じ条件でもう一度たずねましたが、条件に合う会社はそれ以上ありませんでした）→ 表に {n}社", "Count: asked {a} → the AI listed {f} (asked again for the rest under the same conditions; no more matching companies) → {n} in the table", "数量：请求 {a} 家 → AI 列出 {f} 家（已按相同条件再次询问，没有更多符合条件的公司）→ 表中 {n} 家", "Cantidad: pedidas {a} → la IA listó {f} (se preguntó otra vez; no hay más) → {n} en la tabla"), { a: T.asked, f: T.first, n: c.n });
      if (T.st === "enough" && all < T.asked) return F(M("件数：頼んだ {a}社 → AI が挙げたのは {f}社（足りないのは {k}社だけなので、聞き直していません）→ 表に {n}社", "Count: asked {a} → the AI listed {f} (only {k} short, so not asked again) → {n} in the table", "数量：请求 {a} 家 → AI 列出 {f} 家（仅差 {k} 家，未再次询问）→ 表中 {n} 家", "Cantidad: pedidas {a} → la IA listó {f} (faltan solo {k}; no se volvió a preguntar) → {n} en la tabla"), { a: T.asked, f: T.first, k: T.asked - T.first, n: c.n }) + (c.gone ? F(M("（公式サイトに届かず外した {g}社を除く）", " (excluding {g} removed: website unreachable)", "（不含官网无法访问而移除的 {g} 家）", " (sin las {g} retiradas)"), { g: c.gone }) : "");
      if (T.st === "reserve" && all < T.asked) return F(M("件数：頼んだ {a}社 → AI が挙げたのは {f}社（今日は AI の残りが少ないため、足りない分の聞き直しはしていません）→ 表に {n}社", "Count: asked {a} → the AI listed {f} (not asked again today: little AI left) → {n} in the table", "数量：请求 {a} 家 → AI 列出 {f} 家（今日 AI 余量少，未再次询问）→ 表中 {n} 家", "Cantidad: pedidas {a} → la IA listó {f} (hoy queda poca IA; no se volvió a preguntar) → {n} en la tabla"), { a: T.asked, f: T.first, n: c.n });
      if (T.st === "err" && all < T.asked) return F(M("件数：頼んだ {a}社 → AI が挙げたのは {f}社（足りない分の聞き直しは、AI が答えませんでした。「新しく作り直す」で、もう一度たずねられます）→ 表に {n}社", "Count: asked {a} → the AI listed {f} (the follow-up for the rest got no answer; use “Rebuild” to try again) → {n} in the table", "数量：请求 {a} 家 → AI 列出 {f} 家（补充询问未得到回答，可按“重新生成”再试）→ 表中 {n} 家", "Cantidad: pedidas {a} → la IA listó {f} (la segunda consulta no respondió; use «Rehacer») → {n} en la tabla"), { a: T.asked, f: T.first, n: c.n });
      return "";
    } catch (e) { err("topText", e); return ""; }
  };
})();

/* ══════ まとめ役 11/30（本物の AI の通しの確かめで見つけた・UAT と同じ形の混ざり）：AI のリストが作れなかったときの「前のリスト」に、ほかの商品の会社を出さない ══════
   症状：本物の AI で A（みなと酒造の味噌）→ B → C → D → E（メディコア衛生材料の不織布マスク）と続けると、E の香港のリストを AI が作れなかったとき（53秒）、
         22.00（v100）の代わりの道（realCands）が「同じ国なら、ほかの商品のものも」前のリストの会社を出し、マスクのリストに A の食品の輸入商社（JFC Hong Kong・city'super など）が並んだ。
         そのまま1社目を商談の相手にすると、マスクの見積・PI の相手が食品の商社になる（会社・業種をまたいだ混ざり＝685・697 と同じ形）。
   直し：その道で出した会社のうち、ほかの商品の前のリストから来たもの（v100src.k="prev" かつ same=false）は外す。表示中の商品の前のリストと、自社のバイヤー（登録）は残す。
         全部外れたら「リストは作れていません」（見本の架空の会社にも置き換えない）にして、理由と「AI で作り直す」を出す。切り替え V105BUY.opt.ownOnly（false で直す前の動き） */
(function () {
  "use strict";
  const W = window;
  const V = W.V105BUY;
  if (!V || V.__ownOnly) return;
  V.__ownOnly = 1;
  V.opt = V.opt || {};
  if (V.opt.ownOnly == null) V.opt.ownOnly = true;
  const M = V.M || ((ja) => ja), F = V.F || ((s) => s);
  const err = (k, e) => { try { V.e("ownOnly " + k, e); } catch (x) { /* 記録だけ */ } };
  const o = W.v71obBuild;
  if (typeof o !== "function" || o.__v105own) return;
  const g = async function () {
    let before = null;
    try { before = typeof W.v71obRun === "function" ? W.v71obRun() : null; } catch (e) { before = null; }
    const r = await o.apply(this, arguments);
    // まとめ役 11/30（本物の AI の通しの G）：AI が会社名を「Paka Toys &amp; Gifts」のように HTML の書き方で返すと、そのまま保存され、画面・文面・PI に「&amp;」と出ていた → 作った時点で元の文字に戻す
    try {
      if (V.opt.ent !== false) {
        const run0 = typeof W.v71obRun === "function" ? W.v71obRun() : null;
        if (run0 && run0 !== before && Array.isArray(run0.leads)) {
          const dec = (s) => (typeof s === "string" && /&(amp|lt|gt|quot|#0*39|apos|nbsp);/i.test(s)) ? s.replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#0*39;|&apos;/gi, "'").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&") : s;
          let nEnt = 0;
          run0.leads.forEach((l) => { if (!l) return; ["name", "city", "biz", "why", "basis", "contact", "size", "note"].forEach((k) => { const v = dec(l[k]); if (v !== l[k]) { l[k] = v; nEnt++; } }); });
          if (nEnt) { try { if (typeof W.v71obSave === "function") W.v71obSave(); if (typeof W.v71obPaint === "function") W.v71obPaint(); } catch (e) { err("entSave", e); } V.n = V.n || {}; V.n.ent = (V.n.ent || 0) + nEnt; }
        }
      }
    } catch (e) { err("ent", e); }
    try {
      if (!V.opt.ownOnly) return r;
      const run = typeof W.v71obRun === "function" ? W.v71obRun() : null;
      if (!run || run === before || run.how !== "v100own" || !Array.isArray(run.leads)) return r;
      const keep = run.leads.filter((l) => !(l && l.v100src && l.v100src.k === "prev" && !l.v100src.same));
      const cut = run.leads.length - keep.length;
      if (!cut) return r;
      const from = [...new Set(run.leads.filter((l) => l && l.v100src && l.v100src.k === "prev" && !l.v100src.same).map((l) => String(l.v100src.item || "").slice(0, 40)).filter(Boolean))];
      run.leads = keep;
      run.v105own = { cut, from, at: Date.now() };
      if (run.v100) run.v100.n = keep.length;
      const okc = keep.filter((l) => l && l.v100reuse);
      if (keep.length) { run.v100chk = Object.assign({}, run.v100chk || {}, { done: okc.length, total: keep.length, reuse: okc.length, at: Date.now() }); }
      else { delete run.v100chk; delete run.v79chk; run.how = "v100none"; }
      const why = (() => { try { return W.V100AI && W.V100AI.whyTxt ? W.V100AI.whyTxt((run.v100 && run.v100.reason === "off") ? "error" : ((run.v100 && run.v100.reason) || "error")) : M("AI が応答しなかったため"); } catch (e) { return M("AI が応答しなかったため"); } })();
      const fromTxt = from.length ? F(M("（{f} のリスト）", " ({f})"), { f: from.join("・") }) : "";
      run.insight = keep.length
        ? F(M("{w}、AI の新しいリストは作れていません。代わりに、この商品の前のリストと自社のバイヤーから {n}社を出しています。ほかの商品{x}の会社は、この商品の販路に合わないことがあるため出していません。「AI で作り直す」で新しいリストを作れます。", "{w}, a new AI list could not be made. {n} companies from this product's earlier lists and your own buyers are shown. Companies from other products' lists are not shown. Rebuild with AI to make a new list."), { w: why, n: keep.length, x: fromTxt })
        : F(M("{w}、リストは作れていません。ほかの商品{x}の前のリストの会社は、この商品の販路に合わないことがあるため出していません（見本の架空の会社にも置き換えていません）。「AI で作り直す」で作れます。", "{w}, the list could not be made. Companies from other products' earlier lists are not shown (no fictional sample companies either). Rebuild with AI."), { w: why, x: fromTxt });
      try { if (typeof W.v71obSave === "function") W.v71obSave(); } catch (e) { err("save", e); }
      try { if (typeof W.v71obPaint === "function") W.v71obPaint(); } catch (e) { err("paint", e); }
      try { if (typeof W.toast === "function") W.toast(keep.length ? F(M("AI の新しいリストは作れませんでした。この商品の前のリストの {n}社を出しています（ほかの商品の会社は出していません）", "No new AI list. Showing {n} companies from this product's earlier lists"), { n: keep.length }) : M("AI のリストは作れませんでした（ほかの商品のリストの会社は出していません）。「AI で作り直す」で作れます", "The AI list could not be made. Rebuild with AI")); } catch (e) { /* 知らせだけ */ }
      try { V.n = V.n || {}; V.n.ownCut = (V.n.ownCut || 0) + cut; } catch (e) { /* 数えるだけ */ }
    } catch (e) { err("after", e); }
    return r;
  };
  g.__v105own = 1;
  Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 無視 */ } } });
  W.v71obBuild = g;
})();
