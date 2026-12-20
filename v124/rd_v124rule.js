/* 22.24 rule の見せ方（logic_v2224rule.js と同じ window.V124RULE）。22.23.1 の上に組み直し：公開中の 22.22（V122FIX）と重なる所は外した。
   残したもの（公開中では症状が残る所だけ・公開中の言葉と形に合わせた）
   R813①（opt.cnt）出荷・受注の画面の「必須の書類 確認済み 0/7」：書類の画面は 22.22 D1 が「出荷の書類 確認 0/7（下書き 2）」にしたが、出荷の画面は 0/7 のまま
        → 同じ行の後ろに D1 と同じ形「（下書き 2）」。数え方も D1 と同じ（必須・外していない・「下書きあり」＝要確認でない下書き）。書類の画面は D1 に任せる。
   R815（opt.out）商品の一覧（dash:prod）のカードの「販売先国」の札：22.22 C1 は商品の画面の表と規制の画面だけ → カードの札にも C1 と同じ「推奨外」の札（v117rule-tag）。
        判定は規制・販売先国の画面と同じ V117RULE.outOf（表示中のカード）。
   H1（opt.hsq）HS の用語の「?」の丸：22.22 は商品の札（.k-chip）の中だけ外した → 札の外（規制の画面・商品情報の本文）の HS・HSコードだけ「?」を出さない（下線と押すと説明は残す）。
   スマホ専用の画面（html.v110sp）では上の帯・書類の画面が 0x0 で見えない（12/20 x8_sp124 で確かめた）ので、22.22 と同じく前提・書類には足さない。
   外したもの：R814a の STEP02 を前提の国で進める直し（P1 と逆の考え方で重なる）・R813② 期限の言い直し（D2 と重なる）・R813③ PI の有効期限の警告の1行（22.22 D3「注文の締切（PI の有効期限）1/19 → 出港（仮）2/3」と重なる）・書類の画面の下書きの数（D1 と重なる）。
   描くのは画面の切り替え（RD.after の後）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。中身が同じなら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document, RD = W.RDX, V = W.V124RULE;
  if (!RD || !V || typeof V !== "object" || W.__v124ruleRd) return;
  W.__v124ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const G = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const vis = (e) => !!(e && e.getClientRects().length);
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); e.className = cls; e.setAttribute("data-zskeep", "1"); e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); if (txt != null) e.textContent = txt; return e; };
  const setT = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const drop = (L) => L.forEach((e) => e.parentNode && e.parentNode.removeChild(e));

  /* ───── R813①：出荷・受注の画面の「必須の書類 確認済み 0/7」に「（下書き n）」（22.22 D1 と同じ数え・形） ───── */
  const RX_CHK = /要確認|To confirm|待确认|Por confirmar/;
  function draftN() {
    try {
      const J = G("v85docJudge") ? W.v85docJudge() : null; if (!J) return 0;
      const cs = G("v85docCase") ? W.v85docCase() : { skip: {} };
      const st = G("v85docStatus"); if (!st) return 0;
      return Object.keys(J.rows || {}).map((k) => J.rows[k]).filter((r) => r && r.lv === "required" && !(cs.skip && cs.skip[r.k]))
        .filter((r) => { const s = st(r.k) || []; return s[0] === "draft" && !RX_CHK.test(String(s[1] || "")); }).length;
    } catch (e) { err("draftN", e); return 0; }
  }
  V.draftN = draftN;
  const RX_CNT = /(必須の書類\s*確認済み|Required documents confirmed|必需单证\s*已确认|Documentos confirmados)\s*(\d+)\s*\/\s*(\d+)/;
  const ownTxt = (e) => Array.from(e.childNodes).filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join("");
  function cntPass(w) {
    const els = $$("p, span, div, b, small, h3, h4", w).filter((e) => vis(e) && !e.closest(".v124rule-cnt") && (e.textContent || "").length < 60 && RX_CNT.test(ownTxt(e)));
    if (!els.length) return;
    const dn = draftN();
    els.forEach((e) => {
      const m = ownTxt(e).match(RX_CNT);
      const n = +m[2], all = +m[3];
      let sp = $(":scope > span.v124rule-cnt", e);
      const t = n < all && dn > 0 ? M("（下書き " + dn + "）", " (" + dn + " drafted)", "（草稿 " + dn + "）", " (" + dn + " borradores)") : "";
      if (!t) { if (sp) drop([sp]); return; }
      if (!sp) { sp = mk("span", "v124rule-cnt"); e.appendChild(sp); }
      setT(sp, t);
      cnt("cnt");
    });
  }

  /* ───── R815：商品の一覧のカードの販売先国の札に「推奨外」（22.22 C1 と同じ言葉・札） ───── */
  function outOf(card, c) {
    try {
      const R = W.V117RULE;
      if (card.classList.contains("on")) return R && typeof R.outOf === "function" ? R.outOf(c) : null;
      const C = W.V107CTY; const b = C && C.banOf ? C.banOf(c) : null;
      if (b) return { k: "ban", t: "" };
      const i = +card.getAttribute("data-v109pi");
      const T = (typeof TENS !== "undefined" && Array.isArray(TENS) && i >= 0) ? TENS[i] : null; // eslint-disable-line no-undef
      const cd = T && T.regs && T.regs[c] && T.regs[c].v56tariffCond;
      return cd && cd.lvl === "ng" ? { k: "block", t: "", why: cd.txt || "" } : null;
    } catch (e) { err("outOf", e); return null; }
  }
  function outPass(w) {
    $$(".k-pc", w).forEach((card) => {
      const row = $$(".k-pcrow", card).find((r) => /販売先国|Target|销售国|País/.test(($(".k-pcl", r) || {}).textContent || ""));
      if (!row) return;
      $$(".k-chip", row).forEach((ch) => {
        const c = ownTxt(ch).trim();
        let tg = $(":scope > .v124rule-out", ch);
        const o = c ? outOf(card, c) : null;
        if (!o) { if (tg) drop([tg]); ch.classList.remove("v124rule-outc"); return; }
        if (!tg) { tg = mk("span", "v117rule-tag v124rule-out"); ch.appendChild(tg); }
        setT(tg, M("推奨外", "Not recommended", "不推荐", "No recomendado"));
        const why = o.why ? String(o.why) : "";
        if (why && ch.title !== why) ch.title = why;
        ch.classList.add("v124rule-outc");
        cnt("out");
      });
    });
  }

  /* ───── H1：HS の用語の「?」の丸（札の中は 22.22 に任せる） ───── */
  const RX_HS = /^\s*HS(\s?コード)?\s*$/;
  function hsPass(root) {
    const pub = V.pub();
    $$(".k-term, .k7-term, abbr.w16-t", root).forEach((e) => {
      if (pub && e.closest("#well .k-chip")) { e.classList.remove("v124rule-hsq"); return; }
      if (RX_HS.test(e.textContent || "") && !e.classList.contains("v124rule-hsq")) { e.classList.add("v124rule-hsq"); cnt("hsq"); }
    });
  }
  function undo(root) {
    drop($$(".v124rule-cnt, .v124rule-out", root));
    $$(".v124rule-outc", root).forEach((e) => e.classList.remove("v124rule-outc"));
    $$(".v124rule-hsq", root).forEach((e) => e.classList.remove("v124rule-hsq"));
  }
  V.undo = () => undo(Dc);

  let busy = 0;
  function pass() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (V.sw === false) { undo(Dc); return; }
      const k = curKey();
      if (k === "ops:ship" || k === "ops:ord") { if (on("cnt")) cntPass(w); else drop($$(".v124rule-cnt", w)); }
      if (on("out")) outPass(w); else drop($$(".v124rule-out", w));
      if (on("hsq")) hsPass(Dc.querySelector(".main") || w); else $$(".v124rule-hsq").forEach((e) => e.classList.remove("v124rule-hsq"));
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  let a1 = 0, a2 = 0;
  const afterLater = () => { clearTimeout(a1); clearTimeout(a2); a1 = setTimeout(() => { a1 = 0; pass(); }, 1900); a2 = setTimeout(() => { a2 = 0; pass(); }, 3600); };
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v124rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { pass(); afterLater(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { fn[k] = a0[k]; });
    fn.__v124rule = 1;
    RD.after = fn;
  }
  let d1 = 0, d2 = 0;
  const later = () => { clearTimeout(d1); clearTimeout(d2); d1 = setTimeout(() => { d1 = 0; pass(); }, 800); d2 = setTimeout(() => { d2 = 0; pass(); }, 1900); };
  Dc.addEventListener("click", later, true);
  Dc.addEventListener("change", (e) => { const id = e.target && e.target.id; if (id === "lang" || id === "rdjnyProd" || id === "psw") later(); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
