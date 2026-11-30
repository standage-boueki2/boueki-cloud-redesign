/* ═══ 22.06 分野 adm（管理コンソール）の中身：第19回 UAT（11/30・22.05.1）の No.715
   ── No.715（新規）最終ログインの表示がメンバー管理「10/28 13:10」（年なし）と管理者アカウント「2026/11/9 18:24」（年あり）で違う
     原因：メンバー管理（index.html の tmAdmCardHtml・メンバーの招待／参加／最終ログイン）は 21.x の tmDate（月/日 時:分・年なし）、
           管理者アカウント（v57AdmCardHtml）・アカウント一覧と詳細（renderAdmin・admDetail）は fdate2（年/月/日 時:分）。
           ほかにも、CS 横断・商社デスク・知識の取込・預けているキーなどの時刻は「月/日 時:分」、利用の CSV と CS 横断の表は
           v30DT（2026/09/06 15:42・0 で埋める）や「2026-09-06 15:42」と、場所ごとに書き方が違っていた。22.03 は台帳の変更履歴（v214Hm）だけを年つきにした。
     直し：日時の書き方を1つ「2026/10/28 13:10」（年/月/日 時:分・月と日は 0 で埋めない＝fdate2 と同じ）に。
           ①tmDate をこの形に（メンバー管理・お客様と物流会社の「メンバー・担当」も同じ） ②管理コンソールの画面に残る年なしの「月/日 時:分」・
           「2026-09-06 15:42」「2027/01/29」をこの形に（rd_v106adm.js・年は今にいちばん近い年） ③管理コンソールの CSV（admin_ で始まる）の日時の欄も同じ形に。
           日だけの目盛り（グラフの「11/17」など）はそのまま。
   包みの印 __v106adm（何度通っても1回）。最後のエラー window.V106ADM.err。切り替え window.V106ADM.sw（false で 22.05.1 の表示）・.opt.{tm, dom, csv}。 */
(function () {
  "use strict";
  const W = window;
  if (W.V106ADM && W.V106ADM.__logic) return;
  const V = (W.V106ADM = W.V106ADM || {});
  V.__logic = 1;
  V.v = "22.06";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ tm: true, dom: true, csv: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const z = (n) => String(n).padStart(2, "0");
  /* 1つの形：2026/10/28 13:10 */
  V.fmt = (t) => { if (!(+t > 0)) return "—"; const d = new Date(+t); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${z(d.getHours())}:${z(d.getMinutes())}`; };
  /* 年の無い「月/日」は、今にいちばん近い年（年をまたぐ前後も合う） */
  V.yearOf = (mo, da, hh, mi) => {
    const now = new Date(); const y0 = now.getFullYear(); let best = y0, bd = Infinity;
    [y0 - 1, y0, y0 + 1].forEach((y) => { const t = new Date(y, mo - 1, da, hh || 0, mi || 0).getTime(); const d = Math.abs(t - now.getTime()); if (d < bd) { bd = d; best = y; } });
    return best;
  };
  const RA = /(?<![\w\/\-.:])(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(（[^）\s]{1,2}）)?(?:[ T]+(\d{1,2}):(\d{2})(?::\d{2})?)?(?![\w\/\-:])/g;
  const RB = /(?<![\w\/\-.:年])(\d{1,2})\/(\d{1,2})(（[^）\s]{1,2}）)? ?(\d{1,2}):(\d{2})(?![\d:])/g;
  const RC = /((?:発行|期限|登録|参加|招待|最終利用|最終ログイン|初回利用)[ ：:]?)(\d{1,2})\/(\d{1,2})(?![\d\/:（])/g;
  const RD = /(?<![\w\/\-.:])(\d{1,2})\/(\d{1,2})( から)(?![\d])/g;
  const okMD =(m, d) => m >= 1 && m <= 12 && d >= 1 && d <= 31;
  V.normDT = (s) => {
    if (typeof s !== "string" || !/\d\/\d|\d-\d/.test(s)) return s;
    let y = s.replace(RA, (m0, Y, Mo, D, wk, h, mi) => (okMD(+Mo, +D) && +Y > 1999 && +Y < 2100 ? `${+Y}/${+Mo}/${+D}${wk || ""}${h != null ? ` ${z(+h)}:${mi}` : ""}` : m0));
    y = y.replace(RB, (m0, Mo, D, wk, h, mi) => (okMD(+Mo, +D) && +h < 24 ? `${V.yearOf(+Mo, +D, +h, +mi)}/${+Mo}/${+D}${wk || ""} ${z(+h)}:${mi}` : m0));
    /* アカウントの「発行 9/15」「期限 12/31」「（11/24 から）」など、アカウントの日付（目盛り・「11/30（月）分」は触らない） */
    y = y.replace(RC, (m0, lb, Mo, D) => (okMD(+Mo, +D) ? `${lb}${V.yearOf(+Mo, +D)}/${+Mo}/${+D}` : m0));
    y = y.replace(RD, (m0, Mo, D, tail) => (okMD(+Mo, +D) ? `${V.yearOf(+Mo, +D)}/${+Mo}/${+D}${tail}` : m0));
    return y;
  };

  /* ① tmDate（メンバー管理の招待・参加・最終ログイン） */
  try {
    const o = W.tmDate;
    if (typeof o === "function" && !o.__v106adm) {
      const f = function (t) { try { if (on("tm")) { cnt("tm"); return V.fmt(t); } } catch (e) { err("tm", e); } return o.apply(this, arguments); };
      f.__v106adm = 1;
      W.tmDate = f;
    }
  } catch (e) { err("wrap.tm", e); }

  /* ③ 管理コンソールの CSV（admin_ で始まるファイル）の日時の欄 */
  try {
    const o = W.v33Csv;
    if (typeof o === "function" && !o.__v106adm) {
      const f = function (rows, name) {
        try {
          if (on("csv") && /^admin_/.test(String(name || "")) && Array.isArray(rows)) {
            rows = rows.map((r) => (Array.isArray(r) ? r.map((c) => (typeof c === "string" ? V.normDT(c) : c)) : r));
            cnt("csv");
          }
        } catch (e) { err("csv", e); }
        return o.call(this, rows, name);
      };
      f.__v106adm = 1;
      W.v33Csv = f;
    }
  } catch (e) { err("wrap.csv", e); }
})();
