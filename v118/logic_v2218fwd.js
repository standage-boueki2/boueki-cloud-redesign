/* 22.18 fwd（12/16・R752 ログインの待ち）：最上位 window.V118FWD・印 __v118fwd・最後のエラー V118FWD.err。
   第27回 UAT（12/14 夜・同期サーバー 48 の前）：物流会社のログインが約17秒。12/16 の本物（別URL 22.17・同期サーバー 48）の測り（tmp\qa118\fwd\RESULT.md）：
     押す → login の返事 荷主 8.4〜15.8秒・物流会社 10.3〜12.5秒（サーバーの中 6.6〜9.0秒・残りは通信と Google の受け口）
     → syncStart の終わり（③）荷主 +0.8秒（22.10 spd が物流レート〔pull fwd〕を 0.8秒待つ）・物流会社 +0.1秒
     → 鍵が外れる（④ 画面をつくる）荷主 +3.0〜7.0秒・物流会社 +2.3〜5.2秒 → 中身が出る +0.5〜4.8秒。
   ここで直すこと（どれも画面の中身・締め出し・セキュリティの確かめは変えない）：
   (1) now：荷主のログイン直後に物流レート（pull fwd）を待たない。22.10 spd は「荷主の最初の画面はこのデータを使わない」として 3秒→0.8秒にしたが、
       同期サーバー 48 では pull fwd の返事が login の 8〜13秒後に来る（関所の印の読み・ほかの呼び出しと重なる）ので、0.8秒待っても一度も間に合わず、
       毎回 0.8秒の待ちだけが残っていた。呼び出しはそのまま出し、届いたら今までどおり取り込む（22.17 sug の fwdMerge の包みもそのまま）。
   (2) est：待つ間の窓（22.12 spd・22.13 adm S2）の「あと約◯秒」の出どころを、同期サーバー 48 と (1) の後の実測に合わせる。
       22.13 の既定は物流会社の ③（login の後に物流のデータを取りに行く 4.0秒）を含んでいたが、48 では login の答えに入っている（③ は 0.1秒）。
   切り替え：V118FWD.sw = false で 22.17 と同じ（待ちを戻し、目安の数を 22.13 の値に戻す）。V118FWD.opt.now／opt.est = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V118FWD && W.V118FWD.__v118fwd) return;
  const V = (W.V118FWD = W.V118FWD || {});
  V.__v118fwd = 1;
  V.v = "22.18";
  V.err = null;
  V.errs = [];
  V.n = { now: 0, est: 0, pass: 0 };
  V.opt = Object.assign({ now: true, est: true }, V.opt || {});
  let SW = true;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => SW && V.opt[k] !== false;
  /* eslint-disable no-undef */
  // 22.10 spd と同じ見分け（FWDON か SES.role）＋ rd_v92all の SES.t
  const isFwd = () => { try { return (typeof FWDON !== "undefined" && !!FWDON) || (typeof SES !== "undefined" && !!SES && (SES.role === "fwd" || SES.t === "fwd")); } catch (e) { return false; } };

  /* ───── (1) now：荷主のログイン直後に物流レートを待たない ───── */
  function wrapPull() {
    try {
      if (typeof syncPullFwd !== "function" || syncPullFwd.__v118fwd) return !!(typeof syncPullFwd === "function");
      const prev = syncPullFwd;
      const f = function (initial) {
        const p = prev.apply(this, arguments);
        try {
          if (!initial || !on("now") || isFwd()) return p;
          V.n.now++;
          Promise.resolve(p).catch(() => { }); // 呼び出しはそのまま（届いたら取り込む）。失敗の扱いも今までどおり（土台は待つ側で握りつぶしていた）
          return Promise.resolve();
        } catch (e) { err("now", e); return p; }
      };
      f.__v118fwd = 1;
      syncPullFwd = f;
      return true;
    } catch (e) { err("wrapPull", e); return false; }
  }

  /* ───── (2) est：待つ間の窓の目安を実測に ─────
     tot＝押してから鍵が外れる（画面が出る）までの真ん中。12/15 まとめ役の本物（荷主 11.3〜13.2秒・物流会社 12.3〜13.6秒・t_login_pf）と
     12/16 fwd の本物（新しいブラウザ 3回・同じブラウザで開き直し 3回・PC が混んでいた回を含む）を合わせた真ん中。荷主は (1) の 0.8秒を引いた。
     dom＝段階ごとの真ん中（①確かめる ②用意する〔login〕③開く ④画面をつくる ⑤仕上げ）。比で tot を分けるのは 22.13 adm の estNew のまま。 */
  const S2NEW = { tot: { ship: 13.7, fwd: 13.6 }, dom: { ship: [0.8, 10.2, 0.3, 5.3, 6.6], fwd: [0.3, 10.9, 0.3, 3.1, 9.0] } };
  let S2OLD = null;
  function est() {
    try {
      const A = W.V113ADM; const S = A && A.S2;
      if (!S || !S.tot || !S.dom) return false;
      if (!S2OLD) S2OLD = { tot: Object.assign({}, S.tot), dom: { ship: S.dom.ship.slice(), fwd: S.dom.fwd.slice() } };
      const src = on("est") ? S2NEW : S2OLD;
      S.tot.ship = src.tot.ship; S.tot.fwd = src.tot.fwd;
      S.dom.ship = src.dom.ship.slice(); S.dom.fwd = src.dom.fwd.slice();
      V.n.est++;
      return true;
    } catch (e) { err("est", e); return false; }
  }
  V.est = est;
  V.S2NEW = S2NEW;

  // いまのログインの段階（22.12 spd の記録）を秒で。公開後の確かめ用（読むだけ）
  V.last = function () {
    try {
      const L = W.V112SPD && W.V112SPD.lp; if (!L || !L.at || !L.at.length) return null;
      const t0 = L.at[0];
      return { role: L.role, at: L.at.map((x) => Math.round((x - t0) / 100) / 10), est: W.V112SPD.est ? W.V112SPD.est(L.role).map((x) => Math.round(x.e * 10) / 10) : null, now: V.n.now };
    } catch (e) { err("last", e); return null; }
  };

  Object.defineProperty(V, "sw", {
    configurable: true,
    get() { return SW; },
    set(v) { SW = !!v; est(); }
  });
  V.set = function (k, v) { V.opt[k] = !!v; if (k === "est") est(); };

  function pass() { V.n.pass++; wrapPull(); est(); }
  pass();
  if (document.readyState !== "complete") W.addEventListener("load", pass, { once: true });
})();
