/* 22.20 case（画面の層）：案件の一覧（ホーム）・案件の詳細
   ① R798（opt.model）：一覧の行（相手の名前の下）に「品番 MN-JD720」。詳細の頭（22.19 の「商品 〇〇」の下）に「品番 MN-JD720」。
      記録の品番が違う時（22.19 で同じ商品と決めた案件だけ）は「商談の記録の品番は X（この商品は Y）」の1行。別の商品・含むは 22.19 の札のまま（重ねない）。
   ② R768（opt.prem）：詳細の頭に、案件の国が全体の前提と違う時だけ「この案件：香港（全体の前提：シンガポール）」。前提は読むだけ（書き換えない）。
   ③ CS0（opt.zero）：一覧が0件の時、短い1行＋［最初の相手を探す］（AIバイヤー開拓）＋［知っている相手を自社のバイヤーに入れる］（商談・バイヤー）。
      はじめの設定の6つの手順・「次は」の大きなボタン・件数0のタブ／絞り込みは一覧から外す（行き先は上の帯の7段・［今日の1手］で同じ。RESULT.md の表）。
   ④ R759（opt.cnt）：一覧のタブの行の頭に「この商品の案件」（範囲の言葉）。詳細の「流れ（接触→初回受注）」は数が一覧と違う時だけ見出しに「この会社」。
   描くのは画面の切り替え（RDX.after の後と 1.2秒後）・押した時・言語の切り替えだけ。中身が同じなら触らない。見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V120CASE;
  const RD = W.RDX;
  if (!V || !RD || V.__v120case) return;
  V.__v120case = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M, F = V.F, ten = V.ten;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const lg = () => { const l = D.getElementById("lang"); return (l && l.value) || "ja"; };
  const allCases = () => { try { return (typeof RD.allCases === "function" ? RD.allCases() : []) || []; } catch (e) { return []; } };
  const scopeAll = () => { try { return JSON.parse(localStorage.getItem("rd_v95clsc") || '"co"') === "all"; } catch (e) { return false; } };
  const C9 = () => (W.V119CASE && typeof W.V119CASE === "object" && W.V119CASE.sw !== false ? W.V119CASE : null);
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const mark = (e, v) => { e.setAttribute("data-v120case", v); e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); return e; };

  /* ───── 一覧（ホーム） ───── */
  // いま一覧が出している範囲：item（この商品）／co（［見る］でほかの商品も）／all（すべての会社）
  function listScope() {
    // num の決め（V120NUM.listScope）があればそれ＝ホームの数と同じ範囲の言葉
    try { const N = W.V120NUM; if (N && typeof N === "object" && N.sw !== false && typeof N.listScope === "function") { const k = N.listScope(); if (k === "item" || k === "co" || k === "all") return k; } } catch (e) { err("scopeN", e); }
    if (scopeAll()) return "all";
    const C = C9();
    const LS = C && C.list;
    if (C && C.on && C.on("prod") && LS && LS.info) return LS.all && LS.info.oth && LS.info.oth.length ? "co" : "item";
    // 22.19 case が無い・切ってある：会社の案件ぜんぶ。ほかの商品（TENS の別の行）の案件が混ざっていれば「この会社」
    const T = ten();
    return allCases().some((c) => c && c.t && T && c.t !== T) ? "co" : "item";
  }
  V.listScope = listScope;
  function scopeLine(card, zero) {
    let el = card ? $(":scope > .v120c-sc", card) : null;
    const tool = card ? $(":scope > .k-cltool", card) : null;
    if (!on("cnt") || zero || !tool) { if (el) el.remove(); return; }
    const k = listScope();
    const txt = V.txtListScope(k);
    const sig = [lg(), k, txt].join("|");
    if (!el || el.__sig !== sig) {
      const n = mark(mk("p", "v120c-sc", txt), "sc");
      n.setAttribute("data-scope", k);
      n.__sig = sig;
      if (el) el.replaceWith(n); else tool.before(n);
      el = n;
      cnt("sc");
    }
    if (el.nextElementSibling !== tool) tool.before(el);
  }
  // 行の品番（表の行と、22.09 pro1 のボードのカード）
  function rows(box) {
    const want = on("model");
    const ord = RD._caseOrder || [];
    const T = [];
    $$("#k-clbody tr.k-clrow", box).forEach((tr, i) => { const td = $(".c-who", tr); if (td) T.push({ host: td, at: $(":scope > b", td), key: tr.getAttribute("data-v109k") || ord[i] }); });
    $$(".v109p1-board [data-v109p1k]", box).forEach((bt) => T.push({ host: bt, at: $(":scope > .v109p1-cn", bt), key: bt.getAttribute("data-v109p1k") }));
    if (!T.length) return;
    let map = null;
    T.forEach((x) => {
      let el = $(":scope > .v120c-md", x.host);
      let txt = "", mis = false, I = null;
      if (want) {
        if (!map) { map = new Map(); allCases().forEach((c) => map.set(c.key, c)); }
        const c = map.get(x.key);
        try { I = c ? V.modelInfo(c) : null; } catch (e) { err("row", e); }
        if (I && I.k !== "other" && I.m) {
          mis = !!I.mis;
          txt = mis ? F(M("記録の品番 {r}", "Record: Item No. {r}", "记录货号 {r}", "Registro: referencia {r}"), { r: I.rec.join(" / ") }) : V.txtModel(I.m, I.k === "multi");
        }
      }
      if (!txt) { if (el) el.remove(); return; }
      if (el && el.textContent === txt && el.classList.contains("mis") === mis) return;
      if (!el) { el = mark(mk("span", "v120c-md"), "md"); if (x.at) x.at.after(el); else x.host.prepend(el); }
      el.textContent = txt;
      el.classList.toggle("mis", mis);
      el.title = mis ? V.txtMis(I.rec, I.m) : txt;
      cnt("md");
    });
  }
  V.rows = () => { const box = $("#well .k-cl[data-kcl]"); if (box) { try { rows(box); } catch (e) { err("rows", e); } } };
  // CS0：0件の時
  function zero(box, empty) {
    const want = !!(on("zero") && empty);
    if (want !== box.hasAttribute("data-v120c-zero")) { if (want) box.setAttribute("data-v120c-zero", "1"); else box.removeAttribute("data-v120c-zero"); }
    const col = empty ? $(":scope > div", empty) : null;
    let ln = col ? $(":scope > .v120c-z1", col) : null;
    let bx = col ? $(":scope > .v120c-zb", col) : null;
    if (!want || !col) { if (ln) ln.remove(); if (bx) bx.remove(); return; }
    const Z = V.txtZero();
    const sig = [lg(), Z.line, Z.go, Z.go2].join("|");
    // 置き場所：列のいちばん後ろ（22.0x k92c・r6a は「空の状態の最初の p」「data-kbc のある最初の .k-btn」を書き換える＝元の部品を先に置いたまま、こちらは後ろ。
    //   こちらのボタンには data-kbc を付けない＝書き換えの的にならない。行き先は押した時に RDX.goKey）
    if (!ln || ln.textContent !== Z.line) {
      const n = mark(mk("p", "v120c-z1", Z.line), "z1");
      n.setAttribute("data-k92c", "1");
      if (ln) ln.replaceWith(n); else col.appendChild(n);
      ln = n;
    }
    if (!bx || bx.__sig !== sig) {
      const n = mark(mk("div", "v120c-zb"), "zb");
      const b1 = mk("button", "k-btn v120c-zgo", Z.go); b1.type = "button"; b1.setAttribute("data-v120case", "zero-db"); b1.setAttribute("data-v120go", "db");
      const b2 = mk("button", "k-btn white v120c-zgo v120c-zgo2", Z.go2); b2.type = "button"; b2.setAttribute("data-v120case", "zero-deal"); b2.setAttribute("data-v120go", "deal");
      n.appendChild(b1); n.appendChild(b2);
      n.__sig = sig;
      if (bx) bx.replaceWith(n); else ln.after(n);
      bx = n;
      cnt("zero");
    }
    if (ln.nextElementSibling !== bx) ln.after(bx);
  }
  function paintHome(w) {
    const box = $(".k-cl[data-kcl]", w); if (!box) return;
    const card = $(":scope > .k-clcard", box) || $(".k-clcard", box);
    const empty = $("#k-clbody > .k-clempty", box);
    zero(box, empty);
    scopeLine(card, !!empty);
    rows(box);
  }

  /* ───── 案件の詳細 ───── */
  function caseNow() { try { const c = RD._case0; return c && c.key === RD.caseKey ? c : null; } catch (e) { return null; } }
  function heroLine(w, c) {
    const hero = $(":scope > [data-rdhero]", w); const ht = hero && $(".rd-ht", hero);
    let el = ht ? $(":scope > .v120c-hp", ht) : null;
    const parts = [];
    if (ht && c) {
      if (on("model")) {
        let I = null; try { I = V.modelInfo(c); } catch (e) { err("hero", e); }
        if (I && I.k !== "other" && I.m) parts.push(I.mis ? { k: "mis", t: V.txtMis(I.rec, I.m) } : { k: "md", t: V.txtModel(I.m, I.k === "multi") });
      }
      if (on("prem")) {
        let P = null; try { P = V.caseCty(c); } catch (e) { err("prem", e); }
        if (P && P.diff && P.txt) parts.push({ k: "pc", t: P.txt });
      }
    }
    if (!parts.length) { if (el) el.remove(); return; }
    const sig = [lg()].concat(parts.map((x) => x.k + ":" + x.t)).join("|");
    if (!el || el.__sig !== sig) {
      const n = mark(mk("div", "v120c-hp"), "hp");
      parts.forEach((x) => { const s = mk("span", "v120c-h" + x.k, x.t); s.setAttribute("data-v120c", x.k); n.appendChild(s); });
      n.__sig = sig;
      if (el) el.replaceWith(n); else ht.appendChild(n);
      el = n;
      cnt("hp");
    }
    // 置き場所：22.19 の「商品 〇〇」の下（無ければ見出し〔と ?〕の下）
    const hp9 = $(":scope > .v119c-hp", ht);
    const h1 = $(":scope > h1", ht);
    let after = hp9 || null;
    if (!after && h1) { after = h1; const q = h1.nextElementSibling; if (q && q.classList.contains("k-q")) after = q; const qh = after.nextElementSibling; if (qh && qh.classList.contains("k-qhide")) after = qh; }
    if (after && after.nextElementSibling !== el) after.after(el);
  }
  // R759：流れ（接触→初回受注）の範囲の言葉
  function funScope(w) {
    const fun = $('[data-v113dash="fun"]', w);
    const h3 = fun ? $(":scope > h3", fun) : null;
    let el = h3 ? $(":scope > .v120c-fsc", h3) : null;
    let txt = "";
    if (h3 && on("cnt")) {
      try {
        const DS = W.V113DASH;
        const nF = DS && typeof DS.casesNow === "function" ? (DS.casesNow() || []).length : 0;
        const C = C9();
        const sp = C && typeof C.split === "function" ? C.split() : null;
        const nI = sp && sp.same ? sp.same.length : nF;
        if (nF && nF !== nI) {
          const S = DS && DS.scope && typeof DS.scope.cases === "function" ? DS.scope.cases() : null;
          // 「この会社 12件」（数を入れる：範囲と数が一目で分かる。22.06 z6 の見出しの補足をたたむ決まりは数のある札を残す）
          txt = F(M("{s} {n}件", "{s}: {n}", "{s} {n} 件", "{s}: {n}"), { s: V.scopeWord(S && S.k === "all" ? "all" : "co"), n: nF });
        }
      } catch (e) { err("fun", e); }
    }
    if (!txt) { if (el) el.remove(); return; }
    if (el && el.textContent === txt && !el.hasAttribute("data-z6s")) return;
    if (!el) { el = mark(mk("span", "v120c-fsc"), "fsc"); const sc = $(":scope > .v113d-scrow", h3); if (sc) sc.after(el); else h3.appendChild(el); }
    el.removeAttribute("data-z6s");
    el.textContent = txt;
    cnt("fsc");
  }
  function paintCase(w) {
    const c = caseNow();
    heroLine(w, c);
    funScope(w);
  }

  /* ───── いつ描くか ───── */
  function clear() {
    $$("[data-v120case]").forEach((x) => { if (!/^zero-/.test(x.getAttribute("data-v120case"))) x.remove(); });
    $$("[data-v120c-zero]").forEach((x) => x.removeAttribute("data-v120c-zero"));
  }
  function pass() {
    cnt("pass");
    try {
      if (!V.sw || fwd()) { clear(); return; }
      const w = D.getElementById("well"); if (!w) return;
      const k = curKey();
      if (k === "dash:home") paintHome(w);
      else if (k === "dash:case") paintCase(w);
    } catch (e) { err("pass", e); }
  }
  V.pass = pass;
  let tm = 0, tm2 = 0;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v120case) {
    const f = function () { const r = a0.apply(this, arguments); pass(); clearTimeout(tm2); tm2 = setTimeout(pass, 1200); return r; };
    Object.keys(a0).forEach((k) => { if (/^__/.test(k)) f[k] = a0[k]; });
    f.__v120case = 1;
    RD.after = f;
  }
  const rowsSoon = () => setTimeout(() => { try { if (V.sw && !fwd() && curKey() === "dash:home") V.rows(); } catch (x) { err("rows0", x); } }, 0);
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest("[data-v120case]");
    if (b) {
      const a = b.getAttribute("data-v120case");
      cnt("click_" + a);
      const go = b.getAttribute("data-v120go");
      if (go) { e.preventDefault(); try { RD.goKey(go); } catch (x) { err("go", x); } } // 今のアプリの行き先（AIバイヤー開拓＝db・商談・バイヤー＝deal）
      return;
    }
    if (t.closest("[data-kclf], [data-kclst]")) { rowsSoon(); return; }
    clearTimeout(tm); tm = setTimeout(pass, 1100); // 22.19 case（1.0秒）・22.13 dash（0.8秒）の描き直しの後に1回
  }, false);
  D.addEventListener("input", (e) => { if (e.target && e.target.id === "k-clq") rowsSoon(); }, false);
  D.addEventListener("change", (e) => {
    if (!e.target) return;
    if (e.target.id === "k-clsort") { rowsSoon(); return; }
    if (e.target.id === "lang") { clearTimeout(tm); tm = setTimeout(pass, 1200); }
  }, false);
})();
