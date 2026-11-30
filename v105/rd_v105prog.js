/* 22.05 prog：刷新版での見せ方。中身は logic_v2205prog.js（window.V105PROG）
   ・現在地バー（RDX._jny に入る時と RDX.jnyNow）：STEP05（6項目）・STEP07（内訳と分母の変わり）・STEP04（営業資料の完成度と同じ数か照らす・No.620）。
     STEP03 は国を確定する前は「国の確定待ち」と出す（0/1 の分母を出さない）。22.04 prog（rd_v104prog）の差し替えの後に足す（前の層が描いた後で直す）。
   ・書類をつくる：「STEP 07 の項目＝PI 1＋必須 N（この一覧の M点のうち必須だけ）」・分母の変わり・STEP 03 との違い（No.615・631・649）。
   ・規制を調べる：STEP 03 の箱に STEP 07 との違い。関税率をこの商品の HS で（No.691）。確定前の帯の「0/1項目」を「国の確定待ち」に。
   ・根拠のダイアログ：開いたら最初の欄へ移る・Enter で確定（メモは Shift＋Enter で改行）・Esc で閉じる・Tab は窓の中だけ・閉じたら押したボタンへ戻る（No.655）。
   ・根拠メモ（規制を調べる・AIバイヤー開拓の根拠・出どころ・理由）：引き算（22.03 zs）で畳まれた文を全文に戻し、畳まない（No.692）。22.04 の根拠の行の 60字の切り詰めも全文に。
   ・販売先国の「評価の配点」の凡例：文字が 10px の枠に入って重なる（22.03 zs の ::before の取り合い）→ 色の印と文字を分ける（rd_v105prog.css・No.704）。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window;
  const RD = W.RDX;
  const V = W.V105PROG;
  if (!RD || !V || W.__v105progRd) return;
  W.__v105progRd = 1;
  const M = V.M, F = V.F;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const ten = V.ten;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !(S && S.t === "admin"); } catch (e) { return false; } };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const mk = (tag, cls, attrs) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); return e; };

  /* ══════ 現在地バー ══════ */
  function recompute(R) {
    try { if (W.V101DEAL && typeof W.V101DEAL.recompute === "function") { W.V101DEAL.recompute(R); if (typeof W.V101DEAL.skipLater === "function") W.V101DEAL.skipLater(R); return R; } } catch (e) { err("recompute101", e); }
    try {
      const S = R.S; let now = 0; S.forEach((s, i) => { if (s.core) now = i; });
      if (S[now].core && S[now].pct >= 100 && now < S.length - 1) now++;
      S.forEach((s, i) => { s.now = i === now; s.gap = i < now && s.pct < 100; s.left = s.it.filter((x) => !x.ok).length; });
      R.now = now; R.all = Math.round(S.reduce((a, s) => a + s.pct, 0) / S.length); R.gaps = S.filter((s) => s.gap);
      R.nextStep = R.gaps[0] || (S[now].pct < 100 ? S[now] : S.slice(now + 1).find((s) => s.pct < 100)) || null;
      R.nextItem = R.nextStep ? R.nextStep.it.find((x) => !x.ok) : null;
    } catch (e) { err("recompute", e); }
    return R;
  }
  function fixR(R) {
    if (!R || !Array.isArray(R.S) || R.S.length !== 7 || R.v105prog) return R;
    let ch = false;
    try {
      const s5 = R.S[4]; const m0 = s5.m, n0 = s5.n;
      V.fix5(s5); if (s5.m !== m0 || s5.n !== n0) ch = true;
    } catch (e) { err("s5", e); }
    try { V.fix7(R.S[6]); } catch (e) { err("s7", e); }
    // STEP03：国の確定待ち（分母を出さない）。STEP 07 との違いを説明に
    try {
      const s3 = R.S[2];
      if (V.sw.s3 && V.isPend3(s3)) { s3.v105pend = 1; s3.note = M("販売先国を確定すると、確定した国ごとに規制の確かめの項目が決まります（いまは国の確定待ち・項目の数はまだありません）。", "Once you confirm the target countries, the regulation check items are set per country (waiting for the countries — no items yet).", "确定销售国后，将按国家确定法规确认的项目（目前等待确定国家，尚无项目数）。", "Al confirmar los países se fijan los elementos por país (en espera; aún no hay elementos)."); }
      else if (V.sw.s3 && s3) { const L = V.s3vs7(s3, R.S[6], R.S[6].v105i); if (L && String(s3.note || "").indexOf(L) < 0) s3.note = String(s3.note || "") + " " + L; }
    } catch (e) { err("s3", e); }
    // STEP04（No.620）：営業資料の画面の完成度（納品レベルチェック 21項目）と同じ数か照らす
    try {
      const s4 = R.S[3]; const P = W.V104PROG; const g = V.sw.s4 && P && typeof P.gate === "function" ? P.gate() : null;
      if (s4 && g && g.m && (s4.m !== g.m || s4.n !== g.n)) { s4.n = g.n; s4.m = g.m; s4.pct = g.pct; s4.v105gate = 1; ch = true; cnt("s4fix"); }
    } catch (e) { err("s4", e); }
    if (ch) recompute(R);
    R.v105prog = 1;
    try { setTimeout(paintBar, 0); } catch (e) { /* 無視 */ }
    return R;
  }
  V.fixR = fixR;
  try {
    const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
    let cur = d0 && "value" in d0 ? d0.value : undefined;
    if (!d0 || d0.configurable) {
      Object.defineProperty(RD, "_jny", {
        configurable: true, enumerable: true,
        get() { return d0 && d0.get ? d0.get.call(RD) : cur; },
        set(v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; try { fixR(v); } catch (e) { err("fixR", e); } },
      });
      if (cur) { try { fixR(cur); } catch (e) { /* 無視 */ } }
    }
  } catch (e) { err("defJny", e); }
  if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v105prog) {
    const j0 = RD.jnyNow;
    RD.jnyNow = function () { const R = j0.apply(this, arguments); try { fixR(R); } catch (e) { err("jnyNow", e); } return R; };
    RD.jnyNow.__v105prog = 1;
  }
  // バーの STEP03（国の確定待ち）を、描いた後に書き直す（分母の 0/1 を出さない）
  function paintBar() {
    try {
      const bar = document.getElementById("rdjny"); if (!bar) return;
      const R = RD._jny; const s3 = R && R.S && R.S[2];
      const pend = !!(s3 && s3.v105pend);
      const st = bar.querySelector('[data-jnys="2"]');
      if (st) {
        const c = st.querySelector(".k-jny-cnt");
        if (pend) {
          const lb = M("国の確定待ち", "awaiting countries", "等待确定国家", "esperando países");
          if (c) { setT(c, lb); c.setAttribute("data-v105p", "pend"); }
          const tip = M("STEP 03 規制を確かめる：販売先国の確定待ち（国を確定すると、国ごとの項目が決まります）。押すと販売先国の画面へ移ります", "STEP 03: waiting for the target countries (items are set when you confirm them)", "STEP 03：等待确定销售国（确定后按国家确定项目）", "PASO 03: esperando los países");
          if (st.getAttribute("title") !== tip) st.setAttribute("title", tip);
        } else if (c && c.getAttribute("data-v105p") === "pend") c.removeAttribute("data-v105p");
      }
      const dp = bar.querySelector(".k-jny-det .k-jny-dp");
      const dh = bar.querySelector(".k-jny-det .k-jny-dh b");
      if (pend && dp && dh && /STEP 03/.test(dh.textContent || "")) setT(dp, M("（国の確定待ち）", "(awaiting countries)", "（等待确定国家）", "(esperando países)"));
    } catch (e) { err("paintBar", e); }
  }
  V.paintBar = paintBar;

  /* ══════ 書類をつくる：STEP 07 の数え方の1行・変わり・STEP 03 との違い ══════ */
  function paintDoc() {
    try {
      if (!V.sw.s7 || !shipper() || curKey() !== "ops:doc") return;
      const w = document.getElementById("well"); if (!w) return;
      const R = RD.jnyNow ? RD.jnyNow() : null; if (!R) return;
      const s7 = R.S[6], s3 = R.S[2], I = s7.v105i;
      if (!I) return;
      const sum = $(".v85doc-sum", w) || $$("span, p, div", w).find((e) => /^必須\s*\d+\s*・\s*条件つき\s*\d+/.test((e.textContent || "").trim()) && !e.closest("[data-v105p]"));
      const anchor = (sum && (sum.closest(".v85doc-h") || sum)) || $$("h2, h3", w).find((e) => /AI商社マンの判断：この出荷に要る書類/.test((e.textContent || "").trim()));
      if (!anchor) return;
      let p = $("[data-v105p='s7']", w);
      if (!p) { p = mk("p", "v105p-s7 v105p-note", { "data-v105p": "s7", "data-noi18n": "1", "data-zskeep": "1" }); }
      if (anchor.nextElementSibling !== p) anchor.after(p);
      const c = V.chg7();
      const txt = [V.s7line(s7, I), c ? V.chg7Line(c) : "", V.s3vs7(s3, s7, I)].filter(Boolean).join(" ");
      setT(p, txt);
      cnt("doc7");
    } catch (e) { err("paintDoc", e); }
  }
  V.paintDoc = paintDoc;

  /* ══════ 規制を調べる：STEP 03 の箱・確定前の帯・関税率 ══════ */
  const regScreen = () => shipper() && curKey() === "ops:reg";
  const ctyNow = () => { const s = $$("select#rC").find((x) => x.offsetParent) || document.getElementById("rC"); return s ? String(s.value || "") : ""; };
  function paintReg() {
    try {
      if (!regScreen()) return;
      const w = document.getElementById("well"); if (!w) return;
      const R = RD.jnyNow ? RD.jnyNow() : null; const s3 = R && R.S[2];
      // 確定前：「（いま 0%・0/1項目）」を出さない
      if (s3 && s3.v105pend && V.sw.s3) {
        const tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); const hits = [];
        while (tw.nextNode()) { const n = tw.currentNode; if (/0\s*\/\s*1\s*項目/.test(n.data)) hits.push(n); }
        hits.forEach((n) => { n.data = n.data.replace(/（いま\s*0%・0\s*\/\s*1\s*項目）/g, M("（販売先国の確定待ち・項目は国を確定すると決まります）", " (waiting for the countries)")).replace(/0\s*\/\s*1\s*項目/g, M("国の確定待ち", "awaiting countries")); });
        if (hits.length) cnt("regPend");
      }
      // STEP 03 の箱：STEP 07 との違い
      const box = document.getElementById("v100fReg");
      if (box && s3 && !s3.v105pend && V.sw.s7) {
        const L = V.s3vs7(s3, R.S[6], R.S[6].v105i);
        let q = $("[data-v105p='s37']", box);
        if (L) {
          if (!q) q = mk("p", "v105p-s37 v105p-note", { "data-v105p": "s37", "data-noi18n": "1", "data-zskeep": "1" });
          const a = $(".v104p-chg", box) || $(".v104p-brk", box) || $(".v100f-rh", box);
          if (a && a.nextElementSibling !== q) a.after(q);
          setT(q, L);
        } else if (q) q.remove();
      }
      // 根拠の行（22.04 prog）の 60字の切り詰めを全文に（No.692）
      if (V.sw.memo && box) {
        $$(".v104p-evl", box).forEach((ln) => {
          const b = $("[data-v104p-evadd]", ln); const sp = $(".v104p-ev", ln); if (!b || !sp) return;
          const ev = (W.V104PROG && W.V104PROG.evOf) ? W.V104PROG.evOf(b.getAttribute("data-c") || "", b.getAttribute("data-nm") || "") : null;
          if (!ev || ev.self) return;
          const parts = []; if (ev.memo) parts.push(String(ev.memo)); if (ev.doc) parts.push(String(ev.doc)); if (ev.url) parts.push(String(ev.url).replace(/^https?:\/\//, ""));
          const full = M("根拠：", "Evidence: ", "依据：", "Evidencia: ") + parts.join("／") + (ev.at ? "（" + ev.at + "）" : "");
          setT(sp, full); sp.setAttribute("data-zskeep", "1");
        });
      }
      paintDuty(w);
    } catch (e) { err("paintReg", e); }
  }
  V.paintReg = paintReg;
  // 関税率：この商品の HS で（香港・シンガポール・台湾）。「要確認」「別の品目」のときだけ書き直す
  function itemNm() { const t = ten() || {}; return String(t.item || ""); }
  function hsNow() { const t = ten() || {}; let d = null; try { d = typeof D !== "undefined" ? D : null; } catch (e) { d = null; } return V.hs6((d && d.hs) || t.hs || ""); } // eslint-disable-line no-undef
  const hsF = (h) => (h && h.length >= 6 ? h.slice(0, 4) + "." + h.slice(4, 6) : h || "—");
  function paintDuty(w) {
    try {
      if (!V.sw.duty) return;
      const c = ctyNow(); const hs = hsNow(); const X = V.duty(c, hs);
      const lab = $$("dt, th, b, span, div, p", w).find((e) => (e.textContent || "").trim() === "関税率" && !e.closest("#rdjny"));
      if (!lab) return;
      let val = lab.nextElementSibling;
      while (val && val.classList && val.classList.contains("v105p-duty")) val = val.nextElementSibling; // 出どころの1行は飛ばす
      if (!val) return;
      const vt = (val.textContent || "").trim();
      let note = $("p.v105p-duty", w);
      if (!X) { if (note) note.remove(); const v0 = $("[data-v105p='dutyv']", w); if (v0 && v0.getAttribute("data-v105p-o") != null) { setT(v0, v0.getAttribute("data-v105p-o")); v0.removeAttribute("data-v105p"); v0.removeAttribute("data-v105p-o"); } return; }
      if (/要確認|別の品目|代表的な品目/.test(vt) || val.getAttribute("data-v105p") === "dutyv") {
        if (val.getAttribute("data-v105p-o") == null) val.setAttribute("data-v105p-o", vt);
        val.setAttribute("data-v105p", "dutyv");
        setT(val, X.r);
        // 税の内訳の「関税：要確認」も同じ値に
        $$("li, p, div, span", w).forEach((e) => { if (e.children.length === 0 && /^関税：要確認$/.test((e.textContent || "").trim())) setT(e, F(M("関税 {r}（この商品の HS から）", "Duty {r} (from this product's HS)"), { r: X.r })); });
        cnt("duty");
      }
      if (!note) { note = mk("p", "v105p-duty v105p-note", { "data-v105p": "duty", "data-noi18n": "1", "data-zskeep": "1" }); }
      const host = val.closest("dd, td, div") || val;
      if (host.nextElementSibling !== note && val.nextElementSibling !== note) (host === val ? val : host).after(note);
      const txt = F(M("この商品（{i}・HS {h}）の {c} の関税率です{code}。{n}", "Duty for this product ({i}, HS {h}) in {c}{code}. {n}"), { i: itemNm(), h: hsF(hs), c, code: X.code ? M("（税表の番号 ", " (tariff line ") + X.code + M("）", ")") : "", n: X.note ? X.note + M("。", ". ") : "" });
      const sig = txt + "|" + X.src;
      if (note.__v105 !== sig) {
        note.__v105 = sig; note.textContent = "";
        note.appendChild(document.createTextNode(txt + M("出どころ：", "Source: ")));
        const a = mk("a", "", { href: X.u, target: "_blank", rel: "noopener noreferrer" }); a.textContent = X.src + " ↗"; note.appendChild(a);
      }
    } catch (e) { err("duty", e); }
  }
  V.paintDuty = paintDuty;
  // 販売先国の画面：ひな形の品目の名前を出さず、この商品の HS の関税率を書く（No.691）
  function paintCtyDuty() {
    try {
      if (!V.sw.duty || !shipper() || curKey() !== "cty") return;
      const w = document.getElementById("well"); if (!w) return;
      const hs = hsNow(); if (!hs) return;
      const CS = ["香港", "シンガポール", "台湾"];
      const rates = CS.map((c) => { const X = V.duty(c, hs); return X ? c + " " + X.r : ""; }).filter(Boolean);
      // ① 「アプリのひな形の品目（衛生材料・HS 3005）と違うため…」「カテゴリーの代表的な品目（茶・HS 0902）のひな形から…」の文
      $$("p, div, span, small, li", w).forEach((e) => {
        if (e.closest("[data-v105p],#rdjny")) return;
        if (e.children.length > 3) return;
        const t = (e.textContent || "").trim();
        if (!/アプリのひな形の品目（[^）]*）と違う|カテゴリーの代表的な品目（[^）]*）/.test(t)) return;
        if (e.getAttribute("data-v105p-o") == null) e.setAttribute("data-v105p-o", t);
        const s = F(M("関税率は、この商品（{i}・HS {h}）の税率で出しています{r}。規制（登録・表示など）はカテゴリーのひな形（概算）なので、国を決める前に「規制を調べる」で確かめてください（要確認）。",
          "Duty rates are for this product ({i}, HS {h}){r}. Regulations come from the category template (approximate) — check them in “Check regulations” (to be confirmed)."), { i: itemNm(), h: hsF(hs), r: rates.length ? M("：", ": ") + rates.join(M("・", ", ")) + M("（台湾は財政部関務署の税表・2026-11-30 確認）", " (Taiwan: Customs Administration tariff, checked 2026-11-30)") : "" });
        e.textContent = (/^⚠/.test(t) ? "⚠ " : "") + s; e.setAttribute("data-v105p", "ctyduty"); e.setAttribute("data-zskeep", "1");
        cnt("ctyduty");
      });
      // ② 台湾の行の「規制のひな形なし（関税・規制は要確認）」
      const X = V.duty("台湾", hs);
      if (X) {
        const tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT);
        const hits = []; while (tw.nextNode()) { const n = tw.currentNode; if (n.data.indexOf("規制のひな形なし（関税・規制は要確認）") >= 0) hits.push(n); }
        hits.forEach((n) => {
          const row = n.parentNode && n.parentNode.closest ? n.parentNode.closest("tr, li, .k-card, section, div") : null;
          const rt = row ? (row.textContent || "") : n.data;
          const m = /（(台湾|香港|シンガポール)・\d{4}/.exec(rt) || /^(台湾|香港|シンガポール)/.exec(rt.trim());
          if (!m || m[1] !== "台湾") return;
          n.data = n.data.replace("規制のひな形なし（関税・規制は要確認）", F(M("規制のひな形なし（関税 {r}＝HS {h} から・規制は要確認）", "No regulation template (duty {r} from HS {h}; regulations to be confirmed)"), { r: X.r, h: hsF(hs) }));
          cnt("ctyTw");
        });
      }
    } catch (e) { err("ctyDuty", e); }
  }
  V.paintCtyDuty = paintCtyDuty;

  /* ══════ No.692 根拠メモを全文に（規制を調べる・AIバイヤー開拓） ══════ */
  const BASIS_CLS = /(^|\s)(v92o-[\w-]+|v100f-[\w-]+|v71src|v71ob[\w-]*|v101b-[\w-]+|v68reg[\w-]*|v90reg[\w-]*|v54r[\w-]*|v104p-[\w-]+|v56reg[\w-]*|v92ct[\w-]*|v103s-[\w-]+)(\s|$)/;
  const BASIS_TXT = /^(根拠|出どころ|決め手|理由|当たる時|⚠ 公式サイト|⚠ 業種の合い方)/;
  function isBasis(el, w) {
    if (el.tagName === "TD" || el.tagName === "TH") return true;
    if (BASIS_TXT.test((el.textContent || "").trim())) return true;
    for (let x = el, i = 0; x && x !== w && i < 6; x = x.parentElement, i++) { if (BASIS_CLS.test(String(x.className || ""))) return true; if (x.tagName === "TD") return true; }
    return false;
  }
  function unz(el) {
    $$("[data-zsp]", el).forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    const nx = el.nextElementSibling; if (nx && nx.classList && nx.classList.contains("zs-sum") && nx.hasAttribute("data-zs")) nx.remove();
    $$(":scope > .zs-sum[data-zs]", el).forEach((x) => x.remove());
    el.removeAttribute("data-zsf"); el.removeAttribute("data-zsopen");
    el.setAttribute("data-zskeep", "1");
    cnt("memo");
  }
  function memoFull() {
    try {
      if (!V.sw.memo || !shipper()) return;
      const k = curKey(); if (k !== "ops:reg" && k !== "db") return;
      const w = document.getElementById("well"); if (!w) return;
      // 先に印を付ける（引き算の層が畳まないように）
      const BSEL = ".v92o-tc, .v71src, .v101b-why, .v101b-chkwhy, .v90reg-ev, .v104p-ev";
      $$(BSEL, w).forEach((e) => {
        if (!e.hasAttribute("data-zskeep")) e.setAttribute("data-zskeep", "1");
        // 親（行・段落）が畳まれると、中の根拠の文も文ごとに隠れる → 親（2段まで・短いもの）にも印
        for (let x = e.parentElement, i = 0; x && x !== w && i < 2; x = x.parentElement, i++) { if (/^(LI|P|SPAN|DIV|DD|SMALL)$/.test(x.tagName) && (x.textContent || "").length < 700 && !x.querySelector("table")) { if (!x.hasAttribute("data-zskeep")) x.setAttribute("data-zskeep", "1"); } else break; }
      });
      $$("table td", w).forEach((td) => { if (!td.hasAttribute("data-zskeep") && !td.closest("#rdjny")) td.setAttribute("data-zskeep", "1"); });
      $$("[data-zsf]", w).forEach((el) => { if (isBasis(el, w) || el.querySelector(BSEL + ", td")) unz(el); });
    } catch (e) { err("memo", e); }
  }
  V.memoFull = memoFull;

  /* ══════ No.655 根拠のダイアログ：開いたら中へ・Enter で確定・Esc で閉じる・Tab は窓の中 ══════ */
  let lastTrig = null, lastSig = null, wasOpen = false;
  const dwOpen = () => { const d = document.getElementById("dw"); return !!(d && d.dataset.open === "true"); };
  const evDlg = () => { const pn = document.getElementById("pn"); return pn && pn.querySelector('[data-act="v90reg.evsave"]') ? pn : null; };
  const regDlg = () => { const pn = document.getElementById("pn"); if (!pn || !dwOpen()) return null; if (evDlg()) return pn; return regScreen() && (lastTrig && (lastTrig.closest("#v100fReg") || lastTrig.closest("#rO"))) ? pn : null; };
  const primary = (pn) => pn.querySelector('[data-act="v90reg.evsave"]') || $$("button", pn).find((b) => b.getClientRects().length && /(^|\s)btn(\s|$)/.test(b.className) && !/(^|\s)g(\s|$)/.test(b.className) && !/拡大|閉じる|やめる/.test(b.textContent || ""));
  const focusables = (pn) => $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", pn).filter((x) => !x.disabled && x.getClientRects().length);
  document.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest && e.target.closest("#v100fReg [data-v100f], #rO [data-v54req], [data-v104p-evadd], #well button");
      if (b && !(b.closest && b.closest("#pn"))) { lastTrig = b; lastSig = { c: b.getAttribute("data-c") || "", nm: b.getAttribute("data-nm") || b.getAttribute("data-key") || b.getAttribute("data-v54req") || "", act: b.getAttribute("data-v100f") || "", txt: (b.textContent || "").trim().slice(0, 30) }; }
    } catch (x) { err("trig", x); }
  }, true);
  function dlgTick() {
    try {
      const open = dwOpen();
      const pn = open ? regDlg() : null;
      if (pn && V.sw.ev) {
        if (!pn.__v105) {
          pn.__v105 = 1;
          // 開いたら最初の欄（無ければ確定のボタン）へ
          const f = pn.querySelector("#v90regEvMemo") || $$("input:not([type=hidden]), select, textarea", pn).find((x) => x.getClientRects().length) || primary(pn);
          if (f && !pn.contains(document.activeElement)) { try { f.focus(); } catch (x) { /* 無視 */ } }
          if (!pn.querySelector(".v105p-keys")) {
            const h = mk("p", "v105p-keys v105p-note", { "data-noi18n": "1", "data-zskeep": "1" });
            h.textContent = M("キーボード：Enter で確定（メモの欄は Shift＋Enter で改行）・Esc で閉じる", "Keyboard: Enter to confirm (Shift+Enter for a new line in the memo) · Esc to close", "键盘：Enter 确定（备注栏 Shift＋Enter 换行）・Esc 关闭", "Teclado: Enter para confirmar (Mayús+Enter para nueva línea) · Esc para cerrar");
            const pb = primary(pn); const host = pb ? pb.parentNode : pn;
            host.parentNode ? host.parentNode.insertBefore(h, host) : pn.appendChild(h);
          }
          cnt("dlgOpen");
        }
      }
      if (wasOpen && !open && lastTrig) {
        // 閉じたら押したボタン（描き直されていれば同じ行のボタン）へ戻る。箱は閉じた後に描き直されるので、少し待って2回まで
        const trig = lastTrig, sig = lastSig; lastTrig = null;
        const back = () => {
          try {
            const ae = document.activeElement;
            if (ae && ae !== document.body && document.contains(ae) && !(ae === trig)) return; // 利用者がほかへ移った
            let t = trig && document.contains(trig) && trig.getClientRects().length ? trig : null;
            if (!t && sig) {
              t = $$("#v100fReg [data-v100f], #rO [data-v54req], [data-v104p-evadd]").find((b) => (b.getAttribute("data-c") || "") === sig.c && (b.getAttribute("data-nm") || b.getAttribute("data-key") || b.getAttribute("data-v54req") || "") === sig.nm && b.getClientRects().length) || $("#v100fReg .v100f-rh") || $("#v100fReg h3");
              if (t && !t.hasAttribute("tabindex") && !/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) t.setAttribute("tabindex", "-1");
            }
            if (t && regScreen()) t.focus({ preventScroll: false });
          } catch (x) { /* 無視 */ }
        };
        [30, 450, 1000, 1600, 2400, 3200].forEach((ms) => setTimeout(back, ms));
      }
      if (!open) { const p0 = document.getElementById("pn"); if (p0) p0.__v105 = 0; }
      wasOpen = open;
    } catch (e) { err("dlg", e); }
  }
  document.addEventListener("keydown", (e) => {
    try {
      if (!V.sw.ev || !dwOpen()) return;
      const pn = regDlg(); if (!pn) return;
      const t = e.target;
      if (e.key === "Tab") {
        const L = focusables(pn); if (!L.length) return;
        const i = L.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); L[L.length - 1].focus(); }
        else if (!e.shiftKey && (i === L.length - 1 || i < 0)) { e.preventDefault(); L[0].focus(); }
        return;
      }
      if (e.key !== "Enter" || e.isComposing || e.keyCode === 229) return;
      if (!pn.contains(t)) { const pb = primary(pn); const f = pn.querySelector("#v90regEvMemo") || pb; if (f) { e.preventDefault(); f.focus(); } return; }
      if (t.tagName === "BUTTON" || t.tagName === "A") return; // 押せる部品は、そのまま（Enter＝押す）
      if (t.tagName === "TEXTAREA" && e.shiftKey) return; // 改行
      if (t.tagName === "SELECT") return;
      // Enter で確定するのは根拠のダイアログの文字の欄だけ（ほかの窓・選ぶ欄〔ラジオ・チェック〕は今まで通り）
      if (!evDlg() || !/^(TEXTAREA|INPUT)$/.test(t.tagName) || (t.tagName === "INPUT" && !/^(text|url|search|)$/i.test(t.type || ""))) return;
      const pb = primary(pn); if (!pb) return;
      e.preventDefault(); e.stopPropagation();
      pb.click(); cnt("dlgEnter");
      setTimeout(() => { try { const pn2 = document.getElementById("pn"); if (dwOpen() && pn2 && pn2.contains(pb)) { const m = $$(".err, [role=alert], .v90reg-err, .warn", pn2).find((x) => (x.textContent || "").trim()); const f = pn2.querySelector("#v90regEvMemo"); if (f) f.focus(); void m; } } catch (x) { /* 無視 */ } }, 120);
    } catch (x) { err("keys", x); }
  }, true);

  /* ══════ いつ直すか ══════ */
  function apply() { if (document.hidden) return; paintBar(); paintDoc(); paintReg(); paintCtyDuty(); memoFull(); dlgTick(); }
  V.apply = apply;
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v105prog) {
      const g = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { err("after", e); } return r; };
      g.__v105prog = 1;
      RD.after = g;
    }
  } catch (e) { err("after0", e); }
  let t1 = 0, t2 = 0;
  document.addEventListener("click", () => { clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(apply, 120); t2 = setTimeout(apply, 900); }, false);
  document.addEventListener("change", () => { clearTimeout(t1); t1 = setTimeout(apply, 300); }, true);
  try { new MutationObserver(() => { dlgTick(); }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["data-open"] }); } catch (e) { err("mo", e); }
  setInterval(apply, 1200);
})();
