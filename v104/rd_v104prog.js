/* 22.04 prog：刷新版での見せ方。中身は logic_v2204prog.js（window.V104PROG）
   ・現在地バー（RDX._jny に入る時と RDX.jnyNow）：STEP02（国を確定したら 2/2）・STEP03（内訳と分母の変わりを説明に）・STEP04（営業資料の画面の完成度と同じ 21項目）。
     22.03 までの差し替え（v100 flow・v101 deal・v103 deal・v1124）の後に足す（前の層が描いた後で数え直す）。
   ・規制の画面の「STEP 03 規制を確かめる」の箱：内訳（なぜその数か）と分母の変わりの1行・済みにした行の根拠（No.615・631・655）。
   ・「対応済みにする」「確かめました」：規制の表の行でも STEP 03 の箱でも、同じ根拠のダイアログ（No.655）。
   ・販売先国の画面：国を確定した後に「まだ分析していません」を出さない。確定したまま、確定した国を4つの観点で比べられる（No.636・675）。
   ・バイヤー画面の準備点の札：STEP 03 と同じ項目の数（No.649。描いた後に入った札も直す）。
   インラインの onclick・style は使わない（CSP）。外から来た文字はエスケープする。 */
(function () {
  "use strict";
  const W = window;
  const RD = W.RDX;
  const V = W.V104PROG;
  if (!RD || !V || W.__v104progRd) return;
  W.__v104progRd = 1;
  const M = V.M, F = V.F, E = V.E;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const cnt = V.cnt;
  const ten = V.ten;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const shipper = () => { try { if (RD.locked && RD.locked()) return false; if (RD.isFwd && RD.isFwd()) return false; const S = RD.G ? RD.G("SES") : null; return !(S && S.t === "admin"); } catch (e) { return false; } };
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const setH = (el, h) => { if (el && el.__v104h !== h) { el.__v104h = h; el.innerHTML = h; } };
  const toast = (s) => { try { if (fn("toast")) W.toast(s); } catch (e) { /* 無視 */ } };

  /* ══════ 現在地バー ══════ */
  const isMade = (x) => !!(x && (x.v100mk || /^営業資料(?:を作|の作成|は途中)/.test(String(x.t || ""))));
  function recompute(R) {
    try { if (W.V101DEAL && typeof W.V101DEAL.recompute === "function") { W.V101DEAL.recompute(R); if (typeof W.V101DEAL.skipLater === "function") W.V101DEAL.skipLater(R); return R; } } catch (e) { err("recompute101", e); }
    const S = R.S;
    let now = 0; S.forEach((s, i) => { if (s.core) now = i; });
    if (S[now].core && S[now].pct >= 100 && now < S.length - 1) now++;
    S.forEach((s, i) => { s.now = i === now; s.gap = i < now && s.pct < 100; s.left = s.it.filter((x) => !x.ok).length; });
    R.now = now; R.all = Math.round(S.reduce((a, s) => a + s.pct, 0) / S.length); R.gaps = S.filter((s) => s.gap);
    R.nextStep = R.gaps[0] || (S[now].pct < 100 ? S[now] : S.slice(now + 1).find((s) => s.pct < 100)) || null;
    R.nextItem = R.nextStep ? R.nextStep.it.find((x) => !x.ok) : null;
    return R;
  }
  function fixR(R) {
    if (!R || !Array.isArray(R.S) || R.S.length !== 7) return R;
    let ch = false;
    // STEP02（No.636・675）：確定したら 2/2。AI の分析は任意
    try {
      const s2 = R.S[1], X = V.s2();
      if (V.sw.s2 && s2 && Array.isArray(s2.it) && s2.it.length) {
        const a = s2.it[0];
        if (X.self && a && !a.ok) {
          a.ok = true; a.v104 = 1;
          a.t = M("販売先国を自分で選んで確定した（AI の比較は任意。販売先国の画面で、確定した国を4つの観点で比べられます）", "Chose and confirmed the countries yourself (AI comparison is optional; you can compare them on the country screen)", "已自行选择并确定销售国（AI 比较为可选，可在销售国画面比较）", "Países elegidos y confirmados por usted (la comparación con IA es opcional)");
          s2.n = s2.it.filter((x) => x.ok).length; s2.m = s2.it.length; s2.pct = s2.m ? Math.round((s2.n / s2.m) * 100) : 0;
          ch = true; cnt("s2self");
        }
        s2.note = M("販売先国を1〜3か国 確定する（AI の候補の分析を使っても、自分で選んで確定しても構いません。確定すると 100%）", "Confirm 1–3 target countries (with the AI analysis or by your own choice). Confirming makes this 100%.", "确定1〜3个销售国（可使用 AI 分析，也可自行选择）。确定后即为 100%。", "Confirme 1–3 países (con el análisis de IA o por su cuenta). Al confirmar, 100%.");
      }
    } catch (e) { err("s2", e); }
    // STEP03（No.615・631）：内訳と分母の変わりを説明に
    try {
      const s3 = R.S[2];
      if (V.sw.brk && s3 && s3.v104) {
        const B = V.brk(s3), c = V.chg();
        const add = [B && B.line ? B.line + M("。", ". ") + B.why : "", c ? V.chgLine(c) : ""].filter(Boolean).join(" ");
        if (add && String(s3.note || "").indexOf(add) < 0) s3.note = String(s3.note || "") + " " + add;
      }
    } catch (e) { err("s3", e); }
    // STEP04（No.620）：営業資料の画面の完成度（納品レベルチェック）と同じ数。「営業資料を作った」は数に入れない
    try {
      const s4 = R.S[3], g = V.sw.s4 ? V.gate() : null;
      if (s4 && g && Array.isArray(s4.it) && !s4.v104) {
        const mk = s4.it.find(isMade);
        const made = !!(mk && mk.ok);
        const rest = s4.it.filter((x) => !isMade(x));
        s4.it = rest;
        if (mk && !made && g.n >= g.m) { mk.v104nc = 1; mk.t = M("営業資料を作る（完成度は 100%。あとは作るだけ・項目の数には入れていません）", "Create the deck (completeness is 100%; not counted as an item)", "制作营业资料（完成度 100%，不计入项目数）", "Crear la presentación (completitud 100%)"); s4.it.push(mk); }
        s4.n = g.n; s4.m = g.m; s4.pct = g.pct; s4.v104 = 1; s4.v104made = made;
        s4.v99adj = 1; s4.v99made = made; // 21.99 の層（v99 ship）は数え直さず、この数と「作ったか」をそのまま使う
        if (s4.v99orig == null) s4.v99orig = made ? g.pct : Math.min(g.pct, 99); // 「7ステップ中 N 完了」は資料を作ってから数える（21.99 の決め）
        s4.note = M("営業資料の画面の「完成度」と同じ数（納品レベルチェック 必須13・推奨8）。", "Same number as the completeness on the sales-deck screen (13 required + 8 recommended).", "与营业资料画面的“完成度”相同（必需13・推荐8）。", "Igual que la completitud de la pantalla de la presentación.") +
          (made ? M("営業資料は作ってあります。", " A deck has been created.", "营业资料已制作。", " Ya hay una presentación.") : M("営業資料はまだ作っていません（作ったかどうかは、項目の数に入れずに示します）。", " No deck created yet (shown separately, not counted).", "尚未制作营业资料（单独显示，不计入项目数）。", " Aún no hay presentación (no se cuenta)."));
        ch = true; cnt("s4gate");
      }
    } catch (e) { err("s4", e); }
    if (ch) recompute(R);
    R.v104prog = 1;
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
  if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v104prog) {
    const j0 = RD.jnyNow;
    RD.jnyNow = function () { const R = j0.apply(this, arguments); try { fixR(R); } catch (e) { err("jnyNow", e); } return R; };
    RD.jnyNow.__v104prog = 1;
  }

  /* ══════ 規制の画面：STEP 03 の箱の内訳・分母の変わり・根拠 ══════ */
  const regScreen = () => shipper() && curKey() === "ops:reg";
  const ctyNow = () => { const s = $$("select#rC").find((x) => x.offsetParent) || document.getElementById("rC"); return s ? String(s.value || "") : ""; };
  function evText(ev) {
    if (!ev) return "";
    if (ev.self) return M("根拠：自己申告（根拠なし）", "Evidence: self-declared (none)", "依据：自行申报（无依据）", "Evidencia: autodeclarado");
    const parts = [];
    if (ev.memo) parts.push(String(ev.memo).slice(0, 60));
    if (ev.doc) parts.push(String(ev.doc).slice(0, 40));
    if (ev.url) parts.push(String(ev.url).replace(/^https?:\/\//, "").slice(0, 40));
    return M("根拠：", "Evidence: ", "依据：", "Evidencia: ") + parts.join("／") + (ev.at ? "（" + ev.at + "）" : "");
  }
  function paintBox() {
    try {
      const box = document.getElementById("v100fReg");
      if (!box || !regScreen()) return;
      const S = V.step3();
      const rh = $(".v100f-rh", box);
      // 内訳（なぜその数か）
      if (rh && V.sw.brk) {
        const B = V.brk(S);
        let p = $(".v104p-brk", box);
        if (B && B.line) {
          if (!p) { p = document.createElement("p"); p.className = "v104p-brk"; p.setAttribute("data-noi18n", "1"); }
          if (rh.nextElementSibling !== p) rh.after(p);
          setH(p, `<b>${E(B.line)}</b><span>${E(B.why)}</span>`);
          if (p.title !== B.detail) p.title = B.detail;
        } else if (p) p.remove();
        // 分母の変わり
        const c = V.chg();
        let q = $(".v104p-chg", box);
        if (c) {
          if (!q) { q = document.createElement("p"); q.className = "v104p-chg"; q.setAttribute("data-noi18n", "1"); q.setAttribute("role", "note"); }
          const anchor = p && p.parentNode ? p : rh;
          if (anchor.nextElementSibling !== q) anchor.after(q);
          setT(q, V.chgLine(c));
        } else if (q) q.remove();
      }
      // 済みにした行の根拠（No.655）
      if (V.sw.ev655) {
        $$(".v100f-ul > li", box).forEach((li) => {
          const b = $("[data-v100f]", li); if (!b) return;
          const act = b.getAttribute("data-v100f"), c = b.getAttribute("data-c") || "";
          let nm = "";
          if (act === "unreq") nm = b.getAttribute("data-nm") || "";
          else if (act === "unx") nm = V.evName("x", b.getAttribute("data-key") || "");
          else if (act === "unself") nm = V.evName("self");
          let ln = $(".v104p-evl", li);
          if (!nm || !c) { if (ln) ln.remove(); return; }
          const ev = V.evOf(c, nm);
          const tx = $(".v100f-tx", li) || li;
          if (!ln) { ln = document.createElement("span"); ln.className = "v104p-evl"; ln.setAttribute("data-noi18n", "1"); tx.appendChild(ln); }
          const h = `<span class="v104p-ev${ev && !ev.self ? " ok" : ""}">${E(ev ? evText(ev) : M("根拠：まだありません（前に済みにした記録）", "Evidence: none yet (marked earlier)", "依据：暂无（之前标记的记录）", "Evidencia: ninguna aún"))}</span><button type="button" class="btn g v104p-evb" data-v104p-evadd="1" data-c="${E(c)}" data-nm="${E(nm)}" data-lb="${E(($(".v100f-lb", li) || {}).textContent || "")}">${E(ev && !ev.self ? M("根拠を直す", "Edit evidence", "修改依据", "Editar") : M("根拠を付ける", "Add evidence", "添加依据", "Añadir evidencia"))}</button>`;
          setH(ln, h);
        });
      }
    } catch (e) { err("paintBox", e); }
  }
  V.paintBox = paintBox;
  // 根拠のダイアログの見出し（v104 の名前は、行の名前に読み替える）
  function patchDlg(c, nm, lb, kind) {
    try {
      const pn = document.getElementById("pn"); if (!pn) return;
      const p = $$("p", pn).find((x) => (x.textContent || "").indexOf(nm) >= 0);
      if (p) p.innerHTML = `<b>${E(c)}</b>・${E(lb || nm)}`;
      // 入力欄の例（後の層が名前を差し込む）にも、内部の名前を出さない
      const short = String(lb || "").replace(/（[^）]*）/g, "").trim().slice(0, 30) || M("この項目", "this item", "此项目", "este elemento");
      $$("input[placeholder], textarea[placeholder]", pn).forEach((x) => { const ph = x.getAttribute("placeholder") || ""; if (ph.indexOf(nm) >= 0 || /v104:/.test(ph)) x.setAttribute("placeholder", ph.split(nm).join(short).replace(/v104:[\w:.-]+/g, short)); });
      if (kind === "self") {
        const h3 = $("h3", pn); if (h3) h3.textContent = M("✅ 確かめました：根拠を残す", "✅ Checked: keep the evidence", "✅ 已确认：留下依据", "✅ Verificado: guarde la evidencia");
        const sv = $('[data-act="v90reg.evsave"]', pn); if (sv) sv.textContent = M("根拠を付けて確かめた記録にする", "Record as checked with evidence", "附上依据并记录为已确认", "Registrar con evidencia");
        const sf = $('[data-act="v90reg.evself"]', pn); if (sf) sf.textContent = M("根拠なしで確かめた記録にする（自己申告）", "Record without evidence (self-declared)", "无依据记录（自行申报）", "Registrar sin evidencia");
      }
      const lbl = $$("label", pn)[0]; if (lbl && !pn.querySelector(".v104p-dlgn")) { const n = document.createElement("p"); n.className = "nn v104p-dlgn"; n.textContent = M("規制の表の行でも、STEP 03 の箱でも、同じ確かめ方です（根拠を付ける／根拠なしで済みにする）。", "The same flow applies in the regulation table and in the STEP 03 box.", "在法规表和 STEP 03 框中都是同样的确认方式。", "El mismo flujo en la tabla y en el cuadro del PASO 03."); lbl.parentNode.insertBefore(n, lbl); }
    } catch (e) { err("patchDlg", e); }
  }
  function openEv(c, nm, lb, already, kind) {
    if (!fn("v90regEvOpen")) return false;
    W.v90regEvOpen(c, nm, already);
    patchDlg(c, nm, lb, kind);
    setTimeout(() => patchDlg(c, nm, lb, kind), 60); setTimeout(() => patchDlg(c, nm, lb, kind), 400); // 窓を開いた後に書き足す層があるため
    cnt("evOpen");
    return true;
  }
  // 押した所によらず同じ根拠のダイアログ（捕まえる段で、前の層の1クリックの処理より先に）
  document.addEventListener("click", (e) => {
    try {
      if (!V.sw.ev655 || !regScreen()) return;
      const t = e.target;
      // STEP 03 の箱
      const b = t && t.closest && t.closest("#v100fReg [data-v100f]");
      if (b) {
        const act = b.getAttribute("data-v100f"), c = b.getAttribute("data-c") || "";
        const li = b.closest("li"); const lb = li ? (($(".v100f-lb", li) || {}).textContent || "").trim() : "";
        let ok = false;
        if (act === "req") ok = openEv(c, b.getAttribute("data-nm") || "", lb, false, "req");
        else if (act === "x") ok = openEv(c, V.evName("x", b.getAttribute("data-key") || ""), lb, false, "x");
        else if (act === "self") ok = openEv(c, V.evName("self"), lb, false, "self");
        if (ok) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
        return;
      }
      // 規制の表の行の「対応済みにする」（まだ済みでない行）
      const r = t && t.closest && t.closest("#rO [data-v54req]");
      if (r) {
        const c = ctyNow(), nm = r.getAttribute("data-v54req") || "";
        if (!c || !nm) return;
        let done = false; try { done = fn("v54rDone") ? !!W.v54rDone(c, nm) : false; } catch (x) { done = false; }
        if (done) return; // 未対応に戻すは今まで通り
        if (openEv(c, nm, nm, false, "req")) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
        return;
      }
      // 根拠を付ける・直す（済みの行）
      const a = t && t.closest && t.closest("[data-v104p-evadd]");
      if (a) { e.preventDefault(); e.stopPropagation(); openEv(a.getAttribute("data-c") || "", a.getAttribute("data-nm") || "", a.getAttribute("data-lb") || "", true, /v104:self/.test(a.getAttribute("data-nm") || "") ? "self" : "x"); }
    } catch (x) { err("evClick", x); }
  }, true);
  // 取り消したら根拠も外す（書類の判断の表・未調査の確かめ。必要な手続きは土台の包みが外す）
  document.addEventListener("click", (e) => {
    try {
      const b = e.target && e.target.closest && e.target.closest("#v100fReg [data-v100f]");
      if (!b) return;
      const act = b.getAttribute("data-v100f"), c = b.getAttribute("data-c") || "";
      if (act === "unx") V.clearEv(c, V.evName("x", b.getAttribute("data-key") || ""));
      else if (act === "unself") V.clearEv(c, V.evName("self"));
    } catch (x) { err("unClick", x); }
  }, false);
  // 根拠の窓で保存したら、箱とバーを描き直す
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest('[data-act="v90reg.evsave"],[data-act="v90reg.evself"]');
    if (!b) return;
    setTimeout(() => { try { if (W.V100FLOW && W.V100FLOW.paintReg) W.V100FLOW.paintReg(); if (RD.jnyPaint) RD.jnyPaint(true); paintBox(); } catch (x) { err("afterEv", x); } }, 200);
  }, false);

  /* ══════ 販売先国の画面（No.636・675） ══════ */
  function syncCty() {
    try {
      if (!V.sw.s2 || !shipper() || curKey() !== "cty") return;
      const w = document.getElementById("well"); if (!w) return;
      const X = V.s2();
      const busy = !!W.__ctyBusy || !!V.cmpBusy;
      const ps = $$("p", w).filter((p) => p.hasAttribute("data-v104p-cty") || (/^\s*まだ分析していません/.test(p.textContent || "") && !p.hasAttribute("data-v103s-cty")));
      ps.forEach((p) => {
        if (X.self && !busy) {
          if (!p.hasAttribute("data-v104p-cty")) { p.__v104o = p.innerHTML; p.setAttribute("data-v104p-cty", "1"); }
          const ch = X.chosen.join("・");
          const h = `<b>${E(F(M("販売先国は確定済みです：{c}（{n}か国）。", "Target countries confirmed: {c} ({n}).", "销售国已确定：{c}（{n}个）。", "Países confirmados: {c} ({n})."), { c: ch, n: X.chosen.length }))}</b> ${E(M("AI の分析は使わずに、ご自身で選んで確定しました（STEP 02 は済みです）。確定した国を4つの観点（規制・市場性・競合・拠点）で比べたいときは、下のボタンで点数を出せます（確定はそのまま）。「AI商社マンにおまかせ」を押すと、選び直しになります（確定は外れます）。", "You chose and confirmed them yourself without the AI analysis (STEP 02 is done). To compare them on 4 criteria (regulation, market, competition, bases), use the button below — the confirmation stays. “Leave it to the AI” starts over (the confirmation is cleared).", "未使用 AI 分析，由您自行选择并确定（STEP 02 已完成）。如需按4个角度（法规・市场・竞争・据点）比较，可用下方按钮评分（确定保持不变）。点击“交给AI”将重新选择（确定会被取消）。", "Los eligió y confirmó usted sin el análisis de IA (PASO 02 hecho). Para compararlos en 4 criterios use el botón de abajo; la confirmación se mantiene."))}`
            + (V.sw.cmp && fn("ctyRun") ? `<br><button type="button" class="k-btn white v104p-cmp" data-v104p-cmp="1">${E(M("確定した国を4つの観点で比べる（確定はそのまま）", "Compare the confirmed countries on 4 criteria (keep the confirmation)", "按4个角度比较已确定的国家（保持确定）", "Comparar los países confirmados (se mantiene la confirmación)"))}</button>` : "");
          setH(p, h);
          const card = p.closest(".k-card, section");
          const tt = card ? $$("h2, h3, .k-ch-t, b", card).find((x) => /AIが有望な販売先国を提案します/.test(x.textContent || "")) : null;
          if (tt) { if (tt.__v104o == null) tt.__v104o = tt.textContent; setT(tt, M("販売先国は確定済みです", "Target countries confirmed", "销售国已确定", "Países confirmados")); }
          cnt("cty636");
        } else if (p.hasAttribute("data-v104p-cty") && !X.self) {
          if (p.__v104o != null) p.innerHTML = p.__v104o;
          p.removeAttribute("data-v104p-cty"); p.__v104h = null;
          const card = p.closest(".k-card, section");
          if (card) $$("h2, h3, .k-ch-t, b", card).forEach((x) => { if (x.__v104o != null) { x.textContent = x.__v104o; x.__v104o = null; } });
        }
      });
    } catch (e) { err("syncCty", e); }
  }
  V.syncCty = syncCty;
  // 確定したまま、確定した国だけを比べる（販売先国の分析と同じ手順。分析は確定を外すので、終わったら確定を戻す）
  async function compareChosen() {
    if (V.cmpBusy || !fn("ctyStore") || !fn("ctyRun")) return;
    const s = W.ctyStore();
    const ch = (Array.isArray(s.chosen) ? s.chosen : []).filter(Boolean).slice(0, 3);
    if (!ch.length) return;
    const keep = { chosen: ch.slice(), chosenAt: s.chosenAt, prevTargets: s.prevTargets, v68via: s.v68via };
    const t0 = ten();
    const tg = t0 && Array.isArray(t0.targets) ? t0.targets.slice() : null;
    V.cmpBusy = 1;
    try {
      s.cands = ch.slice();
      try { const p = $("[data-v104p-cmp]"); if (p) { p.disabled = true; p.textContent = M("比べています…（終わると下に点数が出ます）", "Comparing… (scores appear below when done)", "正在比较…（完成后在下方显示分数）", "Comparando…"); } } catch (e) { /* 無視 */ }
      await W.ctyRun(false);
    } catch (e) { err("cmp", e); } finally {
      try {
        const s2 = W.ctyStore();
        if (!(Array.isArray(s2.chosen) && s2.chosen.length)) { s2.chosen = keep.chosen; s2.chosenAt = keep.chosenAt; if (keep.prevTargets) s2.prevTargets = keep.prevTargets; if (keep.v68via) s2.v68via = keep.v68via; }
        s2.v104cmp = { at: Date.now(), of: keep.chosen };
        const t1 = ten(); if (t1 && t1 === t0 && tg) t1.targets = tg;
        if (fn("ctySave")) W.ctySave();
        if (fn("render")) W.render();
        toast(M("確定した国を4つの観点で比べました（確定はそのままです）", "Compared the confirmed countries (the confirmation is kept)", "已比较已确定的国家（确定保持不变）", "Países comparados (se mantiene la confirmación)"));
        cnt("cmp");
      } catch (e) { err("cmpEnd", e); }
      V.cmpBusy = 0;
    }
  }
  V.compareChosen = compareChosen;
  document.addEventListener("click", (e) => { const b = e.target && e.target.closest && e.target.closest("[data-v104p-cmp]"); if (!b) return; e.preventDefault(); compareChosen(); }, false);

  /* ══════ バイヤー画面の準備点の札（No.649・描いた後に入った札も） ══════ */
  function syncReady() {
    try {
      if (!V.sw.r649 || !shipper()) return;
      $$(".v71ready .v71rd").forEach((sp) => {
        if (sp.hasAttribute("data-v104p-reg")) return;
        if (!/規制調査|Regulation|法规|Normativa/.test(sp.textContent || "")) return;
        let cty = ""; try { const m = String(sp.textContent || "").match(/うち(.+?)\s*\d+\/\d+/); cty = m ? m[1].trim() : ""; } catch (e) { cty = ""; }
        const C = V.regChip(cty || null, null); if (!C) return;
        sp.className = "v71rd" + (C.done ? " ok" : "") + (C.part ? " v100f-part" : "") + " v103s-reg v104p-reg";
        sp.setAttribute("data-v104p-reg", C.n + "/" + C.m);
        sp.title = C.tip;
        sp.textContent = (C.done ? "✓" : C.part ? "△" : "✕") + " " + C.txt;
        cnt("ready649dom");
      });
    } catch (e) { err("syncReady", e); }
  }

  /* ══════ いつ直すか ══════ */
  function apply() { if (document.hidden) return; paintBox(); syncCty(); syncReady(); }
  V.apply = apply;
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v104prog) {
      const g = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { err("after", e); } return r; };
      g.__v104prog = 1;
      RD.after = g;
    }
  } catch (e) { err("after0", e); }
  let t1 = 0, t2 = 0;
  document.addEventListener("click", () => { clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(apply, 260); t2 = setTimeout(apply, 950); }, false);
  document.addEventListener("change", () => { clearTimeout(t1); t1 = setTimeout(apply, 320); }, true);
  setInterval(apply, 1500);
})();
