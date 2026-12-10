/* 22.13 dash（2026-12-10）：ホームと案件の画面。数とデータは logic_v2213dash.js（window.V113DASH）。
   ホーム（dash:home）
     ・見出しの帯（[data-rdhero]）の中：①「何の画面で・次に何を押すか」の1行（P1） ②ball の大事な数字の行の頭に範囲の札（この会社・全社・見本／P2）
       ③経営の数字の行（全社・M3） ④全社の数が変わったときの1行（P2）。見出しの帯の中に入れる＝22.10 ball の札（見出しのすぐ後ろ）と場所を取り合わない。
     ・ball の札の大きな青いボタンの上に「今日の1手」の字（P6・P1）。札は ball のもの（中身は変えない。字の要素を1つ足すだけ）。
     ・ball の札のすぐ後ろ：期限切れ・止まっていることの1か所（P11・C6）。今日の1手と同じものは除く。
     ・札（確認・承認／返信が要る）の行の頭に範囲の札（P2）。
   案件の詳細（dash:case）
     ・22.09 pro2「この案件のいま」の箱の頭に「次にやること」（優先度つき・最大5件・押すとその場で／M1）。
     ・同じ箱の「商談の進み・国ごと・断られた理由」の行の前に、流れ（ファネル）の行（M2）。国ごと・断られた理由は pro2 のカードのまま（重ねない）。
   描き直し：画面の切り替え（RDX.after の後に1回）と、押したとき（ball が押した 0.7秒後に札を描き直すので、その後に1回）だけ。中身が同じなら触らない。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V113DASH;
  const RD = W.RDX;
  if (!V || !RD || V.__v113dashR) return;
  V.__v113dashR = 1;
  const { M, F } = V;
  const err = V._err, cnt = V._cnt, on = V.on;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  function mk(tag, cls, attr) { const e = Dc.createElement(tag); if (cls) e.className = cls; Object.keys(attr || {}).forEach((k) => e.setAttribute(k, attr[k])); return e; }
  function setHtml(el, html) { if (el.__v113h !== html) { el.innerHTML = html; el.__v113h = html; cnt("html"); return true; } return false; }
  function setTxt(el, t) { if (el.textContent !== t) el.textContent = t; }
  const scCls = (s) => "v113d-sc " + (s && s.k === "all" ? "v113d-all" : s && s.k === "smp" ? "v113d-smp" : "v113d-co");

  /* ══════ ホーム ══════ */
  function p1(hero) {
    const ht = $(":scope > .rd-ht", hero);
    let el = $(':scope > [data-v113dash="p1"]', hero);
    if (!on("p1") || !ht) { if (el) el.remove(); return; }
    if (!el) el = mk("p", "v113d-p1", { "data-v113dash": "p1", "data-noi18n": "1", "data-noterm": "1" });
    if (ht.nextElementSibling !== el) ht.after(el);
    setTxt(el, M("案件といまやること。まず「今日の1手」から", "Your cases and what to do now. Start with “Today's move”", "案件和现在要做的事。先从“今天的一步”开始", "Sus casos y qué hacer. Empiece por «Paso de hoy»"));
  }
  // ball の大事な数字（4つ）の行の頭に範囲の札。4つの範囲が違うときは、その数の横にも
  function kpiTags(hero) {
    const kpi = $(':scope > [data-v110ball="kpi"]', hero);
    let hv = $(':scope > [data-v113dash="sc"][data-w="hero"]', hero);
    if (!kpi || !on("tag")) { if (kpi) $$('[data-v113dash="sc"]', kpi).forEach((x) => x.remove()); if (hv) hv.remove(); return; }
    const sc = V.scope.cases(), su = V.scope.units();
    // 行の頭の札：広い画面は4つの行の頭（ball の4つの中）、狭い画面（900px 以下）は伴走の期間の横（4つが2列に折れるので）＝CSS でどちらか1つだけ見せる
    let row = $(':scope > [data-v113dash="sc"][data-w="row"]', kpi);
    if (!row) { row = mk("span", "", { "data-v113dash": "sc", "data-w": "row" }); kpi.prepend(row); }
    else if (kpi.firstElementChild !== row) kpi.prepend(row);
    row.className = scCls(sc) + " v113d-scrow";
    setTxt(row, V.tagTxt(sc));
    if (!hv) hv = mk("span", "", { "data-v113dash": "sc", "data-w": "hero", "aria-hidden": "true" });
    hv.className = scCls(sc) + " v113d-scrow v113d-sch";
    setTxt(hv, V.tagTxt(sc));
    if (kpi.previousElementSibling !== hv) kpi.before(hv);
    // 範囲が行の札と違う数だけ、その数の名前の横にも札（受注予定の金額・受注の見込みは dashScopeUnits の範囲）
    $$(".v110b-k[data-kk]", kpi).forEach((k) => {
      const kk = k.getAttribute("data-kk");
      const l = $(".v110b-kl", k);
      let t = l ? $(':scope > [data-v113dash="sc"]', l) : null;
      const s = kk === "amt" || kk === "prob" ? su : sc;
      if (!l || s.k === sc.k) { if (t) t.remove(); return; }
      if (!t) { t = mk("span", "", { "data-v113dash": "sc" }); l.appendChild(t); }
      t.className = scCls(s) + " v113d-sck";
      setTxt(t, V.tagTxt(s));
    });
  }
  // 経営の数字（全社）の行
  const narrow = () => !!(W.matchMedia && W.matchMedia("(max-width: 700px)").matches);
  function bizRow(hero, w, ball) {
    let el = $('#well [data-v113dash="biz"]');
    if (!on("biz")) { if (el) el.remove(); return; }
    let B = null; try { B = V.biz(); } catch (e) { err("biz", e); }
    if (!B) { if (el) el.remove(); return; }
    const none = M("まだ記録がありません", "No records yet", "暂无记录", "Aún sin registros");
    const sc = B.k === "smp" ? { k: "smp" } : { k: "all", n: B.nCo };
    const tiles = [];
    const tile = (k, lab, val, sub, go, isNone) => {
      const inner = `<span class="v113d-bl">${esc(lab)}${sub ? `<span class="v113d-bs">${esc(sub)}</span>` : ""}</span><b class="v113d-bv${isNone ? " none" : ""}">${esc(val)}</b>`;
      tiles.push(go ? `<button type="button" class="v113d-b go" data-v113d="biz" data-k="${esc(k)}" data-go="${esc(go)}">${inner}<span class="v113d-arr" aria-hidden="true">→</span></button>` : `<span class="v113d-b" data-k="${esc(k)}">${inner}</span>`);
    };
    const later = M("で出ます", " shows it", "后显示", " lo muestra");
    tile("cases", M("総案件数", "All cases", "案件总数", "Casos totales"), B.cases ? F(M("{n}件", "{n}", "{n} 件", "{n}"), { n: B.cases }) : none,
      B.cases ? "" : M("相手に連絡すると増えます", "Grows as you contact buyers", "联系买家后增加", "Crece al contactar"), "", !B.cases);
    tile("rate", M("契約継続率", "Retention", "合同续约率", "Continuidad"), B.rate == null ? none : B.rate + "%",
      B.rate == null ? M("取引が始まると出ます", "Shown once trading starts", "开始交易后显示", "Al empezar a comerciar") : F(M("{a}／{b}社", "{a} of {b}", "{a}／{b} 家", "{a} de {b}"), { a: B.cont, b: B.started }), "", B.rate == null);
    const salesNone = !B.nOrd;
    tile("sales", M("貿易売上", "Trade sales", "贸易销售额", "Ventas"), salesNone ? none : B.jpy ? V.yen(B.jpy) : F(M("金額の記録なし（{n}件）", "No amounts ({n})", "无金额记录（{n} 件）", "Sin importes ({n})"), { n: B.nOrd }),
      salesNone ? M("受注", "Orders", "订单", "Pedidos") + later : F(M("受注 {n}件", "{n} orders", "订单 {n} 件", "{n} pedidos"), { n: B.nOrd }), salesNone ? "ops:ord" : "", salesNone);
    const pNone = B.profit == null;
    tile("profit", M("貿易利益", "Trade profit", "贸易利润", "Beneficio"), pNone ? none : V.yen(B.profit),
      pNone ? (salesNone ? M("受注", "Orders", "订单", "Pedidos") + later : M("製造原価", "Unit cost", "制造成本", "El costo") + later) : F(M("原価あり {n}件", "{n} with cost", "有成本 {n} 件", "{n} con costo"), { n: B.pN }), pNone ? (salesNone ? "ops:ord" : "item") : "", pNone);
    const head = `<span class="v113d-bh"><b class="v113d-bt">${esc(M("経営の数字", "Business", "经营数字", "Negocio"))}</b><span class="${scCls(sc)} v113d-scrow">${esc(V.tagTxt(sc))}</span></span>`;
    const html = `${head}${tiles.join("")}`;
    if (!el) {
      el = mk("div", "v113d-biz", { "data-v113dash": "biz", "data-noi18n": "1", "data-noterm": "1", "data-zskeep": "1", role: "group" });
    }
    el.setAttribute("aria-label", M("経営の数字（4つ）", "Business numbers (4)", "经营数字（4个）", "Cifras del negocio (4)"));
    el.classList.toggle("v113d-mihon", !!B.mihon);
    setHtml(el, html);
    // 置き場所：見出しの帯の3段目（ball の4つのすぐ下）。狭い画面（700px 以下・今までのスマホの画面）は ball の札のすぐ後ろ（今日の1手を最初の画面に残す）
    el.classList.toggle("v113d-bizw", narrow() && !!ball);
    if (narrow() && ball) { if (ball.nextElementSibling !== el) ball.after(el); }
    else {
      const kpi = $(':scope > [data-v110ball="kpi"]', hero);
      if (kpi) { if (kpi.nextElementSibling !== el) kpi.after(el); } else if (el.parentElement !== hero) hero.appendChild(el);
    }
  }
  // 全社の数が商品の切り替えで変わったときの1行。商品を切り替える直前の「全社」の会社の集まりを覚え、そのあと全社に会社が加わったら
  // （見本の会社を開いたとき）、見出しの横の P1 の1行の場所に2分出す（P1 はその間だけ隠す＝縦の場所を増やさない・今日の1手を下げない）。
  // 案件の数は今の商品の範囲で変わる（見本の商品では見本の会社だけ）ので、ここでは数を比べず、会社の名前と全社の社数だけを言う
  const CHG = { pre: null, preAt: 0, msg: "", at: 0 };
  function snap() { try { return Array.from(new Set(V.g.TENS().map(V.coOf).filter(Boolean))); } catch (e) { return null; } }
  V._snapPre = () => { if (!CHG.pre) { CHG.pre = snap(); CHG.preAt = Date.now(); } };
  const shortCo = (c) => String(c || "").replace(/^(株式会社|有限会社|合同会社)\s*|\s*(株式会社|有限会社|合同会社)$/g, "");
  function scopeLine(hero) {
    let el = $('#well [data-v113dash="scn"]');
    const p = $(':scope > [data-v113dash="p1"]', hero);
    if (CHG.pre) {
      const now = snap();
      const add = now ? now.filter((c) => CHG.pre.indexOf(c) < 0) : [];
      if (add.length) {
        CHG.msg = F(M("全社に見本の「{c}」が入りました（全社 {n}社）", "Sample “{c}” now counts in All ({n} cos.)", "样本“{c}”已计入全公司（{n} 家）", "La muestra «{c}» cuenta en Todas ({n})"), { c: add.map(shortCo).join("・"), n: now.length });
        CHG.at = Date.now(); CHG.pre = null;
      } else if (Date.now() - CHG.preAt > 60000) CHG.pre = null;
    }
    const t = on("chg") && CHG.msg && Date.now() - CHG.at < 120000 ? CHG.msg : "";
    if (p) p.classList.toggle("v113d-off", !!t);
    if (!t) { if (el) el.remove(); return; }
    if (!el) el = mk("p", "v113d-scn", { "data-v113dash": "scn", "data-noi18n": "1", "data-noterm": "1", role: "status" });
    setTxt(el, t);
    // 狭い画面（700px 以下）は P1 を出さない（見出しの横に場所が無く、今日の1手が1段下がる）ので、経営の数字の1枚（ball の後ろ）の最後に出す
    const bw = narrow() ? $('#well > [data-v113dash="biz"]') : null;
    if (bw) { if (bw.lastElementChild !== el) bw.appendChild(el); return; }
    const after = p || $(":scope > .rd-ht", hero);
    if (after && after.nextElementSibling !== el) after.after(el);
  }
  // ball の札の大きな青いボタンの上に「今日の1手」
  function oneLabel(box) {
    const col = box && $(".v110b-col.cust", box);
    const go = col && $(':scope > .v110b-go[data-w="cust"]', col);
    let el = col ? $(':scope > [data-v113dash="one"]', col) : null;
    if (!on("one") || !go) { $$('[data-v113dash="one"]').forEach((x) => x.remove()); return; }
    if (!el) el = mk("span", "v113d-one", { "data-v113dash": "one", "data-noi18n": "1", "data-noterm": "1" });
    setTxt(el, M("今日の1手", "Today's move", "今天的一步", "Paso de hoy"));
    if (go.previousElementSibling !== el) go.before(el);
  }
  // ホームの ball の行（.v110b-line・.v110b-dl）の略語の言い直し（日本語だけ・word の NOTE_from_word.md：word はボタンの中に添えないので dash が言い直す）。
  // 括弧の日本語を付けた形にする（word の層はそれを見て二重に添えない）。「担当」は2回出さない。中身が同じなら触らない
  const WORD = [
    [/（売買契約・NDA など）/g, "（売買契約・秘密保持の契約など）"],
    [/(?<![（(A-Za-z])NDA(?![A-Za-z）)])/g, "秘密保持の契約（NDA）"],
    [/(?<![（(A-Za-z]) ?TFDA ?登録情報/g, "台湾の当局（TFDA）の登録情報"],
    [/(?<![（(A-Za-z])TFDA(?![A-Za-z）)])/g, "台湾の当局（TFDA）"],
    [/(?<![（(A-Za-z])HS ?コード（([0-9０-９.．]+)）/g, "関税の品目番号（HS コード $1）"],
    // 今日の1手の「PI の内容で受注を記録します（（想定）相手・数・条件）」の二重の括弧（相手の名前の頭の「（想定）」と重なる／pi の NOTE）
    [/（（想定）/g, "（想定："],
  ];
  const reword = (t) => WORD.reduce((a, r) => a.replace(r[0], r[1]), t);
  V.reword = reword;
  function wordFix(box) {
    if (!box) return;
    if (!on("word") || V.lang() !== "ja") { const o = $('[data-v113dash="abbr"]', box); if (o) o.remove(); return; }
    $$(".v110b-line, .v110b-dl, .v110b-go", box).forEach((b) => {
      const tw = Dc.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      let n, hit = 0;
      while ((n = tw.nextNode())) { const v = n.nodeValue, r = reword(v); if (r !== v) { n.nodeValue = r; hit = 1; } }
      ["title", "aria-label"].forEach((a) => { const v = b.getAttribute(a); if (v) { const r = reword(v); if (r !== v) b.setAttribute(a, r); } });
      if (hit) cnt("word");
    });
    // 「担当 CS／FS」の意味：STANDAGE の列の下に1行（行の中は言い直さない＝ball の「2行目が1行に収まる」「担当 X ・ いつまで」を守る）
    const col = $(".v110b-col.stg", box);
    let el = col ? $(':scope > [data-v113dash="abbr"]', col) : null;
    const tx = $$(".v110b-line, .v110b-dl", box).map((x) => x.textContent || "").join(" ");
    const L = [];
    if (/担当 CS(?![A-Za-z])/.test(tx)) L.push("CS＝STANDAGE のお客様担当");
    if (/担当 FS(?![A-Za-z])/.test(tx)) L.push("FS＝STANDAGE の現地商談の担当");
    if (!col || !L.length) { if (el) el.remove(); return; }
    if (!el) el = mk("p", "v113d-abbr", { "data-v113dash": "abbr", "data-noi18n": "1", "data-noterm": "1" });
    setTxt(el, L.join("・"));
    if (col.lastElementChild !== el) col.appendChild(el);
  }
  // 札（確認・承認／返信が要る）の行の頭に範囲の札
  function pillTag(w) {
    const row = $("[data-kcl] .k-pills", w);
    let el = row ? $(':scope > [data-v113dash="sc"]', row) : null;
    if (!on("tag") || !row || !$("[data-kwait]", row)) { if (el) el.remove(); return; }
    if (!el) el = mk("span", "", { "data-v113dash": "sc" });
    const s = V.scope.inbox();
    el.className = scCls(s) + " v113d-scrow v113d-scp";
    setTxt(el, V.tagTxt(s));
    if (row.firstElementChild !== el) row.prepend(el);
  }
  // 期限切れ・止まっていること（1か所）
  let LATE = [];
  function lateBox(w, ball) {
    let el = $(':scope > [data-v113dash="late"]', w);
    if (!on("late")) { if (el) el.remove(); return; }
    const bb = $(':scope > [data-v110ball="home"]', w);
    V.ballShown = bb ? $$(".v110b-line, .v110b-go", bb).filter((x) => x.getClientRects().length).map((x) => x.getAttribute("title") || "") : [];
    let R = null; try { R = V.late(); } catch (e) { err("late", e); }
    if (!R || !R.L.length) { if (el) el.remove(); LATE = []; return; }
    LATE = R.L;
    const S = V.scope.cases();
    const tg = S.k === "co" && S.nProd > 1 ? { k: "prod" } : S;
    const rows = R.L.slice(0, 5).map((x, i) => {
      const what = x.k === "over" ? F(M("{n}日過ぎ", "{n} days late", "已过 {n} 天", "{n} días tarde"), { n: x.days })
        : x.k === "stall" ? F(M("始める日から{n}日・未着手", "{n} days past start · not started", "开始日已过 {n} 天・未开始", "{n} días sin empezar"), { n: x.days })
          : F(M("{n}日 動きなし", "No activity {n} days", "{n} 天无进展", "{n} días sin actividad"), { n: x.days });
      const who = x.k === "case" ? (x.cty ? x.cty + "・" : "") + M("案件", "Case", "案件", "Caso") : x.side === "stg" ? "STANDAGE" + (x.who ? "（" + x.who + "）" : "") : M("あなた", "You", "您", "Usted");
      return `<li><button type="button" class="v113d-lr ${x.k}" data-v113d="late" data-i="${i}"><span class="v113d-lt">${esc(x.t)}</span><span class="v113d-ls"><span class="v113d-ld ${x.k}">${esc(what)}</span> ・ ${esc(who)}</span><span class="v113d-arr" aria-hidden="true">→</span></button></li>`;
    }).join("");
    const more = R.L.length > 5 ? `<button type="button" class="v113d-lnk" data-v113d="lateall">${esc(F(M("全部 {n}件をタスクの画面で", "All {n} in Tasks", "在任务画面查看全部 {n} 件", "Ver las {n} en Tareas"), { n: R.L.length }))}<span class="v113d-arr" aria-hidden="true">→</span></button>` : "";
    const head = `<div class="v113d-lh"><b>${esc(M("期限切れ・止まっていること", "Overdue and stalled", "已逾期・停滞的事项", "Vencido y detenido"))}</b><span class="v113d-ln">${esc(F(M("{n}件", "{n}", "{n} 件", "{n}"), { n: R.L.length }))}</span><span class="${scCls(tg)} v113d-scrow">${esc(V.tagTxt(tg))}</span>${R.skip ? `<span class="v113d-lx">${esc(M("今日の1手に出ているものは除く", "Excludes Today's move", "不含今天的一步", "Sin el paso de hoy"))}</span>` : ""}${more}</div>`;
    const html = `${head}<ul class="v113d-ll">${rows}</ul>`;
    if (!el) el = mk("section", "rd-x v113d-late", { "data-v113dash": "late", "data-noi18n": "1", "data-noterm": "1", "data-zskeep": "1" });
    el.setAttribute("aria-label", M("期限切れ・止まっていること", "Overdue and stalled", "已逾期・停滞的事项", "Vencido y detenido"));
    setHtml(el, html);
    const anchor = ball || $(":scope > [data-rdhero]", w);
    if (anchor) { if (anchor.nextElementSibling !== el) anchor.after(el); } else if (el.parentElement !== w) w.prepend(el);
  }
  function paintHome(w) {
    const hero = $(":scope > [data-rdhero]", w);
    const ball = $(':scope > [data-v110ball="home"]', w);
    if (hero) { hero.classList.toggle("v113d-hero", on("p1") || on("tag") || on("biz")); p1(hero); kpiTags(hero); bizRow(hero, w, ball); scopeLine(hero); }
    oneLabel(ball);
    wordFix(ball);
    pillTag(w);
    const bw = $(':scope > [data-v113dash="biz"]', w);
    lateBox(w, bw && bw.previousElementSibling === ball ? bw : ball);
  }

  /* ══════ 案件の詳細 ══════ */
  let NEXT = [];
  function caseOf() { try { const k = RD.caseKey; return k ? (V.allCases() || []).find((x) => x && x.key === k) || null : null; } catch (e) { return null; } }
  function nextBox(w, c, p2) {
    let el = $('[data-v113dash="next"]', w);
    if (!on("next") || !c) { if (el) el.remove(); NEXT = []; return; }
    let L = []; try { L = V.next(c); } catch (e) { err("next", e); L = []; }
    NEXT = L;
    const rows = L.map((x, i) => `<li><span class="v113d-pr p${x.pri}${x.over ? " over" : ""}">${esc(V.priNm(x.pri, x.over))}</span><span class="v113d-nt"><b>${esc(x.t)}</b>${x.why ? `<small>${esc(x.why)}</small>` : ""}</span><button type="button" class="v113d-nb" data-v113d="nx" data-i="${i}">${esc(x.btn)}<span class="v113d-arr" aria-hidden="true">→</span></button></li>`).join("");
    const html = `<div class="v113d-nh"><b>${esc(M("次にやること（この案件）", "Next steps (this case)", "接下来要做（本案件）", "Próximos pasos (este caso)"))}</b><span class="v113d-ln">${esc(L.length ? F(M("優先の順に {n}件", "{n} by priority", "按优先顺序 {n} 件", "{n} por prioridad"), { n: L.length }) : "")}</span></div>`
      + (L.length ? `<ol class="v113d-nl">${rows}</ol>` : `<p class="v113d-none">${esc(M("いま、この案件でほかにやることはありません", "Nothing else to do on this case now", "本案件目前没有其他要做的事", "Nada más por hacer en este caso"))}</p>`);
    if (!el) el = mk("section", "v113d-next", { "data-v113dash": "next", "data-noi18n": "1", "data-noterm": "1", "data-zskeep": "1" });
    el.setAttribute("aria-label", M("次にやること（この案件）", "Next steps (this case)", "接下来要做（本案件）", "Próximos pasos (este caso)"));
    setHtml(el, html);
    if (p2) { if (p2.firstElementChild !== el) p2.prepend(el); }
    else { const cd = $(":scope > .k-cd", w); if (cd && cd.previousElementSibling !== el) cd.before(el); }
  }
  function funBox(w, c, p2) {
    let el = $('[data-v113dash="fun"]', w);
    if (!on("fun") || !c || !p2) { if (el) el.remove(); return; }
    let R = null; try { R = V.funnel(V.casesNow()); } catch (e) { err("fun", e); }
    if (!R || !R.all) { if (el) el.remove(); return; }
    const me = V.reach(c);
    const S = V.scope.cases();
    const cells = R.rows.map((x, i) => `<li class="${i === me ? "me" : ""}${i <= me ? " done" : ""}"><span class="v113d-fl">${esc(x.lab)}</span><b class="v113d-fn">${esc(F(M("{n}件", "{n}", "{n}", "{n}"), { n: x.n }))}</b><span class="v113d-fr">${x.rate == null ? "" : esc(x.rate + "%")}</span>${i === me ? `<span class="v113d-fme">${esc(M("この案件", "This case", "本案件", "Este caso"))}</span>` : ""}</li>`).join("");
    const html = `<h3>${esc(M("流れ（接触→初回受注）", "Funnel (contact → first order)", "流程（接触→首单）", "Embudo (contacto → primer pedido)"))}<span class="${scCls(S)} v113d-scrow">${esc(V.tagTxt(S))}</span><span class="v109p2-leg">${esc(M("その段まで進んだ相手の数・％は前の段から残った割合", "Buyers who reached each step · % kept from the step before", "到达各阶段的对象数・％为从上一阶段保留的比例", "Compradores por etapa · % que siguió desde la anterior"))}</span></h3><ol class="v113d-fu">${cells}</ol>`;
    if (!el) el = mk("div", "v109p2-card v113d-fun", { "data-v113dash": "fun", "data-noi18n": "1", "data-noterm": "1" });
    setHtml(el, html);
    const g3 = $(":scope > .v109p2-g3", p2);
    if (g3) { if (g3.previousElementSibling !== el) g3.before(el); } else if (el.parentElement !== p2) p2.appendChild(el);
  }
  function paintCase(w) {
    const c = caseOf();
    const p2 = $('[data-v109pro2="case"]', w);
    nextBox(w, c, p2);
    funBox(w, c, p2);
  }

  /* ══════ 押したとき ══════ */
  function flash(find) {
    const P = W.V109PRO2;
    if (P && typeof P.flash === "function") { try { P.flash(find); return; } catch (e) { err("flash", e); } }
    const el = typeof find === "string" && find.charAt(0) !== "#" ? null : $(find);
    if (el) { try { el.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } }
  }
  function flashEl(el) {
    if (!el) return false;
    try { el.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ }
    el.classList.add("k-jnyhit"); setTimeout(() => el.classList.remove("k-jnyhit"), 2600);
    return true;
  }
  function openThread() {
    const b = $$("#well .k-cdacts button").find((x) => /やりとりを開く|返信する|Open|Reply|打开|回复|Abrir|Responder/.test(x.textContent || "")) || $("#well .k-cdacts button");
    if (b) { b.click(); return true; }
    return false;
  }
  function goKey(k, find) { try { RD.goKey(k); } catch (e) { err("goKey", e); return; } if (find) setTimeout(() => flash(find), 800); }
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v113d]") : null;
    if (!b || !V.sw) return;
    const a = b.getAttribute("data-v113d");
    try {
      cnt("click_" + a);
      if (a === "biz") {
        const go = b.getAttribute("data-go");
        if (go === "item") goKey("item", "推奨FOB価格");
        else if (go) goKey(go);
      } else if (a === "late") {
        const x = LATE[+b.getAttribute("data-i")]; if (!x) return;
        if (x.kind === "case" && x.key) { RD.openCase(x.key); }
        else goKey("task", x.find || x.t);
      } else if (a === "lateall") goKey("task");
      else if (a === "nx") {
        const x = NEXT[+b.getAttribute("data-i")]; if (!x) return;
        const P = W.V109PRO2;
        if (x.kind === "dl" && x.x && P && typeof P.goFix === "function") P.goFix(x.x);
        else if (x.kind === "reply") openThread();
        else if (x.kind === "step") { const z = $("#well [data-z8cgo]"); if (x.route && z) z.click(); else if (!flashEl($('#well [data-z8c="case"]'))) openThread(); }
        else if (x.kind === "nx") { if (/^(reply|follow|start)$/.test(String(x.nk || ""))) openThread(); else if (!flashEl($("#well .k-cdnext"))) openThread(); }
        else if (x.kind === "unk") { if (!flashEl($("#well .k-cdunk")) && !flashEl($("#well .k-cdnext"))) openThread(); }
      }
    } catch (x) { err("click " + a, x); }
  });

  /* ══════ 描く ══════ */
  let busy = 0;
  function unpaint() { $$("[data-v113dash]").forEach((x) => x.remove()); $$(".v113d-hero").forEach((x) => x.classList.remove("v113d-hero")); H.classList.remove("v113d-on"); H.classList.remove("v113d-smp1"); }
  function paint() {
    if (busy) return;
    busy = 1;
    try {
      const w = Dc.getElementById("well");
      if (!w) return;
      if (!V.sw || fwd() || locked() || sp()) { if ($("[data-v113dash]")) unpaint(); return; }
      H.classList.add("v113d-on");
      H.classList.toggle("v113d-smp1", on("smp1"));
      const k = curKey();
      $$("[data-v113dash]", w).forEach((x) => {
        const d = x.getAttribute("data-v113dash");
        const home = d === "p1" || d === "sc" || d === "biz" || d === "scn" || d === "one" || d === "late" || d === "abbr";
        if ((home && k !== "dash:home") || (!home && k !== "dash:case")) x.remove();
      });
      if (k === "dash:home") paintHome(w);
      else if (k === "dash:case") paintCase(w);
      cnt("paint");
    } catch (e) { err("paint", e); } finally { busy = 0; }
  }
  V.paint = paint;
  V.unpaint = unpaint;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v113dash) {
    const f = function () { const r = a0.apply(this, arguments); try { paint(); } catch (e) { err("after", e); } return r; };
    f.__v113dash = 1;
    RD.after = f;
  }
  // 押したとき：ball は押した 0.7秒後に札を描き直す（中身が変わったときだけ）→ その後に1回（中身が同じなら触らない）
  let due = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  Dc.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("dialog")) return; later(800); }, true);
  Dc.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "psw" || e.target.id === "rdjnyProd")) { if (e.target.id !== "lang") V._snapPre(); V.bizBump(); later(1000); } }, true);
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => paint()); else paint();
})();
