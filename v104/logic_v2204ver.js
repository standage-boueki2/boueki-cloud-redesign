/* 22.04 ver（2026-11-29・第17回 UAT No.673・680・666 の残り）：版の表示と「新しい版を公開しました」の知らせ。見せ方は rd_v104ver.js
   土台（v214VerCheck・v214OnNewer・v214Bar〔index.html の 21.4〕）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果）。最後のエラーは window.V104VER.err。
   No.680（低）「新しい版を公開しました」が作業中に繰り返し出る
     原因：v214Bar の「あとで」は帯を消すだけ。版の確かめ（v214VerCheck）は 10分ごと・タブに戻るたび（1分あけて）に走り、
           同じ新しい版を見つけるたびに帯を作り直していた。
     直し：「あとで」を押した版（build）をこのタブで覚え、同じ版では帯を出し直さない（もっと新しい版が出たときだけ、もう一度出す）。
           代わりに、左下の版の表示の横に小さな「新しい版 22.xx あり」を置き、押せば帯（説明と再読み込み）をいつでも開ける。
           入力欄に文字を打っている間は帯を出さず、手が止まってから出す（打っている途中に画面の下へ割り込まない）。
   No.673（中）同じセッションの中で版が 22.03.2 → 22.03.3 に変わった。表示中の版と、再読み込みが要るかが分かりにくい
     原因：帯は「新しい版を公開しました」だけで、いま表示中の版・新しい版の番号・急ぎかどうかを書いていない。
           ログインの前の画面（物流会社・管理者のログイン画面）では、新しい版を見つけると黙って読み込み直す（v214OnNewer）ため、
           途中で版が変わったことに気づけない。
     直し：① 帯に「いま表示中：版 22.03.2 → 新しい版：版 22.03.3（build …）」と、急ぎかどうか（version.json の need が 1 のときだけ「再読み込みが要ります」、
              ふだんは「急ぎではありません。作業の区切りで」）と、主な変更（version.json の note）を書く。
           ② ログインの前に自動で読み込み直したときは、読み込み直したあとのログイン画面に「版を 22.03.2 から 22.03.3 に更新しました（ログインの前だったので自動で）」を1回出す。
           ③ このタブで使った版の移り変わり（例：22.03.2 → 22.03.3・20:31）を版の表示の下に書く（UAT の記録にそのまま写せる）。
   No.666 の残り：ログインの後の版の表示（左下）にも、新しい版があること・このタブでの版の移り変わりを出す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104VER && W.V104VER.__logic) return;
  const V = (W.V104VER = W.V104VER || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.opt = Object.assign({ on: true, deferTyping: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const SS = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 保存できなくても動く */ } },
  };
  const curB = () => { try { return typeof BC20_BUILD !== "undefined" ? String(BC20_BUILD || "") : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const curV = () => { try { return typeof BC20_VER !== "undefined" ? String(BC20_VER || "") : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const ses = () => { try { return typeof SES !== "undefined" && SES ? SES : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const v214 = () => { try { return typeof V214 !== "undefined" ? V214 : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.curB = curB; V.curV = curV; V.ses = ses;
  const K_HIST = "bc20_v104vh", K_LATER = "bc20_v104later", K_AUTO = "bc20_v104auto";
  const hhmm = (t) => { const d = new Date(+t || 0); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  V.hhmm = hhmm;

  /* ── このタブで使った版の移り変わり（読み込むたびに、前と違えば足す・最大8件） ── */
  try {
    const b = curB(), v = curV();
    if (b) {
      let h = SS.get(K_HIST);
      if (!Array.isArray(h)) h = [];
      const last = h[h.length - 1];
      if (!last || last.b !== b) { h.push({ b, v, at: Date.now() }); if (h.length > 8) h = h.slice(-8); SS.set(K_HIST, h); }
    }
  } catch (e) { err("hist", e); }
  V.hist = () => { const h = SS.get(K_HIST); return Array.isArray(h) ? h.filter((x) => x && x.b) : []; };
  // 例：「このタブで 22.03.2 → 22.03.3（20:31 から今の版）」。1つしか無ければ空
  V.histText = () => {
    const h = V.hist();
    if (h.length < 2) return "";
    const seq = h.map((x) => x.v || x.b).join(" → ");
    const at = hhmm(h[h.length - 1].at);
    return M("このタブで " + seq + "（" + at + " から今の版）", "This tab: " + seq + " (current since " + at + ")", "此标签页：" + seq + "（" + at + " 起为当前版本）", "Esta pestaña: " + seq + " (actual desde " + at + ")");
  };

  /* ── 新しい版の中身（version.json の ver・note・need） ── */
  V.next = V.next || null; // { b, v, note, need, at }
  const okB = (b) => /^[0-9a-f]{6,40}$/.test(String(b || ""));
  async function readNext() {
    const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return null;
    const j = await r.json();
    const b = j && String(j.build || "");
    if (!okB(b)) return null;
    return { b, v: String(j.ver || "").slice(0, 20), note: String(j.note || "").slice(0, 160), need: +j.need === 1 ? 1 : 0, at: Date.now() };
  }
  V.readNext = readNext;
  V.isLater = (b) => { const x = SS.get(K_LATER); return !!(x && x.b === b); };
  V.later = (b) => { SS.set(K_LATER, { b, at: Date.now() }); };
  V.clearLater = () => { try { sessionStorage.removeItem(K_LATER); } catch (e) { /* なし */ } };
  V.autoNote = () => { const x = SS.get(K_AUTO); return x && x.to && x.to.b === curB() && x.from && x.from.b !== curB() ? x : null; };
  V.autoSeen = () => { const x = SS.get(K_AUTO); if (x && !x.seen) { x.seen = Date.now(); SS.set(K_AUTO, x); } };

  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104ver) return false;
      const f = mk(o);
      f.__v104ver = 1;
      f.__prev = o;
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  const repaint = () => { try { if (typeof W.V104VERpaint === "function") W.V104VERpaint(); } catch (e) { err("paint", e); } };

  /* v214VerCheck：同じ確かめ方のまま、新しい版の番号（ver）と note・need も控える */
  wrap("v214VerCheck", (prev) => async function (force) {
    if (!V.opt.on) return prev.apply(this, arguments);
    const S = v214();
    const cur = curB();
    if (!S || !cur || S.verBusy || !/^https?:$/.test(location.protocol)) return;
    if (!force && Date.now() - S.verAt < 60000) return;
    S.verBusy = 1;
    S.verAt = Date.now();
    try {
      const n = await readNext();
      if (n && n.b !== cur) {
        V.next = n;
        S.newer = n.b;
        W.v214OnNewer(n.b);
      } else if (n && n.b === cur) {
        V.next = null;
        V.clearLater();
        repaint();
      }
    } catch (e) { /* 通信できないときは何もしない（前と同じ） */ }
    finally { S.verBusy = 0; }
  });

  /* v214OnNewer：ログインの前は前と同じく読み込み直す（その前に「どの版からどの版へ」を控える）。
     ログインの後は、このタブで「あとで」にした版なら帯を出さず、版の表示の横の印だけにする。入力中は手が止まるまで待つ */
  let typingT = 0;
  const typing = () => {
    try {
      const a = document.activeElement;
      if (!a || a === document.body) return false;
      if (a.isContentEditable) return true;
      const t = (a.tagName || "").toLowerCase();
      return t === "textarea" || (t === "input" && !/^(button|checkbox|radio|submit|reset|file|range|color)$/i.test(a.type || ""));
    } catch (e) { return false; }
  };
  V.typing = typing;
  wrap("v214OnNewer", (prev) => function (b) {
    try {
      if (!V.opt.on) return prev.apply(this, arguments);
      if (!ses()) {
        // ログインの前：前の動き（同じ版へは10分に1回まで、自動で読み込み直す）の前に、どの版からどの版へ移るかを控える
        const to = V.next && V.next.b === b ? V.next : { b, v: "" };
        SS.set(K_AUTO, { from: { b: curB(), v: curV() }, to: { b: to.b, v: to.v }, at: Date.now() });
        return prev.apply(this, arguments);
      }
      if (!V.next || V.next.b !== b) readNext().then((n) => { if (n && n.b === b) V.next = n; }).catch(() => { /* 番号なしで出す */ }).finally(repaint);
      if (V.isLater(b)) { repaint(); return; }
      if (V.opt.deferTyping && typing()) {
        clearTimeout(typingT);
        let n = 0;
        const again = () => { n++; if (typing() && n < 20) { typingT = setTimeout(again, 15000); return; } try { if (!V.isLater(b)) W.v214Bar(); } catch (e) { err("defer", e); } };
        typingT = setTimeout(again, 15000);
        repaint();
        return;
      }
      return W.v214Bar();
    } catch (e) { err("onNewer", e); return prev.apply(this, arguments); }
  });
})();
