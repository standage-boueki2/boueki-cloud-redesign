/* ═══ 22.06 fwd（2026-11-30・第19回 UAT〔22.05.1〕）物流会社の画面の中身の層（rd_v106fwd.css・rd_v106fwd.js の前に読む）
   No.661（未解消）「古い写しのまま」（一覧）と「古い写しの形」（明細）など、同じことを画面ごとに違う言い方で書いていた。
          言い方を1つ「古い見積」にそろえる（荷主が開くまで組み直されない、前のレートで組んだ見積のこと）。
          「レートの写し」は「当時のレート」、「期限切れの写し」は「期限切れの見積」。英・中・西も1つ（old quote・旧报价・cotización antigua）。
          原因：言い方が 21.82（index.html「古い見直しの形」）・22.01（v101fM の「古い写しのまま…」15か所）・22.03（「古い写しの形」に言い換え）・
                22.05（「古い見直し」→「古い写し」だけ）と、層ごとに言い換えを足し、「のまま／の形」の違いは残った。
          直し：文言を作る1か所（window.v101fM＝22.01 以降の物流会社の層がみな通る）と、AI物流マンの文脈（fwdContext）で言い換える。
                画面に残る文字（index.html の文・ほかの層が直に書いた文）は rd_v106fwd.js が同じ言い換えをかける（V106FWD.norm）。
   No.625（改善どまり）「自分の番」は自社だけだが、「下書き」「完了」に他社の返信済みが混ざる。
          原因：22.05 の B/L の容積の見積（下書き・自動）は、もとの見積が他社の見積（貴社は未回答）でも「下書き・自動」「下書きを確かめて反映」と、
                貴社の下書きとして出していた（受信箱・明細・案件）。AI物流マンの文脈も「まだ反映していない」と貴社の下書きの扱い。
          直し：もとの見積が他社だけの依頼は「参考（他社の見積）」として出し、貴社の下書きに数えない・反映のボタンを出さない（rd）。
                AI物流マンの文脈にも「他社の見積の参考（貴社の下書きではない）」と書く。
   包みの印 __v106fwd（何度通っても1回）。最後のエラー window.V106FWD.err。切り替え window.V106FWD.sw（false で 22.05.1 の動き）・
   .opt.{w661, own625}。 */
(function () {
  "use strict";
  const W = window;
  if (W.V106FWD && W.V106FWD.__logic) return;
  const V = (W.V106FWD = W.V106FWD || {});
  V.__logic = 1;
  V.v = "22.06";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ w661: true, own625: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { try { V.n[k] = (V.n[k] || 0) + 1; } catch (e) { /* 無視 */ } };
  V.cnt = cnt;
  const on = (k) => { try { return V.sw !== false && (!k || V.opt[k] !== false); } catch (e) { return false; } };
  V.on = on;
  const fwdMode = () => { try { return typeof W.v101fOn === "function" ? !!W.v101fOn() : (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  V.fwdMode = fwdMode;

  /* ═══ No.661：1つの言い方「古い見積」 ═══ */
  const R = [
    [/ここの見積は古い(?:写し|見直し)(?:のまま|の形)?/g, "ここは古い見積"],
    [/古い(?:レートの)?(?:写し|見直し)(?:のまま|の形)?(?:の見積)?/g, "古い見積"],
    [/(期限切れ・仕出港違い)の写し/g, "$1の古い見積"],
    [/(期限切れ|仕出港違い)の写し/g, "$1の見積"],
    [/レートの写し/g, "当時のレート"],
    [/This old copy stays|Old copy stays|old copy stays/g, "Old quote"],
    [/the old copy stays here/g, "the old quote stays here"],
    [/[Oo]ld copy/g, (m) => (m[0] === "O" ? "Old quote" : "old quote")],
    [/保持旧副本/g, "旧报价"],
    [/旧费率副本|旧副本/g, "旧报价"],
    [/[Cc]opia de tarifa antigua|[Cc]opia antigua/g, (m) => (m[0] === "C" ? "Cotización antigua" : "cotización antigua")]
  ];
  const HAS = /写し|見直し|[Oo]ld copy|旧副本|旧费率副本|[Cc]opia antigua|[Cc]opia de tarifa/;
  function norm(s) {
    if (typeof s !== "string" || !HAS.test(s) || !on("w661")) return s;
    let y = s;
    R.forEach(([re, to]) => { re.lastIndex = 0; y = y.replace(re, to); });
    if (y !== s) cnt("w661");
    return y;
  }
  V.norm = norm;
  V.HAS = HAS;

  /* 文言を作る1か所（22.01 の v101fM。22.03 の包みのあとから、さらに包む） */
  function wrapM() {
    try {
      const o = W.v101fM;
      if (typeof o !== "function" || o.__v106fwd) return !!(o && o.__v106fwd);
      const f = function () { const r = o.apply(this, arguments); try { return norm(r); } catch (e) { err("M", e); return r; } };
      f.__v106fwd = 1;
      W.v101fM = f;
      return true;
    } catch (e) { err("wrapM", e); return false; }
  }

  /* ═══ No.625・661：AI物流マンの文脈（物流会社） ═══ */
  function wrapCtx() {
    try {
      const o = W.fwdContext;
      if (typeof o !== "function" || o.__v106fwd) return !!(o && o.__v106fwd);
      const f = function () {
        let s = o.apply(this, arguments);
        try {
          if (V.sw === false || typeof s !== "string") return s;
          s = norm(s);
          if (on("own625")) {
            /* 22.05 の「B/L の容積の見積（下書き）」の行のうち、もとの見積が他社のものは、貴社の下書きではない参考と書く */
            s = s.replace(/^(- RQ-[^\n]*もとの見積は他社[^\n]*?)まだ反映していない（反映は物流会社が確かめて押す）/gm, "$1他社の見積を B/L の容積で計算した参考（貴社の下書き・回答ではない。反映しない）");
            if (s.indexOf("## 貴社の数え方（v22.06）") < 0) s += "\n## 貴社の数え方（v22.06）\n「未回答」「下書き」「回答済み」「完了」は、貴社（" + (function () { try { return String((FWDB && FWDB.profile && FWDB.profile.co) || "貴社"); } catch (e) { return "貴社"; } })() + "）の見積だけで数える。他社の見積（他社の回答・他社の下書きの金額）は、貴社の下書き・完了に入れない。他社の見積を B/L の容積で計算した金額は「参考（他社の見積）」。古い見積＝荷主が開くまで組み直されない、前のレートで組んだ見積（言い方はこの1つ）。"; // eslint-disable-line no-undef
          }
          cnt("ctx");
        } catch (e) { err("ctx", e); }
        return s;
      };
      f.__v106fwd = 1;
      W.fwdContext = f;
      return true;
    } catch (e) { err("wrapCtx", e); return false; }
  }
  /* ほかの層（22.05 まで）が読み込みの後に包み直すことがあるので、少しのあいだ見張って外側にいる */
  const tryAll = () => { wrapM(); wrapCtx(); };
  tryAll();
  try { if (document.readyState !== "complete") W.addEventListener("load", () => setTimeout(tryAll, 0)); } catch (e) { /* 無視 */ }
  let k = 0; const iv = setInterval(() => { tryAll(); if (++k > 40) clearInterval(iv); }, 500);
})();
