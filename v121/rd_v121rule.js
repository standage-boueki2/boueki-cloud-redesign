/* 22.21 rule の見せ方（logic_v2221rule.js と同じ window.V121RULE）
   R807 ②（opt.row）書類の画面：前提の国（案件の国）が入れられない見込みのとき、前提の行と注意を2つに分けない。
        22.19 R790 の別の箱（.v119rule-out「ケニアは推奨外（…）」＋［ケニアの規制を見る］）は見せず、前提の行そのものに
        「⚠ この年式は入れられない見込み」＋［年式の決まりを見る］（＝規制の画面・その国。年式でない理由なら［〇〇の規制を見る］）。
        日本語：前提の1行（z7u の「前提を直す」の行）の中。opt.chg で「前提を直す」を「国を変える」と出す（同じボタン・同じ窓。元の文字は隠して残す）。
        英中西（前提の入れる欄がそのまま出ている）：入れる欄の箱の中の最後の1行（仕向国を選ぶ欄がそのまま「国を変える」）。
        前提は勝手に変えない（22.18 の置き換えはしない・22.19 R790 のまま）。
   描くのは画面の切り替え（RD.after の後）と押したとき（1回だけの遅れ）。見張りのタイマー・MutationObserver は使わない。中身が同じなら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document, RD = W.RDX, V = W.V121RULE;
  if (!RD || !V || typeof V !== "object" || W.__v121ruleRd) return;
  W.__v121ruleRd = 1;
  const M = V.M, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const trN = (nm) => { try { const l = V.lang(); const d = (typeof I18N !== "undefined" && I18N && I18N.dict && I18N.dict[l]) || null; return (l !== "ja" && d && d[nm]) || nm; } catch (e) { return nm; } }; // eslint-disable-line no-undef
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); e.className = cls; e.setAttribute("data-zskeep", "1"); e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); if (txt != null) e.textContent = txt; return e; };
  const vis = (e) => !!(e && e.getClientRects().length);

  // 22.19 の別の箱を見せない／戻す
  const HID = "data-v121rh";
  const hide = (el, b) => { if (!el) return; if (b) { if (!el.hasAttribute(HID)) { el.setAttribute(HID, el.hidden ? "1" : "0"); el.hidden = true; } else if (!el.hidden) el.hidden = true; } else if (el.hasAttribute(HID)) { el.hidden = el.getAttribute(HID) === "1"; el.removeAttribute(HID); } };

  // 「前提を直す」→「国を変える」（同じボタン。元の文字は隠した span に移して残す）
  function relabel(btn, want) {
    let o = $(":scope > span.v121rule-o", btn);
    if (!o) {
      o = mk("span", "v121rule-o"); o.removeAttribute("data-noi18n"); o.removeAttribute("data-noterm"); o.hidden = true;
      Array.from(btn.childNodes).forEach((n) => o.appendChild(n));
      btn.appendChild(o);
    }
    let c = $(":scope > span.v121rule-chg", btn);
    // ほかの層が後から足した文字（訳など）も、隠した span に入れる
    Array.from(btn.childNodes).forEach((n) => { if (n !== o && n !== c) o.appendChild(n); });
    if (!c) { c = mk("span", "v121rule-chg"); btn.appendChild(c); }
    if (c.textContent !== want) c.textContent = want;
    if (!btn.classList.contains("v121rule-chgb")) btn.classList.add("v121rule-chgb");
  }
  function unlabel(btn) {
    if (!btn) return;
    const o = $(":scope > span.v121rule-o", btn);
    if (o) { while (o.firstChild) btn.insertBefore(o.firstChild, o); o.remove(); }
    const c = $(":scope > span.v121rule-chg", btn); if (c) c.remove();
    btn.classList.remove("v121rule-chgb");
  }

  // 前提の1行（日本語・z7u）と、そのボタン
  function premBar(w) {
    let b = $('.z7u-winbar[data-z7uwb="zud.w04"]', w);
    if (b && vis(b)) return b;
    const bt = $$(".z7u-winbar > button.z7u-winbtn", w).find((x) => /前提を直す|国を変える|Edit assumptions|修改前提|Corregir/.test(x.textContent || ""));
    b = bt ? bt.parentElement : null;
    return b && vis(b) ? b : null;
  }
  // 前提の入れる欄の箱（英中西・z7u が無いとき）
  function premForm(w) {
    const f = $$(".v85doc-prem", w).find(vis);
    return f || null;
  }

  function undoRow(w) {
    $$(".v121rule-pw, .v121rule-pb, .v121rule-prow", w).forEach((e) => e.remove());
    $$("button.v121rule-chgb, button > span.v121rule-o", w).forEach((e) => unlabel(e.tagName === "BUTTON" ? e : e.parentElement));
    $$(".v119rule-out[" + HID + "]", w).forEach((e) => hide(e, false));
  }

  function rowPass(w) {
    const P = on("row") && V.outPrem ? V.outPrem() : null;
    const box9 = $(".v119rule-out", w);
    if (!P) { undoRow(w); return; }
    const nm = trN(P.name);
    const t = P.kind === "year" ? M("⚠ この年式は入れられない見込み", "⚠ This model year is not expected to be importable", "⚠ 该年份车辆预计无法进口", "⚠ No se espera poder importar este año de modelo")
      : P.kind === "ban" ? M("⚠ 開拓しない国（会社の方針）", "⚠ On your do-not-pursue list", "⚠ 公司方针不开拓的国家", "⚠ País que su empresa no trabaja")
      : M("⚠ この商品は入れられない見込み", "⚠ This product is not expected to be importable", "⚠ 预计该商品无法进口", "⚠ No se espera que este producto pueda importarse");
    const bt = P.kind === "year" ? M("年式の決まりを見る", "See the model-year rule", "查看年份规定", "Ver la norma de antigüedad")
      : M(`${nm}の規制を見る`, `See ${nm} regulations`, `查看${nm}的法规`, `Ver normas de ${nm}`);
    const bar = premBar(w);
    const form = bar ? null : premForm(w);
    if (!bar && !form) { undoRow(w); return; } // 前提の行が見つからない＝22.19 の箱のまま
    let sp, pb;
    if (bar) {
      $$(".v121rule-prow", w).forEach((e) => e.remove());
      const now = $(":scope > .z7u-now", bar);
      const ob = $(":scope > button.z7u-winbtn", bar);
      sp = $(":scope > .v121rule-pw", bar);
      if (!sp) { sp = mk("span", "v121rule-pw"); sp.setAttribute("role", "note"); }
      if (now && sp.previousElementSibling !== now) now.after(sp); else if (!now && sp.parentElement !== bar) bar.prepend(sp);
      pb = $(":scope > .v121rule-pb", bar);
      if (!pb) { pb = mk("button", "btn g v121rule-pb v121rule-pbs"); pb.type = "button"; pb.setAttribute("data-v121rule", "reg"); }
      const after = ob || sp;
      if (pb.previousElementSibling !== after) after.after(pb);
      if (ob) { if (on("chg")) relabel(ob, M("国を変える", "Change country", "更改国家", "Cambiar país")); else unlabel(ob); }
    } else {
      $$(".z7u-winbar .v121rule-pw, .z7u-winbar .v121rule-pb", w).forEach((e) => e.remove());
      let row = $(":scope > .v121rule-prow", form);
      if (!row) { row = mk("div", "v121rule-prow"); row.setAttribute("role", "note"); form.appendChild(row); }
      else if (row.nextElementSibling) form.appendChild(row);
      sp = $(":scope > .v121rule-pw", row);
      if (!sp) { sp = mk("span", "v121rule-pw"); row.appendChild(sp); }
      // 入れる欄の箱の中では国の名前を前に（仕向国の欄＝国を変える所。押すとその欄へ）
      let cb = $(":scope > .v121rule-pc", row);
      if (on("chg")) {
        if (!cb) { cb = mk("button", "v121rule-pb v121rule-pc"); cb.type = "button"; cb.setAttribute("data-v121rule", "dest"); row.appendChild(cb); }
        const ct = M("国を変える", "Change country", "更改国家", "Cambiar país");
        if (cb.textContent !== ct) cb.textContent = ct;
      } else if (cb) cb.remove();
      pb = $(":scope > .v121rule-pb:not(.v121rule-pc)", row);
      if (!pb) { pb = mk("button", "v121rule-pb"); pb.type = "button"; pb.setAttribute("data-v121rule", "reg"); }
      if (pb.parentElement !== row || pb.nextElementSibling) row.appendChild(pb);
      const t0 = t.replace(/^⚠\s*/, "");
      const t3 = "⚠ " + M(`${nm}：${t0}`, `${nm}: ${t0.charAt(0).toLowerCase() + t0.slice(1)}`, `${nm}：${t0}`, `${nm}: ${t0.charAt(0).toLowerCase() + t0.slice(1)}`);
      if (sp.textContent !== t3) sp.textContent = t3;
    }
    if (bar && sp.textContent !== t) sp.textContent = t;
    if (pb.textContent !== bt) pb.textContent = bt;
    pb.__cty = P.name;
    hide(box9, true);
    cnt("row");
  }

  // 入れる欄の箱の［国を変える］：仕向国の欄へ（開けるときは選ぶ一覧を開く）
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-v121rule="dest"]') : null;
    if (!b) return;
    try {
      const f = b.closest(".v85doc-prem");
      const sel = f && $('select[data-act-change="doc85.dest"]', f);
      if (!sel) return;
      sel.scrollIntoView({ block: "center" });
      sel.focus();
      try { if (typeof sel.showPicker === "function") sel.showPicker(); } catch (x) { /* 開けない時は欄に移るだけ */ }
      cnt("destGo");
    } catch (x) { err("destGo", x); }
  });
  // 押したら規制の画面（その国）へ（22.19 の［ケニアの規制を見る］と同じ行き先）
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-v121rule="reg"]') : null;
    if (!b) return;
    try {
      const c = b.__cty;
      if (!c) return;
      try { V68REG.force = 1; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef
      try { opsRegC = c; } catch (x) { /* 無い版 */ } // eslint-disable-line no-undef
      if (RD.goKey) RD.goKey("ops:reg");
      cnt("regGo");
    } catch (x) { err("regGo", x); }
  });

  let busy = 0;
  function pass() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (V.sw === false || curKey() !== "ops:doc") { if ($(".v121rule-pw, .v121rule-prow, .v121rule-chgb, .v119rule-out[" + HID + "]", w)) undoRow(w); return; }
      rowPass(w);
      cnt("pass");
    } catch (e) { err("pass", e); } finally { busy = 0; }
  }
  V.pass = pass;
  // 22.19 rule の箱（RD.after の後 1.8・3.4 秒にも作り直す）の後にも1回ずつ（1回きりの遅らせ）
  let a1 = 0, a2 = 0;
  const afterLater = () => { clearTimeout(a1); clearTimeout(a2); a1 = setTimeout(() => { a1 = 0; pass(); }, 1900); a2 = setTimeout(() => { a2 = 0; pass(); }, 3500); };
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v121rule) {
    const fn = function () { const r = a0.apply(this, arguments); try { pass(); afterLater(); } catch (e) { err("after", e); } return r; };
    Object.keys(a0).filter((k) => /^__v1\d\d/.test(k)).forEach((k) => { fn[k] = a0[k]; });
    fn.__v121rule = 1;
    RD.after = fn;
  }
  let d1 = 0, d2 = 0;
  const later = () => { clearTimeout(d1); clearTimeout(d2); d1 = setTimeout(() => { d1 = 0; pass(); }, 800); d2 = setTimeout(() => { d2 = 0; pass(); }, 1800); };
  Dc.addEventListener("click", later, true);
  Dc.addEventListener("change", (e) => { const id = e.target && e.target.id; if (id === "lang" || id === "rdjnyProd" || id === "psw" || (e.target && e.target.closest && e.target.closest(".v85doc-prem"))) later(); }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => pass()); else pass();
})();
