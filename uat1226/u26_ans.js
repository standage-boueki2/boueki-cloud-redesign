














(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.U26ANS === false) return;
  const V = (W.U26ANS = W.U26ANS && typeof W.U26ANS === "object" ? W.U26ANS : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 ans"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ risk: true, tax: true, cand: true, taste: true, want: true, prem: true, ord: true, quo: true, few: true, regn: true, same: true, help: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = Dc.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const $ = (q, r) => (r || Dc).querySelector(q);
  const dat = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const trD = (s) => { try { return LI() && s && typeof i18nStr === "function" ? i18nStr(s, I18N.dict[I18N.lang]) || "" : ""; } catch (e) { return ""; } };
  const tr = (s) => trD(s) || s;
  const keys = (g, b) => { try { Object.keys(b).forEach((k) => { if (!(k in g)) g[k] = b[k]; }); } catch (e) {  } return g; };
  const plain = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  const ctys = (V.ctys = (s) => { try { return W.V117SRC && W.V117SRC.qCtys ? W.V117SRC.qCtys(String(s || "")) : []; } catch (e) { return []; } });
  const prem = (V.prem = () => { try { const p = W.V120JNY && W.V120JNY.premise && W.V120JNY.premise(); return String((p && p.cty) || ""); } catch (e) { return ""; } });


  const RISK = /注意(?:す|点|事項|が(?:要|必要)|は|しな|を(?:払|教))|気を?[つ付]け|落とし穴|リスク|危険|トラブル|precaution|watch (?:out|for)|careful|pitfall|risks?\b|look out|注意(?:什么|哪些|事项)|需要注意|风险|precauci|riesgo|cuidado|tener en cuenta/i;
  const NOANS = /合う答えがありません|答えられませんでした|見つかりませんでした|no (?:matching )?answer|couldn['’]?t answer|could not answer|没有(?:符合|匹配|对应)|无法回答|no hay (?:una )?respuesta|no pud(?:e|o|imos) responder/i;
  const bad = (x) => { const t = x && typeof x === "object" ? plain(x.a) : ""; return !t || NOANS.test(t.slice(0, 160)); };

  const warnOnly = (r) => !!(r && typeof r.a === "string" && /^⚠/.test(plain(r.a)) && /規制データ|regulation data|法规数据|datos normativos/i.test(String(r.c || "") + plain(r.a)) && !r.u26);
  const isRisk = (V.isRisk = (q) => RISK.test(String(q || "")) && !/下書き|文面|メールを|draft|write (?:an? )?(?:email|message)/i.test(String(q || "")));
  const openT = (t) => t && !/完了|中止|済/.test(String(t.st || ""));
  function tasksOf(c) {
    const d = dat(), o = []; ((d && d.tasks) || []).forEach((t) => { o.push(t); (t.kids || []).forEach((k) => o.push(k)); });
    return o.filter((t) => openT(t) && t.n && ctys(t.n).indexOf(c) >= 0).sort((a, b) => String(a.e || "9").localeCompare(String(b.e || "9"))).slice(0, 2);
  }

  const other = (a, L) => String(a).split(/<br\s*\/?>/i).filter((l) => { const c = ctys(plain(l)); return !(/日過ぎ|overdue|逾期|retraso/i.test(l) && c.length && !c.some((x) => L.indexOf(x) >= 0)); }).join("<br>");

  async function offAsk(b0, me, s) {
    const Z = W.V92AI && W.V92AI.offQ; if (!Z || typeof Z.set !== "function") return null;
    Z.set(s, (Z.get(s) || 0) + 1);
    try { return await b0.call(me, s, { raw: s }); } finally { const n = (Z.get(s) || 1) - 1; if (n > 0) Z.set(s, n); else Z.delete(s); }
  }
  async function risk(q, r, ask) {
    let L = ctys(q).slice(0, 2); if (!L.length) { const p = prem(); if (p) L = [p]; }
    if (!L.length) return r;
    const A = [], C = [];
    for (const c of L) {
      const x = await ask(c + "の規制と必要書類は？"); if (bad(x)) continue;
      const T = tasksOf(c).map((t) => "・" + E(tr(String(t.n))) + (t.e ? M("（期限 ", " (due ", "（期限 ", " (vence ") + E(String(t.e).slice(5, 10).replace("-", "/")) + M("）", ")", "）", ")") : ""));
      A.push("<b>" + E(F(M("{c}への輸出で注意すること（登録データから）", "What to watch when exporting to {c} (from your data)", "出口到{c}的注意事项（来自登记数据）", "Qué vigilar al exportar a {c} (según sus datos)"), { c: tr(c) })) + "</b><br>" + x.a + (T.length ? "<br><b>" + E(F(M("{c}のタスク", "Tasks for {c}", "{c}的任务", "Tareas de {c}"), { c: tr(c) })) + "</b><br>" + T.join("<br>") : ""));
      if (x.c && C.indexOf(x.c) < 0) C.push(x.c);
    }
    if (!A.length) { if (r && typeof r.a === "string") r.a = other(r.a, L); return r; }
    cnt("risk");
    if (warnOnly(r) && plain(A[0]).indexOf(plain(r.a).slice(0, 30)) < 0) { A.unshift(r.a); if (r.c) C.unshift(r.c); }
    return Object.assign({}, r && typeof r === "object" ? r : {}, { a: A.join("<br><br>"), c: C.join("／"), v126: "risk", u26: "risk" });
  }
  function hookRisk() {
    try {
      const b0 = __v92aiBr; if (typeof b0 !== "function" || b0.__u26ans) return;
      const g = async function (q, o) {
        const me = this, r = await b0.apply(me, arguments);
        try { if (on("risk") && W.V92AI && W.V92AI.offQ && W.V92AI.offQ.has(String(q || "")) && isRisk(q) && (bad(r) || warnOnly(r) || (r && r.v126 === "risk" && !r.u26))) return await risk(q, r, (s) => offAsk(b0, me, s)); } catch (e) { err("risk", e); }
        return r;
      };
      g.__u26ans = 1; __v92aiBr = keys(g, b0);
    } catch (e) { err("hookRisk", e); }
  }


  const r2 = (n) => (Math.round(n * 100) / 100).toFixed(2);
  const fixAsk = (V.fixAsk = function (b) {
    let c = b;
    if (on("tax") && /酒税\s?0%/.test(c)) {
      let x = null; try { x = W.V125DAT && W.V125DAT.sgExcise ? W.V125DAT.sgExcise() : null; } catch (e) { x = null; }
      const t = x && x.sgd > 0 ? "酒税 1単位 S$" + r2(x.sgd) + "（純アルコール1L あたり S$" + x.per + "×容量 " + x.l + "L×アルコール分 " + x.abv + "%・シンガポール税関の表）" : x && x.per ? "酒税 純アルコール1L あたり S$" + x.per : "";
      if (t) { c = c.replace(/酒税\s?0%(?:（課税価格に）)?/g, () => t); cnt("tax"); }
    }
    if (on("cand") && c.indexOf("販売先国を1〜3か国 確定する") >= 0) {
      const c1 = c.replace(/・いまここ：STEP \d\d [^\\\n（]{1,20}/, (m) => m + "（売る国はまだ確定していない。「進出希望国」は候補。答えには「候補に入っている」と書き、「売る国として登録済み」「確定済み」とは書かない）"); if (c1 !== c) { c = c1; cnt("cand"); }
    }
    return c;
  });
  function hookAsk() {
    const f0 = W.fetch; if (typeof f0 !== "function" || f0.__u26ans) return;
    const g = function (u, init) {
      try { const b = init && init.body; if (on() && typeof b === "string" && b.indexOf("ai_relay") >= 0) { const c = fixAsk(b); if (c !== b) return f0.call(this, u, Object.assign({}, init, { body: c })); } } catch (e) { err("ask", e); }
      return f0.apply(this, arguments);
    };
    g.__u26ans = 1; W.fetch = keys(g, f0);
  }


  const EAT = /食|飲料|茶|酒|菓子|調味|サプリ|水産|農産|果|米|麺|ペットフード|キャットフード|ドッグフード|おやつ|sake|wine|food|drink|\btea\b|snack/i, TASTE = /(?:味|香り)[やとの・]?(?:香り|味|好み|濃|薄)|風味|食感|試食|試飲|賞味期限|レシピ|甘さ|辛さ|flavou?r|\btaste/i;
  const eats = (V.eats = () => { const d = dat() || {}; return /food|liquor|sake|drink/.test(String(d.catKey || "")) || EAT.test(String(d.cat || "")) || EAT.test(String(d.item || "").replace(/食器|食洗機|茶碗|茶道具|酒器/g, "")); });
  function hookKb() {

    const o = W.v66kbSearch; if (typeof o !== "function" || o === V.kbF || (V.kbN || 0) >= 3) return;
    const g = async function () {
      const S = await o.apply(this, arguments);
      try { if (on("taste") && S && Array.isArray(S.items) && S.items.length && !eats()) { const L = S.items.filter((c) => !(c && TASTE.test(String(c.x || "")))); if (L.length !== S.items.length) { cnt("taste"); S.items = L; } } } catch (e) { err("taste", e); }
      return S;
    };
    V.kbN = (V.kbN || 0) + 1; V.kbF = keys(g, o); W.v66kbSearch = V.kbF;
  }


  function hookWant() {
    const a0 = W.v56shipWantApply; if (typeof a0 !== "function" || a0.__u26ans) return;
    const g = function (S) {
      let k = 0, f0 = null;
      try {

        if (on("want") && S && /想定|見本/.test(String(S.buyer || "") + String(S.qty || "")) && typeof FWDB !== "undefined") { if (!FWDB && typeof fwdLoad === "function") fwdLoad(); f0 = FWDB; FWDB = Object.assign({}, f0 || {}, { rates: [] }); k = 1; cnt("want"); }
      } catch (e) { err("want", e); }
      try { return a0.apply(this, arguments); } finally { if (k) FWDB = f0; }

    };
    g.__u26ans = 1; W.v56shipWantApply = keys(g, a0);
  }


  function hookPrem() {
    const X = W.V125DAT, m0 = X && X.M; if (typeof m0 !== "function" || m0.__u26ans) return;
    const g = function (ja) {
      try {
        const m = on("prem") && typeof ja === "string" && ja.match(/^前提の(.+?)は出荷の見本（想定）の国です。.*案件はまだありません。$/);
        if (m) { cnt("prem"); const c = { c: tr(m[1]) }; return F(M("いまの前提の{c}は、出荷の見本で仮に選んでいる国です。下の案件は、商談が進んでいる国のものです。", "{c}, the current basis, is a provisional country from the sample shipment. The deals below are in the countries where talks are under way.", "当前前提国{c}是出货样本中暂定的国家。下面的案件属于正在商谈的国家。", "{c}, el país base actual, es provisional y viene del envío de muestra. Los casos de abajo son de los países con negociaciones en curso."), c); }
      } catch (e) { err("prem", e); }
      return m0.apply(this, arguments);
    };
    g.__u26ans = 1; X.M = keys(g, m0);
  }


  const smpShip = () => { const d = dat(), s = d && d.ship; return s && /想定|見本/.test(String(s.buyer || "") + String(s.qty || "")) ? s : null; };
  function hookOrd() {
    const X = W.V125NUM5, o = X && X.ordLine; if (typeof o !== "function" || o.__u26ans) return;
    const g = function () {
      const r = String(o.apply(this, arguments) || "");
      try { if (on("ord") && smpShip()) { cnt("ord"); return (r ? r.trim() + " " : "") + M("上の見積書（PI）は見本の下書きです。受注には数えません。", "The quotation (PI) above is a sample draft and is not counted as an order.", "上面的报价单（PI）是样本草稿，不计入订单。", "La cotización (PI) de arriba es un borrador de muestra y no cuenta como pedido."); } } catch (e) { err("ord", e); }
      return r;
    };
    g.__u26ans = 1; X.ordLine = keys(g, o);
  }


  function quo() {
    const kd = key() === "dash:biz" ? Dc.getElementById("v68qkd") : null; if (!kd) return;
    let p = $(".u26-quo", kd); if (!on("quo")) { if (p) p.remove(); return; }
    let Q = []; try { const A = W.dashAgg(W.dashScopeUnits()); Q = ((A && A.quotes) || []).filter((x) => x && x.a && x.a.v > 0); } catch (e) { err("quo", e); return; }
    const s = smpShip(), L = [];
    if (Q.length) L.push(M("入っている案件：", "Included: ", "包含的案件：", "Incluye: ") + Q.slice(0, 3).map((x) => String(x.buyer || "—") + (x.cty ? M("（", " (", "（", " (") + tr(x.cty) + M("）", ")", "）", ")") : "") + " " + String(x.total || "")).join(M("・", ", ", "、", ", ")) + (Q.length > 3 ? F(M(" ほか{n}件", " and {n} more", " 等{n}件", " y {n} más"), { n: Q.length - 3 }) : ""));
    if (s && s.total && !Q.some((x) => (x.no && x.no === s.no) || (x.buyer && x.buyer === s.buyer))) L.push(F(M("見本の見積書（{t}）は入っていません。", "The sample quotation ({t}) is not included.", "不含样本报价单（{t}）。", "No incluye la cotización de muestra ({t})."), { t: s.total }));
    const t = L.join("\n"); if (!t) { if (p) p.remove(); return; }
    if (!p) { p = Dc.createElement("span"); p.className = "u26-quo"; ["data-noi18n", "data-noterm", "data-zskeep"].forEach((a) => p.setAttribute(a, "1")); p.style.cssText = "display:block;margin-top:4px;white-space:pre-line"; kd.appendChild(p); cnt("quo"); }
    if (p.textContent !== t) p.textContent = t;
  }


  const txts = (e, f) => { const w = Dc.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const v = f(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } };
  function grow() {
    if (on("few")) Dc.querySelectorAll(".growcat > summary .v120n-cp").forEach((e) => {
      const g = e.closest("summary").querySelector(".gpc"), p = g ? parseInt(g.textContent, 10) : 0; if (!(p > 0) || !/(^|[^\d.])0\s?[／/]/.test(e.textContent)) return;
      txts(e, (v) => v.replace(/(^|[^\d.])0(\s?[／/]\s?)(\d+)/, (m, a, z, w) => a + M("1点未満／", "under 1/", "不足1／", "menos de 1/") + w)); cnt("few");
    });
    if (on("regn") && LI() === 0) Dc.querySelectorAll(".growcat, .ddc, #well .kd").forEach((e) => {
      if (e.textContent.indexOf("規制を確かめた国 ") < 0 && e.textContent.indexOf("規制の表がある国 ") < 0) return;
      txts(e, (v) => v.replace(/規制を確かめた国 (\d+)か国（目安(\d+)か国・表があるだけの国 (\d+)か国は数えません）/, (m, n, g, t) => { cnt("regn"); return (+t ? "規制の表は" + (+t + +n) + "か国ぶんあり、中身まで確かめた国は" : "規制を確かめた国は") + n + "か国です（目安" + g + "か国）"; })
        .replace(/^規制の表がある国 (\d+)か国（ひな形・概算）。確定した 0か国のうち、確かめが全部済んだ国 0か国。/, (m, n) => { cnt("regn"); return "規制の表は" + n + "か国ぶんあります（ひな形・概算）。"; }));
    });
  }


  function same() {
    const a = on("same") && $("#dw a[data-onclick*=\"go('ai')\"]"), p = a && a.parentNode; if (!p || !p.classList.contains("nn")) return;
    const t = M("小窓でも全画面でも、答えるAIは同じです。 ", "The same AI answers here and on the full page. ", "小窗口与全屏使用同一个AI。 ", "La misma IA responde aquí y en la página completa. ");
    let s = $(".u26-same", p); if (!s) { Array.from(p.childNodes).forEach((n) => { if (n.nodeType === 3) n.remove(); }); s = Dc.createElement("span"); s.className = "u26-same"; s.setAttribute("data-noi18n", "1"); p.insertBefore(s, p.firstChild); cnt("same"); }
    if (s.textContent !== t) s.textContent = t;
  }
  function hookDw() {
    const o = W.openAskAI; if (typeof o !== "function" || o.__u26ans) return;
    const g = function () { const r = o.apply(this, arguments); [0, 400].forEach((ms) => setTimeout(() => { try { same(); } catch (e) { err("same", e); } }, ms)); return r; };
    g.__u26ans = 1; W.openAskAI = keys(g, o);
  }


  const WAIT = ["AI の答えは、1分ほどかかることがあります。先に登録データの答えが出て、AI の答えが届くと入れ替わります。", "The AI can take about a minute. An answer from your data comes first and is replaced when the AI answer arrives.", "AI 的回答有时需要约1分钟。会先显示来自登记数据的回答，AI 的回答送达后自动替换。", "La IA puede tardar cerca de un minuto. Primero verá una respuesta de sus datos, que se reemplaza al llegar la de la IA."];
  function help() {
    if (!on("help")) return;
    const t = typeof V49G !== "undefined" && Array.isArray(V49G) ? V49G.find((x) => x && x.id === "ai") : null; if (!t || !Array.isArray(t.steps)) return;
    if (t.steps.indexOf(WAIT[0]) < 0) { t.steps.splice(2, 0, WAIT[0]); cnt("help"); }
    if (typeof I18N !== "undefined" && I18N.dict) ["en", "zh", "es"].forEach((l, i) => { const d = I18N.dict[l]; if (d && !d[WAIT[0]]) d[WAIT[0]] = WAIT[i + 1]; });
  }

  function hooks() { try { help(); } catch (e) { err("help", e); } hookRisk(); hookAsk(); hookKb(); hookWant(); hookPrem(); hookOrd(); hookDw(); }
  hooks();
  W.addEventListener("load", () => { setTimeout(hooks, 0); setTimeout(hooks, 2600); }, { once: true });
  (function wait(n) {
    const R = W.RDX; if (!R || typeof R.after !== "function") { if (n < 240) setTimeout(() => wait(n + 1), 250); return; }
    if (R.after.__u26ans) return;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { hooks(); quo(); grow(); } catch (e) { err("after", e); } return r; };
    f.__u26ans = 1; R.after = keys(f, o);
    try { quo(); grow(); } catch (e) { err("first", e); }
  })(0);
})();
