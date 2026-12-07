/* 22.09 prd（2026-12-03・第21回 UAT〔22.07.1〕の直し＋比較レポート）：商品一覧と、素人にやさしい言葉（画面の部品）
   ① No.733 商品一覧のカードの「案件 n件」を、カードごとに、その商品（その会社）の数に
      原因：rd/rd_v92all.js（中の rd_case.js）の prodView は、案件の数を allCases() から pi（TENS の番号）で数える。
            allCases() は、表示中の商品が TENS の外（デモ商材＝抹茶・美容液・軸受〔PRODUCTS の見本〕）だと、表示中の商品の案件だけを pi=-1 で返す
            → TENS のカードは全部「案件 0件」。表示中の商品（抹茶・案件10件）のカードは一覧に無い（第21回 UAT の「抹茶のとき全カード 0件」）。
            TENS の中の商品のときは数は合っているが、4社とも 5件で「選んだ会社の数にそろって見える」。
      直し：RD.page["dash:prod"] を包み、描いた後で、カードごとに、その商品の dmThreads から数え直す（allCases の casesOf・nextOf と同じ数え方：
            やりとりのある相手＝1件、要対応＝失注でなく、最後のやりとりが相手から か 未読あり）。「バイヤー」の段の ✓ も同じ数で。
            表示中の商品が TENS の外なら、その商品のカード（表示中・見本・案件の数・案件を見る・商品情報）を先頭に足す。
   ② 商品一覧に検索と並び替え（比較レポート「13件を目で探す」）：名前・会社・品番・分類・HS・国で探す（件数が出る）。
      並び：今の順（既定）・名前・充足度・案件の数・更新日。並びは localStorage rd_v109prdsort に覚える（探す文字は覚えない＝案件一覧と同じ）。
      充足度・更新日で並べたときは、カードにその値（充足度 n%・更新 m/d）を出す（並んだ理由が見える）。
   ③ 用語の「？」（データは logic_v2209prd.js の V109PRD_TERMS）を、22.07 zt の用語の仕組み（V107ZT_TERMS）に足す。今のアプリの用語集（RDX.termDict）
      にある語は、その説明の文をそのまま写す（今ある説明は変えない）。
   描き直しは、画面の切り替えと押したとき（RD.after の後の RD.page の1回）だけ。見張り・タイマーは作らない。
   切り替え：window.V109PRD.sw = false（または読み込み前に window.V109PRD = false）で直す前に戻る（次の描き直しから）。V109PRD.opt.<count|search|sort|terms|dict> = false で1つずつ。
   V109PRD.err＝最後のエラー。V109PRD.n＝数。CSP：eval・インラインの onclick・style 属性は使わない */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V109PRD && W.V109PRD.__v109prd) return; // 二重に読まれても1回だけ
  const pre = W.V109PRD;
  const OPT = { count: true, search: true, sort: true, terms: true, dict: true };
  const API = { ver: "22.09 prd", __v109prd: 1, err: null, n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V109PRD = API;
  const err = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const RD = () => W.RDX || null;
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const cur = () => { try { const R = RD(); return (R && R.G ? R.G("TEN") : null) || null; } catch (e) { return null; } };
  const ses = () => { try { const R = RD(); return R && R.G ? R.G("SES") : null; } catch (e) { return null; } };
  const isAdm = () => { const S = ses(); return !!(S && S.t === "admin"); };
  const on = () => API.sw !== false && W.V109PRD !== false && !!ses() && !isAdm();
  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  const L4 = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 無視 */ } } };

  /* ───── ① 案件の数（allCases の casesOf・nextOf と同じ数え方） ───── */
  const BM0 = "コンタクト中（一方的なアプローチ）";
  const msgAt = (m) => +((m && m.at) || 0);
  function countsOf(t) {
    const R = RD();
    const th = Object.values((t && t.dmThreads) || {}).filter((x) => x && Array.isArray(x.msgs) && x.msgs.length);
    let todo = 0, last = 0;
    th.forEach((x) => {
      let lm = null; x.msgs.forEach((m) => { if (!lm || msgAt(m) >= msgAt(lm)) lm = m; });
      if (msgAt(lm) > last) last = msgAt(lm);
      const ss = R && R.stShort ? R.stShort(x.status || BM0) : String(x.status || "");
      if (ss === "失注" || /^失注/.test(ss)) return;
      if ((lm && lm.w === "by") || (+x.unread || 0) > 0) todo++;
    });
    return { n: th.length, todo, last };
  }
  API.countsOf = countsOf;
  // 充足度（今のアプリの scoreOf＝商品の切り替えの「充足度 n%」と同じ）
  function fillOf(t) { try { return typeof scoreOf === "function" ? +scoreOf(t).pct || 0 : 0; } catch (e) { return 0; } } // eslint-disable-line no-undef
  // 更新日：その商品で最後に変わった日（やりとり・商品情報・販売先国・資料・規制の記録）。ログインのたびにアプリが書く見本の印は数えない
  const UPDF = ["item", "itemEn", "co", "coEn", "sku", "hs", "cat", "priceRows", "dimRows", "compRows", "ctySel", "targets", "deckGen", "deck3", "deckBrand", "regReq", "regsAI", "assets", "legal", "strengths", "msgs", "poCases", "shipCases", "aiConv", "xtasks", "memos"];
  function updOf(t) {
    let m = +((t && t.at) || 0);
    const F = (t && t._fm) || {};
    UPDF.forEach((k) => { const v = +F[k] || 0; if (v > m) m = v; });
    const c = countsOf(t); if (c.last > m) m = c.last;
    return m;
  }
  API.updOf = updOf;
  const md = (ms) => { if (!ms) return "—"; const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
  const isSmp = (t) => !!t && (t.src === "sample2" || t.src === "demo" || t.kind === "demo");
  function ctys(t) {
    const S = (t && t.ctySel) || {};
    const ch = (Array.isArray(S.chosen) ? S.chosen : []).map((x) => (typeof x === "string" ? x : x && (x.c || x.cty))).filter(Boolean);
    return { ch, ct: ch.length ? ch : ((t && t.targets) || []) };
  }

  // 表示中の商品が TENS の外のとき、そのカード（元のカードと同じ形）
  function ownCard(t) {
    const R = RD(); const { I, esc, flag } = R; const act = (fn) => R.act(fn);
    const { ch, ct } = ctys(t);
    const c = countsOf(t);
    const ph = t.assets && Array.isArray(t.assets.ph) && t.assets.ph[0];
    const src = ph && ph.b64 ? `data:${ph.mime || "image/jpeg"};base64,${ph.b64}` : "";
    const steps = [["商品", !!t.item], ["国", ch.length > 0], ["営業資料", !!(t.deckGen && t.deckGen.length) || !!(t.deck3 && Object.keys(t.deck3).length)], ["バイヤー", c.n > 0 || (t.outreach || []).length > 0]];
    const x = D.createElement("section");
    x.className = "k-card k-pc on";
    x.setAttribute("data-v109pi", "-1"); x.setAttribute("data-v109own", "1");
    x.innerHTML = `<div class="k-pctop">${src ? `<img src="${src}" alt="" class="k-pcimg">` : `<span class="k-pcimg">${I("box", 30, 1.6)}</span>`}
        <div class="k-pcnm"><b>${esc(t.item || t.file || "（名前のない商品）")}</b><small>${esc([t.co, t.cat, t.sku].filter(Boolean).join("・"))}</small></div><span class="k-tag orf">表示中</span></div>
      <div class="k-pcst">${steps.map((s) => `<span class="${s[1] ? "ok" : ""}">${s[1] ? I("check", 13, 3) : ""}${esc(s[0])}</span>`).join(`<i></i>`)}</div>
      <div class="k-pcrow"><span class="k-pcl">販売先国</span><span class="k-pcv">${ct.length ? ct.slice(0, 4).map((cc) => `<span class="k-chip">${flag(cc, 15)}${esc(cc)}</span>`).join("") + (ch.length ? "" : `<small>（候補）</small>`) : "—"}</span></div>
      <div class="k-pcrow"><span class="k-pcl">案件</span><span class="k-pcv"><b class="k-pcn">${c.n}</b>件${c.todo ? `<span class="k-tag rd">要対応 ${c.todo}</span>` : ""}</span></div>
      <div class="k-pcacts"><button type="button" class="k-btn k-mini" ${act(() => R.goKey("dash:home"))}>${I("brief", 16)}案件を見る</button><button type="button" class="k-btn white k-mini" ${act(() => R.goKey("item"))}>${I("box", 16)}商品情報</button></div>`;
    if (isSmp(t) || tens().indexOf(t) < 0) {
      const b = x.querySelector(".k-pcnm b");
      const g = D.createElement("span"); g.className = "k-tag gy k-v90smp"; g.textContent = "見本"; g.title = "見本（架空）のデータです。実在の取引ではありません";
      if (b) b.appendChild(g);
    }
    cnt("ownCard");
    return x;
  }

  // カードの「案件 n件・要対応 n」と「バイヤー」の段を、その商品の数に（同じ値なら書かない）
  function fixCard(card, t) {
    const R = RD(); const c = countsOf(t);
    card.__v109c = c;
    const nb = card.querySelector(".k-pcn");
    if (nb && nb.textContent !== String(c.n)) { nb.textContent = String(c.n); cnt("countFix"); }
    const v = nb && nb.parentElement;
    if (v) {
      let tg = v.querySelector(".k-tag.rd");
      const want = c.todo ? "要対応 " + c.todo : "";
      if (want && !tg) { tg = D.createElement("span"); tg.className = "k-tag rd"; v.appendChild(tg); }
      if (tg) { if (want) { if (tg.textContent !== want) tg.textContent = want; } else tg.remove(); }
    }
    const st = card.querySelectorAll(".k-pcst > span");
    const by = st[3];
    if (by) {
      const ok = c.n > 0 || ((t && t.outreach) || []).length > 0;
      if (ok !== by.classList.contains("ok")) {
        by.classList.toggle("ok", ok);
        const ic = by.querySelector("svg");
        if (ok && !ic && R && R.I) by.insertAdjacentHTML("afterbegin", R.I("check", 13, 3)); else if (!ok && ic) ic.remove();
        cnt("buyerStep");
      }
    }
  }

  /* ───── ② 検索と並び替え ───── */
  const ST = { q: "", sort: ls.get("rd_v109prdsort", "") };
  if (!/^(|name|fill|cases|upd)$/.test(ST.sort)) ST.sort = "";
  const SORTS = () => [["", L4("今の順", "Default order", "默认顺序", "Orden actual")], ["name", L4("名前の順", "Name", "按名称", "Nombre")], ["fill", L4("充足度の高い順", "Completeness", "充足度从高到低", "Completitud")], ["cases", L4("案件の多い順", "Most deals", "案件多的在前", "Más casos")], ["upd", L4("更新の新しい順", "Recently updated", "最近更新", "Actualizado reciente")]];
  const nz = (s) => String(s == null ? "" : s).normalize("NFKC").toLowerCase().replace(/[\s　・･\-_/()（）]+/g, "");
  function hay(t) {
    const { ct } = ctys(t);
    const hs = [t.hs, typeof t.hsGuess === "string" ? t.hsGuess : ""].filter(Boolean).map(String);
    return nz([t.item, t.itemEn, t.file, t.co, t.coEn, t.cat, t.sku].concat(ct).join(" ")) + "|" + hs.map((h) => nz(h) + "|" + h.replace(/\D/g, "")).join("|");
  }
  function match(t, q) {
    const ws = String(q || "").normalize("NFKC").trim().split(/[\s　]+/).filter(Boolean);
    if (!ws.length) return true;
    const h = hay(t);
    return ws.every((w) => { const a = nz(w); if (!a) return true; if (h.indexOf(a) >= 0) return true; const d = w.replace(/\D/g, ""); return d.length >= 2 && /^[\d.\s]+$/.test(w) && h.indexOf(d) >= 0; });
  }
  API.match = match;
  function cmp(a, b) {
    if (ST.sort === "name") return String(a.t.item || a.t.file || "").localeCompare(String(b.t.item || b.t.file || ""), "ja") || a.o - b.o;
    if (ST.sort === "fill") return fillOf(b.t) - fillOf(a.t) || a.o - b.o;
    if (ST.sort === "cases") return (b.c.n - a.c.n) || (b.c.todo - a.c.todo) || a.o - b.o;
    if (ST.sort === "upd") return updOf(b.t) - updOf(a.t) || a.o - b.o;
    return a.o - b.o;
  }
  // 並べた理由の値（充足度・更新日）をカードに1行
  function keyRow(card, t) {
    let r = card.querySelector(":scope > .v109p-key");
    const want = ST.sort === "fill" ? [L4("充足度", "Completeness", "充足度", "Completitud"), fillOf(t) + "%"] : ST.sort === "upd" ? [L4("更新", "Updated", "更新", "Actualizado"), md(updOf(t))] : null;
    if (!want) { if (r) r.remove(); return; }
    if (!r) {
      r = D.createElement("div"); r.className = "k-pcrow v109p-key"; r.setAttribute("data-noi18n", "1");
      r.innerHTML = '<span class="k-pcl"></span><span class="k-pcv"><b></b></span>';
      const acts = card.querySelector(".k-pcacts"); if (acts) card.insertBefore(r, acts); else card.appendChild(r);
    }
    const a = r.querySelector(".k-pcl"), b = r.querySelector(".k-pcv b");
    if (a.textContent !== want[0]) a.textContent = want[0];
    if (b.textContent !== want[1]) b.textContent = want[1];
  }
  // 探す・並べる：カードは作り直さない（隠す・並べ替えるだけ）
  function paint(box) {
    const grid = box.querySelector(".k-plgrid"); if (!grid) return;
    const T = tens(), t0 = cur();
    const items = $$(":scope > .k-pc", grid).map((card, o) => { const i = +card.getAttribute("data-v109pi"); const t = i >= 0 ? T[i] : t0; return { card, t, o: +card.getAttribute("data-v109o") || o, c: card.__v109c || countsOf(t) }; }).filter((x) => x.t);
    let shown = 0;
    items.forEach((x) => {
      const ok = !OPT.search || match(x.t, ST.q);
      if (x.card.hidden === ok) x.card.hidden = !ok;
      if (ok) shown++;
      if (OPT.sort) keyRow(x.card, x.t);
    });
    if (OPT.sort) {
      const sorted = items.slice().sort(cmp);
      // 並びが変わるときだけ動かす（同じなら DOM に触らない）
      const now = $$(":scope > .k-pc", grid);
      if (sorted.some((x, i) => now[i] !== x.card)) { sorted.forEach((x) => grid.appendChild(x.card)); cnt("sort"); }
    }
    const n = box.querySelector(".v109p-n");
    if (n) {
      const all = items.length;
      const tx = shown === all ? L4(`${all}件`, `${all} products`, `${all}件`, `${all} productos`) : L4(`${shown}件／全${all}件`, `${shown} of ${all}`, `${shown}／共${all}件`, `${shown} de ${all}`);
      if (n.textContent !== tx) n.textContent = tx;
    }
    let none = box.querySelector(".v109p-none");
    if (!shown && items.length) {
      if (!none) {
        none = D.createElement("div"); none.className = "k-empty v109p-none"; none.setAttribute("data-noi18n", "1"); none.setAttribute("role", "status");
        const s = D.createElement("span"); const btn = D.createElement("button"); btn.type = "button"; btn.className = "k-link v109p-clear";
        none.appendChild(s); none.appendChild(btn); grid.after(none);
      }
      const s = none.querySelector("span"), btn = none.querySelector("button");
      const a = L4("この条件の商品はありません", "No products match", "没有符合条件的商品", "Ningún producto coincide"), c = L4("条件を消す", "Clear", "清除条件", "Borrar");
      if (s.textContent !== a) s.textContent = a;
      if (btn.textContent !== c) btn.textContent = c;
    } else if (none) none.remove();
  }
  function tool(box) {
    if (!OPT.search && !OPT.sort) return null;
    const R = RD(); const I = R && R.I ? R.I : () => "";
    const t = D.createElement("div");
    t.className = "k-pltool v109p-tool"; t.setAttribute("data-noi18n", "1");
    const esc = R.esc;
    t.innerHTML = (OPT.search ? `<label class="k-clq v109p-q">${I("search", 17)}<input type="search" class="v109p-qi" placeholder="${esc(L4("商品名・会社・HS・国で探す", "Search by product, company, HS or country", "按商品名・公司・HS・国家搜索", "Buscar por producto, empresa, HS o país"))}" autocomplete="off" aria-label="${esc(L4("商品を探す", "Search products", "搜索商品", "Buscar productos"))}"></label>` : "")
      + `<span class="v109p-n" role="status" aria-live="polite"></span>`
      + (OPT.sort ? `<label class="k-clsort v109p-sort">${I("sliders", 16)}<select class="v109p-so" aria-label="${esc(L4("並び", "Sort", "排序", "Ordenar"))}">${SORTS().map((s) => `<option value="${s[0]}" ${ST.sort === s[0] ? "selected" : ""}>${esc(s[1])}</option>`).join("")}</select></label>` : "");
    const qi = t.querySelector(".v109p-qi"); if (qi) qi.value = ST.q;
    return t;
  }

  /* ───── 描いた後の1回 ───── */
  function patch(w) {
    const box = w && w.querySelector(":scope > .k-pl[data-kpl]");
    if (!box) return;
    const grid = box.querySelector(".k-plgrid"); if (!grid) return;
    const T = tens(), t0 = cur();
    const cards = $$(":scope > .k-pc", grid);
    const inT = T.indexOf(t0) >= 0;
    // 元のカードは list の順（TENS があれば TENS の順・無ければ表示中の1つ）
    cards.forEach((card, o) => { const i = T.length ? o : -1; card.setAttribute("data-v109pi", String(i)); card.setAttribute("data-v109o", String(o + 1)); });
    if (OPT.count) {
      cards.forEach((card, o) => { const t = T.length ? T[o] : t0; if (t) fixCard(card, t); });
      if (T.length && t0 && !inT) { const own = ownCard(t0); own.setAttribute("data-v109o", "0"); own.__v109c = countsOf(t0); grid.prepend(own); }
    }
    const old = box.querySelector(":scope > .v109p-tool"); if (old) old.remove();
    const tl = tool(box);
    if (tl) { box.prepend(tl); paint(box); }
    cnt("patch");
  }
  API.patch = () => { try { const w = D.getElementById("well"); if (w) patch(w); } catch (e) { err("patch", e); } };
  // 入力・並べ替え（委ねる＝描き直しで作り直しても効く）
  D.addEventListener("input", (e) => {
    const qi = e.target && e.target.closest ? e.target.closest(".v109p-qi") : null; if (!qi) return;
    try { ST.q = qi.value; const box = qi.closest(".k-pl"); if (box) paint(box); cnt("search"); } catch (x) { err("input", x); }
  });
  D.addEventListener("change", (e) => {
    const so = e.target && e.target.closest ? e.target.closest(".v109p-so") : null; if (!so) return;
    try { ST.sort = so.value; ls.set("rd_v109prdsort", ST.sort); const box = so.closest(".k-pl"); if (box) paint(box); } catch (x) { err("sort", x); }
  });
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest(".v109p-clear") : null; if (!b) return;
    e.preventDefault();
    try { ST.q = ""; const box = b.closest(".k-pl"); if (!box) return; const qi = box.querySelector(".v109p-qi"); if (qi) { qi.value = ""; } paint(box); if (qi) qi.focus(); } catch (x) { err("clear", x); }
  });
  API.state = () => ({ q: ST.q, sort: ST.sort });

  function hook() {
    const R = RD(); if (!R || !R.page) return false;
    const p0 = R.page["dash:prod"];
    if (!p0 || p0.__v109prd) return !!p0;
    const f = function (w, k) {
      // 描き直しの前に、探す欄にフォーカスがあったか（作り直しても続けて打てるように）
      const a = D.activeElement; const had = !!(a && a.classList && a.classList.contains("v109p-qi")); const ss = had ? [a.selectionStart, a.selectionEnd] : null;
      const r = p0.apply(this, arguments);
      try { if (on()) { patch(w); if (had) { const qi = w.querySelector(".v109p-qi"); if (qi) { qi.focus(); try { qi.setSelectionRange(ss[0], ss[1]); } catch (x) { /* 無視 */ } } } } } catch (e) { err("patch", e); }
      return r;
    };
    f.__v109prd = 1;
    R.page["dash:prod"] = f;
    return true;
  }
  if (!hook()) { let n = 0; const tm = setInterval(() => { n++; if (hook() || n > 40) clearInterval(tm); }, 250); }

  /* ───── ③ 用語の「？」：V109PRD_TERMS（logic_v2209prd.js）を 22.07 zt の V107ZT_TERMS に足す ───── */
  function addTerms() {
    if (!OPT.terms || API.sw === false) return 0;
    const Z = W.V107ZT_TERMS, A = W.V109PRD_TERMS;
    if (!Array.isArray(Z) || !Array.isArray(A)) return 0;
    let old = {}; try { const R = RD(); old = R && R.termDict ? R.termDict() : {}; } catch (e) { old = {}; }
    const have = new Set(); Z.forEach((x) => { have.add(x.k); (x.lat || []).forEach((a) => have.add(a)); (x.ja_al || []).forEach((a) => have.add(a)); });
    (W.V107ZU_TERMS || []).forEach((x) => { if (x && x.term) have.add(x.term); });
    let n = 0;
    A.forEach((x) => {
      if (!x || !x.k || x.__in || have.has(x.k)) return;
      const t = Object.assign({}, x.t);
      // 今のアプリの用語集にある語は、その説明（日本語）をそのまま使う（今ある説明は変えない）
      const ok = x.same && old[x.same] && old[x.same].s;
      if (ok) t.ja = String(old[x.same].s);
      // 既にある用語の説明を写す（書き方の揺れだけを足すとき）
      if (x.copy) { const z = Z.find((y) => y.k === x.copy); if (z) Object.assign(t, z.t); }
      Z.push({ k: x.k, lat: (x.lat || []).slice(), ja_al: (x.ja_al || []).slice(), na: x.na || "", t, src: (x.src || []).slice(), prd9: 1 });
      x.__in = 1; n++; have.add(x.k);
    });
    // （22.07 zt は用語の一覧〔allTerms〕と正規表現を、ログインの後の最初の見直しで作る。この層は読み込みのときに足すので、その前に入る）
    if (n) cnt("terms", n);
    return n;
  }
  API.addTerms = addTerms;
  try { addTerms(); } catch (e) { err("terms", e); }

  /* ───── ④ 辞書の言い直し（logic_v2209prd.js が V107ZU_DICT に足した行）を切り替えで外す ───── */
  let DICTOFF = null;
  API.dictOff = function (off) {
    try {
      const L = W.V107ZU_DICT || [];
      if (off && !DICTOFF) { DICTOFF = L.filter((x) => x && x.g === "prd9"); for (let i = L.length - 1; i >= 0; i--) if (L[i] && L[i].g === "prd9") L.splice(i, 1); }
      else if (!off && DICTOFF) { DICTOFF.forEach((x) => L.push(x)); DICTOFF = null; }
      const Z = W.V107ZU; if (Z && Z.restore && Z.run) { Z.restore(); Z.run(); }
    } catch (e) { err("dictOff", e); }
  };
  API.off = function () { API.sw = false; API.dictOff(true); try { const R = RD(); if (R && R.goKey && R.curKey) R.goKey(R.curKey()); } catch (e) { /* 無視 */ } };
  API.onAgain = function () { API.sw = true; API.dictOff(false); try { const R = RD(); if (R && R.goKey && R.curKey) R.goKey(R.curKey()); } catch (e) { /* 無視 */ } };
  if (API.sw === false || OPT.dict === false) { try { API.dictOff(true); } catch (e) { /* 無視 */ } }
})();
