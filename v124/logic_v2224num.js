/* 22.24 num（12/20 第31回 UAT・土台 22.23.1 に組み直し）：数・件数・成長度のそろい
   受け持ち：R812（件数の不一致）・R758 残り（契約継続率の母数）・N1（成長度の差の印と表示の値）・N2（ログイン直後の成長度の「—」）
   数の1つの正は 22.20 の window.V120NUM.counts()。ここでは「違うものを数えている数」に言葉を付けて、同じ画面で足し算が合うようにする。
   公開中の直し（22.22 V122FIX・22.23 V123FIX）が勝つ。重なるものは外した：
     ・R812 turn（ホームの「（タスクの画面 n件）」を内訳に）→ 外した。22.22 H1 が「件数は1つ（あなたの番）」にして、その札を出さない（rd_v122fix.css .v120n-turn）
     ・R812 tsk（タスクの画面の「残タスク数」の下に あなた／STANDAGE）→ 外した。比べる元の「（タスクの画面 n件）」が H1 で消え、22.23.1 のタスクの画面には「残タスク数」の札も無い（22.22 T1）
   切り替え：window.V124NUM = false で入れない。V124NUM.sw = false で 22.23.1 と同じ（V124NUM.apply() で描き直し）。
     V124NUM.opt.<deal|s6|rate|mark|wait> = false で、直しごとに直す前。最後のエラーは V124NUM.err。
   ・R812 deal：商談の画面。上の帯「商談の状況（失注を除く）」の数と、一覧「全 5件中 4件を表示」・箱「5社 商談の相手」は、同じ相手（b30Collect の行）を数えているが、
         失注の相手がどこにも出ていなかった（2＋1＋0＋0＋1＝4 と 5 が合わない）。22.22 Q1 は箱の見積の数だけで、ここは残っていた。
         → 帯の下に1行「商談の相手 5社 ＝ やり取り中 4社 ＋ 失注 1社」・一覧の見出しの後ろに「・失注 1社」。
   ・R812 s6  ：STEP06 の詳細「いま：…見積の下書き 0件・送信済み あり」は、現在地バーを描いた時の控え（RD._jny）から作られ、あとの下書きで
         商談の画面の箱とずれることがある（22.22 Q1 は商談の画面の箱だけ）。→ 開くたびに V101DEAL.step6() のいまの値で書き直す。
         言葉は 22.22 Q1 の箱「1社 見積提示（下書き 1件）」に合わせて「見積提示 1社（下書き 1件）」（見積提示の数＝上の帯の「提案済み（見積提示）」と同じ元）。
   ・R758 rate：経営の数字「契約継続率 1／1社」→「取引を始めた相手 1社中 1社」（数え方は 22.13 dash のまま。公開中は触っていない）。
   ・N1 mark ：22.22 U4・22.23 G1 は v801p801Track（「前に見たとき → いま」の控え）だけを直した。22.13 num の札の差の印（「+3」・title の「さっき a% → いま b%」）は
         別の控え（V113NUM.whys・sessionStorage＝同じタブの前のログインの値も残る）で、見せていない値からの差が残っていた。
         → このログインで見せた値（そろった後に出した値）からの差のときだけ出す。「そろう前」の物差しは 22.23 G1 と同じ（V123FIX.held()）。
   ・N2 wait ：ログインの直後、成長度の数がそろうまでの「—」（22.21 sel の hold）を「集計中」の短い言葉にする（公開中は触っていない）。数は今までどおり伏せる。
   常時の MutationObserver・1秒より細かいくり返しのタイマーは作らない。#well の直下は書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.V124NUM === false) return;
  if (W.V124NUM && W.V124NUM.__v124num) return;
  const V = (W.V124NUM = Object.assign({}, W.V124NUM && typeof W.V124NUM === "object" ? W.V124NUM : {}));
  V.__v124num = 1; V.v = "22.24";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ deal: true, s6: true, rate: true, mark: true, wait: true }, V.opt || {});
  V.err = null; V.errs = [];
  V.n = { after: 0, deal: 0, list: 0, s6: 0, rate: 0, markHide: 0, whyHide: 0, shownSkip: 0, seen: 0 };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function err(w, e) { V.err = w + ": " + String((e && e.message) || e).slice(0, 200); try { V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 無視 */ } }
  V._err = err;
  V.set = (k, v) => { V.opt[k] = v !== false; V.apply(); };
  function lang() { try { const el = Dc.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || Dc.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  V.lang = lang;
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  V.M = M;
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? o[k] : m));
  V.F = F;
  const g = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const ten = () => g(() => TEN, null); // eslint-disable-line no-undef
  const dat = () => g(() => D, null); // eslint-disable-line no-undef
  const isFwd = () => g(() => !!(W.RDX && typeof W.RDX.isFwd === "function" && W.RDX.isFwd()), false);
  const loggedIn = () => g(() => typeof SES !== "undefined" && !!(SES && SES.code) && !Dc.body.classList.contains("locked"), false); // eslint-disable-line no-undef

  /* ═════════ R812 deal：商談の相手の数（帯・一覧と同じ元＝b30Collect の行） ═════════ */
  function dealNums() {
    const rows = g(() => (typeof b30Collect === "function" ? b30Collect() : null), null); // eslint-disable-line no-undef
    if (!Array.isArray(rows)) return null;
    const R = rows.filter(Boolean);
    const lost = R.filter((r) => r.lead === "失注" || r.st === "失注").length;
    const by = {}; R.forEach((r) => { if (r.lead === "失注" || r.st === "失注") return; const k = String(r.st || ""); by[k] = (by[k] || 0) + 1; });
    return { n: R.length, lost, act: R.length - lost, by };
  }
  V.dealNums = dealNums;
  V.dealLine = function (x) {
    x = x || dealNums(); if (!x || !x.n) return "";
    if (!x.lost) return "";
    return F(M("商談の相手 {n}社 ＝ やり取り中 {a}社 ＋ 失注 {l}社", "{n} buyers = {a} in talks + {l} lost", "商谈对象 {n} 家 ＝ 沟通中 {a} 家 ＋ 失单 {l} 家", "{n} compradores = {a} en conversación + {l} perdidos"), { n: x.n, a: x.act, l: x.lost });
  };
  V.listTail = function (x) {
    x = x || dealNums(); if (!x || !x.lost) return "";
    return F(M("・失注 {l}社", " · {l} lost", "・失单 {l} 家", " · {l} perdidos"), { l: x.lost });
  };

  /* ═════════ R812 s6：STEP06 の詳細の1行を、いまの値で ═════════ */
  V.s6Text = function () {
    const DL = W.V101DEAL;
    const s6 = g(() => (DL && typeof DL.step6 === "function" ? DL.step6() : null), null);
    if (!s6 || s6.nP == null) return "";
    const x = dealNums();
    const q = x && x.by ? (x.by["見積提示"] || 0) : null; // 上の帯の「提案済み（見積提示）」・22.22 Q1 の箱と同じ数
    if (q == null) return "";
    return F(M("いま：商談の相手 {p}社（送った {s}社）・見積提示 {q}社（下書き {d}件）。下書きを保存しても相手には届きません（「送った」に数えません）。",
      "Now: {p} partner(s) ({s} contacted), quoted {q} (drafts {d}). Saving a draft sends nothing.",
      "现在：商谈对象 {p} 家（已发送 {s} 家）・已报价 {q} 家（草稿 {d} 件）。保存草稿不会发送给对方（不计入“已发送”）。",
      "Ahora: {p} compradores ({s} contactados), cotizados {q} (borradores {d}). Guardar un borrador no envía nada."),
    { p: s6.nP, s: s6.nS, d: s6.nD, q });
  };

  /* ═════════ R758 rate：契約継続率の母数 ═════════ */
  V.rateText = function (a, b) {
    return F(M("取引を始めた相手 {b}社中 {a}社", "{a} of {b} buyers who started trading", "开始交易的买家 {b} 家中 {a} 家", "{a} de {b} compradores que empezaron a comerciar"), { a, b });
  };
  V.rateParse = function (s) {
    s = String(s || "");
    let m = s.match(/^(\d+)／(\d+)\s*(?:社|家)$/); if (m) return [+m[1], +m[2]];
    m = s.match(/^(\d+)\s+(?:of|de)\s+(\d+)$/); if (m) return [+m[1], +m[2]];
    return null;
  };

  /* ═════════ N1 mark：成長度の差の印は、このログインで見せた値からの差だけ ═════════ */
  const SEEN = { ses: "", map: Object.create(null) };
  V.seen = SEEN;
  const sesKey = () => g(() => String((SES && SES.code) || "") + "|" + String((W.V118NUM && W.V118NUM.loginAt) || ""), ""); // eslint-disable-line no-undef
  const pkey = () => { const T = ten(); return T ? String(T.co || "") + "|" + String(T.item || "") + "|" + String(T.sku || "") : ""; };
  const settled = () => { const N = W.V118NUM; if (!N || N.sw === false || typeof N.settled !== "function") return true; return !!g(() => N.settled(), true); };
  const holding = () => Dc.documentElement.classList.contains("v121sel-hold");
  // そろう前：22.23 G1 と同じ物差し（V123FIX.held()）を先に。無い版は 22.18 num の settled と 22.21 sel の印
  const held = () => { const P = W.V123FIX; if (P && P !== false && typeof P.held === "function") { if (g(() => !!P.held(), false)) return true; } return !settled() || holding(); };
  V.held = held;
  function shownPct() { const C = g(() => W.V120NUM.counts(), null); const p = C && C.grow ? C.grow.pct : null; return typeof p === "number" ? p : g(() => Math.round(W.aiLevel().pct), null); }
  V.shownPct = shownPct;
  function seenSet() { const sk = sesKey(); if (sk !== SEEN.ses) { SEEN.ses = sk; SEEN.map = Object.create(null); } const pk = pkey(); if (!pk) return null; return (SEEN.map[pk] = SEEN.map[pk] || []); }
  // 見せた：そろった後（hold でない）に上の帯・ホームの札・AI の画面で成長度が見えているとき（仕上げの後に呼ぶ）
  V.noteSeen = function () {
    if (!loggedIn() || isFwd() || held()) return;
    const vis = (e) => e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
    const any = [...Dc.querySelectorAll("#rdjny .v101d-grow, #well .k-lvchip, #well .g2ctr")].some(vis);
    if (!any) return;
    const p = shownPct(); if (typeof p !== "number") return;
    const S = seenSet(); if (!S) return;
    if (S.indexOf(p) < 0) { S.push(p); V.n.seen++; }
  };
  function okDelta(x) {
    if (!x) return false;
    const S = seenSet(); if (!S) return false;
    const now = shownPct();
    return S.indexOf(+x.from) >= 0 && +x.to === now;
  }
  V.okDelta = okDelta;
  function wrapProp(O, name, mk) {
    try {
      const o = O && O[name];
      if (typeof o !== "function" || o.__v124num) return false;
      const f = mk(o); f.__v124num = 1; f.__v124orig = o;
      O[name] = f; return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function hookMark() {
    const N = W.V113NUM;
    if (!N || typeof N.delta !== "function") return false;
    wrapProp(N, "delta", (o) => function () {
      const r = o.apply(this, arguments);
      if (!r || !on("mark")) return r;
      try { const x = typeof N.whyOf === "function" ? N.whyOf(arguments[0]) : null; if (!okDelta(x)) { V.n.markHide++; return ""; } } catch (e) { err("delta", e); }
      return r;
    });
    wrapProp(N, "why", (o) => function () {
      const r = o.apply(this, arguments);
      if (!r || !on("mark")) return r;
      try { const x = typeof N.whyOf === "function" ? N.whyOf(arguments[0]) : null; if (!okDelta(x)) { V.n.whyHide++; return ""; } } catch (e) { err("why", e); }
      return r;
    });
    // そろう前（hold の間）は「さっき」の控えを取らない（途中の値を控えにしない）
    wrapProp(N, "shown", (o) => function () {
      if (on("mark") && held()) { V.n.shownSkip++; return; }
      return o.apply(this, arguments);
    });
    return true;
  }
  V.hookMark = hookMark;

  /* ═════════ N2 wait：html の印（CSS が「集計中」を出す） ═════════ */
  function markHtml() {
    const h = Dc.documentElement;
    const want = on("wait");
    if (h.classList.contains("v124num-wait") !== want) h.classList.toggle("v124num-wait", want);
    const l = lang();
    if (h.getAttribute("data-v124num-l") !== l) h.setAttribute("data-v124num-l", l);
  }
  V.markHtml = markHtml;
  try { markHtml(); } catch (e) { err("markHtml0", e); }
  try { hookMark(); } catch (e) { err("hookMark0", e); }
})();
