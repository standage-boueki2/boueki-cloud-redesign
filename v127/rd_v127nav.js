/* 22.27 nav（全導線の総点検で見つかった「押した先」の不具合の直し・両版・スマホも）。見た目は rd_v127nav.css（印 html.v127nav）。
   最上位 window.V127NAV。V127NAV.sw = false のあと V127NAV.apply() で 22.26 と同じ。直しごとは V127NAV.opt：
     back （戻る）物流会社の「ホーム」と、荷主の「案件一覧・商品一覧・案件の詳細・レポート」「規制・書類・受注・出荷・この案件の書類」を、ブラウザの履歴で別の画面として残す。
           前は、履歴の鍵が「見積受信箱」「ダッシュボード」「出荷・書類」までしか無く、ホーム→受信箱、案件→商品、規制→書類 と移っても履歴に残らず、「戻る」で2つ前の画面かアプリの外へ出ていた
     fix  （レート管理で直す）突出のレートがもうレート表に無い時も、レート管理へ移り、その区間（仕出港・仕向地・便）を入れた状態にする。前は「見つかりません」の知らせだけで何も進まなかった
     empty（空のまま押す）質問・相談・URL などの欄が空のまま押した時、何を入れればよいかを1行で出し、その欄へカーソルを移す。前は何も起きなかった
     done （最近終わったこと）行を押すと、その中身の画面へ（やりとり・ドキュメント・タスクの記録）。前は押せる見た目なのに何も起きなかった
     land （仮押さえ・出せる状態）物流会社のホームから見積受信箱へ移った時、その依頼の行を真ん中に出して光らせる。前は、移った後に上の知らせの分だけ行が下へずれ、行が画面の外へ出ていた
           現在地バー・「前提」の札・ホームの行を押した時も、着いた後に上の部品が描かれて、示した所が上の帯の下に隠れたり画面の外へ出たりしたら、もう一度見える所へ
     tabs （貿易実務のタブ）押したタブの帯が、移った後も同じ高さに残る。前は、タブも見出しも見えない所に着くことがあった
     quote（出荷を進める）［見積を依頼する］［見積を比べる］で、依頼の欄が入っている窓を開く。前は押しても何も進まなかった
     oc   （受注の［書類を開く］など）命令の対応表に無くて無視されていたボタンを動くように
     need （足りない項目）商品情報へ移っても光る所が無い項目は、資料を足すボタンを光らせる
     focus（引き出し）引き出しが開いたら、カーソルを中へ。閉じたら、押したボタンへ戻す
     sum  （見出し）開いたままに固定した見出し（22.07）は押しても何も起きないので、押せる見た目（▴ の印・リンクの色）と Tab の止まりを外す。開いた形・字は変えない
     adm  （管理者）下へ送ると上の帯の下に隠れていたタブの帯（毎日の作業／利用とコスト／AI／連携・通知）を、上の帯のすぐ下に止める。
           左のメニューから移った先の見出しは、タブの帯の下に隠れない所へ。タブを押したら、そのタブの先頭へ。記録が無くて押しても何も出ない行は、押せない印を付ける
     pin  （AIバイヤー開拓の地図）点の真ん中に隣の国の名前や点が重なっている所（香港・シンガポール・フランスなど）を押しても、押した点の国が開く
     tst  （知らせ）画面の下の知らせ（#tst）に、最初の1回から読み上げの印（role=status）を付ける
     sp   （スマホ）バイヤーへの返信欄の上の「送信元：未設定／相手の実アドレスは仲介のため非開示」を、今の仕組み（宛先・控え）どおりの文に
   いつ動くか：押した時・画面を移る時・描いた後（見出しの印を付けるだけ）。見張り（MutationObserver）・くり返しのタイマーは無い。大きさは測らない。 */
(function () {
  "use strict";
  const W = window, DOC = document, H = DOC.documentElement;
  if (W.V127NAV === false) return;
  const V = (W.V127NAV = Object.assign({ v: "22.27 nav" }, W.V127NAV && typeof W.V127NAV === "object" ? W.V127NAV : {}));
  if (V.__v127nav) return;
  V.__v127nav = 1; V.err = null; V.errs = []; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ back: true, fix: true, empty: true, done: true, land: true, tabs: true, quote: true, oc: true, need: true, focus: true, sum: true, adm: true, pin: true, tst: true, sp: true }, V.opt || {});
  const err = (k, e) => { try { V.err = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const fn = (n) => typeof W[n] === "function";
  const fnOf = (f) => typeof f === "function";
  const RD = () => W.RDX || {};
  const key = () => { try { return RD().curKey ? RD().curKey() : ""; } catch (e) { return ""; } };
  const $ = (s, r) => (r || DOC).querySelector(s);
  const vis = (e) => !!(e && e.isConnected && e.getClientRects().length);
  const say = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { err("toast", e); } };
  const M = (ja, en, zh, es) => { let l = "ja"; try { l = (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { /* 日本語 */ } return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; }; // eslint-disable-line no-undef
  V.apply = function () { H.classList.toggle("v127nav", V.sw !== false); sums(); };

  /* ───── sum：開いたままに固定した見出しを、Tab で止まらない見出しに（見た目は css） ───── */
  function sums() {
    try {
      if (!on("sum")) { admMark(); DOC.querySelectorAll("summary[data-v127sm]").forEach((e) => { e.removeAttribute("data-v127sm"); e.removeAttribute("tabindex"); }); return; }
      admMark(); if (!H.classList.contains("z7u")) return; // 22.07 が「閉じる押し方」を止めている間だけ
      DOC.querySelectorAll("#well details[open] > summary:not([data-v127sm]):not([tabindex]), #dw details[open] > summary:not([data-v127sm]):not([tabindex])").forEach((e) => { if (e.closest("#rdjny, .z6-one, nav, #nav, #rdside") || e.matches("[data-act],[data-onclick],[onclick],[role=button]")) return; e.setAttribute("data-v127sm", "1"); e.setAttribute("tabindex", "-1"); cnt("sum"); });
    } catch (e) { err("sum", e); }
  }
  /* ───── adm：管理者のタブの帯（止まる位置は css の html.v127adm） ───── */
  const admTabs = () => DOC.querySelector("#well .v84at");
  const barH = () => { const b = $(".app > .main > .bar"); return b && /fixed|sticky/.test(getComputedStyle(b).position) ? Math.min(140, Math.max(0, b.getBoundingClientRect().bottom)) : 0; };
  function admMark() {
    try {
      const f = on("adm") && !!admTabs() && barH() > 40; if (H.classList.contains("v127adm") !== f) H.classList.toggle("v127adm", f);
      if (on("adm")) DOC.querySelectorAll('#costcard button[style*="cursor:default"]:not([data-cuser]):not([aria-disabled])').forEach((b) => { b.setAttribute("aria-disabled", "true"); b.setAttribute("tabindex", "-1"); b.setAttribute("data-v127ad", "1"); });
      else DOC.querySelectorAll("[data-v127ad]").forEach((b) => ["aria-disabled", "tabindex", "data-v127ad"].forEach((a) => b.removeAttribute(a)));
    } catch (e) { err("adm", e); }
  }
  // 左のメニュー・タイル：移った先の区画の頭が、タブの帯の下に隠れていたら、その分だけ戻す
  if (fn("v84AdmGo")) {
    const g0 = W.v84AdmGo;
    W.v84AdmGo = function (k) {
      const r = g0.apply(this, arguments);
      const fit = () => { try { const t = H.classList.contains("v127adm") && admTabs(), e = t && DOC.querySelector(`#well [data-v84sec="${String(k).replace(/["\\]/g, "")}"]`); if (!vis(e)) return; const b = barH(); if (t.getBoundingClientRect().top > b + 40) return; const d = e.getBoundingClientRect().top - (b + t.offsetHeight + 14); if (d < -1) { W.scrollBy(0, d); cnt("adm"); } } catch (x) { err("admGo", x); } };
      if (on("adm")) { fit(); setTimeout(fit, 460); }
      return r;
    };
  }
  // タブを押した時：そのタブの先頭へ（下へ送ったままだと、新しいタブの途中が出る）
  function admTop() { setTimeout(() => { try { const t = H.classList.contains("v127adm") && admTabs(); if (!t) return; t.style.position = "static"; const y = t.getBoundingClientRect().top; t.style.position = ""; const d = y - barH() - 4; if (d < -1) { W.scrollBy(0, d); cnt("admTop"); } } catch (e) { err("admTop", e); } }, 60); }

  let smT = 0; const sumSoon = () => { sums(); clearTimeout(smT); smT = setTimeout(sums, 1200); }; // 後から描かれる分のために、もう1回だけ
  try { const R = W.RDX; if (R && typeof R.after === "function" && !R.after.__v127nav) { const a0 = R.after, f = function () { const r = a0.apply(this, arguments); sumSoon(); return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__v127nav = 1; R.after = f; } } catch (e) { err("after", e); }

  /* ───── tst：知らせの読み上げの印 ───── */
  if (fn("toast")) { const t0 = W.toast, f = function () { const r = t0.apply(this, arguments); try { const e = on("tst") && DOC.getElementById("tst"); if (e && !e.getAttribute("role")) { e.setAttribute("role", "status"); e.setAttribute("aria-live", "polite"); } } catch (e) { err("tst", e); } return r; }; Object.keys(t0).forEach((k) => { f[k] = t0[k]; }); W.toast = f; }

  /* ───── back：履歴の鍵に「ホーム」「案件一覧・商品一覧・案件の詳細・レポート」「規制・書類・受注・出荷」を足す ─────
     v61hScr（いまの画面）・v61hKey（履歴の鍵）・v61hApply（「戻る」で当て直す）を包む。見本：{ m:"u", c:"dash", p:"food", d:"prod" }／{ m:"f", c:"finbox", h:1 }
     刷新版は、描いた後の見張り（onWell）で「アプリが自分で移った＝ホーム」と決める。描いた瞬間に履歴へ書くので、同じ決まりをここで先に当てる */
  const dashMode = () => { const R = RD(), w = String(R._want || ""); if (/^dash(:|$)/.test(w)) return w.split(":")[1] || "home"; return R._lastCur === "dash" ? R.dashMode || "home" : "home"; };
  const fwdHome = () => { const R = RD(); if (R._want) return R._want === "fhome"; if (R._lastFwd === undefined) return true; return R._lastFwd === "finbox" && !!R.fhome; };
  let popAt = 0, init = 0; // popAt＝「戻る」で案件一覧を当て直した時刻／init＝ログイン・読み込み直しの直後の最初の1回（ここでは鍵を足さない＝着く画面と描く回数は今までどおり）
  if (fn("v61hScr") && fn("v61hKey") && fn("v61hApply") && W.RDX) {
    const scr0 = W.v61hScr, key0 = W.v61hKey, ap0 = W.v61hApply;
    W.v61hScr = function () {
      const s = scr0.apply(this, arguments);
      try { if (on("back") && s && !init) { if (s.m === "f" && s.c === "finbox" && fwdHome()) s.h = 1; else if (s.m === "u" && s.c === "dash") { const d = dashMode(); if (d !== "home") { s.d = d; if (d === "case") s.dk = String(RD().caseKey || ""); } } } } catch (e) { err("scr", e); }
      return s;
    };
    W.v61hKey = function (s) { const k = key0.apply(this, arguments); try { if (on("back") && s && !init) { if (s.h) return k + "|home"; if (s.d) return k + "|" + s.d + (s.dk ? ":" + s.dk : ""); if (s.m === "u" && s.c === "ops" && s.o) return k + "|" + s.o; } } catch (e) { err("key", e); } return k; };
    W.v61hApply = function (st) {
      const R = RD(), s = st && st.s; let set = 0;
      try {
        if (on("back") && s && !init) {
          if (s.m === "f" && s.c === "finbox") { R.fhome = !!s.h; R._want = s.h ? "fhome" : "finbox"; set = 1; }
          else if (s.m === "u" && s.c === "dash") { R.dashMode = s.d || "home"; if (s.d === "case" && s.dk) R.caseKey = s.dk; R._want = "dash:" + R.dashMode; popAt = R.dashMode === "home" ? Date.now() : 0; set = 1; }
        }
      } catch (e) { err("apply", e); }
      const r = ap0.apply(this, arguments);
      if (set) { if (r) cnt("back"); else R._want = null; }
      return r;
    };
    // 履歴の1つから、足した鍵を外す（22.26 と同じ形にする）
    const plain = () => { const st = W.history.state; if (!st || typeof st !== "object" || !st.v61 || !st.s || !(st.s.h || st.s.d || st.s.c === "ops")) return; const o = Object.assign({}, st.s); delete o.h; delete o.d; delete o.dk; W.history.replaceState(Object.assign({}, st, { s: o, k: key0(o) }), ""); };
    const again = () => { const st = W.history.state; if (st && st.v61 && !st.b && fn("v61hRep") && fn("v61hIn") && W.v61hIn()) W.v61hRep(W.v61hScr()); };
    if (fn("v61hInit")) { const i0 = W.v61hInit; W.v61hInit = function () { if (!on("back")) return i0.apply(this, arguments); init = 1; try { plain(); return i0.apply(this, arguments); } finally { init = 0; try { again(); } catch (e) { err("init", e); } } }; }
    W.addEventListener("pagehide", () => { try { plain(); } catch (e) { /* 控えだけ */ } });
    W.addEventListener("pageshow", (e) => { try { if (e.persisted && on("back")) again(); } catch (x) { err("show", x); } });
    // 前の版の手当て（「戻る」で案件一覧に来たら、直前に見ていた商品一覧・案件の詳細へ移し直す）は、履歴に正しく残るようになったので、「戻る」の直後の1回だけ止める
    const g0 = W.RDX.goKey;
    if (typeof g0 === "function") {
      const g = function (k) { try { if (on("back") && popAt && Date.now() - popAt < 900 && /^dash:(?!home$)/.test(String(k)) && !(typeof V61U !== "undefined" && V61U && V61U.act > popAt)) { popAt = 0; cnt("hold"); return undefined; } } catch (e) { err("go", e); } return g0.apply(this, arguments); }; // eslint-disable-line no-undef
      Object.keys(g0).forEach((k) => { g[k] = g0[k]; }); W.RDX.goKey = g;
    }
  }

  /* ───── fix：突出のレートがもう無い時も、レート管理のその区間へ ───── */
  function fixGo(pod, mode, pol) {
    const F = W.V104FWD, D = F && F.fw ? F.fw() : null, UP = (x) => String(x || "").toUpperCase(); if (!D || !W.RDX) return false;
    const co = F.me ? F.me() : "", own = (D.rates || []).filter((r) => r && (r.co || co) === co && String(r.pod) === pod && UP(r.mode) === UP(mode) && (!pol || String(r.pol) === pol));
    if (own.some((r) => F.outOf && F.outOf(r))) return false; // 突出の行がある＝今までの道（その行を手入力の欄へ）
    try { if (fn("v33SheetClose")) W.v33SheetClose(); } catch (e) { /* 開いていない */ }
    W.RDX.goKey("frates"); const r = own[own.length - 1]; let n = 0;
    const tick = () => {
      const put = (id, v) => { const e = DOC.getElementById(id); if (!e) return false; e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); return true; };
      if (key() === "frates" && put("frPol", pol || "")) {
        put("frPod", pod); put("frMode", UP(mode) || "LCL"); put("frPrice", ""); if (r && r.tt) put("frTt", r.tt); if (r && r.valid) put("frValid", r.valid);
        const p = DOC.getElementById("frPrice"); if (p) { p.scrollIntoView({ block: "center" }); p.focus(); }
        const L = `${pol ? pol + " → " : ""}${pod}（${UP(mode)}）`;
        say(r ? M(`${L}のレートは、もう直っています。変える時は、運賃を入れて「追加」を押してください`, `The rate for ${L} is already fixed. To change it, enter a price and press Add`, `${L} 的运价已修正。如需更改，请输入运价后点“添加”`, `La tarifa de ${L} ya está corregida. Para cambiarla, introduzca el precio y pulse Añadir`)
          : M(`${L}のレートは、いま登録がありません。運賃を入れて「追加」を押してください`, `No rate is registered for ${L}. Enter a price and press Add`, `${L} 目前没有登记运价。请输入运价后点“添加”`, `No hay tarifa registrada para ${L}. Introduzca el precio y pulse Añadir`));
        cnt("fix"); return;
      }
      if (n++ < 25) setTimeout(tick, 200);
    };
    setTimeout(tick, 300); return true;
  }

  /* ───── empty：空のまま押した時の1行 ───── */
  const Q = () => M("質問を入れてから押してください", "Enter your question first", "请先输入问题", "Escriba primero su pregunta"), U = () => M("URL を入れてから押してください", "Enter the URL first", "请先输入 URL", "Introduzca primero la URL"), X = () => M("文字を入れてから押してください", "Enter some text first", "请先输入文字", "Escriba algo primero");
  const id = (x) => () => DOC.getElementById(x);
  const J = () => M("日本語の言葉を入れてから押してください", "Enter the Japanese word first", "请先输入日语词", "Escriba primero la palabra en japonés");
  const S1 = () => M("選んでから押してください", "Choose one first", "请先选择", "Elija uno primero");
  const EMP = [
    ["#fwdqgo", (b) => $("#fwdqq, #fwdq", b.closest("#pn, #well") || DOC), Q], [".fqgo", (b) => $(".fqin", b.closest(".c, details, div:has(.fqin)") || DOC), Q], ["#legsend", id("legq"), Q], ["#sqgo", id("sq"), Q], ["#admgo", id("admq"), Q],
    ["[data-rqgo]", (b) => DOC.getElementById("rqi" + b.getAttribute("data-rqgo")), Q], ["#legurlgo", id("legurl"), U], ["#mbUrlGo", id("mbUrl"), U], ["#srcugo", id("srcu"), U], ["#d30rxa", id("d30rx"), X], ["#rqcqb", (b) => $("#rqcq", b.closest("[role=dialog], .v33sheet, body")), X], ["#dmRgo", id("dmR"), X], ["#v56rqgladd", id("v56rqglsel"), S1], ["#v33glf button[type=submit]", () => $("#v33glf [name=ja]"), J],
  ];
  function emptyHint(t) {
    for (const [s, f, m] of EMP) {
      const b = t.closest(s); if (!b) continue; if (b.disabled) return;
      const i = f(b); if (!i || !("value" in i) || String(i.value).trim() || !vis(i)) return;
      cnt("empty"); setTimeout(() => { try { if (!vis(i) || String(i.value).trim()) return; i.focus(); say(m()); } catch (e) { err("empty2", e); } }, 0); return;
    }
  }

  /* ───── done：「最近終わったこと」の行き先 ─────
     この案件で起きたことの記録（D.timeline＝[日時, 出来事, 中身]）の行には、行き先が無かった。中身が実際にある画面を探して付ける。見つからない物は、記録の全文が並ぶ「タスク」の画面へ */
  const curD = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function actOf(x) {
    const d = curD(), row = ((d && d.timeline) || []).find((r) => Array.isArray(r) && String(r[1]) === x.label); const c = row ? String(row[2] || "") : "";
    if (c && /\.(xlsx?|pdf|docx?|pptx?|csv|png|jpe?g)/i.test(c) && ((d && d.docs) || []).some((f) => f && String(f[0]) === c)) return { k: "docs", find: c };
    if (/^[A-Z]{2,4}-[A-Z]{2}-[\w-]+$/.test(c)) { const f = ((d && d.docs) || []).find((y) => y && String(y[0]).indexOf(c) === 0); if (f) return { k: "docs", find: String(f[0]) }; }
    if (/メッセージ/.test(x.label) && c) { const w = c.split(/\s*[\d０-９「（(]|\s*[がをは]\s*/)[0].trim(); if (w.length > 3 && ((d && d.msgs) || []).some((m) => m && String(m.body || "").replace(/<[^>]*>/g, "").indexOf(w) >= 0)) return { k: "msg", find: w }; }
    return { k: "task", find: x.label, at: row ? String(row[0]) : "" };
  }
  // 吹き出しの1通・記録の1行を探して、その所へ（前の版の探し方は、長い文の吹き出しと、画面で言い直した行を見つけられない）
  function goRow(a) {
    W.RDX.goKey(a.k); let n = 0; const t0 = Date.now();
    const go = () => {
      try {
        if (typeof V61U !== "undefined" && V61U && V61U.act > t0 + 60) return; // eslint-disable-line no-undef
        const e = key() !== a.k ? null : a.k === "msg" ? [...DOC.querySelectorAll("#mlist [data-mi]")].filter((x) => vis(x) && (x.textContent || "").indexOf(a.find) >= 0).pop()
          : [...DOC.querySelectorAll("#well .ti")].filter((x) => vis(x) && ((x.querySelector("time") || {}).textContent || "").trim() === a.at).find((x, i, L) => L.length < 2 || (x.textContent || "").indexOf(a.find) >= 0 || i === L.length - 1);
        if (!e) { if (n++ < 30) setTimeout(go, 250); return; }
        e.scrollIntoView({ block: "center" }); e.classList.add("k-jnyhit"); setTimeout(() => e.classList.remove("k-jnyhit"), 4000); cnt("row");
      } catch (x) { err("goRow", x); }
    };
    setTimeout(go, 900);
  }
  try {
    const B = W.V110BALL;
    if (B && typeof B.recent === "function") { const r0 = B.recent; B.recent = function () { const R = r0.apply(this, arguments); try { if (on("done") && Array.isArray(R)) return R.map((x) => (x && !x.act && x.kind === "log" ? Object.assign({}, x, { act: actOf(x), kind: "log" }) : x)); } catch (e) { err("done", e); } return R; }; Object.keys(r0).forEach((k) => { B.recent[k] = r0[k]; }); }
  } catch (e) { err("doneW", e); }

  /* ───── land：着いた所（依頼の行・光らせた部品・［前提を直す］）が、画面が落ち着いた後も見えているようにする ─────
     移った後に上の部品が描かれたり縮んだりして、示した所が上の帯の下や画面の外へずれていた。見つかってから約8秒の間に5回だけ見て、隠れた時だけ動かす（押した・自分で送った後は触らない） */
  function hold(find, first) {
    const t0 = Date.now(), ST = [500, 900, 1300, 2200, 3000]; let own = false, el = null, seen = 0, k = 0;
    const mine = () => { own = true; }; ["wheel", "touchmove"].forEach((n) => W.addEventListener(n, mine, { passive: true, once: true }));
    const go = () => {
      try {
        if (own || (typeof V61U !== "undefined" && V61U && V61U.act > t0 + 60) || dwOn() || Date.now() - t0 > 25000) return; // eslint-disable-line no-undef
        el = find(el) || el;
        if (vis(el)) {
          if (!seen) { seen = 1; if (first) first(el); }
          const r = el.getBoundingClientRect(), top = barH(), H1 = W.innerHeight;
          if (r.top < top + 8 || r.bottom > H1 - 8) { if (r.height <= H1 - top - 16) { el.scrollIntoView({ block: "center" }); cnt("settle"); } else if (r.top < top || r.top > H1 * 0.6) { W.scrollBy(0, r.top - top - 12); cnt("settle"); } }
        }
        const ms = seen ? ST[k++] : 600; if (ms) setTimeout(go, ms);
      } catch (e) { err("hold", e); }
    };
    setTimeout(go, 500);
  }
  const landRow = (g) => hold(() => (key() !== "finbox" ? null : [...DOC.querySelectorAll("#well table tbody tr")].find((r) => (g === "rdy" ? r.querySelector(".v70frdy") : /仮押さえ/.test(r.textContent)))), (t) => { t.scrollIntoView({ block: "center" }); t.classList.add("k-jnyhit"); setTimeout(() => t.classList.remove("k-jnyhit"), 5000); cnt("land"); });
  const settle = (prem) => hold(() => (prem ? [...DOC.querySelectorAll("#well button")].find((x) => /^(前提を直す|Edit the basis|Edit basis|Fix the basis|修改前提|Corregir|Editar la base)/.test((x.textContent || "").trim()) && vis(x)) : [...DOC.querySelectorAll("#well .k-jnyhit, #well .v127u-lit")].filter(vis).pop()));

  /* ───── quote：出荷を進めるの［見積を依頼する］［見積を比べる］ ─────
     依頼の欄（AI見積の履歴・「＋ 新しくAI見積を依頼」）は 22.07 から窓の中なのに、ボタンは画面の元の場所を光らせていて、押しても何も進まなかった（公開中も同じ）。窓を開いて、依頼のボタンを光らせる */
  function quoteGo(b) {
    const el = DOC.getElementById("fwdgo2") || DOC.getElementById("fwdhist"); if (!el || vis(el)) return false;
    const cmp = b.getAttribute("data-arg") === "ship.cmp", O = W.V107ORD;
    if (cmp) { try { const f = O && O.fwdOf ? O.fwdOf(O.curShip ? O.curShip() : null) : null; if (f && (f.holdR || f.last)) return false; } catch (e) { return false; } } // 依頼した見積がある時は、前のまま（その見積を開く）
    const win = el.closest("[data-z7uw]"), o = win && win.__z7ubar && $("[data-z7uwo]", win.__z7ubar); if (!o) return false;
    o.click(); cnt("quote");
    setTimeout(() => { try { const g = DOC.getElementById("fwdgo2"); if (vis(g)) { g.scrollIntoView({ block: "center" }); g.classList.add("k-jnyhit"); setTimeout(() => g.classList.remove("k-jnyhit"), 5000); g.focus({ preventScroll: true }); } } catch (e) { err("quote", e); } }, 350);
    say(cmp ? M("まだ見積の依頼がありません。「＋ 新しくAI見積を依頼」から始めます", "No quote requests yet. Start from “+ Request a new AI quote”", "还没有询价。请从“＋ 新的AI报价请求”开始", "Aún no hay solicitudes. Empiece con «＋ Nueva cotización IA»") : M("「＋ 新しくAI見積を依頼」から、送る前に確かめて依頼します", "Use “+ Request a new AI quote” (you confirm before sending)", "通过“＋ 新的AI报价请求”，发送前确认后询价", "Use «＋ Nueva cotización IA» (confirma antes de enviar)"));
    return true;
  }

  // 商品情報の［未登録の項目へ］［任意の項目へ］：行き先（価格の有効期限・供給できる最大数量の欄）は、自分で登録した商品にだけ出る。見本の商品では行き先が無く、押しても何も起きなかった → 理由を1行で。欄が窓の中なら窓を開く
  function optGo() {
    let g = ""; try { const L = fn("v90ctyOptMiss") ? W.v90ctyOptMiss() : []; g = L && L[0] ? String(L[0].go || "") : ""; } catch (e) { return false; }
    if (g !== "v83pxc") return false;
    const el = DOC.getElementById("v83pxc");
    if (!el) { let own = true; try { own = !!(fn("v83pxCurTen") && W.v83pxCurTen()); } catch (e) { own = true; } if (own) return false; cnt("optgo"); say(M("この項目は、見本の商品では変えられません。自社の商品を登録すると入れられます", "These items cannot be changed for a sample product. Register your own product to fill them in", "样品商品无法修改这些项目。登记自己的商品后即可填写", "Estos campos no se pueden cambiar en un producto de muestra. Registre su propio producto")); return true; }
    if (vis(el)) return false;
    const win = el.closest("[data-z7uw]"), o = win && win.__z7ubar && $("[data-z7uwo]", win.__z7ubar); if (!o) return false;
    o.click(); cnt("optgo"); setTimeout(() => { try { if (vis(el)) el.scrollIntoView({ block: "center" }); const f = [...el.querySelectorAll("input,select,textarea,button")].find(vis); if (f) f.focus({ preventScroll: true }); } catch (e) { err("optgo", e); } }, 350); return true;
  }

  /* ───── oc：命令の対応表（V84MIG_REG）に無くて、押しても黙って無視されていたボタン ───── */
  const OC = [[/^v56docOrdOpen\('((?:[^'\\]|\\.)*)'\)$/, (a) => { if (fn("v56docOrdOpen")) W.v56docOrdOpen(a[1].replace(/\\(.)/g, "$1")); }]];
  function ocReg() {
    const R = W.V84MIG_REG; if (!R || !Array.isArray(R.t) || R.__v127nav) return; R.__v127nav = 1;
    OC.forEach(([re, f]) => { const pre = /^\^([\w$]+)/.exec(re.source); R.t.push([pre ? pre[1] : "", re, "", function (ev, a) { if (!on("oc")) return; cnt("oc"); f([""].concat(a)); }]); });
  }

  /* ───── tabs：貿易実務の5つのタブ（規制・書類・出荷・受注・この案件の書類）。押したタブの帯が、移った後も同じ高さに見えているようにする ─────
     タブの上にある箱の高さが画面ごとに違うのに、送った位置だけ引き継いでいて、タブも見出しも見えない表の途中に着いていた（書類 → この案件の書類） */
  function tabStay(b) {
    const bar0 = b.closest(".optabs"); if (!bar0) return;
    const k0 = key(), y0 = Math.max(barH() + 12, Math.min(bar0.getBoundingClientRect().top, W.innerHeight * 0.55)), t0 = Date.now(), ST = [250, 500, 700, 1000, 1500, 2500]; let own = false, k = 0, seen = 0;
    const mine = () => { own = true; }; ["wheel", "touchmove"].forEach((n) => W.addEventListener(n, mine, { passive: true, once: true }));
    const go = () => {
      try {
        if (own || (typeof V61U !== "undefined" && V61U && V61U.act > t0 + 60) || dwOn() || Date.now() - t0 > 20000) return; // eslint-disable-line no-undef
        const n = key() !== k0 && [...DOC.querySelectorAll("#well .optabs")].find(vis);
        if (n) { seen = 1; const d = n.getBoundingClientRect().top - y0; if (Math.abs(d) > 8) { W.scrollBy({ top: d, behavior: "instant" }); cnt("tabs"); } }
        const ms = seen ? ST[k++] : 120; if (ms) setTimeout(go, ms);
      } catch (e) { err("tabs", e); }
    };
    setTimeout(go, 60);
  }

  /* ───── need：商品情報に欄が無い項目（規格書・証明書など）は、資料を足すボタンへ ───── */
  function needFill() {
    const R = RD()._jny; if (!R || !Array.isArray(R.S)) return;
    const up = ["別の資料を読み込む", "Load other documents", "读取其他资料", "Cargar otros documentos"];
    R.S.forEach((s) => ((s && s.it) || []).forEach((x) => { const g = x && !x.ok && x.go; if (!g || g.k !== "item") return; const f = (Array.isArray(g.find) ? g.find : [g.find]).filter(Boolean); if (f.indexOf(up[0]) < 0) { try { g.find = f.concat(up); cnt("need"); } catch (e) { /* 書けない物はそのまま */ } } }));
  }

  /* ───── pin：地図の重なった点。ほかの点の真ん中（7px 以内）を押していたら、その点を押したことにする（国の名前を押した時は、その国のまま） ───── */
  function pinFix(e, p) {
    if (!e.isTrusted) return false; let best = null, bd = 7.01, own = 1e9;
    DOC.querySelectorAll("#mapin .pin[data-base]").forEach((q) => { const i = q.querySelector("i"); if (!vis(i)) return; const r = i.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); if (q === p) own = d; else if (d < bd) { bd = d; best = q; } });
    if (!best || bd >= own) return false; cnt("pin"); best.click(); return true;
  }

  /* ───── 押した時（前の版の聞き手より先に見る） ───── */
  W.addEventListener("click", (e) => {
    try {
      const t = e.target; if (!t || !t.closest || V.sw === false) return;
      if (on("fix")) { const b = t.closest("[data-v104fix]"); if (b) { const [pod, mode, pol] = String(b.getAttribute("data-v104fix") || "").split("|"); if (fixGo(pod, mode, pol)) { e.preventDefault(); e.stopImmediatePropagation(); return; } } }
      if (on("land")) { const b = t.closest('[data-v70fgo="held"],[data-v70fgo="rdy"]'); if (b) landRow(b.getAttribute("data-v70fgo")); else if (t.closest("[data-jnys],[data-jnyi],[data-jnynext],[data-v110b],[data-v119jp]")) settle(!!t.closest('[data-v119jp="doc"]')); }
      if (on("tabs")) { const b = t.closest("#well .optabs button, #well .optabs a"); if (b) tabStay(b); }
      if (on("quote")) { const b = t.closest('[data-act="v107o.act"][data-arg="ship.fwd"],[data-act="v107o.act"][data-arg="ship.cmp"]'); if (b && quoteGo(b)) { e.preventDefault(); e.stopImmediatePropagation(); return; } if (t.closest("[data-v90opt]") && optGo()) { e.preventDefault(); e.stopImmediatePropagation(); return; } }
      if (on("done")) { const b = t.closest('[data-v110b="done"]'), x = b && W.V110BALL && fnOf(W.V110BALL.recent) ? (W.V110BALL.recent(3) || [])[+b.getAttribute("data-i")] : null; if (x && x.kind === "log" && x.act && (x.act.k === "msg" || x.act.at)) { e.preventDefault(); e.stopImmediatePropagation(); goRow(x.act); return; } }
      if (on("pin")) { const b = t.closest("#mapin .pin[data-base]"); if (b && pinFix(e, b)) { e.preventDefault(); e.stopImmediatePropagation(); return; } }
      if (on("adm") && t.closest('.v84at [data-act="sub.admTab"]')) admTop();
      if (on("empty")) emptyHint(t);
      if (on("need") && t.closest("[data-jnys],[data-jnyi],[data-jnynext],[data-v110b],[data-v118j],#rdjny")) needFill();
    } catch (x) { err("click", x); }
  }, true);

  /* ───── focus：引き出しが開いたら中へ・閉じたら押した所へ ───── */
  const dwOn = () => { const d = DOC.getElementById("dw"); return !!(d && d.dataset.open === "true"); };
  let opener = null, tm = 0;
  if (fn("openDW") && fn("closeDW")) {
    const o0 = W.openDW, c0 = W.closeDW;
    const o1 = function () {
      let a = null, was = false; try { a = DOC.activeElement; was = dwOn(); } catch (e) { /* 無視 */ }
      const r = o0.apply(this, arguments); sumSoon();
      try {
        if (on("focus")) {
          const pn = DOC.getElementById("pn"); if (!was || !opener) opener = a && a !== DOC.body && !(pn && pn.contains(a)) ? a : was ? opener : null;
          clearTimeout(tm); tm = setTimeout(() => {
            try {
              const n = DOC.activeElement; if (!dwOn() || !pn || pn.contains(n) || (n && n !== DOC.body && n !== a)) return; // もう中にいる・ほかの窓が受け取った
              const h = [...pn.querySelectorAll("h1,h2,h3,h4,[role=heading]")].find(vis) || pn; if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); h.setAttribute("data-v127nf", "1"); h.focus({ preventScroll: true }); cnt("focus");
            } catch (e) { err("focus2", e); }
          }, 380);
        }
      } catch (e) { err("focus", e); }
      return r;
    };
    const c1 = function () {
      const r = c0.apply(this, arguments);
      try {
        clearTimeout(tm); const p = opener, pn = DOC.getElementById("pn"), n = DOC.activeElement; opener = null;
        if (on("focus") && p && !dwOn() && vis(p) && !p.matches("abbr,.tm,.k-q,input,textarea,select") && (!n || n === DOC.body || (pn && pn.contains(n)))) { p.focus({ preventScroll: true }); cnt("ret"); }
      } catch (e) { err("ret", e); }
      return r;
    };
    Object.keys(o0).forEach((k) => { o1[k] = o0[k]; }); Object.keys(c0).forEach((k) => { c1[k] = c0[k]; }); W.openDW = o1; W.closeDW = c1;
  }

  /* ───── sp：スマホの返信欄の上の1行 ───── */
  function spNote() {
    const S = W.V110MOB, d = S && S.st && S.st.det, x = d && d.id != null ? d.id : null; if (x == null) return;
    const th = (fn("dmThreads") ? W.dmThreads() : {})[x] || {}, to = th.to || (fn("bmAddr") ? W.bmAddr(x) : ""), T = fn("bmTen") ? W.bmTen() : null, cc = (T && T.dmFrom) || "";
    const a = to || M("未開示（相手が承諾すると出ます）", "not disclosed yet (shown once the buyer agrees)", "尚未公开（对方同意后显示）", "aún no disponible (cuando el comprador acepte)"), c = cc || M("なし", "none", "无", "ninguna");
    DOC.querySelectorAll("#v110mob .v110p-fnote").forEach((p) => { if (/^(送信元：|From: |发件人：|Remitente: )/.test(p.textContent || "")) { p.textContent = M(`宛先：${a}／控え：${c}。この相手からの返信だけがここに届きます。`, `To: ${a} / Copy: ${c}. Only this buyer's replies arrive here.`, `收件人：${a}／抄送：${c}。只有该对方的回复会进入此对话。`, `Para: ${a} / Copia: ${c}. Aquí solo llegan las respuestas de este comprador.`); cnt("sp"); } });
  }
  try { const L = W.V110MOB_LOGIC; if (L && typeof L.dmFrom === "function") { const f0 = L.dmFrom; L.dmFrom = function () { try { if (on("sp")) Promise.resolve().then(() => { try { spNote(); } catch (e) { err("sp", e); } }); } catch (e) { err("spW", e); } return f0.apply(this, arguments); }; } } catch (e) { err("spL", e); }

  try { ocReg(); } catch (e) { err("oc", e); }
  V.apply();
})();
