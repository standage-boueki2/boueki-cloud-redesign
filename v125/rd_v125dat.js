/* 22.25 dat（画面）：C14 販売先国の総評の言葉の重なり（両版）。中身の数は logic_v2225dat.js（window.V125DAT）
   C14 原因：① 22.17 rule が、推奨に入らない国を「おすすめの候補は」と書いた文を「推奨外の国（AI が前回挙げた国）は」に言い直す。
               AI が推奨外の国を2つ書いた総評では、同じ言い方が2回並ぶ（公開中のトライアル版の酒類：香港・アメリカ）。
             ② 確定した国が推奨と違う時、22.09 の箱に「推奨（総合点の上位3か国）：…」、総評の最後に 22.07 の「推奨は総合点の上位3か国（…）です。…」が出て、
               推奨の国が2回出る。
   直し（opt.sum）：① 2つ目からは「もう1つの推奨外の国は」「ほかの推奨外の国は」（短くする言い直し・22.17 の印〔元の文〕はそのまま）。
               ② 22.09 の箱に推奨の行がある時は、総評の最後の 22.07 の推奨の文を出さない（箱の「確定／推奨」の2行で比べられる）。
   いつ：RDX.after（描いた後）だけ。常時の見張りはしない。sw=false・opt.sum=false で元に戻す。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V125DAT, RD = W.RDX;
  if (!V || !RD || V.__v125datRd) return;
  V.__v125datRd = 1;
  V.opt.sum = V.opt.sum !== false;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (k, e) => { V.err = "rd " + k + "：" + String((e && e.message) || e).slice(0, 200); };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const P0 = "推奨外の国（AI が前回挙げた国）は";
  const ORG = new WeakMap();
  const HIDE = "v125d-hide";
  function sumPass(w) {
    const b = Array.from(w.querySelectorAll("b")).find((x) => /AI商社マンの総評/.test(x.textContent || ""));
    const box = b && b.parentElement;
    if (!box || box.id === "well") return;
    // ① 同じ言い方の2つ目から
    let k = 0;
    const tw = Dc.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (n.parentElement && n.parentElement.closest(".v107c-sn,.v109c-box,.v110c-box")) continue;
      const s = n.nodeValue || "";
      if (s.indexOf(P0) < 0) continue;
      let out = "", i = 0, j;
      while ((j = s.indexOf(P0, i)) >= 0) { k++; out += s.slice(i, j) + (k === 1 ? P0 : k === 2 ? "もう1つの推奨外の国は" : "ほかの推奨外の国は"); i = j + P0.length; }
      out += s.slice(i);
      if (out !== s) { if (!ORG.has(n)) ORG.set(n, s); n.nodeValue = out; cnt("sumDup"); }
    }
    // ② 22.09 の箱に「推奨（総合点の上位3か国）：」がある時は、総評の最後の 22.07 の推奨の文を出さない
    const vb = w.querySelector(".v109c-box");
    const hasRec = !!(vb && Array.from(vb.querySelectorAll("p")).some((p) => /^推奨（総合点の上位3か国）：/.test(p.textContent || "")));
    w.querySelectorAll(".v107c-sn").forEach((sn) => {
      const dup = hasRec && /^推奨は総合点の上位3か国/.test(sn.textContent || "");
      if (sn.classList.contains(HIDE) !== dup) { sn.classList.toggle(HIDE, dup); if (dup) cnt("recDup"); }
    });
  }
  // C13：酒税は従量（S$88/L・純アルコール）。1行ずつの計算（22.07 cty の li）と図（22.16 zu）の「酒税 40.5%」の % は、この単価で割り戻した値
  //   → 「S$88/L」と出す（% を出さない・言い直し）。数（US$）はそのまま
  const SGX_RE = /^([①-⑩]\s*酒税（純アルコール\s*[\d.]+L)×S\$(\d+)）\s*[\d.]+%（[^）]*）(\s*＝)/;
  function sgxPass(w) {
    // 1行ずつの文（22.07 cty の li・トライアル版はこの形で見える）：「② 酒税（純アルコール 0.112L×S$88） 41.9%（課税価格に）＝ US$7.54」
    //   →「② 酒税（純アルコール 0.112L） S$88/L＝ US$7.54」。22.16 zu の図（刷新版）はこの文から作り直すと率が空になる → 下で図に「S$88/L」を入れる
    w.querySelectorAll("ul.v107c-tl > li").forEach((li) => {
      const t = li.textContent || "";
      const m = SGX_RE.exec(t);
      if (!m) return;
      const nt = m[1] + "） S$" + m[2] + "/L" + m[3] + t.slice(m[0].length);
      if (nt !== t) { if (!ORG.has(li)) ORG.set(li, t); li.textContent = nt; cnt("sgxLi"); }
    });
    let per0 = null; try { const x = V.sgExcise ? V.sgExcise() : null; per0 = x && x.per ? x.per : null; } catch (e) { per0 = null; }
    if (!per0) return;
    w.querySelectorAll(".v116zu-lc").forEach((c) => {
      const f = c.firstChild; if (!f || !/^酒税/.test((f.textContent || "").trim())) return;
      const want = " S$" + per0 + "/L";
      let has = false;
      Array.from(c.childNodes).forEach((n) => {
        if (n.nodeType !== 3) return;
        if (/^\s[\d.]+%$/.test(n.nodeValue || "")) { if (!ORG.has(n)) ORG.set(n, n.nodeValue); n.nodeValue = want; cnt("sgxFig"); }
        if ((n.nodeValue || "") === want) has = true;
      });
      // 1行ずつの文を先に言い直した時は、図に率が無い（22.16 zu は文の % を読む）→ 名前の後に「S$88/L」を1つ
      if (!has && !/S\$\d+\/L/.test(c.textContent || "")) { const t = Dc.createTextNode(want); ADD.add(t); f.after(t); cnt("sgxFig+"); }
    });
  }
  const ADD = new Set();
  function undo(w) {
    const tw = Dc.createTreeWalker(w, NodeFilter.SHOW_TEXT);
    let n; const L = [];
    while ((n = tw.nextNode())) if (ORG.has(n)) L.push(n);
    L.forEach((x) => { x.nodeValue = ORG.get(x); ORG.delete(x); });
    w.querySelectorAll("ul.v107c-tl > li").forEach((li) => { if (ORG.has(li)) { li.textContent = ORG.get(li); ORG.delete(li); } });
    w.querySelectorAll("." + HIDE).forEach((e) => e.classList.remove(HIDE));
    ADD.forEach((t) => { try { t.remove(); } catch (e) { /* 無視 */ } }); ADD.clear();
  }
  function pass() {
    const w = Dc.getElementById("well");
    if (!w) return;
    if (V.sw === false) { undo(w); try { premPass(null); w.querySelectorAll("p." + CN).forEach((e) => e.remove()); } catch (e) { err("caseUndo", e); } return; }
    const k = curKey();
    if (k === "cty") { if (on("sum")) sumPass(w); else undo(w); }
    if ((k === "ops:reg" || k === "item") && on("sgx")) sgxPass(w);
    try { const F = on("case") ? caseFacts() : null; premPass(F); if (k === "dash:home" || w.querySelector("p." + CN)) casePass(w, F); } catch (e) { err("case", e); }
  }
  /* ───── 追加（12/21・num5 の申し送り C06②・Duet D5【中】）：見本の前提の国と案件の国・確定の状態の食い違いを、事実の1行で ─────
     ① 酒類（みなと酒造）：前提（V120JNY.premise）は出荷の見本 MN-JD7-2608-01「（想定）シンガポールの輸入商社」の国＝シンガポール。
        商談の相手は 香港・アメリカ・インドで、シンガポールの案件は無い →「前提はシンガポールなのにシンガポールの案件が0件」。
     ② 食品・化粧品・家具：販売先の国が未確定（STEP 02 0%）なのに、案件に 取引中・見積提示 がある。
     直し（opt.case・見本のデータは書き換えない＝確定国・案件・番号・相手はそのまま・共有のデータにも書かない）：
       ① 上の帯の前提の札「前提」→「前提（想定）」（22.22 P1 の「（仮）」と同じ形・（仮）の時は何もしない）、札の説明（title）の頭に事実を1文。
          ホームの「この商品の案件」の上に1行「前提のシンガポールは出荷の見本（想定）の国です。シンガポールの案件はまだありません。」
       ② ホームの「この商品の案件」の上に1行「取引中・見積提示の案件があっても、販売先の国は STEP 02 で確定するまで「未確定」です。」 */
  V.opt.case = V.opt.case !== false;
  const CN = "v125d-cn", PMK = "data-v125dp";
  const fnW = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  function caseFacts() {
    let P = null; try { const J = W.V120JNY; P = J && J.sw !== false && typeof J.premise === "function" ? J.premise() : null; } catch (e) { P = null; }
    let th = [];
    try {
      const f = fnW("bmThreadsAll"), r = fnW("bmRule");
      th = f ? f().map((t) => ({ c: String(t.country || t.cty || (t.b && t.b.country) || ""), st: String(r ? (r(t) || {}).status || "" : t.status || "") })) : [];
    } catch (e) { th = []; }
    const act = th.filter((x) => x.st && x.st !== "失注");
    let ch = []; try { ch = fnW("ctyChosen") ? W.ctyChosen() || [] : []; } catch (e) { ch = []; }
    const pc = P ? String(P.caseCty || "") : "";
    const sup = !!(P && P.src === "case0" && /^[（(]想定[）)]/.test(String(P.buyer || "")) && pc && act.length && !act.some((x) => x.c === pc));
    const und = !ch.length && act.some((x) => /^(取引中|見積提示|契約交渉)$/.test(x.st));
    const others = Array.from(new Set(act.map((x) => x.c).filter(Boolean)));
    return { P, pc, nm: P ? String(P.cty || pc) : "", sup, und, others };
  }
  V.caseFacts = caseFacts;
  function premPass(F) {
    const bar = Dc.getElementById("rdjny"); if (!bar) return;
    const b = bar.querySelector("button.v119j-pr"), pl = b && b.querySelector(".v119j-pl");
    if (!pl) return;
    const want = on("case") && F && F.sup;
    const base = V.M("前提", "Basis", "前提", "Base");
    if (want && (pl.textContent || "").trim() === base) {
      pl.setAttribute(PMK, pl.textContent); pl.textContent = base + V.M("（想定）", " (assumed)", "（假设）", " (supuesto)");
      const t0 = b.getAttribute("title") || "";
      const t = V.M("前提（想定）：" + F.nm + "は出荷の見本（想定の相手）の国です。" + F.nm + "の案件はまだありません（いまの商談：" + F.others.join("・") + "）",
        "Assumed basis: " + F.nm + " is the country of the sample shipment (assumed buyer). No deals in " + F.nm + " yet (current deals: " + F.others.join(", ") + ")",
        "假设前提：" + F.nm + "是出货样本（假设对象）的国家。" + F.nm + "还没有案件（当前商谈：" + F.others.join("、") + "）",
        "Base supuesta: " + F.nm + " es el país del envío de muestra (comprador supuesto). Aún no hay casos en " + F.nm + " (casos actuales: " + F.others.join(", ") + ")");
      b.setAttribute("data-v125dt", t0); b.setAttribute("title", t + "／" + t0); b.setAttribute("aria-label", t + "／" + t0);
      cnt("premSup");
    } else if (!want && pl.hasAttribute(PMK)) {
      pl.textContent = pl.getAttribute(PMK); pl.removeAttribute(PMK);
      if (b.hasAttribute("data-v125dt")) { const t0 = b.getAttribute("data-v125dt"); b.setAttribute("title", t0); b.setAttribute("aria-label", t0); b.removeAttribute("data-v125dt"); }
    }
  }
  function casePass(w, F) {
    const sec = w.querySelector("section.k-clcard");
    const sc = sec && sec.querySelector("p.v120c-sc");
    let line = sec ? sec.querySelector("p." + CN) : null;
    let txt = "";
    if (on("case") && F && sc) {
      if (F.sup) txt = V.M("前提の" + F.nm + "は出荷の見本（想定）の国です。" + F.nm + "の案件はまだありません。", "The basis country " + F.nm + " comes from the sample shipment (assumed). No deals in " + F.nm + " yet.", "前提国" + F.nm + "来自出货样本（假设）。" + F.nm + "还没有案件。", "El país base " + F.nm + " viene del envío de muestra (supuesto). Aún no hay casos en " + F.nm + ".");
      else if (F.und) txt = V.M("取引中・見積提示の案件があっても、販売先の国は STEP 02 で確定するまで「未確定」です。", "Even with deals trading or quoted, the target country stays unconfirmed until STEP 02.", "即使有交易中或已报价的案件，在 STEP 02 确定前销售国仍为“未确定”。", "Aunque haya casos en curso o cotizados, el país de destino sigue sin confirmar hasta el STEP 02.");
    }
    if (!txt) { if (line) line.remove(); return; }
    if (!line) { line = Dc.createElement("p"); line.className = CN; line.setAttribute("data-noi18n", "1"); line.setAttribute("role", "note"); }
    if (line.textContent !== txt) line.textContent = txt;
    if (line.nextElementSibling !== sc) { sc.parentNode.insertBefore(line, sc); cnt("caseLine"); }
  }
  V.rdPass = pass;
  /* ───── 回帰（12/21・692「総評が全文で見える」）：描き直しの直後、総評の箱の直下の文に用語の印と 22.19 zw の言い換え「EPA（関税を下げる協定）」が入り、
     22.09 の組み直し（60ms 後〜・言い換えをはさんで2つに分かれる）と zw の次の見直し（〜1.2秒後・混むと 2秒）までの間、見える文が AI の総評と食い違う
     （22.24 でも同じ・試験の読みがこの間に当たると落ちる）。直し（opt.sumfix）：RDX.after の中で、総評の箱の直下に組み直していない文がある時だけ、
     箱の直下の言い換えを外して 22.09 の組み直し（V109CTY.chunkEl）をその場で1回。組み直した所は用語を付けない印（data-noterm）なので、後の形は 22.24 と同じ
     （総評に言い換えは入らず、言い換えは次に出る同じ用語へ）。22.09 を外した時（V109CTY.sw=false・chunk=false）は何もしない ───── */
  V.opt.sumfix = V.opt.sumfix !== false;
  const SUMB = /AI商社マンの総評|AI Trade Agent.?s summary|AI商社顾问的总评|resumen del agente/i;
  // 22.09 が組み直すのと同じ時だけ（荷主として使っている時・22.09 の組み直しが入っている時）
  function canChunk() {
    const C = W.V109CTY;
    if (!C || C.sw === false || typeof C.chunkEl !== "function") return null;
    try { if (typeof C.on === "function" && !C.on("chunk")) return null; } catch (e) { return null; }
    try { if (RD.locked && RD.locked()) return null; if (RD.isFwd && RD.isFwd()) return null; const S = RD.G ? RD.G("SES") : null; if (!(S && S.code) || S.t === "admin") return null; } catch (e) { return null; }
    return C;
  }
  function sumSettle(w) {
    const C = canChunk();
    if (!C) return;
    Array.from(w.querySelectorAll("b")).forEach((b) => {
      if (!SUMB.test(b.textContent || "")) return;
      const box = b.parentElement;
      if (!box || box.id === "well" || (box.textContent || "").length > 3000) return;
      if (!Array.from(box.childNodes).some((n) => n.nodeType === 3 && n.nodeValue.trim())) return;
      Array.from(box.children).forEach((s) => { if (s.tagName === "SPAN" && s.getAttribute("data-v119zn") === "term") s.remove(); });
      if (C.chunkEl(box, true)) cnt("sumFix");
    });
  }
  V.sumSettle = sumSettle;
  /* ───── 回帰（12/21・cty9「parts ベトナム.risk」）：推奨の国の詳細（推奨理由・リスク・最初の一歩の箱）・表の要点・カードの理由など、22.09 が組み直す
     AI の文の所でも、22.19 zw の言い換え（「EPA（関税を下げる協定）」）が組み直しより先に入る。言い換えの span は子が無いので、22.09 の組み直しが
     AI の文に混ぜてしまい、落ち着いた後も「日ベトナムEPA（関税を下げる協定）の原産地要件…」のまま残る（22.24 でも 1440・390 とも多くの回で出る。
     22.24 の回帰 4回中3回・手元 4回中4回）。混ざった言い換えは、22.19 zw 自身の決め（AI の答えには言い換えを置かない・sw=false で全部外れる）でも
     外せず、22.09 の No.730（AI の文が道具の読み方で全文）も崩す。
     opt.aifix：総評（sumfix）と同じ考え方で、描いた直後（22.09 の組み直しの前）に、AI の文の所の直下にある言い換えを外し、その場で組み直す。
     落ち着いた後の画面の違いは「AI の文の中に混ざっていた言い換え」が無くなることだけ（22.24 で組み直しが先に来た回と同じ形。ほかの文字は同じ）。
     V125DAT.opt.aifix = false で 22.24 の多い形（AI の文の中に言い換えが入る）に戻る ───── */
  V.opt.aifix = V.opt.aifix !== false;
  const AISEL = "td.v107c-pt, td span.v107c-pt, .k-tiles .k-card p[title], .v98cty-ev small, .v98cty-ev li, .v98cty-ev li > b, .v98cty-audit > b, .v98cty-audit > p, td[data-zskeep]";
  const REASON = /^(推奨理由|Reason|推荐理由|Motivo)/;
  function aiSettle(w) {
    const C = canChunk();
    if (!C) return;
    const L = [];
    w.querySelectorAll("div").forEach((d) => { const b = d.firstElementChild; if (b && b.tagName === "B" && REASON.test((b.textContent || "").trim())) L.push(d); });
    w.querySelectorAll(AISEL).forEach((e) => L.push(e));
    L.forEach((el) => {
      if (el.closest(".v109c-w")) return;
      if (!Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.nodeValue.trim())) return;
      Array.from(el.children).forEach((s) => { if (s.tagName === "SPAN" && s.getAttribute("data-v119zn") === "term") s.remove(); });
      if (C.chunkEl(el, true)) cnt("aiFix");
    });
  }
  V.aiSettle = aiSettle;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v125datRd) {
    // 描いた後に1回＋0.4秒後＋1.3秒後（22.09・22.16 の層は描画の後に少し遅れて箱・図を作るため）。常時の見張りはしない
    let t1 = 0, t2 = 0;
    const f = function () {
      const r = a0.apply(this, arguments);
      try { if (on("sumfix") && curKey() === "cty") { const w = Dc.getElementById("well"); if (w) sumSettle(w); } } catch (e) { err("sumfix", e); }
      try { if (on("aifix") && curKey() === "cty") { const w = Dc.getElementById("well"); if (w) aiSettle(w); } } catch (e) { err("aifix", e); }
      try { pass(); } catch (e) { err("after", e); }
      try { const k = curKey(); if (k === "cty" || k === "ops:reg" || k === "item" || k === "dash:home") { clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(() => { try { pass(); } catch (e) { err("t1", e); } }, 400); t2 = setTimeout(() => { try { pass(); } catch (e) { err("t2", e); } }, 1300); } } catch (e) { err("later", e); }
      return r;
    };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v125datRd = 1;
    RD.after = f;
  }
  // 規制の画面で国を選び直すと #rO だけ描き直す（RD.after を通らない）→ 選んだ時に 0.4秒後・1.3秒後の2回だけ。常時の見張りはしない
  if (!W.__v125datChg) {
    W.__v125datChg = 1;
    let c1 = 0, c2 = 0;
    Dc.addEventListener("change", (e) => {
      try {
        const t = e.target; if (!t || !t.closest || !t.closest("#well")) return;
        const k = curKey(); if (k !== "ops:reg" && k !== "item") return;
        clearTimeout(c1); clearTimeout(c2);
        c1 = setTimeout(() => { try { pass(); } catch (x) { err("chg1", x); } }, 400);
        c2 = setTimeout(() => { try { pass(); } catch (x) { err("chg2", x); } }, 1300);
      } catch (x) { err("chg", x); }
    }, true);
  }
})();
