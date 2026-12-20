/* 22.22 fix（2026-12-19・第31回 UAT〔22.21.1〕の直し）：画面の仕上げ。規則と関数の包みは logic_v2222fix.js（V122FIX）、見た目は rd_v122fix.css。
   受け持ち（Must・画面の上で直すもの）
     H1  ホーム：同じカードに件数が3つ（あなたの番 17件・（タスクの画面 10件）・期限の一覧（14件））→ 数は1つ（あなたの番）。期限の一覧は数を外す（数は title・読み上げに残す）
     P1  上の帯の「前提 アメリカ・FOB 神戸」と STEP 02「0%・国の確定待ち」が食い違って見える → STEP 02 が済むまでは「前提（仮）」
     D1  書類：PI を作ったのに「必須の書類の確認 0/7」→「出荷の書類 確認 0/7（下書き 2）」（PI は見積の書類で、出荷の必須の書類 7 には入らない）
     D2  書類：仮の出港日から数えた期限が今日より前（12/04 など）で、期限切れに見える →「今すぐ（仮の出港日 2/2 なら 12/4）」
     D3  書類：PI の有効期限（2027-01-18）より仮の出港日（2027-02-02）が後 → 仮の出港日の1行を「注文の締切（PI の有効期限）→ 出港（仮）」の順に
     C1  中古車：商品の画面の進出希望国の表の UAE（入れられない国）に「推奨外」の札（規制の画面と同じ言葉）・表と規制の画面の国の並びで推奨外を最後に
     A1  AI の画面：AI の会社側の上限（契約の上限）で使えないのに「AI の今日の残り 100%」→「AI の契約の上限のため、いまは登録データで答えます」の1行（数の札は伏せる）
     L1  デモの帯・ログインの画面：「ログアウトすると…いつも同じ初期状態から」→ 選んだ商品は次も開く（22.21 sel R808 の直し）と合う言い方に。帯は1行に短く
     T1  タスク：上の「タスク全体の状況」と同じ数を、下の「これまでの数字の表示」（26.3% と 26% のように丸めが違う）で2回出さない → 下の箱は外す
     Q1  商談：「0件 見積の下書き」と上の「提案済み（見積提示）1社」が食い違って見える →「1社 見積提示（下書き 0件）」と上と同じ数に
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.3秒後、押した／選んだ 1.15秒後、読み込みの後。常時の見張り・繰り返しのタイマーは作らない。同じ形なら何も書き換えない。
   日本語の画面だけ文を書き換える（英語・中国語・スペイン語は形の直し〔CSS〕だけ）。物流会社の画面・スマホ専用の画面（html.v110sp）は何もしない。
   切り替え：V122FIX.sw = false で 22.21.1 の状態（入れた印を外す）。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V122FIX;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v122rd) return;
  V.__v122rd = 1;
  const err = V._err, cnt = V._cnt, on = V.on;
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const $ = (s, r) => (r || Dc).querySelector(s);
  const nz = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const ja = () => lang() === "ja";
  const curKey = () => { try { return (RD && RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const fwd = () => { try { return !!(RD && RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const vis = (e) => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const s = getComputedStyle(e); return s.display !== "none" && s.visibility !== "hidden"; };
  const ORG = "data-v122o"; // 書き換える前の文（外すときに戻す）
  const MK = "data-v122"; // この層が触った印（値は受け持ちの名前）
  const HO = "data-v122h"; // 書き換える前の HTML（中に要素がある所。外すときに innerHTML で戻す）
  // 文を入れ替える（元は data-v122o に）。同じなら何もしない
  function setTxt(el, t, id) {
    if (!el) return 0;
    if (!el.hasAttribute(ORG)) el.setAttribute(ORG, el.textContent);
    if (el.textContent === t) return 0;
    el.textContent = t;
    el.setAttribute(MK, id);
    cnt(id);
    return 1;
  }
  function restoreAll() {
    $$("[" + ORG + "]").forEach((e) => { try { e.textContent = e.getAttribute(ORG); e.removeAttribute(ORG); e.removeAttribute(MK); } catch (x) { /* 無視 */ } });
    $$("[data-v122add]").forEach((e) => e.remove());
    $$("[data-v122hide]").forEach((e) => e.removeAttribute("data-v122hide"));
    H.classList.remove("v122f");
  }
  V.unpaint = restoreAll;

  /* ───── H1 ホーム：件数は1つ ───── */
  function home() {
    if (!on("home")) return;
    $$("#well button.v110b-lnk[data-v109p2='all']").forEach((b) => {
      const t0 = b.hasAttribute(ORG) ? b.getAttribute(ORG) : b.textContent;
      const m = /^(期限の一覧)（(\d+)件）$/.exec(nz(t0));
      if (!m) return;
      if (!b.hasAttribute("title")) b.setAttribute("title", nz(t0));
      if (!b.hasAttribute("aria-label")) b.setAttribute("aria-label", nz(t0));
      setTxt(b, m[1], "h1");
    });
  }

  /* ───── P1 前提（仮） ───── */
  function prem() {
    if (!on("prem")) return;
    const bar = $("#rdjny");
    if (!bar) return;
    const b = $("button.v119j-pr", bar), pl = b && $(".v119j-pl", b);
    if (!pl) return;
    const s2 = $("button.k-jny-st[data-jnys='1']", bar);
    const done = !!(s2 && s2.classList.contains("done"));
    const want = b.getAttribute("data-v119jp") === "doc" && !!s2 && !done;
    const base = pl.hasAttribute(ORG) ? pl.getAttribute(ORG) : pl.textContent;
    if (want) {
      setTxt(pl, base + V.M("（仮）", " (tentative)", "（暂定）", " (provisional)"), "p1");
      const t = V.M("前提（仮）：STEP 02 で販売先の国を確定すると「仮」が外れます", "Tentative basis: confirm the target country in STEP 02", "暂定前提：在 STEP 02 确定销售国后取消“暂定”", "Base provisional: confirme el país en el STEP 02");
      if (!b.hasAttribute("data-v122t")) { b.setAttribute("data-v122t", b.getAttribute("title") || ""); }
      const t2 = t + "／" + (b.getAttribute("data-v122t") || "");
      if (b.getAttribute("title") !== t2) { b.setAttribute("title", t2); b.setAttribute("aria-label", t2); }
    } else if (pl.hasAttribute(ORG)) {
      pl.textContent = pl.getAttribute(ORG); pl.removeAttribute(ORG); pl.removeAttribute(MK);
      if (b.hasAttribute("data-v122t")) { const t = b.getAttribute("data-v122t"); b.setAttribute("title", t); b.setAttribute("aria-label", t); b.removeAttribute("data-v122t"); }
    }
  }

  /* ───── D1〜D3 書類 ───── */
  const md = (s) => { const m = /^(\d{1,2})\/(\d{1,2})$/.exec(String(s || "")); return m ? [+m[1], +m[2]] : null; };
  const isoT = () => (V.today ? V.today() : new Date().toISOString().slice(0, 10));
  const sMD = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "")); return m ? (+m[2]) + "/" + (+m[3]) : String(iso || ""); };
  function docs() {
    if (!on("doc") || !ja()) return;
    const well = $("#well");
    if (!well) return;
    // D1：出荷の必須の書類の数（PI は入らない）と下書きの数
    const st = $(":scope > p.v108zud-st [data-v120zn='doc-st7']", well);
    if (st) {
      const t0 = st.hasAttribute(ORG) ? st.getAttribute(ORG) : st.textContent;
      const m = /^必須の書類の確認\s*(\d+)\s*\/\s*(\d+)$/.exec(nz(t0));
      if (m) {
        const req = $$("#v85doc .v85doc-row", well).filter((r) => /^必須$/.test(nz(($(".v85doc-lv", r) || {}).textContent)));
        const dr = req.filter((r) => /下書きあり/.test(r.textContent || "")).length;
        setTxt(st, "出荷の書類 確認 " + m[1] + "/" + m[2] + (dr ? "（下書き " + dr + "）" : ""), "d1");
        const p = st.closest("p.v108zud-st");
        const al = "STEP 07 書類・出荷・入金：出荷の必須の書類 " + m[2] + " のうち確認済み " + m[1] + (dr ? "・下書きあり " + dr : "") + "（PI〔見積送り状〕は見積の書類で、この数には入りません）";
        if (p && p.getAttribute("aria-label") !== al) { p.setAttribute("aria-label", al); p.setAttribute("title", al); }
      }
    }
    // PI の有効期限（画面の PI の見本の Validity）
    let valid = "";
    try { const mm = /Validity\s*Until\s*(\d{4}-\d{2}-\d{2})/.exec(well.innerText || ""); if (mm) valid = mm[1]; } catch (e) { err("valid", e); }
    // D3：仮の出港日の1行（22.09 r5a の #v92r5a-etd）
    const etd = $("#v92r5a-etd", well);
    let etdIso = "";
    if (etd) {
      const sg = String(etd.getAttribute("data-sig") || "").split("|");
      etdIso = /^\d{4}-\d{2}-\d{2}$/.test(sg[1] || "") ? sg[1] : "";
      const sp0 = $(":scope > span[data-zsf]", etd);
      if (sp0 && etdIso && sg[0] === "1") {
        const t = valid && valid < etdIso
          ? "期限は仮の出港日から数えています：注文の締切（PI の有効期限）" + sMD(valid) + " → 出港（仮）" + sMD(etdIso)
          : "期限は仮の出港日（" + sMD(etdIso) + "）から数えています";
        if (!sp0.hasAttribute(ORG)) sp0.setAttribute(ORG, sp0.innerHTML);
        if (sp0.getAttribute(MK) !== t) { sp0.textContent = t; sp0.setAttribute(MK, t); cnt("d3"); }
        const sum = $(":scope > div.zs-sum", etd);
        if (sum && !sum.hasAttribute("data-v122hide")) sum.setAttribute("data-v122hide", "d3");
      }
    }
    // D2：仮の出港日から数えた期限が今日より前 →「今すぐ」
    const T = isoT();
    $$("#v85doc .v85doc-ri span[data-zsf]", well).forEach((s) => {
      const src = s.hasAttribute(ORG) ? s.getAttribute("data-v122src") : s.textContent;
      const m = /^(.*?まで)（出港の予定日が未入力です。仮の出港日\s*(\d{1,2}\/\d{1,2})\s*で数えると\s*(\d{1,2}\/\d{1,2})。/.exec(nz(src));
      if (!m) return;
      const e = md(m[2]), d = md(m[3]);
      if (!e || !d) return;
      // 年：仮の出港日の年（#v92r5a-etd）。期限の月が出港の月より後なら前の年
      const ey = etdIso ? +etdIso.slice(0, 4) : +T.slice(0, 4);
      const dy = d[0] > e[0] ? ey - 1 : ey;
      const dIso = dy + "-" + String(d[0]).padStart(2, "0") + "-" + String(d[1]).padStart(2, "0");
      const past = dIso < T;
      const t = past ? m[1] + "：今すぐ（仮の出港日 " + e.join("/") + " なら " + d.join("/") + "）" : m[1] + "（仮の出港日 " + e.join("/") + " なら " + d.join("/") + "）";
      if (!s.hasAttribute(ORG)) { s.setAttribute(ORG, s.innerHTML); s.setAttribute("data-v122src", s.textContent); }
      if (s.getAttribute(MK) !== t) {
        s.textContent = t; s.setAttribute(MK, t); cnt("d2");
        if (past) s.setAttribute("data-v122now", "1"); else s.removeAttribute("data-v122now");
      }
      const sum = s.nextElementSibling;
      if (sum && sum.matches("div.zs-sum") && !sum.hasAttribute("data-v122hide")) sum.setAttribute("data-v122hide", "d2");
    });
  }
  // 書き換えた span は innerHTML を戻す（中に印の span があった）
  function restoreHtml() {
    $$("[" + HO + "]").forEach((e) => { try { e.innerHTML = e.getAttribute(HO); e.removeAttribute(HO); e.removeAttribute(MK); e.removeAttribute("aria-label"); } catch (x) { /* 無視 */ } });
    $$("#well span[data-zsf][" + ORG + "]").forEach((s) => { try { s.innerHTML = s.getAttribute(ORG); s.removeAttribute(ORG); s.removeAttribute(MK); s.removeAttribute("data-v122src"); s.removeAttribute("data-v122now"); } catch (e) { /* 無視 */ } });
  }

  /* ───── C1 推奨外の国（商品の画面の表・規制の画面の国の並び） ───── */
  function cty() {
    if (!on("cty")) return;
    const k = curKey();
    if (k === "item") {
      $$("#well tr.v56tariff-ng[data-v56tariff-c]").forEach((tr) => {
        const td = tr.cells && tr.cells[0];
        if (!td || $("[data-v122add='c1']", td)) return;
        const tag = Dc.createElement("span");
        tag.className = "v117rule-tag v122-out";
        tag.setAttribute("data-v122add", "c1");
        tag.setAttribute("data-noi18n", "1");
        tag.textContent = V.M("推奨外", "Not recommended", "不推荐", "No recomendado");
        td.appendChild(tag);
        // 表の中で最後へ（推奨の国を先に）
        const tb = tr.parentElement;
        if (tb && tb.lastElementChild !== tr) { const rows = Array.from(tb.children).filter((x) => x.tagName === "TR" && !x.classList.contains("v56tariff-ng")); if (rows.length) tb.appendChild(tr); }
        cnt("c1");
      });
    } else if (k === "ops:reg") {
      // 「商品の登録で選んだ進出希望国」の国の札：推奨外の札のある国を最後に
      $$("#well label, #well span, #well button").filter((e) => /^推奨外$/.test(nz(e.textContent)) && e.children.length === 0).forEach((tg) => {
        const chip = tg.closest("label") || tg.parentElement;
        const box = chip && chip.parentElement;
        if (!box || chip.hasAttribute("data-v122last")) return;
        const sib = Array.from(box.children).filter((x) => x !== chip && x.tagName === chip.tagName);
        if (sib.length < 1 || box.lastElementChild === chip) { chip.setAttribute("data-v122last", "1"); return; }
        box.appendChild(chip);
        chip.setAttribute("data-v122last", "1");
        cnt("c1r");
      });
    }
  }

  /* ───── A1 AI の残り（契約の上限の時）：数の札は伏せ、1行を足す（22.21 zw の言い直しと同じ要素を書き換えない） ───── */
  function ai() {
    if (!on("ai") || curKey() !== "ai") return;
    let q = false;
    try { const A = W.V118AIW; q = !!(A && A.sw !== false && typeof A.qAll === "function" && A.qAll()); } catch (e) { err("qAll", e); }
    $$("#well .v96ai-ms").forEach((m) => { if (q) m.setAttribute("data-v122hide", "a1"); else m.removeAttribute("data-v122hide"); });
    $$("#well .v107ai-rem > b").forEach((b) => {
      const nx = b.nextElementSibling, has = !!(nx && nx.getAttribute("data-v122add") === "a1");
      if (q) {
        if (!b.hasAttribute("data-v122hide")) b.setAttribute("data-v122hide", "a1");
        if (!has) {
          const x = Dc.createElement("b");
          x.setAttribute("data-v122add", "a1"); x.setAttribute("data-noi18n", "1");
          x.textContent = V.M("AI の契約の上限のため、いまは AI が使えません（登録データで答えます）。管理者にお知らせください", "The AI plan's limit has been reached; answers come from your data for now. Please tell your administrator", "已达 AI 合同上限，暂时以登记数据回答。请通知管理员", "Se alcanzó el límite del plan de IA; por ahora se responde con sus datos. Avise a su administrador");
          b.after(x); cnt("a1");
        }
      } else {
        b.removeAttribute("data-v122hide");
        if (has) nx.remove();
      }
    });
  }

  /* ───── L1 デモの帯・ログインの画面 ───── */
  function demo() {
    if (!on("demo") || !ja()) return;
    const bar = $("#v57demobar");
    if (bar) {
      const b = $(":scope > b", bar);
      if (b && /^デモ用アカウント：この PC での変更は保存されず/.test(nz(b.getAttribute(ORG) || b.textContent))) setTxt(b, "デモ用：変更はこの PC だけ。ログアウトで消えます（選んだ商品は次も開きます）", "l1");
      const sub = $(":scope > .v57demo-sub", bar);
      if (sub && !sub.hasAttribute("data-v122hide")) { sub.setAttribute("data-v122hide", "l1"); cnt("l1s"); }
      const sum = $(":scope > .zs-sum", bar);
      if (sum && !sum.hasAttribute("data-v122hide")) sum.setAttribute("data-v122hide", "l1");
    }
    // 帯の中の「物流会社への見積依頼と仮押さえは…」（21.59 の .v59note・22.00 fwd の言い直し）→ 1行に
    $$("#v57demobar .v59note").forEach((e) => {
      if (e.querySelector("button, a[href], input, select")) return;
      if (/^物流会社への見積依頼と仮押さえは/.test(nz(e.getAttribute(ORG) || e.textContent))) setTxt(e, "物流会社への見積依頼は、体験用の会社に届き、3日残ります", "l1f");
    });
    // ログインの画面（22.21 fwd の言い直しの後）
    const ls = $("#lgsync");
    if (ls) {
      const t = nz(ls.getAttribute(ORG) || ls.textContent);
      if (/ログアウトすると初めの状態に戻ります）$/.test(t)) setTxt(ls, t.replace(/ログアウトすると初めの状態に戻ります）$/, "ログアウトすると初めの状態に戻ります。選んだ商品は次も開きます）"), "l1g");
    }
  }

  /* ───── T1 タスク：同じ数を2回出さない（下の「これまでの数字の表示」は外す） ─────
     上の「タスク全体の状況」「タスクの状況」と同じ数（完了率 26% と消化率 26.3% など）。22.07 zu が details を開いた形にするので、畳まずに外す。
     未着手・中止の数は、一覧の「すべてのステータス」で見られる */
  function task() {
    if (!on("task") || curKey() !== "task") return;
    const top = $$("#well h2, #well h3, #well .lbl, #well p").find((e) => /^タスク全体の状況/.test(nz(e.textContent)) && vis(e));
    if (!top) return;
    $$("#well details.rd-old").forEach((d) => {
      const s = $(":scope > summary", d);
      if (!s || !/^これまでの数字の表示/.test(nz(s.textContent))) return;
      if (!d.hasAttribute("data-v122hide")) { d.setAttribute("data-v122hide", "t1"); cnt("t1"); }
    });
  }

  /* ───── Q1 商談：見積の数をそろえる ───── */
  function deal() {
    if (!on("deal") || !ja() || curKey() !== "deal") return;
    const well = $("#well");
    // 上の「商談の状況」の「提案済み（見積提示） n 社」
    let qn = null;
    const lab = $$("#well *").find((e) => e.children.length === 0 && /^提案済み（見積提示）$/.test(nz(e.textContent)));
    if (lab) { const box = lab.parentElement; const m = /提案済み（見積提示）\s*(\d+)\s*社/.exec(nz(box && box.textContent)); if (m) qn = +m[1]; }
    if (qn == null) return;
    // 「<b>0</b>件 見積の下書き<small>…</small>」（22.12 v101d の数の並び）→「<b>1</b>社 見積提示<small>下書き 0件</small>」
    $$("ul.v101d-nums > li", well).forEach((li) => {
      const src = li.hasAttribute(HO) ? li.getAttribute(HO) : li.innerHTML;
      const m = /^<b>(\d+)<\/b>件 見積の下書き(<small>[\s\S]*<\/small>)?$/.exec(src.trim());
      if (!m) return;
      const t = "<b>" + qn + "</b>社 見積提示<small>下書き " + m[1] + "件</small>";
      if (!li.hasAttribute(HO)) li.setAttribute(HO, src);
      if (li.innerHTML !== t) { li.innerHTML = t; li.setAttribute(MK, "q1"); cnt("q1"); }
      const al = "見積提示 " + qn + "社（上の商談の状況と同じ数）・見積の下書き " + m[1] + "件";
      if (li.getAttribute("aria-label") !== al) li.setAttribute("aria-label", al);
    });
    void well;
  }

  /* ───── まとめて描く ───── */
  let busy = 0;
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      if (V.sw === false || fwd() || sp()) { restoreHtml(); restoreAll(); return; }
      H.classList.add("v122f");
      demo();
      if (Dc.body && Dc.body.classList.contains("locked")) return;
      const fs = [prem, home, docs, cty, ai, task, deal];
      fs.forEach((f) => { try { f(); } catch (e) { err("paint:" + f.name, e); } });
      cnt("paint");
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.repaint = () => { restoreHtml(); restoreAll(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; if (!sw) { restoreHtml(); restoreAll(); } else paint(); } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか（1回ずつのタイマーだけ） ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  function wrapAfter() {
    try {
      if (!RD) return;
      const a0 = RD.after;
      if (typeof a0 === "function" && !a0.__v122) {
        const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1300); } catch (e) { err("after", e); } return r; };
        fn.__v122 = 1;
        Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
        RD.after = fn;
      }
    } catch (e) { err("after0", e); }
  }
  wrapAfter();
  W.addEventListener("load", () => { setTimeout(() => { wrapAfter(); paint(); }, 2500); setTimeout(() => { wrapAfter(); paint(); }, 8000); }, { once: true });
  let clickT = 0;
  const onAct = () => { clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1150); };
  Dc.addEventListener("click", onAct, true);
  Dc.addEventListener("change", onAct, true);
  setTimeout(paint, 0);
})();
