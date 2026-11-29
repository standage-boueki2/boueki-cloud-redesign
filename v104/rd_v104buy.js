/* 22.04 buy：刷新版での見せ方（中身は logic_v2204buy.js の window.V104BUY）
   No.650 バイヤー表：行を「見込みの点の高い順」に並べ直す（どの層が作った表でも最後にここを通る）・チェックの読み上げの行番号を付け直す・
          「並び：見込みの点の高い順」の1行。v103 の「選んでいる間は順を止めています」は、点の順なら行が動かないので出さない。
   No.657 同じ条件のリストを開いたときの知らせと「新しく作り直す」。
   F      業種の合い方の札（行）・候補が少ない／点が低いときの理由と次の一手（表の上）。
   No.611 営業資料の画面の「営業資料の表紙（見本）」から、根拠確認で外した主張と同じ趣旨の強みを外す。
   No.656 資料づくりの経過の時間と、AI の答えを待っている知らせ。保存した資料の一覧の読み込みの経過の秒数。
   No.621 名前だけの出どころ（規制の画面・書類の画面）に、確かな入口と検索の道・「リンク未登録・要確認」。
   印は data-v104b-*・class v104b-* だけ（ほかの担当の部品は触らない） */
(function () {
  "use strict";
  const W = window;
  const V = W.V104BUY;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M, F = V.F, E = V.E;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const curKey = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };

  /* ───── No.650・657・F：バイヤー表 ───── */
  const ROWNO = [[/（(\d+)行目）/, (i) => "（" + i + "行目）"], [/\(row (\d+)\)/, (i) => "(row " + i + ")"], [/（第(\d+)行）/, (i) => "（第" + i + "行）"], [/\(fila (\d+)\)/, (i) => "(fila " + i + ")"]];
  function renum(s, i) { let t = String(s || ""); ROWNO.forEach(([re, mk]) => { t = t.replace(re, mk(i)); }); return t; }
  function indTag(l) {
    const x = l && l.v104ind;
    if (!x || x.ok) return "";
    const adj = x.adj ? F(M("・合い方の点 −{p}", "; fit −{p}", "・匹配分 −{p}", "; ajuste −{p}"), { p: x.adj }) : "";
    return `<span class="v104b-ind" data-v104b-ind="1" data-noi18n="1">⚠ ${E(F(M("業種の合い方：要確認（「{k}」を扱うことが、業態・合う理由から読み取れません{a}）", "Industry fit: to be confirmed (no sign it handles “{k}” in its business or reason{a})", "行业匹配：需确认（从业态・理由中看不出经营“{k}”{a}）", "Sector: por confirmar (no consta que maneje «{k}»{a})"), { k: x.lab || "", a: adj }))}</span>`;
  }
  function reuseHtml(run) {
    const R = V.reuse;
    if (!R || !run || R.runAt !== run.at || Date.now() - R.at > 2 * 3600e3) return "";
    let d = ""; try { d = fn("v71obDay") ? W.v71obDay(run.at) : ""; } catch (e) { d = ""; }
    return `<div class="v104b-reuse" data-v104b-reuse="1" role="status" data-noi18n="1" data-zskeep="1"><span>♻ ${E(F(M("前と同じ条件（国・業態・件数・商品の内容）で作ったリスト（{d} 作成）を開きました。AI は作るたびに挙げる会社と点が少し変わるため、同じ条件では前のリストを使います。", "Opened the list made with the same conditions (country, business types, count, product) on {d}. The AI lists slightly different companies and scores each time, so the same conditions reuse the earlier list.", "已打开相同条件（国家・业态・数量・商品）下生成的名单（{d}）。AI 每次列出的公司和分数会略有不同，因此相同条件下沿用之前的名单。", "Se abrió la lista creada con las mismas condiciones ({d}). La IA cambia un poco las empresas y puntuaciones cada vez, por eso se reutiliza la lista anterior."), { d }))}</span><button type="button" class="btn g" data-v104b-rebuild="1">${E(M("新しく作り直す（AI に聞き直す）", "Make a new list (ask the AI again)", "重新生成（再次询问 AI）", "Crear una nueva (preguntar de nuevo)"))}</button></div>`;
  }
  function tableFix(h, run) {
    const T = document.createElement("template");
    T.innerHTML = String(h || "");
    const tb = T.content.querySelector("table.v71tb tbody") || T.content.querySelector("tbody");
    const byId = {};
    (run.leads || []).forEach((l) => { if (l && l.id) byId[l.id] = l; });
    if (tb) {
      const rows = $$(":scope > tr[data-v71row]", tb);
      if (rows.length && V.opt.sort) {
        const leads = rows.map((r) => byId[r.getAttribute("data-v71row")]).filter(Boolean);
        if (leads.length === rows.length) {
          const want = V.order(leads);
          const pos = new Map(want.map((l, i) => [l.id, i]));
          const sorted = rows.slice().sort((a, b) => pos.get(a.getAttribute("data-v71row")) - pos.get(b.getAttribute("data-v71row")));
          if (sorted.some((r, i) => r !== rows[i])) { sorted.forEach((r) => tb.appendChild(r)); cnt("sorted"); }
        }
      }
      $$(":scope > tr[data-v71row]", tb).forEach((tr, i) => {
        tr.setAttribute("data-v104b-no", String(i + 1));
        const cb = tr.querySelector("input[type=checkbox][data-v71sel]");
        if (cb) { ["aria-label", "title"].forEach((a) => { const v = cb.getAttribute(a); if (v && /行目|row \d|第\d+行|fila \d/.test(v)) cb.setAttribute(a, renum(v, i + 1)); }); }
        const l = byId[tr.getAttribute("data-v71row")];
        const tag = V.opt.ind ? indTag(l) : "";
        const nm = tr.children[2];
        if (tag && nm && !nm.querySelector("[data-v104b-ind]")) nm.insertAdjacentHTML("beforeend", tag);
      });
    }
    // v103 の「選んでいる間は順を止めています」：点の順なら行は動かないので出さない
    if (V.opt.sort) $$("[data-v103s-hold]", T.content).forEach((p) => p.remove());
    const bar = T.content.querySelector(".v71bar");
    if (bar && V.opt.sort && tb && tb.children.length > 1 && !T.content.querySelector("[data-v104b-sort]")) {
      const p = document.createElement("p");
      p.className = "v104b-sort"; p.setAttribute("data-v104b-sort", "1"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1");
      p.textContent = M("並び：見込みの点の高い順（同じ点は、公式サイトを確かめた会社が先）。公式サイトの確認は各行の札で見られます。", "Order: highest score first (ties: website-verified first). Website checks are shown on each row.", "排序：按预估分从高到低（同分时已核实官网的在前）。官网核实情况见各行标记。", "Orden: mayor puntuación primero (empates: verificadas primero). La verificación web se ve en cada fila.");
      let ref = bar.nextSibling;
      while (ref && ref.nodeType === 1 && /v101b-cnt/.test(ref.className || "")) ref = ref.nextSibling;
      bar.parentNode.insertBefore(p, ref);
    }
    let pre = "";
    try { pre += reuseHtml(run); } catch (e) { err("reuse", e); }
    try { pre += V.fewHtml(run); } catch (e) { err("few", e); }
    return pre + T.innerHTML;
  }
  V.tableFix = tableFix;
  (function () {
    try {
      const o = W.v71obTable;
      if (typeof o !== "function" || o.__v104buy) return;
      const g = function (run) {
        try { if (run && Array.isArray(run.leads) && run.how === "ai" && V.opt.ind) V.indApply(run, false); } catch (e) { err("ind", e); }
        const h = o.apply(this, arguments);
        try { if (!run || !Array.isArray(run.leads)) return h; return tableFix(h, run); } catch (e) { err("table", e); return h; }
      };
      g.__v104buy = 1;
      W.v71obTable = g;
      try { v71obTable = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("tableW", e); }
  })();
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    try {
      const rb = t.closest("[data-v104b-rebuild]");
      if (rb) { e.preventDefault(); V.rebuild(); return; }
      const wd = t.closest("[data-v104b-widen]");
      if (wd) {
        e.preventDefault();
        const O = V.ob();
        const on = $$("#v71ob [data-v71bz].on");
        if (on.length) { on.forEach((b) => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); }); if (O && O.f) O.f.biz = []; }
        else {
          const nn = $("#v71obNn");
          if (nn && +nn.value < 20 && $$("option", nn).some((x) => +x.value === 20)) { nn.value = "20"; if (O && O.f) O.f.n = 20; }
        }
        cnt("widen");
        V.rebuild();
        return;
      }
      const go = t.closest("[data-v104b-go]");
      if (go) { e.preventDefault(); const k = go.getAttribute("data-v104b-go"); try { if (W.RDX && W.RDX.goKey) W.RDX.goKey(k); } catch (x) { err("go", x); } return; }
    } catch (x) { err("click", x); }
  }, false);

  /* ───── No.611 表紙の見本から、外した主張と同じ趣旨の強みを外す ───── */
  function fixCover() {
    if (!V.opt.only || curKey() !== "deck") return;
    $$(".k-cover .k-cvb ul").forEach((ul) => {
      const lis = $$("li", ul);
      if (!lis.length) return;
      let cut = 0;
      lis.forEach((li) => {
        if (li.getAttribute("data-v104b-cv") === "ok") return;
        const t = String(li.textContent || "").replace(/^\s*✓\s*/, "").trim();
        const h = t ? V.exclHit(t) : null;
        if (h) { li.remove(); cut++; } else li.setAttribute("data-v104b-cv", "ok");
      });
      if (cut) {
        cnt("cover");
        let p = ul.parentNode && ul.parentNode.querySelector("[data-v104b-cvn]");
        if (!p) { p = document.createElement("small"); p.className = "v104b-cvn"; p.setAttribute("data-v104b-cvn", "1"); p.setAttribute("data-noi18n", "1"); ul.insertAdjacentElement("afterend", p); }
        p.textContent = M("（根拠確認で外した主張と同じ趣旨の強みは、見本にも出していません）", "(Strengths matching claims removed by the evidence check are not shown here either)", "（与依据核对中删除的主张同义的优势，样本中也不显示）", "(Los puntos que coinciden con afirmaciones retiradas tampoco se muestran aquí)");
      }
    });
  }
  V.fixCover = fixCover;

  /* ───── No.656 資料づくりの経過・一覧の読み込みの経過 ───── */
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return F(M("{m}分{s}秒", "{m}:{s}", "{m}分{s}秒", "{m}:{s}"), { m: Math.floor(s / 60), s: String(s % 60).padStart(2, "0") }); };
  function stepName(k) {
    try { const s = (typeof DK3G !== "undefined" && DK3G && DK3G.steps || []).find((x) => x.k === k); return s ? String(s.t || "").replace(/（[^）]*）$/, "") : ""; } catch (e) { return ""; } // eslint-disable-line no-undef
  }
  function genTick() {
    try {
      const G = V.dk && V.dk.gen;
      const run = (typeof DK3G !== "undefined" && DK3G && DK3G.run); // eslint-disable-line no-undef
      const box = $(".dk3-steps");
      let p = box && box.parentNode ? box.parentNode.querySelector("[data-v104b-gen]") : null;
      if (!run || !G || !box || curKey() !== "deck") { if (p && !run) p.remove(); return; }
      if (!p) { p = document.createElement("p"); p.className = "v104b-gen"; p.setAttribute("data-v104b-gen", "1"); p.setAttribute("role", "status"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1"); box.insertAdjacentElement("afterend", p); }
      const now = Date.now(), all = now - (G.at || now), st = now - (G.stepAt || G.at || now);
      const nm = stepName(G.k);
      let t = F(M("経過 {a}", "Elapsed {a}", "已用 {a}", "Transcurrido {a}"), { a: mmss(all) }) + (nm ? F(M("（いまの段「{n}」：{b}）", " (current step “{n}”: {b})", "（当前步骤“{n}”：{b}）", " (paso actual «{n}»: {b})"), { n: nm, b: mmss(st) }) : "");
      const slow = st > (+V.slowMs || 120000);
      if (slow) t += M("。AI の答えを待っています（混んでいるときは数分かかります）。このまま待つと続きます。ほかの画面に移っても作り続け、できたら「保存した営業資料」に残ります。時間切れのときは、理由と「もう一度作る」が出ます。", ". Waiting for the AI (this can take a few minutes when busy). It continues if you wait; you can switch screens and the deck is saved to “Saved decks” when done. If it times out, the reason and “Make again” will appear.", "。正在等待 AI 回复（繁忙时需要几分钟）。继续等待即可；切换到其他页面也会继续，完成后保存在“已保存的营销资料”中。超时会显示原因和“重新生成”。", ". Esperando a la IA (puede tardar unos minutos). Continúa si espera; puede cambiar de pantalla y se guardará en «Presentaciones guardadas». Si se agota el tiempo, verá el motivo y «Crear de nuevo».");
      p.classList.toggle("slow", slow);
      if (p.textContent !== t) p.textContent = t;
    } catch (e) { err("genTick", e); }
  }
  function listTick() {
    try {
      if (curKey() !== "deck") return;
      const K = (typeof DK14 !== "undefined") ? DK14 : null; // eslint-disable-line no-undef
      const ld = $$(".v70doc-ld");
      if (!ld.length) return;
      const busy = !!(K && K.busy);
      const t0 = V.dk.loadAt || 0;
      ld.forEach((x) => {
        const base = x.getAttribute("data-v104b-ld0") || String(x.textContent || "").replace(/（\d+秒）$|\(\d+ s\)$/, "");
        x.setAttribute("data-v104b-ld0", base);
        const s = busy && t0 ? Math.round((Date.now() - t0) / 1000) : 0;
        const t = s >= 3 ? base + F(M("（{s}秒）", "({s} s)", "（{s}秒）", "({s} s)"), { s }) : base;
        if (x.textContent !== t) x.textContent = t;
      });
    } catch (e) { err("listTick", e); }
  }

  /* ───── No.621 名前だけの出どころに、確かな入口と検索の道 ───── */
  function srcLinks(name) {
    const nm = String(name || "").replace(/^[\s／/、,：:]+|[\s／/、,：:]+$/g, "").trim();
    if (!nm || /^(?:要確認|未確認|確認済み|to be confirmed)/i.test(nm) || nm.length < 3) return "";
    const R = V.srcFor(nm);
    const q = R ? R.q : nm.replace(/[『』「」《》“”]/g, " ").replace(/（[\d-]+\s*更新）|\(updated[^)]*\)/g, "").trim();
    const a = [];
    if (R) a.push(`<a href="${E(R.u)}" target="_blank" rel="noopener noreferrer">${E(M("公式サイト（入口）", "Official site (top)", "官方网站（入口）", "Sitio oficial (inicio)"))}↗</a>`);
    a.push(`<a href="${E(V.searchUrl(q))}" target="_blank" rel="noopener noreferrer">${E(M("名前で検索", "Search by name", "按名称搜索", "Buscar por nombre"))}↗</a>`);
    return `<span class="v104b-src" data-v104b-src="1" data-noi18n="1" data-zskeep="1">${a.join("")}<em>${E(R ? M("この資料の頁のリンクは未登録・要確認（入口から探してください）", "Direct link not registered; to be confirmed (start from the official site)", "该资料页面链接未登记・需确认（请从入口查找）", "Enlace directo no registrado; por confirmar") : M("リンク未登録・要確認", "No link registered; to be confirmed", "链接未登记・需确认", "Sin enlace registrado; por confirmar"))}</em></span>`;
  }
  V.srcLinks = srcLinks;
  function fixSrc() {
    if (!V.opt.src) return;
    const k = curKey();
    if (!/^ops:(reg|doc)$/.test(k) && !$(".v92o-dt") && !$(".v85doc-ok,.v85doc-q")) return;
    // 書類の画面（v85docSrcHtml）：名前（文字）＋札（span.v85doc-ok／q）
    $$("span.v85doc-ok, span.v85doc-q").forEach((sp) => {
      if (sp.getAttribute("data-v104b-s")) return;
      sp.setAttribute("data-v104b-s", "1");
      const prev = sp.previousSibling;
      if (!prev || prev.nodeType !== 3) return;
      const raw = String(prev.textContent || "").split("／").pop();
      if (!/[『「《“]|CPSO|List of|Act\b|Regulation|Order\b|法|令|規則|基準|ガイド|Q&A/i.test(raw)) return;
      const h = srcLinks(raw);
      if (h) { sp.insertAdjacentHTML("afterend", h); cnt("src"); }
    });
    // 規制の画面（v92 の srcHtml）：「出どころ：名前　確認済み …」の1行（リンクが無いときだけ）
    $$("p.v92o-dt").forEach((p) => {
      if (p.getAttribute("data-v104b-s")) return;
      p.setAttribute("data-v104b-s", "1");
      if (p.querySelector("a[href]")) return;
      const t = String(p.textContent || "");
      const m = t.match(/^(?:出どころ|Source|出处|Fuente)\s*[：:]\s*([\s\S]+?)(?:　|\s{2,})(?:確認済み|要確認|未確認|to be confirmed|已确认|需确认|Por confirmar|Confirmado)/i);
      if (!m) return;
      const h = srcLinks(m[1]);
      if (h) { p.insertAdjacentHTML("beforeend", h); cnt("src"); }
    });
  }
  V.fixSrc = fixSrc;

  /* ───── つなぐ ───── */
  function apply() {
    try { fixCover(); } catch (e) { err("cover", e); }
    try { fixSrc(); } catch (e) { err("src", e); }
  }
  V.rdApply = apply;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v104buy) {
      const a0 = RD.after;
      RD.after = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { err("after", e); } return r; };
      RD.after.__v104buy = 1;
    }
  } catch (e) { err("afterW", e); }
  let mt = 0;
  try { new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(apply, 200); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setInterval(() => { try { if (!document.hidden) { genTick(); listTick(); } } catch (e) { /* 無視 */ } }, 1000);
})();
