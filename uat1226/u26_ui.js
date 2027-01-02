






































(function (dat) {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.U26UI === false) return;
  const V = (W.U26UI = W.U26UI && typeof W.U26UI === "object" ? W.U26UI : {});
  if (V.__u26) return;
  V.__u26 = 1; V.ver = "u26 ui"; V.err = null; V.n = {};
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ loop: true, stepw: true, step: true, fob: true, inc: true, pal: true, aa: true, gloss: true, pi: true, txt: true, exp: true, dock: true, team: true, form: true, dm: true, ink: true, flat: true, coall: true, dim: true, pay: true, allh: true, sort: true, ji: true, nmb: true, navz: true, say: true, tpl: true, twm: true, thk: true, job: true, prog: true, net: true, flg: true, pw: true, seat: true, dec: true, prods: true, tok: true, qmk: true }, V.opt || {});
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const LI = () => { try { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { return arguments[LI()] || arguments[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o[k] == null ? "" : o[k]));
  const $ = (q, r) => (r || D).querySelector(q);
  const $$ = (q, r) => Array.from((r || D).querySelectorAll(q));
  const vis = (e) => !!(e && e.getClientRects && e.getClientRects().length);
  const txt = (e) => (e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "");
  const tog = (e, c, v) => { if (e && e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
  const setT = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const mk = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); return e; };
  const btn = (c, x) => { const b = mk("button", c, x); b.type = "button"; return b; };
  const key = () => { try { return W.RDX && W.RDX.curKey ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const dwOpen = () => { const d = D.getElementById("dw"); return !!d && d.dataset.open === "true"; };
  const copyKeys = (o, f) => { try { Object.keys(o).forEach((k) => { if (!(k in f)) f[k] = o[k]; }); } catch (e) {  } return f; };



  function flat() {
    const F1 = W.V126FLOW, ov = $("body > .v112n-ov"); if (!on("flat") || !ov || !F1 || F1.sw === false || !F1.opt || !F1.opt.flat || !F1.opt.order) return;
    if (!ov.classList.contains("v126f-flat")) { ov.classList.add("v126f-flat"); cnt("flat"); }
  }
  try { new MutationObserver((L) => { if (L.some((m) => Array.from(m.addedNodes).some((n) => n.nodeType === 1 && n.classList && n.classList.contains("v112n-ov")))) flat(); }).observe(D.body, { childList: true }); } catch (e) { err("flat", e); }
  D.addEventListener("click", () => { if ($("body > .v112n-ov:not(.v126f-flat)")) flat(); }, false);

  D.addEventListener("click", (e) => {
    const b = on("coall") && e.target && e.target.closest ? e.target.closest('.k-dd [data-v112nav="open"]') : null; if (!b) return;
    setTimeout(() => {
      try {
        const N = W.V112NAV, ov = $("body > .v112n-ov"), co = $(".bar .k-co"); if (!N || typeof N.openWin !== "function" || (ov && !ov.hidden)) return;
        if (co) { co.focus({ preventScroll: true }); co.setAttribute("aria-expanded", "false"); }
        N.openWin(""); cnt("coall");
      } catch (x) { err("coall", x); }
    }, 0);
  }, true);


  const PRI = { 高: 1, 中: 2, 低: 3 }, STO = { 未着手: 1, 対応中: 2, 承認待ち: 3, 差戻し: 4, 完了: 5, 中止: 6 };
  const isTL = (t) => !!(t && t.tBodies && t.tBodies[0] && t.tBodies[0].id === "tbody" && t.tBodies[0].querySelector("tr[data-k30]"));
  function taskSort(th, dir) {
    const t = th.closest("table"), ix = Array.from(th.parentNode.cells).indexOf(th); if (!isTL(t) || ix < 0 || ix > 7) return false;
    const tb = t.tBodies[0], all = W.k30AllTasks() || (dat() || {}).tasks || [], by = new Map(), G = new Map(), kk = (a, b) => a + "\n" + (b || "");
    all.forEach((x, i) => { const k = kk(W.k30Key(x), x.__ten ? W.v30TenSig(x.__ten) : ""); if (!by.has(k)) by.set(k, { x, i }); });
    if (Array.from(tb.rows).some((r) => r.dataset.k30 == null || !by.has(kk(r.dataset.k30, r.dataset.k30ten)))) return false;
    Array.from(tb.rows).forEach((r) => { const k = kk(r.dataset.k30, r.dataset.k30ten); if (!G.has(k)) G.set(k, Object.assign({ p: [], c: [] }, by.get(k))); G.get(k)[r.dataset.k30kid != null ? "c" : "p"].push(r); });
    const day = (s) => { const d = Date.parse(String(s || "") + "T00:00:00"); return isNaN(d) ? null : d; };
    const val = (x) => (ix === 1 ? PRI[x.pri] || null : ix === 2 ? day(x.s) : ix === 3 ? day(x.e) : ix === 4 ? STO[x.st] || null : String((ix === 0 ? x.n : ix === 5 ? x.who : ix === 6 ? x.req : x.__item) || "").trim() || null);
    const A = Array.from(G.values()); A.forEach((g) => { g.v = val(g.x); g.c.sort((a, b) => kidIx(g.x, a) - kidIx(g.x, b)); });
    const s = dir === "asc" ? 1 : -1;
    A.sort((a, b) => (a.v == null || b.v == null ? (a.v == null) - (b.v == null) : (typeof a.v === "number" ? a.v - b.v : a.v.localeCompare(b.v, "ja")) * s) || a.i - b.i);
    const f = D.createDocumentFragment(); A.forEach((g) => g.p.concat(g.c).forEach((r) => f.appendChild(r))); tb.appendChild(f);
    Array.from(th.parentNode.cells).forEach((c) => { delete c.dataset.dir; c.removeAttribute("aria-sort"); }); th.dataset.dir = dir; th.setAttribute("aria-sort", dir === "asc" ? "ascending" : "descending");
    return ix;
  }
  const kidIx = (x, r) => { const i = (x.kids || []).findIndex((k) => String(k.n) === r.dataset.k30kid); return i < 0 ? 999 : i; };
  function sortWrap() {
    const o = W.uxSort, q = W.tRows; if (typeof W.k30AllTasks !== "function" || typeof W.k30Key !== "function" || typeof W.v30TenSig !== "function") return;
    if (typeof o === "function" && !o.__u26sort) {
      const f = function (th) {
        try {
          if (on("sort") && th && isTL(th.closest("table"))) {
            const dir = th.dataset.dir === "asc" ? "desc" : "asc", up = dir === "asc", ix = taskSort(th, dir);
            if (ix !== false) {
              cnt("sort");
              const how = ix === 1 ? (up ? M("高い順", "highest first", "从高到低", "de mayor a menor") : M("低い順", "lowest first", "从低到高", "de menor a mayor")) : ix === 2 || ix === 3 ? (up ? M("日付の早い順", "earliest first", "日期从早到晚", "de más antigua a más reciente") : M("日付の遅い順", "latest first", "日期从晚到早", "de más reciente a más antigua")) : ix === 4 ? (up ? M("未着手から", "not started first", "从未开始起", "sin empezar primero") : M("終わったものから", "finished first", "从已完成起", "terminadas primero")) : up ? M("文字の順", "A → Z", "按文字顺序", "A → Z") : M("文字の逆順", "Z → A", "按文字倒序", "Z → A");
              const nm = txt(th).replace(/[⇅↑↓▲▼]/g, "").trim();
              if (typeof W.toast === "function") W.toast(M("「" + nm + "」で並べ替えました（" + how + "）", "Sorted by “" + nm + "” (" + how + ")", "已按“" + nm + "”排序（" + how + "）", "Ordenado por «" + nm + "» (" + how + ")"));
              return undefined;
            }
          }
        } catch (e) { err("sort", e); }
        return o.apply(this, arguments);
      };
      copyKeys(o, f); f.__u26sort = 1; W.uxSort = f;
    }

    if (typeof q === "function" && !q.__u26sort) {
      const g = function () { const r = q.apply(this, arguments); try { const th = on("sort") && $("#well th[data-dir]"); if (th && isTL(th.closest("table"))) taskSort(th, th.dataset.dir); } catch (e) { err("tRows", e); } return r; };
      copyKeys(q, g); g.__u26sort = 1; W.tRows = g;
    }
  }




  W.addEventListener("click", (e) => {
    const b = on("allh") && e.target && e.target.closest ? e.target.closest("#rdside [data-rdall]") : null; if (!b || W.innerWidth < 821) return;
    const open = b.getAttribute("aria-expanded") !== "true"; let me = null, stop = false;
    const user = () => { stop = true; }; ["wheel", "touchmove"].forEach((n) => W.addEventListener(n, user, { capture: true, passive: true, once: true }));
    const go = () => {
      try {
        const U = W.U24UI, h = $("#rdside .rd-allh"), n = h && h.closest("nav"); if (!n) return;
        if (U && U.nav && U.nav.held && typeof U.release === "function") { U.release("all"); cnt("allFree"); }
        if (!open || stop || h.getAttribute("aria-expanded") !== "true" || n.scrollHeight <= n.clientHeight + 2) return;
        if (me != null && Math.abs(n.scrollTop - me) < 2) return;
        const t = Math.max(0, h.getBoundingClientRect().top - n.getBoundingClientRect().top + n.scrollTop - 8);
        if (Math.abs(n.scrollTop - t) > 4) { n.scrollTop = t; cnt("allTop"); }
        me = n.scrollTop;
      } catch (x) { err("allh", x); }
    };
    [40, 240, 520].forEach((ms) => setTimeout(go, ms)); setTimeout(() => ["wheel", "touchmove"].forEach((n) => W.removeEventListener(n, user, true)), 900);
  }, true);




  function payFix() {
    const O = W.V107ORD; if (!O || typeof O.piOf !== "function" || O.piOf.__u26) return;
    const o = O.piOf, f = function () {
      const r = o.apply(this, arguments);
      try { if (on("pay") && r && /^[A-Z]$/.test(String(r.pay || ""))) { const p = String((typeof TEN !== "undefined" && TEN && TEN.pay) || "").trim(); if (p.length > 1 && p.charAt(0) === r.pay) { r.pay = p; cnt("pay"); } } } catch (e) { err("pay", e); }
      return r;
    };
    copyKeys(o, f); f.__u26 = 1; O.piOf = f;
  }


  function sayWrap() {
    const G = typeof V63A_MSG !== "undefined" && V63A_MSG;
    if (on("say") && G && !G.__u26) {
      G.__u26 = 1;
      G.on = { ja: "STANDAGE の AI につながりました", en: "Connected to STANDAGE AI", zh: "已连接 STANDAGE 的 AI", es: "Conectado a la IA de STANDAGE" };
      G.off = { ja: "いま、STANDAGE の AI が止まっています。登録データから答えます", en: "STANDAGE AI is off for now. Answers come from your registered data", zh: "STANDAGE 的 AI 目前已停用。将根据登录数据回答", es: "La IA de STANDAGE está desactivada por ahora. Respondemos con sus datos registrados" };
    }
    const N = W.V124NUM, O = W.V107ORD, put = (B, k, g) => { if (!B || typeof B[k] !== "function" || B[k].__u26say) return; const o = B[k], f = g(o); copyKeys(o, f); f.__u26say = 1; B[k] = f; };
    put(N, "dealLine", (o) => function (x) {
      const r = o.apply(this, arguments);
      try {
        const X = on("say") ? x || N.dealNums() : null, by = (X && X.by) || {}, u = by["未対応"] || 0, z = by["取引終了"] || 0; if (!X || !X.n || !(u + z)) return r;
        return F(M("商談の相手 {n}社 ＝ やり取り中 {a}社", "{n} buyers = {a} in talks", "商谈对象 {n} 家 ＝ 沟通中 {a} 家", "{n} compradores = {a} en conversación"), { n: X.n, a: X.act - u - z })
          + [[u, M("未対応", "not contacted", "未跟进", "sin contactar")], [z, M("取引終了", "ended", "交易结束", "terminados")], [X.lost, M("失注", "lost", "失单", "perdidos")]].filter((y) => y[0]).map((y) => F(M(" ＋ {s} {n}社", " + {n} {s}", " ＋ {s} {n} 家", " + {n} {s}"), { s: y[1], n: y[0] })).join("");
      } catch (e) { err("sayDeal", e); return r; }
    });
    put(N, "s6Text", (o) => function () { const r = o.apply(this, arguments); return on("say") && !LI() && r ? String(r).replace(/（送った (\d+)社）/, "（連絡した $1社）").replace("（「送った」に数えません）", "（「見積提示」に数えません）") : r; });
    put(O, "shipSteps", (o) => function () {
      const r = o.apply(this, arguments);
      try { const t = on("say") && r && r.T && r.T[0]; if (t && t.k === "ord" && !t.ok && r.o) t.s = M("受注の一覧にあります。受注日と条件の記録がまだです", "In the order list; the order date and terms are not recorded yet", "已在订单列表中，接单日期和条件尚未记录", "Está en la lista; falta registrar la fecha y las condiciones"); } catch (e) { err("sayShip", e); }
      return r;
    });
  }
  function relabel(e, f) {
    if (e.__u26rl) return; e.__u26rl = 1; const own = Object.getOwnPropertyDescriptor(e, "textContent"), d = own && own.set ? own : dTx; let raw = d.get.call(e);
    Object.defineProperty(e, "textContent", { configurable: true, get: () => raw, set: (v) => { raw = String(v); d.set.call(e, f(raw)); } }); if (f(raw) !== raw) d.set.call(e, f(raw));
  }
  const NOC = (s) => (LI() ? s : s.replace(/^送る前/, "未連絡"));


  const TLN = /^([^（(]+?)\s*[（(](?:(.+?)(?:・|, ))?((?:目安|usually|预计|normalmente) [^）)]+)[）)]\s*(?:[・·]\s*(.+))?$/,
    TGO = /^(?:ほかの画面に移っても|continues on other screens|切换到其他|continúa en otras pantallas|You can move to other screens|Puede ir a otras pantallas)/;
  function thkCut(raw) {
    const z = LI() === 0 || LI() === 2, out = [], add = (t, c) => out.push(["u26-tl" + (z ? "" : " u26-tsp") + (c ? " " + c : ""), t]); let late = "", q = null;
    raw.split(z ? "／" : " / ").forEach((s, n) => {
      s = s.trim(); if (!s) return;
      const m = n ? null : TLN.exec(s);
      if (m) {
        late = /長くかかって|longer than usual|时间长|más de lo normal/.test(m[4] || "") ? "u26-to" : "";
        const J = jobNow(); if (m[2]) add((J ? J[5 + LI()] : m[2]).replace(/^./u, (c) => c.toUpperCase()) + (z ? "：" : ": "), "u26-tn"); add(m[1].replace(/ (?:elapsed|transcurridos)(?= · )/, "").replace(/まもなく終わる見込み|should finish soon|预计即将完成|debería terminar pronto/, () => M("あと少し", "almost done", "即将完成", "casi listo")), "u26-tc");
        const par = (t) => (z ? "（" + t + "）" : "(" + t + ")").replace("(normalmente ", "(normal: "), sh = m[3].split(/・|, /)[0]; if (sh === m[3]) add(par(sh), late); else { add(par(m[3]), "u26-to"); if (!late) add(par(sh), "u26-ts"); }
        if (late) { add(M("いつもより長めですが、", "Taking longer than usual,", "比平时慢一些，", "Tarda más de lo normal,")); add(M("止まっていません。", "but still running.", "但仍在进行。", "pero sigue en marcha.")); } else if (m[4]) add(m[4]);
      }
      else if (TGO.test(s)) { add(M("画面を移っても続きます。", "You can switch screens.", "切换画面也会继续。", "Puede ir a otra pantalla."), late); add(M("終わったらお知らせします", "We'll tell you when done", "完成后会通知您", "Avisaremos al terminar")); }
      else if (NOWR.test(s) && nowCut(s) === nowCut((($("#aiThink .ats") || {}).textContent) || "")) return;
      else if ((q = /^(.+?(?:の作成：|deck: |制作：|Presentación: ))(.+)$/.exec(s))) { add(q[1], "u26-to"); add(q[2]); }
      else if ((q = /^(.+?)\s*([（(](?:資料の画面と同じ目安|same as on the deck screen|与资料画面相同|igual que en la pantalla del documento)[）)])$/.exec(s))) { add(q[1]); add(q[2], "u26-to"); }
      else add(s);
    });
    return out;
  }
  function thkTit(raw) {
    const q = /^([✅⚠]\uFE0F? [^：:]+[：:]) ?(.+)$/su.exec(raw); if (q) return [["u26-tl" + (LI() % 2 ? " u26-tsp" : ""), q[1] + " "], ["u26-tl", on("job") && JD ? q[2].replace(/^.*?(?=\s?[（(][^（(]*[）)]$|$)/su, () => JD[5 + LI()]) : q[2]]];
    const m = /^🤖\s*(.+)$/su.exec(raw); if (!m) return null; let t = m[1];
    if (LI() && typeof W.i18nStr === "function") try { const y = W.i18nStr(raw, I18N.dict[I18N.lang]); if (y) t = y.replace(/^🤖\s*/u, ""); } catch (e) { err("thkTr", e); }
    const p = /^(AI )((?:\S+ )?Agent )(is .+)$/.exec(t) || /^(El Agente )(IA )(.*?está )(.+)$/.exec(t);
    return [["u26-te", "🤖 "]].concat(!p ? [["", t]] : p.length === 4 ? [["", p[1]], ["u26-tw", p[2]], ["", p[3]]] : [["u26-tw", p[1]], ["", p[2]], ["u26-tw", p[3]], ["", p[4]]]);
  }
  function thkPut(e, f) {
    if (!e || e.__u26rl) return; e.__u26rl = 1; const own = Object.getOwnPropertyDescriptor(e, "textContent"), d = own && own.set ? own : dTx; let raw = d.get.call(e), shown = null;
    const put = () => {
      const L = on("thk") ? f(raw) : null, K = Array.from(e.childNodes); if (!L || !L.length) { shown = null; d.set.call(e, raw); return; }
      if (K.length === L.length && K.every((k, i) => k.__u26c === L[i][0])) L.forEach((x, i) => { if (K[i].__u26t !== x[1]) { K[i].__u26t = x[1]; dTx.set.call(K[i], x[1]); } });
      else { d.set.call(e, ""); L.forEach((x) => { const s = mk("span", x[0], x[1]); s.__u26c = x[0]; s.__u26t = x[1]; e.append(s); }); }
      shown = d.get.call(e);
    };
    Object.defineProperty(e, "textContent", { configurable: true, get: () => { const now = d.get.call(e); return shown != null && now === shown ? raw : now; }, set: (v) => { raw = String(v == null ? "" : v); put(); } }); put();
  }

  const TLB = [[/^翻訳しています/, "", "Translating", "正在翻译", "Traduciendo"], [/^(?:.+? で)?件名と本文を作成しています/, "", "Writing the subject and message", "正在撰写主题和正文", "Redactando asunto y mensaje"], [/^返信案とアドバイスを作成しています/, "", "Drafting a reply with advice", "正在拟写回复和建议", "Preparando respuesta y consejos"],
    [/^交渉ステータスを判定しています/, "", "Checking the negotiation status", "正在判断谈判状态", "Evaluando la negociación"], [/^今日やることを調査しています/, "", "Researching today's tasks", "正在调查今天的任务", "Investigando las tareas de hoy"], [/^商品の強みを提案しています/, "", "Suggesting product strengths", "正在整理商品优势", "Proponiendo puntos fuertes"],
    [/^営業資料を作成しています/, "", "Making the sales deck", "正在制作营销资料", "Creando la presentación"], [/^体験用の模擬返信を作成しています/, "", "Writing a practice reply", "正在生成体验用回复", "Escribiendo una respuesta de prueba"], [/^文面を推敲しています/, "", "Polishing the text", "正在润色文字", "Puliendo el texto"], [/^レート表を読み取っています/, "", "Reading the rate table", "正在读取费率表", "Leyendo la tabla de tarifas"],
    [/^相手先の実在と情報を確認しています/, "相手の会社を確かめています", "Checking the company", "正在核实对方公司", "Verificando la empresa"], [/^添付資料を読んで回答を考えています/, "", "Reading the file to answer", "正在阅读附件并思考回答", "Leyendo el archivo para responder"], [/^Web検索を含めて回答を考えています/, "", "Thinking with web search", "正在结合网络搜索思考", "Pensando con búsqueda web"],
    [/^登録データを読んで回答を考えています/, "", "Reading your data to answer", "正在读取登记数据并思考", "Leyendo sus datos para responder"], [/^公式サイト・Web検索の証拠から会社情報を整理しています/, "公式サイトなどから会社の情報をまとめています", "Collecting company facts from the web", "正在从官网等整理公司信息", "Reuniendo datos de la empresa"], [/^国別の詳細レポートを調べています/, "", "Researching the country report", "正在调查国家详细报告", "Investigando el informe del país"],
    [/^タスクの次の一歩を考えています/, "", "Thinking of the next step", "正在思考任务的下一步", "Pensando el siguiente paso"], [/^HSコードを判別しています/, "", "Finding the HS code", "正在判定 HS 编码", "Buscando el código SA"], [/^議事録から商談の記録を作っています/, "", "Making a record from the minutes", "正在根据会议纪要制作记录", "Creando el registro desde el acta"],
    [/^ヒアリングの答えを読んで、次の質問を考えています/, "答えを読んで、次の質問を考えています", "Reading answers for the next question", "正在阅读回答并思考下一问", "Leyendo respuestas para la próxima pregunta"], [/^(?:ヒアリングの答えを読み直して|Re-reading your answers|正在重读回答|Releyendo sus respuestas).*/, "答えを読み直して、確かめる点を探しています", "Re-reading answers for points to check", "正在重读回答，找出要确认的点", "Releyendo respuestas para verificar"],
    [/^(?:AI が答えを確認しています|The AI is checking your answer|AI 正在确认回答|La IA está verificando su respuesta)/, "", "Checking your answer", "正在确认您的回答", "Verificando su respuesta"], [/^(?:売る|販売先)国の候補を4つの観点で比べ、推奨3か国を選んでいます/, "売る国の候補を比べ、3か国を選んでいます", "Comparing countries to pick 3", "正在比较候选国并选出3个", "Comparando países para elegir 3"],
    [/^営業資料に使う商品写真を確かめています（資料はまだ作りません）/, "資料に使う写真を確かめています（資料はまだ作りません）", "Checking photos (the deck is not made yet)", "正在确认照片（尚未制作资料）", "Revisando fotos (aún sin crear la presentación)"], [/^(?:ご質問の答えを準備しています|Preparing the answer to your question)/, "", "Preparing your answer", "正在准备回答", "Preparando su respuesta"]];

  const NOWR = /^(いま：|Now: |当前：|Ahora: )\s*(.+)$/su, nowCut = (t) => { const m = NOWR.exec(String(t || "").trim()); return m ? m[1] + m[2].split(/\s*[（(]|・AI |・同时|・正在| · /)[0].trim() : ""; };
  const thkLab = (raw) => {
    const nc = nowCut(raw); if (nc) return nc === raw ? null : [["", nc]];
    const i = LI(), r = TLB.find((x) => x[0].test(raw)), jb = r ? null : JB.concat([JC]).find((x) => raw.indexOf(x[1]) === 0); if (i === 3) setTimeout(() => { const b = $("#aiThink .v107ai-go"); if (b) b.textContent = "Volver a esa pantalla"; }, 0);
    if (!r && !(jb && i) && !/（\d+件を処理中）$/.test(raw)) return null; let t = jb && i ? raw.replace(jb[1], () => jb[1 + i]) : r && r[i + 1] ? raw.replace(r[0], r[i + 1]) : raw;
    t = t.replace(/（(\d+)件を処理中）$/, (x, n) => M("・ほか" + (n - 1) + "件", " (+" + (n - 1) + " more)", "（另" + (n - 1) + "项）", " (+" + (n - 1) + " más)")); return t === raw ? null : [["", t]];
  };
  function thkWrap() {
    const o = W.aiThinkEl; if (typeof o !== "function" || o.__u26thk) return; const go = (d) => { if (on("thk") && d && d.querySelector) { thkPut($(".att", d), thkTit); thkPut($(".ats", d), thkLab); thkPut($(".atm", d), thkCut); } };
    const f = function () { const d = o.apply(this, arguments); try { go(d); } catch (e) { err("thk", e); } return d; }; copyKeys(o, f); f.__u26thk = 1; W.aiThinkEl = f; go(D.getElementById("aiThink"));
  }



  const JC = [/^\u0000$/, "ご質問の答えを考えています", "Working on your answer", "正在思考您的问题", "Preparando su respuesta", "相談の答え", "chat answer", "咨询回答", "respuesta"], JB = [
    [/「海外向け価格設定」と「競合調査」/, "価格設定と競合を分析しています", "Analyzing prices and rivals", "正在分析定价与竞争", "Analizando precios y rivales", "価格設定・競合の分析", "price analysis", "定价与竞争分析", "análisis de precios"],
    [/¦次の議事録を整理し/, "議事録をまとめて、宿題を抜き出しています", "Summarizing minutes and to-dos", "正在整理会议纪要和待办", "Resumiendo el acta y las tareas", "議事録のまとめ", "minutes summary", "会议纪要整理", "resumen del acta"],
    [/^reg127c?¦/, "公的なページで規制を調べています", "Checking official pages", "正在查询官方网页", "Consultando páginas oficiales", "公的なページの確認", "official page check", "官方网页查询", "consulta oficial"],
    [/を輸出する際の最新の輸入規制/, "最新の規制を調べています", "Checking the latest rules", "正在查询最新法规", "Buscando las normas vigentes", "最新の規制の調べ", "rules check", "最新法规查询", "consulta de normas"],
    [/を日本から輸出する際の輸入規制/, "規制の質問の答えを考えています", "Answering about the rules", "正在思考法规问题", "Respondiendo sobre las normas", "規制の質問の答え", "answer on rules", "法规问题回答", "respuesta sobre normas"],
    [/輸入側で必要な書類・証明を最新情報で/, "必要な書類を調べています", "Checking the required documents", "正在查询所需单证", "Buscando los documentos necesarios", "必要な書類の調べ", "document check", "所需单证查询", "consulta de documentos"],
    [/^doc85¦/, "書類の漏れを確かめています", "Checking for missing documents", "正在检查单证遗漏", "Revisando si faltan documentos", "書類の漏れの確認", "document check", "单证遗漏检查", "revisión de documentos"],
    [/の輸出市況について、\d{4}/, "市況と相場を調べています", "Checking market prices", "正在查询市场行情", "Consultando precios de mercado", "市況の調べ", "market check", "行情查询", "consulta de mercado"],
    [/の推奨FOB Japan Price/, "おすすめのFOB価格を考えています", "Working out a FOB price", "正在计算建议 FOB 价格", "Calculando un precio FOB", "FOB価格の提案", "FOB price", "FOB 价格建议", "precio FOB"],
    [/上記の(?:統計・自社データ・提案|試算前提)だけを根拠に/, "価格の質問の答えを考えています", "Answering about the price", "正在思考价格问题", "Respondiendo sobre el precio", "価格の質問の答え", "price answer", "价格问题回答", "respuesta sobre el precio"],
    [/国際輸送運賃の概算水準|向けの平均的な運賃水準/, "運賃の相場を調べています", "Checking freight rates", "正在查询运费行情", "Consultando tarifas de flete", "運賃の相場の調べ", "freight check", "运费行情查询", "consulta de fletes"],
    [/Buyer候補情報をJSONで抽出|海外Buyer（取引先候補）の情報をJSONで/, "会社の情報を読み取っています", "Reading the company details", "正在读取公司信息", "Leyendo datos de la empresa", "会社の情報の読み取り", "company details", "公司信息读取", "datos de la empresa"],
    [/¦=== 集計範囲 ===/, "集計を分析しています", "Analyzing your numbers", "正在分析统计", "Analizando sus cifras", "集計の分析", "analysis", "统计分析", "análisis"],
    [/商談記録が1件追加されました/, "次の一手を考えています", "Thinking of the next move", "正在思考下一步", "Pensando el próximo paso", "次の一手", "next move", "下一步建议", "próximo paso"],
    [/¦次の商談ログ/, "商談の記録にまとめています", "Making the meeting record", "正在整理洽谈记录", "Creando el registro de la reunión", "商談の記録", "meeting record", "洽谈记录", "registro de la reunión"],
    [/との商談の(?:録音|議事録・メモです)/, "録音やメモを書き起こしています", "Transcribing the recording", "正在转写录音和笔记", "Transcribiendo la grabación", "書き起こし", "transcript", "转写", "transcripción"],
    [/¦次は(?:輸出企業と海外バイヤー|貿易案件の記録)/, "これまでの経緯をまとめています", "Summarizing the history", "正在整理往来经过", "Resumiendo el historial", "経緯のまとめ", "history summary", "往来摘要", "resumen del historial"],
    [/¦次の週報の下書き/, "週報の文を整えています", "Polishing the weekly report", "正在润色周报", "Puliendo el informe semanal", "週報の文", "weekly report", "周报", "informe semanal"],
    [/契約書（またはドラフト）を法務チェック/, "契約書を確かめています", "Reviewing the contract", "正在审阅合同", "Revisando el contrato", "契約書の確認", "contract review", "合同审阅", "revisión del contrato"],
    [/^legal¦(?=[\s\S]*自社\(Seller\)概要)/, "契約書の案を作っています", "Drafting the contract", "正在起草合同", "Redactando el contrato", "契約書の案", "contract draft", "合同草案", "borrador del contrato"],
    [/¦あなたはAI商社マン（法務担当）/, "契約の質問の答えを考えています", "Answering about the contract", "正在思考合同问题", "Respondiendo sobre el contrato", "契約の質問の答え", "contract answer", "合同问题回答", "respuesta sobre el contrato"],
    [/^ob¦[^¦]*¦## 条件/, "買い手の候補を探しています", "Finding possible buyers", "正在寻找买家候选", "Buscando posibles compradores", "買い手の候補", "buyer list", "买家候选", "posibles compradores"],
    [/^ob¦/, "はじめの連絡の文を考えています", "Preparing the first contact", "正在准备首次联系", "Preparando el primer contacto", "はじめの連絡の文", "first contact", "首次联系", "primer contacto"],
    [/^gp¦/, "AI商社マンの育て方を考えています", "Planning what the AI learns next", "正在思考 AI 的培养方法", "Planeando qué aprenderá la IA", "育て方の案", "learning plan", "培养方案", "plan de aprendizaje"],
    [/次の「メールの文」から、貿易の取引の要点/, "メールの要点を抜き出しています", "Picking out the key points", "正在提取邮件要点", "Extrayendo los puntos clave", "メールの要点", "key points", "邮件要点", "puntos clave"],
    [/営業メールの要点を日本語にする/, "メールの要点を日本語にしています", "Summarizing the messages", "正在整理邮件要点", "Resumiendo los mensajes", "メールの要点", "key points", "邮件要点", "puntos clave"],
    [/海外の相手1社に送るメールを作る/, "送るメールの文を作っています", "Writing the message", "正在撰写邮件", "Redactando el mensaje", "メールの文", "message", "邮件", "mensaje"],
    [/海外の会社の公開の窓口を調べる/, "相手の会社の窓口を調べています", "Finding the company's contact", "正在查询对方公司窗口", "Buscando el contacto de la empresa", "窓口の調べ", "contact check", "窗口查询", "consulta de contacto"],
    [/あなたは文章から数字を読み取る係/, "目標を読み取っています", "Reading your goal", "正在读取目标", "Leyendo su objetivo", "目標の読み取り", "goal", "目标读取", "objetivo"],
    [/「道筋（ロードマップ）」を/, "目標までの道筋を考えています", "Building your roadmap", "正在制定路线图", "Preparando su hoja de ruta", "目標までの道筋", "roadmap", "路线图", "hoja de ruta"],
    [/「自分から」出す提案/, "次の提案を考えています", "Preparing a suggestion", "正在准备建议", "Preparando una sugerencia", "次の提案", "suggestion", "建议", "sugerencia"],
    [/^v110must¦/, "商品の種類を見分けています", "Identifying the product type", "正在判断商品种类", "Identificando el tipo de producto", "商品の種類の判定", "product type", "商品种类判断", "tipo de producto"],
    [/見積交渉を、以下の事実だけで/, "見積の交渉を進めています", "Negotiating the quotes", "正在协商报价", "Negociando las cotizaciones", "見積の交渉", "quote talks", "报价协商", "negociación"],
    [/物流レート表の読み取り専門家/, "レート表を読み取っています", "Reading the rate table", "正在读取费率表", "Leyendo la tabla de tarifas", "レート表の読み取り", "rate table", "费率表读取", "tabla de tarifas"],
    [/直近1〜2か月の物流情勢/, "物流の状況を調べています", "Checking shipping conditions", "正在查询物流情况", "Consultando la situación logística", "物流の状況", "shipping conditions", "物流情况", "situación logística"],
    [/誤って登録された値の一覧/, "登録の直し方を考えています", "Working out corrections", "正在思考登记的更正", "Pensando las correcciones", "登録の直し方", "corrections", "登记更正", "correcciones"],
    [/英語表記を1つだけ返して|正式な英語の商品名を1つ提案/, "英語の名前を考えています", "Suggesting the English name", "正在拟定英文名称", "Proponiendo el nombre en inglés", "英語の名前", "English name", "英文名称", "nombre en inglés"],
    [/¦接続テストです/, "AIのつながりを確かめています", "Testing the AI connection", "正在测试 AI 连接", "Probando la conexión con la IA", "つながりの確認", "connection test", "连接测试", "prueba de conexión"],
    [/発注書（Purchase Order/, "注文書を読み取っています", "Reading the purchase order", "正在读取订单", "Leyendo la orden de compra", "注文書の読み取り", "purchase order", "订单读取", "orden de compra"],
    [/添付資料の(?:内容|本文)を|商社の資料読み取り専門家/, "資料の中身を読み取っています", "Reading your file", "正在读取资料内容", "Leyendo su archivo", "資料の読み取り", "file reading", "资料读取", "lectura del archivo"],
    [/^card¦/, "名刺を読み取っています", "Reading the business card", "正在读取名片", "Leyendo la tarjeta", "名刺の読み取り", "business card", "名片读取", "tarjeta"],
    [/^extract¦|¦この書類に書いてある文字を/, "書類を読み取っています", "Reading the document", "正在读取文件", "Leyendo el documento", "書類の読み取り", "document reading", "文件读取", "lectura del documento"],
    [/¦=== 目的 ===\s*「[\s\S]{0,220}?の販売先国を/, "売る国の候補を分析しています", "Comparing candidate countries", "正在分析候选国家", "Comparando países candidatos", "売る国の分析", "country analysis", "候选国家分析", "análisis de países"],
    [/^heavy¦[\s\S]*?(?:一流のB2B営業資料ライターです|営業資料の見出しと強みの文を書いてください)/, "営業資料の文章を書いています", "Writing the sales deck", "正在撰写营销资料", "Escribiendo la presentación", "営業資料の作成", "sales deck", "营销资料制作", "presentación"],
    [/¦あなたは厳格なファクトチェッカーです/, "営業資料の事実を確かめています", "Checking the deck's facts", "正在核对营销资料", "Comprobando la presentación", "営業資料の作成", "sales deck", "营销资料制作", "presentación"],
    [/¦次のJSONの値のうち日本語の部分だけを/, "営業資料の文を訳しています", "Translating the sales deck", "正在翻译营销资料", "Traduciendo la presentación", "営業資料の作成", "sales deck", "营销资料制作", "presentación"],
    [/=== (?:この案件の情報（回答の前提にすること）|お客様の質問|質問の内訳|案件（荷主から共有）|出力の上限で途中で切れた)|の社内AI「AI物流マン」|荷主の担当者からの物流見積についての相談に/, JC[1], JC[2], JC[3], JC[4], JC[5], JC[6], JC[7], JC[8]],

    [/¦あなたは海外バイヤー向け商品訴求のプロ/, "商品の強みを提案しています", "Suggesting product strengths", "正在整理商品优势", "Proponiendo puntos fuertes", "商品の強みの提案", "product strengths", "商品优势", "puntos fuertes"],
    [/¦海外バイヤーへの新規開拓メールを/, "件名と本文を作成しています", "Writing the subject and message", "正在撰写主题和正文", "Redactando asunto y mensaje", "メールの文", "message", "邮件", "mensaje"],
    [/¦次の海外バイヤー向け営業メールを、同じ言語のまま/, "文面を推敲しています", "Polishing the text", "正在润色文字", "Puliendo el texto", "文面の手直し", "text polishing", "文字润色", "revisión del texto"],
    [/^rp¦|¦海外バイヤーとの下記やり取りに対する、次の返信案|¦あなたはAI商社マン（総合商社20年の輸出営業のプロ）/, "返信案とアドバイスを作成しています", "Drafting a reply with advice", "正在拟写回复和建议", "Preparando respuesta y consejos", "返信案", "reply draft", "回复草稿", "borrador de respuesta"],
    [/¦あなたはAI商社マン。日本のサプライヤー（自社）と海外バイヤーのやり取りを読み、現在の交渉ステータス/, "交渉ステータスを判定しています", "Checking the negotiation status", "正在判断谈判状态", "Evaluando la negociación", "交渉の状況", "negotiation status", "谈判状态", "estado de la negociación"],
    [/のバイヤー担当者です。日本のサプライヤーからの下記メールに/, "体験用の模擬返信を作成しています", "Writing a practice reply", "正在生成体验用回复", "Escribiendo una respuesta de prueba", "体験用の返信", "practice reply", "体验用回复", "respuesta de prueba"],
    [/¦ユーザーが手動登録した海外Buyer情報を検証/, "相手の会社を確かめています", "Checking the company", "正在核实对方公司", "Verificando la empresa", "相手の会社の確認", "company check", "对方公司核实", "verificación de la empresa"],
    [/¦=== 実行中のタスク ===/, "タスクの次の一歩を考えています", "Thinking of the next step", "正在思考任务的下一步", "Pensando el siguiente paso", "タスクの次の一歩", "next step", "下一步", "siguiente paso"],
    [/海外バイヤーの商談が失注になりました/, "失注の記録の下書きを作っています", "Drafting the lost-deal record", "正在起草失单记录", "Preparando el registro de la pérdida", "失注の記録の下書き", "lost-deal draft", "失单记录草稿", "borrador del registro"],
    [/営業資料用の素材をJSONのみで抽出|¦次の公式サイトの本文だけを根拠に/, "公式サイトの中身を読み取っています", "Reading the website", "正在读取官网内容", "Leyendo el sitio web", "公式サイトの読み取り", "website reading", "官网读取", "lectura del sitio web"]];
  let JL = null, JD = null; const ait = () => (typeof AIT !== "undefined" && AIT && Array.isArray(AIT.items) ? AIT.items : []);
  V.jobOf = (q, o) => {
    const t = String(q || ""), s = String((o && o.task) || "") + "¦" + String((o && o.sys) || "").slice(0, 700).replace(/¦/g, "") + "¦" + t.slice(0, 1500) + (t.length > 1500 ? "\n" + t.slice(-700) : "");
    return (o && o.label ? null : JB.find((x) => x[0].test(s))) || null;
  };
  const jobNow = () => { const L = ait(), x = L[L.length - 1]; return (on("job") && x && x.u26j) || null; };


  function chatMark(it, q) {
    if (it.v119aiw || it.v120aiw) return; const A = W.V119AIW, B = W.V120AIW, D = B && B.dw;
    const d = D && Array.isArray(D.L) && D.think && B.on && B.on("think") ? D.L.filter((x) => !x.aiEnd && x.q0 && q.indexOf(x.q0) >= 0).pop() : null;
    if (d) { D.think.set(it.id, d); (d.think = d.think || []).push(it.id); it.v120aiw = 1; it.v119aiw = 1; it.v68k = "chat"; if (B.thinkHide) B.thinkHide(); cnt("jobC"); return; }
    const e = A && A.on && A.on("think") && A.chatIds && typeof A.matchQ === "function" ? A.matchQ(q, true)[0] : null;
    if (e) { A.chatIds.set(it.id, e); (e.think = e.think || []).push(it.id); it.v119aiw = 1; it.v68k = "chat"; if (A.thinkHide) A.thinkHide(); cnt("jobC"); }
  }
  function jobWrap() {
    const l0 = W.aiThinkLabel, s0 = W.aiThinkStart, e0 = W.aiThinkEnd; if ([l0, s0, e0].some((f) => typeof f !== "function") || l0.__u26job) return;
    const l = function (q, o) { const r = l0.apply(this, arguments); try { JL = { q: String(q || ""), l: String(r), j: V.jobOf(q, o) }; } catch (e) { JL = null; err("jobL", e); } return r; };
    const s = function (t) {
      const id = s0.apply(this, arguments);
      try {
        const n = JL; JL = null; const it = on("job") ? ait().find((x) => x && x.id === id) : null; if (it && n && n.l === String(t)) chatMark(it, n.q); const j = it ? (it.v119aiw || /^ご質問の答えを準備しています/.test(String(t || "")) ? JC : n && n.l === String(t) ? n.j : null) : null;
        if (j) { it.u26j = j; it.label = j[1]; cnt("job"); if (typeof W.aiThinkPaint === "function") W.aiThinkPaint(); }
        [60, 700].forEach((ms) => setTimeout(progs, ms));
      } catch (e) { err("jobS", e); }
      return id;
    };
    const e = function (id) {
      try { const it = ait().find((x) => x && x.id === id); if (it && Date.now() - (it.v68at || it.at || Date.now()) >= ((W.V107AI && W.V107AI.DONE_MIN) || 20000) && it.v68k !== "deck") JD = it.u26j || null; } catch (x) { err("jobE", x); }
      return e0.apply(this, arguments);
    };
    [[l0, l], [s0, s], [e0, e]].forEach((x) => { copyKeys(x[0], x[1]); x[1].__u26job = 1; }); W.aiThinkLabel = l; W.aiThinkStart = s; W.aiThinkEnd = e;
  }



  const PRT = [/(?:数秒|\d+(?:秒|分)?)[〜～]\d+(?:秒|分半|分)/, /\d+(?:\.\d+)?(?:\s?(?:s|sec|seconds|min|minutes))?\s?[–-]\s?\d+(?:\.\d+)?\s?(?:seconds|sec|s|minutes|min)\b/, /(?:数秒|几秒|\d+(?:秒|分钟|分)?)[〜～–-]\d+(?:秒|分半钟|分半|分钟|分)/, /\d+(?:,\d+)?(?:\s?(?:s|min))?\s?[–-]\s?\d+(?:,\d+)?\s?(?:s|min|segundos|minutos)\b/];
  function progs() {
    if (!on("prog")) return;
    try {
      $$("#well .spin, #pn .spin").forEach((s) => {
        const p = s.parentElement; if (!p || p.closest(".v97td, button")) return; if (p.classList.contains("nn") && !p.dataset.kqn) { p.dataset.kqn = "1"; cnt("prog"); }
        const L = ait(), it = L[L.length - 1]; if (p.__u26pt || !it || !it.v68k || it.v68k === "deck" || typeof W.v68tRange !== "function" || !W.V107AI || typeof W.V107AI.est !== "function") return;
        if (rep(p, PRT[LI()], () => M("目安 ", "usually ", "预计 ", "normalmente ") + W.v68tRange(W.V107AI.est(it.v68k)))) p.__u26pt = 1;
      });
    } catch (e) { err("prog", e); }
  }
  { const R = W.RDX, o = R && R.after; if (typeof o === "function" && !o.__u26prog) { const f = function () { progs(); return o.apply(this, arguments); }; copyKeys(o, f); f.__u26prog = 1; R.after = f; } }

  const TDN = [/本日のAI調査はまだありません/, /No AI research yet today/, /今日尚无AI调查/, /Aún no hay investigación de IA hoy/];
  function tdBusy(w) {
    const b = $('[data-onclick="todayRefresh()"]', w), run = !!W.__tdBusy; if (!b) return;
    if (run && b.__u26td == null) { b.__u26td = b.innerHTML; b.innerHTML = ""; b.append(M("調査中…", "Researching…", "调查中…", "Investigando…")); b.setAttribute("data-noi18n", "1"); b.classList.add("u26-tdrun"); b.setAttribute("aria-disabled", "true"); }
    else if (!run && b.__u26td != null) { b.innerHTML = b.__u26td; b.__u26td = null; b.removeAttribute("data-noi18n"); b.classList.remove("u26-tdrun"); b.removeAttribute("aria-disabled"); }
    if (run) rep(w, TDN[LI()], () => M("いま、AIが調べています", "The AI is researching now", "AI 正在调查", "La IA está investigando ahora"));
  }
  { const o = W.todayRefresh; if (typeof o === "function" && !o.__u26td) { const f = function () { if (on("say") && W.__tdBusy && typeof W.toast === "function") { W.toast(M("いま、AIが調べています。終わるまで、このままお待ちください", "The AI is already researching. Please wait until it finishes", "AI 正在调查，请等待完成", "La IA ya está investigando. Espere a que termine")); return; } return o.apply(this, arguments); }; copyKeys(o, f); f.__u26td = 1; W.todayRefresh = f; } }
  const TL = [[/すべてのタスクを見る（(\d+)件）/, "終わっていないタスクを見る（$1件）"], [/See all tasks \((\d+)\)/, "See unfinished tasks ($1)"], [/查看全部任务（(\d+)件）/, "查看未完成的任务（$1件）"], [/Ver todas las tareas \((\d+)\)/, "Ver las tareas pendientes ($1)"]];
  const GF = [["ギフトの発注は9月上旬が締切です", "ギフトの発注は、まもなく締切です"], ["Gift orders close in early September", "Gift orders close soon"], ["礼品订单截止于9月上旬", "礼品订单即将截止"], ["Los pedidos de regalo cierran a principios de septiembre", "Los pedidos de regalo cierran pronto"]];
  function say(k, w) {
    const i = LI();
    if (k === "task") $$(".k-link", w).forEach((e) => rep(e, TL[i][0], TL[i][1]));
    if (k === "today") tdBusy(w);
    if (k === "cty" && !i) $$('section.k-card.warm .k-h h2 > [data-z7up^="b8-c8"]', w).forEach((e) => relabel(e, (s) => s.replace(/^STEP 0\d [^：:]+[：:]\s*/, "")));
    if (k === "ops:reg" && !i) $$('div.v54r-hs li span.nn > [data-v118zh="reg-hs-why"]', w).forEach((c) => {
      const n = c.nextSibling; if (!n || (n.nodeType === 1 && n.hasAttribute("data-v118zh"))) return; const b = c.cloneNode(false); c.after(b); while (b.nextSibling) b.append(b.nextSibling);
    });
    if (k === "deal") {
      $$("[data-v101-deal-box] .v101d-tag", w).forEach((e) => rep(e, /・$/, ""));
      const cm = (m, a, b) => a + Number(b).toLocaleString("en-US");
      const bx = $("[data-v101-deal-box]", w); if (bx && !bx.__u26mo) { bx.__u26mo = 1; new MutationObserver(() => { try { if (on("say") && bx.isConnected && key() === "deal") say("deal", w); } catch (e) { err("dealMo", e); } }).observe(bx, { childList: true }); }
      $$("[data-v101-deal-box] .v101d-dl li > span", w).forEach((e) => { rep(e, /^([^　]*　[A-Z]{0,3} ?)(\d{4,})(?=(?:\.\d+)?(?: ?\/|　))/, cm); rep(e, /^([^　]*　[^　]*　)(\d{4,})(?=[^\d\s　.\-])/, cm); if (!i) rep(e, /(\d) \/ (?=\S)/g, "$1\u00a0/\u00a0"); });
    }
    if (k === "deal") { $$("[data-v101-deal-tag]", w).forEach((e) => relabel(e, NOC)); if (!i) $$("[data-v101-deal-box] .v101d-nums small", w).forEach((e) => rep(e, /うち送った (\d+)社/, "うち連絡した $1社")); }
    if (k === "dash:home") $$('[data-v113dash="scn"]', w).forEach((e) => relabel(e, (s) => s.replace(/\s*[（(](?:全社 )?\d+\s*(?:社|cos\.|家)?[）)]$/, "")));
    if (k === "ai" && !i) {
      const f = (s) => { const P = W.V118NUM && typeof W.V118NUM.setup === "function" ? W.V118NUM.setup() : null, X = P && P.extra && P.extra.length ? "・" + P.extra.join("・") : ""; return X && /^はじめの設定 \d+\/\d+　残り：/.test(s) && s.slice(-X.length) === X ? s.slice(0, -X.length) + "／そのほか：" + X.slice(1) : s; };
      $$('section.k-prepcard .k-prept [data-v120xn="ai-prep"]', w).forEach((e) => relabel(e, f));
    }
    if (k === "db" && !i) $$(".v101d-selsub", w).forEach((e) => rep(e, /（送った (\d+)社）/, "（連絡した $1社）"));
    if (k === "db") {
      const c = $("#bmThreadsCard", w), h = c && $("h3 > .p.on", c), b = c && $('[data-bmst="失注"]', c), n = b ? parseInt((txt(b).match(/[（(](\d+)[）)]/) || [])[1] || "0", 10) : 0; let e = c && $("h3 > .u26-lostn", c);
      if (h && n && !e) { e = D.createElement("small"); e.className = "u26-lostn"; e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); h.after(e); }
      if (e) setT(e, n ? F(M("（うち失注 {n}件）", " ({n} lost)", "（其中失单 {n} 条）", " ({n} perdidos)"), { n }) : "");
    }
    if (k === "ops:ord") {
      const L = ((dat() || {}).orders || []).filter(Boolean), nx = (o) => o.od === "作成待ち", c = (f) => L.filter(f).length, pre = c(nx), sm = c((o) => !nx(o) && /サンプル/.test(String(o.st || ""))), paid = c((o) => /入金済/.test(String(o.pay || ""))), num = (e) => parseInt(txt(e).replace(/[^\d]/g, ""), 10);
      if (pre) $$(".g3:not(.v56dockpi)", w).forEach((g) => {
        const P = Array.from(g.children).map((e) => [".lbl", ".kv", ".kd"].map((q) => $(":scope > " + q, e))); if (P.length !== 3 || P.some((x) => x.some((e) => !e))) return;
        if (!g.__u26ord) { if (num(P[0][1]) !== L.length || num(P[2][1]) !== pre) return; g.__u26ord = 1; }
        const wr = (e, t) => { e.setAttribute("data-noi18n", "1"); setT(e, t); };
        wr(P[0][1], F(M("{n}件", "{n}", "{n} 条", "{n}"), { n: L.length - pre }));
        wr(P[0][2], [sm ? F(M("うちサンプルの注文 {n}件", "incl. {n} sample order", "其中样品订单 {n} 条", "incl. {n} pedido de muestra"), { n: sm }) : "", F(M("入金済 {n}件", "{n} paid", "已收款 {n} 条", "{n} cobrado"), { n: paid })].filter(Boolean).join(M("・", " · ", "・", " · ")));
        wr(P[2][0], M("受注の前（見積・交渉中）", "Before the order (quoting or negotiating)", "接单前（报价・洽谈中）", "Antes del pedido (cotización o negociación)"));
      });
    }
    if (k === "dash:rep") {
      { const q = $$(".ddc", w).find((x) => /dashDrill\('fb'\)/.test(x.getAttribute("data-onclick") || "")), g = q && q.parentElement; if (g && g.children.length === 5) tog(g, "u26-k5", txt(g.children[2]).length > 60); }
      let per = false, smp = false; try { per = !!(DASH.from || DASH.to); smp = PID !== "custom"; } catch (e) { per = false; }
      const c = per ? $$(".ddc", w).find((x) => /dashDrill\('orders'\)/.test(x.getAttribute("data-onclick") || "")) : null, n = c && $(".kv", c), d = c && $(".kd", c);
      if (n && d && parseInt(txt(n).replace(/[^\d]/g, ""), 10) === 0) { d.setAttribute("data-noi18n", "1"); setT(d, smp ? M("この期間の受注はありません（見本は、納期の日付で数えています）", "No orders in this period (samples are counted by delivery date)", "该期间没有订单（样本按交货日期统计）", "Sin pedidos en este periodo (las muestras se cuentan por fecha de entrega)") : M("この期間の受注はありません", "No orders in this period", "该期间没有订单", "Sin pedidos en este periodo")); }
      rep(w, GF[i][0], GF[i][1]);
    }
  }


  try { const r = ((W.V120ZX && W.V120ZX.R) || []).find((x) => x && x.id === "ct-all"); if (r && r.re instanceof RegExp && on("say") && !r.re.test("（全業種 1〜2社）")) r.re = /（全業種\s*[\d,]+(?:\s*[〜～–-]\s*[\d,]+)?\s*社）/; } catch (e) { err("ctAll", e); }





  const dec = (v) => { const t = String(v == null ? "" : v).normalize("NFKC").trim(); return !/^[\d.,\s]+$/.test(t) ? String(v == null ? "" : v) : /^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(t) ? t.replace(/\./g, "").replace(",", ".") : /^(\d+,\d{1,2}|0,\d+)$/.test(t) ? t.replace(",", ".") : t; };
  const decFix = (e) => { const i = e.target; if (!on("dec") || !i || !i.matches || i.type === "number" || !i.matches('input[inputmode="decimal"],input[inputmode="numeric"]')) return; const a = i.value, b = dec(a); if (b !== a) { i.value = b; cnt("dec"); i.dispatchEvent(new Event("input", { bubbles: true })); } };
  V.dec = dec; D.addEventListener("change", decFix, true); D.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) decFix(e); }, true);
  const num1 = (v) => { const n = parseFloat(dec(v).replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/\s/g, "")); return isFinite(n) && n > 0 ? n : 0; };
  function dimCalc(b) {
    if (!on("dim") || !b || !b.isConnected) return;
    const g = (f) => { const e = b.querySelector(`[data-f="${f}"]`); return e ? e.value : ""; }, m3 = (l, w, h, u) => { const k = g(u) === "cm" ? 0.01 : 0.001, a = num1(g(l)), c = num1(g(w)), d = num1(g(h)); return a && c && d ? a * c * d * k * k * k : 0; };
    const vu = m3("ul", "uw", "uh", "du"), vc = m3("cl", "cw", "ch", "cu"), n = num1(g("cn")), wu = num1(g("ug")) * (g("ugu") === "g" ? 0.001 : 1), wc = num1(g("cg")) * (g("cgu") === "g" ? 0.001 : 1);
    const fx = (v) => (v >= 0.1 ? v.toFixed(2) : v >= 0.001 ? v.toFixed(3) : v.toFixed(5)), kg = (v) => String(Math.round(v * 100) / 100);
    const L = [], W1 = [];
    if (vc) L.push(F(M("外装1箱の容積：{v} m³", "Volume of one carton: {v} m³", "每箱体积：{v} m³", "Volumen de una caja: {v} m³"), { v: fx(vc) }) + (n ? F(M("（{n}個入り）", " ({n} pcs)", "（{n}个装）", " ({n} uds.)"), { n }) : ""));
    if (vc && vu && vc < vu * 0.98) W1.push(M("外装が単品より小さくなっています。数字と単位（mm・cm）を確かめてください。", "The carton is smaller than one unit. Please check the numbers and units (mm/cm).", "外箱比单品还小，请确认数字和单位（mm・cm）。", "La caja es más pequeña que una unidad. Revise los números y las unidades (mm/cm)."));
    else if (vc > 6) W1.push(M("1箱としては大きすぎます。単位（mm・cm）を確かめてください。", "This is too large for one carton. Please check the unit (mm/cm).", "作为一箱过大，请确认单位（mm・cm）。", "Es demasiado grande para una caja. Revise la unidad (mm/cm)."));
    if (wc && wu && wc < wu * (n || 1) * 0.98) W1.push(F(M("1箱の重さ（{a} kg）が、中身の重さ（{b} kg）より軽くなっています。数字と単位（kg・g）を確かめてください。", "One carton ({a} kg) is lighter than its contents ({b} kg). Please check the numbers and units (kg/g).", "每箱重量（{a} kg）比内容物（{b} kg）还轻，请确认数字和单位（kg・g）。", "Una caja ({a} kg) pesa menos que su contenido ({b} kg). Revise los números y las unidades (kg/g)."), { a: kg(wc), b: kg(wu * (n || 1)) }));
    let e = b.querySelector(".u26-vol"); if (!L.length && !W1.length) { if (e) e.remove(); return; }
    if (!e) { e = mk("div", "u26-vol"); e.setAttribute("role", "status"); const at = b.querySelector(".v101dim-msg") || b.querySelector(".v101dim-btns"); if (!at) return; at.before(e); cnt("dim"); }
    const sig = L.concat(W1).join("|"); if (e.__sig === sig) return; e.__sig = sig; e.textContent = "";
    L.forEach((t) => e.appendChild(mk("p", "", t))); W1.forEach((t) => e.appendChild(mk("p", "u26-volw", t)));
  }
  ["focusin", "input", "change"].forEach((n) => D.addEventListener(n, (ev) => { try { const b = ev.target && ev.target.closest ? ev.target.closest(".v101dim") : null; if (b) dimCalc(b); } catch (e) { err("dim", e); } }, true));




  function guard() {
    const d = D.getElementById("dO"); if (!d || d.__u26g) return;
    d.__u26g = 1; const f = Element.prototype.insertAdjacentElement;
    d.insertAdjacentElement = function (pos, e) {
      try {
        if (on("loop") && pos === "beforebegin" && e && e.matches && e.matches("[data-v104-deal-pi]") && e.parentNode === this.parentNode) {
          const n = e.nextElementSibling; if (n && n.matches("[data-v105-deal-pi]") && n.nextElementSibling === this) { cnt("loop"); return e; }
        }
      } catch (x) { err("guard", x); }
      return f.apply(this, arguments);
    };
  }



  const dTx = Object.getOwnPropertyDescriptor(Node.prototype, "textContent"), TMK = ".v119zw-tm";

  function calmTip() {
    D.querySelectorAll("#rdjny .k-jny-st[data-jnys]").forEach((b) => {
      if (!b.__z8aT || b.__u26t) return; b.__u26t = 1; const sa = Element.prototype.setAttribute; let in1 = 0;
      b.setAttribute = function (k, v) {
        if (k !== "title" || !on("loop")) return sa.apply(this, arguments);
        if (in1) { if (this.getAttribute("title") !== String(v)) sa.call(this, k, v); return undefined; }
        in1 = 1; try { this.title = v; } finally { in1 = 0; } return undefined;
      };
    });
  }
  function calmTerm() {
    $$("#well [data-v104-deal-pi]>span,#well [data-v105-deal-pi],#well " + TMK).forEach((x) => {
      const e = x.matches(TMK) ? x.parentElement : x; if (!e || e.__u26c || Object.getOwnPropertyDescriptor(e, "textContent")) return;
      e.__u26c = 1;
      Object.defineProperty(e, "textContent", { configurable: true, set(v) { dTx.set.call(e, v); }, get() {
        if (!on("loop") || !e.querySelector(TMK)) return dTx.get.call(e);
        const w = D.createTreeWalker(e, 4); let n, s = ""; while ((n = w.nextNode())) if (!n.parentElement.closest(TMK)) s += n.data; return s;
      } });
    });
  }



  const MV = new WeakMap(), LESS = ".z6-one,.v116s-box"; let WL = null;
  function still(e) {
    try {
      if (!on("loop") || !e || e.nodeType !== 1 || e.parentNode !== WL) return false;
      const t = Date.now(), k = key() + "|" + LI(); let m = MV.get(e); if (!m || m.k !== k) { m = { k, L: [], stop: false }; MV.set(e, m); }
      if (m.stop) return true;
      m.L.push(t); while (t - m.L[0] > 9000) m.L.shift();
      V.mvMax = Math.max(V.mvMax || 0, m.L.length);
      if (m.L.length < (e.matches(LESS) ? 5 : 7)) return false;
      m.stop = true; cnt("wellStop"); V.stopped = (e.id ? "#" + e.id : "." + String(e.className).split(" ")[0]) + " " + k; return true;
    } catch (x) { err("still", x); return false; }
  }
  function guardWell() {
    const w = D.getElementById("well"); if (!w || w === WL) return; WL = w;
    if (!w.__u26w) {
      w.__u26w = 1; const P = Node.prototype, ib = P.insertBefore, ap = P.appendChild;
      w.insertBefore = function (e) { return still(e) ? e : ib.apply(this, arguments); };
      w.appendChild = function (e) { return still(e) ? e : ap.apply(this, arguments); };
    }
    if (guardWell.done) return; guardWell.done = true;
    ["after", "before"].forEach((n) => { const f = Element.prototype[n]; Element.prototype[n] = function (e) { if (this.parentNode === WL && WL && arguments.length === 1 && still(e)) return undefined; return f.apply(this, arguments); }; });
    const ia = Element.prototype.insertAdjacentElement; Element.prototype.insertAdjacentElement = function (pos, e) { const q = String(pos).toLowerCase(); if (WL && ((this.parentNode === WL && (q === "beforebegin" || q === "afterend")) || (this === WL && (q === "afterbegin" || q === "beforeend"))) && still(e)) return e; return ia.apply(this, arguments); };
    const pp = Element.prototype.prepend; Element.prototype.prepend = function (e) { if (this === WL && arguments.length === 1 && still(e)) return undefined; return pp.apply(this, arguments); };
  }


  function decoStep(d) {
    try {
      if (!d || !d.isConnected) return;
      const go = !!$(".v110m-sgo", d) || !!$('[data-v112s="hwsgo"],[data-v112s="hwnext"]', d), no = on("stepw") && !!$(".v110m-save", d) && !$(".v110m-in", d) && (go || !!$(".v110m-next", d));
      tog(d, "u26-noin", no); tog(d, "u26-nogo", no && !go);
    } catch (e) { err("stepw", e); }
  }
  function hookStep() {
    const d = $("dialog.v110m-sdlg"); if (!d || d.__u26s) return;
    d.__u26s = 1; decoStep(d);
    try { let t = 0; new MutationObserver(() => { if (t) return; t = setTimeout(() => { t = 0; decoStep(d); }, 0); }).observe(d, { childList: true, subtree: true }); } catch (e) { err("stepwMo", e); }
  }


  W.addEventListener("click", (e) => {
    try {
      const b = on("stepw") && e.target && e.target.closest ? e.target.closest('dialog.v110m-sdlg [data-v112s="hwsgo"]') : null; if (!b) return;
      const d = b.closest("dialog"), c = (b.closest(".v112s-bar") || {}).__c, s = c && c.nextSgo && c.nextSgo.sgo, t = s && s.isConnected && d.contains(s) ? s : $(".v110m-sgo.v112s-next", d) || $(".v110m-sgo", d); if (!t) return;
      e.preventDefault(); e.stopImmediatePropagation(); cnt("sgo"); t.click();
    } catch (x) { err("sgo", x); }
  }, true);


  const OWN = ["item", "cty", "ops:reg", "deck", "db", "deal", "ops:doc"], S7 = /^ops:(doc|ship|ord|file)$/;
  const mine = (i, k) => k === OWN[i] || (i === 6 && S7.test(k)) || (i === 0 && k === "up");
  const SNM = { item: ["商品情報", "Product info", "商品信息", "Producto"], up: ["商品情報を登録", "Register product", "登记商品信息", "Registrar producto"], cty: ["販売先国の選定", "Target countries", "选择销售国", "Países"], "ops:reg": ["規制を調べる", "Regulations", "查法规", "Normativa"], deck: ["外国語 営業資料", "Sales deck", "外语营业资料", "Presentación"], db: ["AIバイヤー開拓・拠点", "Find buyers", "开拓买家", "Compradores"], deal: ["商談・バイヤー", "Deals", "商谈・买家", "Negocios"], "ops:doc": ["書類をつくる", "Documents", "制作单据", "Documentos"], "ops:ship": ["出荷を進める", "Shipping", "推进出货", "Envíos"], "ops:ord": ["受注・請求・入金", "Orders and payment", "订单・请款・收款", "Pedidos y cobros"], msg: ["やりとり", "Messages", "往来", "Mensajes"], legal: ["契約書関連", "Contracts", "合同相关", "Contratos"] };
  V.scr = SNM;
  const nmOf = (k) => (SNM[k] ? M.apply(null, SNM[k]) : "");
  const pad = (n) => ("0" + n).slice(-2);
  let ST = null, EL = null, TM = [], acted = 0;
  const act = () => { acted = Date.now(); };
  ["wheel", "touchmove", "keydown"].forEach((n) => W.addEventListener(n, act, { capture: true, passive: true }));
  W.addEventListener("pointerdown", (e) => { if (e.clientX >= H.clientWidth) act(); }, { capture: true, passive: true });
  const jny = () => $("#rdjny");
  const barB = () => { const b = $("body > .bar, .bar"); if (!b || !b.getClientRects().length) return 0; const c = getComputedStyle(b); return /fixed|sticky/.test(c.position) ? (parseFloat(c.top) || 0) + b.getBoundingClientRect().height : 0; };
  const offTop = () => { const j = jny(); return !vis(j) || j.getBoundingClientRect().bottom < barB() + 24; };
  let PT = 0;
  const drop = () => { if (EL) { EL.remove(); EL = null; } if (PT) { clearInterval(PT); PT = 0; } tog(H, "u26-stepon", false); H.style.removeProperty("--u26stepb"); };
  function stepOff() { TM.forEach(clearTimeout); TM = []; ST = null; drop(); }
  V.stepOff = stepOff;
  function facts() {
    const R = W.RDX && W.RDX._jny, s = ST && R && R.S && R.S[ST.i]; if (!s) return null;
    const lack = (s.it || []).filter((x) => x && !x.ok);
    return { no: s.no || ST.i + 1, nm: (W.U26HOME && W.U26HOME.step ? W.U26HOME.step(ST.i) : "") || txt($(`#rdjny .k-jny-st[data-jnys="${ST.i}"] .k-jny-nl`)) || String(s.nm || ""), lack, tot: (s.it || []).length };
  }

  const short = (t) => { let a = String(t || "").trim(); if (a.length > 22) a = a.replace(/（[^（）]*）/g, "").trim() || a; if (a.length > 24) { const m = /^(.{8,22}?)(と、|、)/.exec(a); if (m && !/(?:[がてでしばず]|ので|から|ため|のに|けど|あと|時)$/.test(m[1])) a = m[1] + "など"; } return a; };

  function lackLine(p, first, more, tail) {
    const L = M(["の足りないもの：「", "」", "ほか{n}件"], [" still needs: “", "”", " and {n} more"], ["还缺：“", "”", "等，另有 {n} 项"], [" necesita: «", "»", " y {n} más"]);
    p.appendChild(mk("span", "", L[0])); const it = D.createElement("span"); it.className = "u26-stepi"; it.textContent = first; it.setAttribute("data-noterm", "1"); p.appendChild(it);
    const n = more > 0 ? F(L[2], { n: more }) : "", nb = n && LI() % 2 === 0;
    p.appendChild(mk("span", "", L[1] + (nb ? "" : n + tail))); if (nb) { p.appendChild(mk("span", "u26-nb", n)); if (tail) p.appendChild(mk("span", "", tail)); }
  }
  const open1 = (e) => { e.removeAttribute("data-noi18n"); return e; };
  const isMu = (x) => { try { return !!(W.U26WAY && W.U26WAY.isMust && W.U26WAY.isMust(x)); } catch (e) { return false; } };

  function headUp() {
    if (!ST || acted >= ST.at || key() !== OWN[ST.i]) return;
    const h = $("#well > .rd-hero") || $("#well h1"); if (!vis(h)) return;
    const y = h.getBoundingClientRect().top + W.scrollY, to = y > W.innerHeight * 0.5 ? Math.max(0, Math.round(y - barB() - 12)) : 0;
    if (Math.abs(W.scrollY - to) > 24) { W.scrollTo(0, to); cnt("doneTop"); }
  }

  function itemGo() {
    const R = W.RDX && W.RDX._jny, s = ST && R && R.S && R.S[ST.i], j = s && Array.isArray(s.it) ? s.it.findIndex((x) => x && !x.ok) : -1, o = $('#rdjny [data-jnys][aria-expanded="true"]');
    const b = j >= 0 && o && +o.getAttribute("data-jnys") === ST.i ? $(`#rdjny [data-jnyi="${j}"]`) : null; if (!b) return false;
    b.click(); cnt("stepitem"); return true;
  }

  let RT = 0, OKT = 0;
  function stepAgain() { if (!ST || !EL || dwOpen() || $("dialog[open]") || Date.now() - ST.at < 4300) return; const a = EL.__sig; stepPaint(); if (EL && EL.__sig !== a) { cnt("stepAgain"); if (EL.classList.contains("u26-okst")) { const s = ST; clearTimeout(OKT); OKT = setTimeout(() => { if (ST === s && EL && EL.classList.contains("u26-okst")) stepOff(); }, 7000); } } }
  function stepPaint() {
    if (!ST || !on("step") || sp()) { stepOff(); return; }
    const f = facts(); if (!f) { stepOff(); return; }
    const k = key(), w = dwOpen();
    if (!ST.k1 && k !== "dash:home") ST.k1 = k;
    if (ST.k1 && k !== ST.k1 && Date.now() - ST.at > 3200) { stepOff(); return; }
    if (ST.k1 && k !== ST.k1) ST.k1 = k;
    const done = !f.lack.length;
    const mu = !done && isMu(f.lack[0]);
    if ((done || mu) && !w) headUp();
    if ((done && (w || !mine(ST.i, k))) || (k === "dash:home" && !w)) { drop(); return; }
    const first = done ? "" : short(String(f.lack[0].t || "").replace(/[（〔][^（）〔〕]*まだ[^（）〔〕]*[）〕]$/, ""));
    const here = mine(ST.i, k), more = f.lack.length - 1;
    const g0 = (!done && !mu && here && W.U26WAY && W.U26WAY.sw !== false && W.U26WAY.opt && W.U26WAY.opt.stepwin && f.lack[0].go) || {}, far = !!(g0.k && !mine(ST.i, g0.k) && nmOf(g0.k)), act1 = !!g0.act && typeof W[g0.act] === "function";
    if (w) { if (ST.clk) place(); else stepWin(f, first, more); return; }
    const sig = [ST.i, k, first, f.lack.length, mu, far, act1, LI()].join("|");
    if (!EL || EL.__sig !== sig) {
      if (EL) EL.remove();
      EL = open1(mk("div", "u26-step" + (done ? " u26-okst" : ""))); EL.id = "u26step"; EL.setAttribute("role", "status"); EL.__sig = sig;
      const p = open1(mk("p", "u26-stept"));
      p.appendChild(mk("b", "", "STEP " + pad(f.no) + " " + f.nm));
      if (done && ST.i === 4 && W.U26HOME && W.U26HOME.sw !== false && W.U26HOME.opt && W.U26HOME.opt.run5) p.appendChild(mk("span", "", M("　新しいバイヤーを、続けて探せます。", " You can keep looking for new buyers.", " 可以继续寻找新买家。", " Puede seguir buscando compradores.")));
      else if (done) p.appendChild(mk("span", "", F(M("は、そろっています（{n}項目）。", " is complete ({n} items).", "已齐全（{n} 项）。", " está completo ({n} puntos)."), { n: f.tot })));
      else lackLine(p, first, more, M("。", ". ", "。", ". "));
      if (!done && !mu && far) p.appendChild(mk("span", "u26-steph", F(M("入れる所は「{s}」の画面です。", "Fill it in on “{s}”.", "请在“{s}”页面填写。", "Complételo en «{s}»."), { s: nmOf(g0.k) })));
      else if (!done && !mu && !act1) p.appendChild(mk("span", "u26-steph", here ? M("この画面で入れられます。", "You can fill it in on this screen.", "可在此页面填写。", "Puede completarlo en esta pantalla.")
          : F(M("入れる所は、この「{s}」の画面です。", "Fill it in here, on “{s}”.", "请在此“{s}”页面填写。", "Complételo aquí, en «{s}»."), { s: nmOf(k) || txt($("#well h1")) })));
      const r = mk("span", "u26-stepb");
      if (mu) { const g = btn("btn u26-stepg", M("ここで入れる", "Fill it in here", "在此填写", "Completar aquí")), x0 = f.lack[0], n0 = ST.i + 1; g.addEventListener("click", () => { act(); try { W.U26WAY.openMust(n0, x0, g); } catch (e) { err("must", e); } }); r.appendChild(g); }
      if (far || act1) { const g = btn("btn u26-stepg", far ? F(M("「{s}」を開く", "Open “{s}”", "打开“{s}”", "Abrir «{s}»"), { s: nmOf(g0.k) }) : M("これをする", "Do this", "去做", "Hacerlo")); g.addEventListener("click", () => { act(); cnt("stepdo"); try { if (far) { stepOff(); W.RDX.goKey(g0.k); } else if (!itemGo()) W[g0.act](); } catch (e) { err("stepdo", e); } }); r.appendChild(g); }
      if (!here && nmOf(OWN[ST.i])) { const g = btn("btn g", F(M("「{s}」を開く", "Open “{s}”", "打开“{s}”", "Abrir «{s}»"), { s: nmOf(OWN[ST.i]) })); const to = OWN[ST.i]; g.addEventListener("click", () => { stepOff(); try { W.RDX.goKey(to); } catch (e) { err("go", e); } }); r.appendChild(g); }
      if (f.tot > 1) { const g = btn("btn g", M("この段の一覧を見る", "See this step’s list", "查看本步骤清单", "Ver la lista del paso")); g.addEventListener("click", () => { act(); W.scrollTo({ top: 0, behavior: "smooth" }); cnt("list"); }); r.appendChild(g); }
      const x = btn("u26-stepx", "×"); x.setAttribute("aria-label", M("この案内を閉じる", "Close this note", "关闭提示", "Cerrar aviso")); x.addEventListener("click", stepOff); r.appendChild(x);
      EL.append(p, r); D.body.appendChild(EL); cnt("step");
    }
    place(); dodge();
  }

  function stepWin(f, first, more) {
    drop(); const pn = D.getElementById("pn"), bar = pn && $(":scope > .v109p1-dwbar", pn); if (!pn || $(":scope > .u26-stepw", pn)) return;
    const p = open1(mk("p", "u26-stepw")); p.setAttribute("role", "status");
    p.appendChild(mk("b", "", "STEP " + pad(f.no) + " " + f.nm)); lackLine(p, first, more, M("。この窓で入れられます。", ". You can fill it in here.", "。可在此窗口填写。", ". Puede completarlo aquí."));
    if (bar) bar.after(p); else pn.prepend(p); cnt("stepw");
  }
  function place() {
    if (!EL) return;
    const a = $("#well"), r = vis(a) ? a.getBoundingClientRect() : { left: 0, width: W.innerWidth };
    const L = Math.max(12, Math.round(r.left)), Wd = Math.round(Math.min(r.width, W.innerWidth - L - 12)) - 64;

    const t = D.getElementById("v92miscTr"), q = t && !t.hidden && vis(t) && getComputedStyle(t).visibility !== "hidden" && +getComputedStyle(t).opacity > 0.05 ? t.getBoundingClientRect() : null;
    const up = q && q.top > W.innerHeight * 0.35 && q.left < L + Wd && q.right > L ? Math.round(W.innerHeight - q.top + 10) : 0; if (!PT) PT = setInterval(() => { if (EL) { place(); dodge(); } }, 900);
    const s = `left:${L}px;width:${Math.min(EL.__w || 9999, Math.max(280, Math.min(Wd, 1120)))}px` + (up ? `;bottom:${up}px` : ""); if (EL.getAttribute("style") !== s) { EL.setAttribute("style", s); if (up) cnt("stepUp"); }
    const no = dwOpen() || !!$("dialog[open]") || !offTop(); tog(EL, "u26-off", no); tog(H, "u26-stepon", !no);
    const v = no ? "0px" : EL.offsetHeight + (up || 16) - 4 + "px"; if (H.style.getPropertyValue("--u26stepb") !== v) H.style.setProperty("--u26stepb", v);
  }

  function dodge() {
    if (!EL || !EL.isConnected || EL.classList.contains("u26-off")) return;
    const r = EL.getBoundingClientRect(); if (!r.width) return; let x = 0;
    D.querySelectorAll("#well button,#well a").forEach((b) => {
      const q = b.getBoundingClientRect(); if (q.width < 60 || q.height < 28 || q.bottom <= r.top || q.top >= r.bottom || q.right <= r.left || q.left >= r.right || (x && q.left >= x)) return;
      const m = /^rgba?\((\d+), (\d+), (\d+)/.exec(getComputedStyle(b).backgroundColor); if (m && +m[1] > 215 && +m[2] > 85 && +m[2] < 180 && +m[3] < 90) x = q.left;
    });
    const w = Math.floor(x - r.left - 12); if (x && w >= 380 && w < r.width - 4) { EL.__w = w; cnt("stepDodge"); place(); }
  }
  let ps = 0;
  W.addEventListener("scroll", () => { if (!EL || ps) return; ps = requestAnimationFrame(() => { ps = 0; place(); }); }, { passive: true });
  W.addEventListener("click", (e) => {
    try {
      const b = on("step") && !sp() && e.target && e.target.closest ? e.target.closest("#rdjny .k-jny-st[data-jnys]") : null;
      if (!b && ST && e.isTrusted && !(e.target.closest && e.target.closest("#u26step"))) ST.clk = 1;
      if (!b) { if (EL && !e.target.closest("#u26step")) { if (e.isTrusted) act(); [90, 320].forEach((ms) => setTimeout(() => { if (EL) place(); }, ms));
        clearTimeout(RT); RT = setTimeout(() => { try { stepAgain(); } catch (x) { err("stepAgain", x); } }, 1900); } return; }
      stepOff(); if (W.U26HOME && W.U26HOME.moreNow) return;
      ST = { i: +b.getAttribute("data-jnys"), at: Date.now(), k1: "" };
      const R = W.RDX && W.RDX._jny, s = R && R.S && R.S[ST.i], L = s && Array.isArray(s.it) ? s.it : [], x1 = L.find((x) => x && !x.ok);
      if (L.length && OWN[ST.i] && (!x1 || isMu(x1))) { const j = x1 ? L.indexOf(x1) : 0; L[j] = Object.assign({}, L[j], { go: { k: OWN[ST.i], find: [] } }); cnt(x1 ? "mustGo" : "doneGo"); }
      TM = [700, 1300, 2100, 3000, 4200].map((ms) => setTimeout(() => { try { stepPaint(); } catch (x) { err("step", x); } }, ms));
    } catch (x) { err("stepClick", x); }
  }, true);


  const nz = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s・／/（）()「」\-_.]/g, "");
  const NAV = () => (W.V112NAV && typeof W.V112NAV.all === "function" ? W.V112NAV : null);

  function better(L, q) {
    const N = NAV(), A = N ? N.all() : [], G = M("商品", "Products", "商品", "Productos"), seen = {};
    const k = nz(q); if (!k) return L;
    const ofCo = (x, sub) => !x.co || sub.indexOf(nz(x.co).slice(0, 6)) >= 0, NTH = {}, isP = (it) => !!it && it.ic === "📦" && (it.g === "商品" || it.g === G);
    L = L.map((it) => {
      if (!isP(it)) return it;
      const t = nz(it.t), sub = nz(it.sub), C0 = A.filter((x) => nz(x.item) === t), C = C0.filter((x) => ofCo(x, sub));
      if (C0.length && !C.length) return it;
      let e = C[0];
      if (C.length > 1) {
        const g = t + "|" + nz(C[0].co), n = L.filter((y) => isP(y) && nz(y.t) === t && ofCo(C[0], nz(y.sub))).length, i = (NTH[g] = (NTH[g] || 0) + 1) - 1;
        e = C.find((x) => x.sku && sub.indexOf(nz(x.sku)) >= 0) || (n === C.length ? C[i] : null); if (!e) return Object.assign({}, it, { g: G });
      }
      const s = e ? [e.cur ? M("いま表示中", "Shown now", "当前显示", "En pantalla") : "", e.sku ? M("品番 ", "Code ", "货号 ", "Código ") + e.sku : "", e.co, e.cat, e.smp ? M("見本", "Sample", "样本", "Muestra") : ""].filter(Boolean).join("・") : it.sub;
      const id = t + "|" + nz(s); if (seen[id]) return null; seen[id] = 1;
      return Object.assign({}, it, { g: G, sub: s });
    }).filter(Boolean);
    const sc = (it) => { const t = nz(it.t); return it.ic === "📄" ? (t === k ? 0 : t.indexOf(k) === 0 ? 1 : t.indexOf(k) > 0 ? 2 : 4) : isP(it) ? 3 : 5; };
    const T = L.map((it, i) => ({ it, i, s: sc(it) })); T.sort((x, y) => x.s - y.s || x.i - y.i);
    const cut = T.some((x) => x.s < 3) && T.some((x) => x.s === 3), R = M("関係のある画面", "Related screens", "相关页面", "Pantallas relacionadas");
    return T.map((x) => (x.s === 4 && cut ? Object.assign({}, x.it, { g: R }) : x.it));
  }
  let PF = null;
  function wrapPal() {
    const p0 = W.uxPalItems; if (typeof p0 !== "function" || p0 === PF) return;
    const f = function (q) { let L = p0.apply(this, arguments); setTimeout(hintPal, 0); try { if (on("pal") && Array.isArray(L)) L = better(L, String(q || "")); } catch (e) { err("pal", e); } return L; };
    copyKeys(p0, f); PF = f; W.uxPalItems = f;
  }
  const own = () => { const N = NAV(); try { return !N || typeof N.shipper !== "function" || !!N.shipper(); } catch (e) { return true; } };
  function hintPal() {
    const i = D.getElementById("uxpq"); if (!i || !on("pal")) return;
    const N = NAV(), c = N ? N.all().find((x) => x.cur && x.sku) : null, p = F(M("画面・商品・品番・バイヤー・書類・メモを検索（例：{s}）", "Search screens, products, codes, buyers, documents, notes (e.g. {s})", "搜索页面・商品・货号・买家・单据・备忘（例：{s}）", "Buscar pantallas, productos, códigos, compradores, documentos (p. ej., {s})"), { s: (c && c.sku) || "TP-6204ZZ" });
    const p2 = W.innerWidth < 640 ? M("画面・商品・品番を検索", "Search", "搜索", "Buscar") : p;
    if (own() && i.placeholder !== p2) i.placeholder = p2;
    let x = $("#uxpal .u26-palx");
    if (!x && i.parentElement) { x = D.createElement("button"); x.type = "button"; x.className = "btn g u26-palx"; x.setAttribute("data-noi18n", "1"); x.setAttribute("data-noterm", "1"); x.addEventListener("click", () => { try { W.uxPalClose(); } catch (e) { err("palx", e); } }); i.after(x); cnt("palx"); }
    if (x) setT(x, M("閉じる", "Close", "关闭", "Cerrar"));
    const g = M("商品", "Products", "商品", "Productos"), h = $$("#uxpal .grp").find((e) => txt(e) === g);
    if (h && String(i.value || "").trim()) setT(h, M("商品（押すと、その商品に切り替わります）", "Products (opens that product)", "商品（点击后切换到该商品）", "Productos (cambia a ese producto)"));
  }
  let PW = { k: "", w: 0, v: false };
  function pal() {
    wrapPal(); if (!on("pal")) return;
    const s = D.getElementById("uxsearch"), t = s && $("span.hm", s);
    if (s) { const k = [W.innerWidth, LI(), D.body.className, !!t].join("|"); if (PW.k !== k || CALM) PW = { k, w: s.getBoundingClientRect().width, v: vis(t) }; }
    if (s) tog(s, "u26-hm", PW.v);
    if (t && !sp() && own()) { const w = PW.w; setT(t, w > 250 ? M("画面・商品・品番を検索", "Search screens, products, codes", "搜索页面・商品・货号", "Buscar pantallas, productos") : w > 170 ? M("品番も検索", "Search", "搜索", "Buscar") : M("検索", "Search", "搜索", "Buscar")); }
    hintPal();
  }


  const rep = (root, a, b) => {
    if (!root) return 0; let n = 0; const w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const x = w.currentNode, v = x.nodeValue, u = v.replace(a, b); if (u !== v) { x.nodeValue = u; n++; } } return n;
  };
  function gloss() {
    if (key() !== "gloss") return;
    const p = $("#well .v90glh p");
    if (p) setT(p, M("点線の言葉は、押すと説明が出ます。ここでは、言葉で探して読めます。", "Words with a dotted underline show an explanation when pressed. Search and read them here.", "带虚线的词语，点击即显示说明。也可在此按词语查找。", "Las palabras subrayadas con puntos muestran su explicación al pulsarlas. Aquí puede buscarlas."));
  }
  function pi() {
    const c = D.getElementById("v110piCard"); if (!c) return;
    const k = key();
    if (/^ops:(ord|ship)$/.test(k)) {
      const e = $(".v113pi-cl", c), O = W.V107ORD; let no = "";
      try { const S = e && on("say") && O && O.curShip ? O.curShip() : null, o = S && O.orderOf ? O.orderOf(S) : null; no = (o && o.no) || ""; } catch (x) { err("piNo", x); }
      if (no && !$("button", e)) setT($("span", e) || e, F(M("この PI は見本です（受注の一覧の {no} の分）", "This PI is a sample (for order {no} in the list)", "此 PI 是样本（对应订单列表中的 {no}）", "Esta PI es de muestra (corresponde al pedido {no} de la lista)"), { no }));
      else rep(e, /上の受注\s*(\d+)件には数えません/, "受注の件数（$1件）には入れていません");
      return;
    }
    if (k !== "ops:doc") return;
    const smp = !!$(".v112pi-sl, .v113pi-cl", c); let p = $(":scope > .u26-pil", c);
    if (!smp) { if (p) p.remove(); return; }
    if (!p) { p = mk("p", "u26-pil"); const h = $(":scope > .v110pi-ck", c); if (h) h.after(p); else c.prepend(p); }
    setT(p, M("いまは見本の値です。本当の取引で使う前に、会社名・住所・振込先などを入れてください。", "These are sample values. Before a real deal, enter your company name, address, bank details and so on.", "当前为样本数值。用于实际交易前，请填写公司名称、地址、收款账户等。", "Son valores de muestra. Antes de una operación real, introduzca nombre, dirección, datos bancarios, etc."));
  }
  function texts() {
    const k = key(), w = D.getElementById("well"); if (!w) return;
    if (on("say")) try { say(k, w); } catch (e) { err("say", e); }
    { const f = D.getElementById("srcf"); if (f && !f.hasAttribute("aria-label")) f.setAttribute("aria-label", M("資料のファイルを選ぶ", "Choose files", "选择资料文件", "Elegir archivos")); }
    if (k === "db") $$("#v71ob [data-z7ut]", w).forEach((e) => rep(e, "「AI商社マンにリストを作らせる」を押してください", "「リストを作らせる」を押してください"));
    if (k === "deck") $$(".k-items .k-it", w).forEach((e) => { const y = !!(LI() && $(".k-st.ng", e) && $(".k-btn", e)); if (e.classList.contains("u26-it2") !== y) e.classList.toggle("u26-it2", y); });
    if (k === "inbox") {
      $$("#well .k-tag.gr", w).forEach((e) => { if (txt(e) === "—" && /確認・承認/.test(txt(e.parentElement))) setT(e, "0件"); });
      $$("#well *", w).forEach((e) => { if (!e.children.length || e.childElementCount > 3) return; if (/^まずは「自分の番」の \d+$/.test(txt(e)) && !e.__u26) { e.__u26 = 1; const n = D.createTreeWalker(e, NodeFilter.SHOW_TEXT); let last = null; while (n.nextNode()) if (/\d\s*$/.test(n.currentNode.nodeValue)) last = n.currentNode; if (last) last.nodeValue = last.nodeValue.replace(/(\d+)\s*$/, "$1件"); } });
    }
    if (k === "xs") {
      const s = $('#rdjny .k-jny-st[data-jnys="1"]'), done = !!(s && s.classList.contains("done"));
      if (!done) $$("p.k-xswhy", w).forEach((e) => { rep(e, /を(?:販売先|売る国)に選びました。/, "が、売る国の候補です。"); rep(e, /を(?:販売先|売る国)に選んでいます/, "が売る国の候補に入っています"); });
    }
    if (k === "item") $$("#well #sec-0 h3", w).slice(0, 1).forEach((h) => {
      const q = String(h.innerText || "").replace(/[\s\u3000]/g, ""), t = M("登録した内容", "Registered details", "已登记的内容", "Datos registrados");
      if (vis(h) && /^[?？]?$/.test(q)) { if (h.getAttribute("data-u26h") !== t) h.setAttribute("data-u26h", t); } else if (h.hasAttribute("data-u26h")) h.removeAttribute("data-u26h");
    });
  }



  function prodNo() { try { const t = TEN; let i = TENS.indexOf(t); if (i < 0 && t && t.uid) i = TENS.findIndex((x) => x && x.uid === t.uid); return i; } catch (e) { return -1; } }
  function dmWrap() {
    const o = W.v70dealDmHtml; if (typeof o !== "function" || o.__u26) return;
    const f = function () {
      const h = o.apply(this, arguments); if (!on("dm")) return h;
      try {
        const T = {}, N = {}, all = typeof W.bmThreadsAll === "function" ? W.bmThreadsAll() || [] : []; all.forEach((t) => { if (t && t.id != null) T[String(t.id)] = t; });
        const pi = prodNo();
        ((W.V110BALL && W.V110BALL.list && W.V110BALL.list()) || []).forEach((x) => { if (!x || x.kind !== "reply") return; const p = String(x.key || "").split("|"), id = p.pop(); if (T[id] && (pi < 0 || !p.length || +p[0] === pi)) N[id] = +x.wait || 0; });
        const box = mk("div"), id = (r) => String(r.getAttribute("data-v70dm") || ""); box.innerHTML = h;
        const L = $(".th-rowlist", box); if (!L) return h;
        let rows = $$(":scope > [data-v70dm]", L); const have = rows.map(id), lack = Object.keys(N).filter((k) => have.indexOf(k) < 0);
        if (lack.length) {
          const b0 = W.bmThreadsAll, b2 = mk("div");
          for (let i = 0; i < lack.length; i += 8) { const g = lack.slice(i, i + 8); try { W.bmThreadsAll = () => all.filter((t) => g.indexOf(String(t.id)) >= 0); b2.innerHTML = o.apply(this, arguments); } finally { W.bmThreadsAll = b0; } rows = rows.concat($$("[data-v70dm]", b2)); }
        }
        const need = rows.filter((r) => N[id(r)] != null).sort((a, b) => N[id(b)] - N[id(a)]), rest = rows.filter((r) => N[id(r)] == null);
        need.concat(rest).forEach((r) => {
          const t = T[id(r)], tt = $(".th-t", r); L.appendChild(r); if (!tt) return;
          const n = N[id(r)], first = tt.querySelector(".p"), c = t && t.cty ? String(t.cty) : "";
          if (n != null) { const s = mk("span", "p u26-need", n > 0 ? F(M("返信が要る・{n}日", "Reply needed · {n}d", "需回复・{n}天", "Responder · {n} d"), { n }) : M("返信が要る", "Reply needed", "需回复", "Responder")); s.setAttribute("data-noi18n", "1"); s.title = M("相手からの連絡に、まだ返事をしていません", "You have not replied to this buyer yet", "尚未回复对方的来信", "Aún no ha respondido a este comprador"); tt.insertBefore(s, first); tt.insertBefore(D.createTextNode(" "), first); }
          if (c && txt(tt).indexOf(c) < 0) { const e = mk("span", "p lo u26-dcty", c); e.removeAttribute("data-noi18n"); tt.appendChild(e); }
        });
        cnt("dm"); return box.innerHTML;
      } catch (e) { err("dm", e); return h; }
    };
    copyKeys(o, f); f.__u26 = 1; W.v70dealDmHtml = f;
  }


  function exp() {
    if (key() === "deal") $$('#well button[data-onclick="openExport()"]').forEach((b) => {
      const t = M("データを書き出す（Excel・JSON・API）", "Export data (Excel, JSON, API)", "导出数据（Excel・JSON・API）", "Exportar datos (Excel, JSON, API)");
      if (/CSV/.test(txt(b)) && txt(b) !== t) { b.setAttribute("data-noi18n", "1"); setT(b, t); }
    });
    const o = W.openExport; if (typeof o !== "function" || o.__u26) return;
    const f = function () {
      const r = o.apply(this, arguments);
      try {
        const b = on("exp") ? $('#pn [data-onclick="expXlsxAll()"]') : null, row = b && b.closest(".rw"), lead = $("#pn > p.nn");
        if (row && lead) { const n = row.nextElementSibling; lead.after(row); if (n && n.matches("p.nn")) row.after(n); cnt("exp"); }
      } catch (e) { err("exp", e); }
      return r;
    };
    copyKeys(o, f); f.__u26 = 1; W.openExport = f;
  }




  const FT = ["u26-ft", "u26-ft2", "u26-ft3", "u26-ft4", "u26-ft5"];
  function twm(w, t, ov) {
    let b = w.previousElementSibling; if (!b || !b.classList.contains("u26-twm")) b = null;
    const z = w.currentCSSZoom || 1, x0 = ov ? w.getBoundingClientRect().left / z - w.scrollLeft : 0;
    const C = ov && on("twm") ? Array.from(t.rows[0].cells).filter((c) => c.offsetWidth && c.getBoundingClientRect().right / z - x0 - w.clientWidth > 3).map((c) => txt(c).replace(/[⇅↕▲▼]/g, "").trim()).filter(Boolean) : [];
    if (!C.length) { if (b) b.remove(); return; }
    const s = M("表の右に、あと{n}列あります（{s}）", "{n} more columns to the right ({s})", "表格右侧还有 {n} 列（{s}）", "Hay {n} columnas más a la derecha ({s})").replace("{n}", C.length).replace("{s}", C.slice(0, 4).join(M("・", ", ", "、", ", ")) + (C.length > 4 ? M(" など", " …", " 等", " …") : ""));
    const lab = () => (w.scrollLeft > 12 ? M("← 左へ戻る", "← Back to the left", "← 回到左侧", "← Volver a la izquierda") : M("右へ送る →", "Scroll right →", "向右滑动 →", "Mover a la derecha →"));
    if (!b) {
      b = mk("div", "u26-twm"); b.setAttribute("data-noi18n", "1"); b.setAttribute("data-noterm", "1"); const g = mk("button", "btn g"); g.type = "button"; b.append(mk("span"), g); w.before(b); cnt("twm");
      g.addEventListener("click", () => w.scrollTo({ left: w.scrollLeft > 12 ? 0 : w.scrollWidth, behavior: "smooth" })); w.addEventListener("scroll", () => { const x = lab(); if (b.isConnected && g.textContent !== x) g.textContent = x; }, { passive: true });
    }
    if (b.firstChild.textContent !== s) b.firstChild.textContent = s; if (b.lastChild.textContent !== lab()) b.lastChild.textContent = lab();
  }
  function fitT() {
    $$("#well .u26-twm").forEach((b) => { const w = b.nextElementSibling; if (!w || !vis(w) || !w.querySelector(":scope > table") || w.scrollWidth <= w.clientWidth + 2) b.remove(); });
    $$("#well :is(.tw,.v56tariff-bench,.v33tw,.v120ana-tw) > table").forEach((t) => {
      const w = t.parentElement, b = t.tBodies[0]; if (!b || b.id === "tbody" || t.rows.length < 2 || !vis(t)) return;
      const over = () => w.scrollWidth > w.clientWidth, sig = [w.clientWidth, LI(), t.rows.length, txt(t).length].join("|");
      const bar = () => !!(w.previousElementSibling && w.previousElementSibling.classList.contains("u26-twm")), st = () => FT.filter((c) => t.classList.contains(c)).length + "|" + over() + "|" + bar(); if (t.__u26o === sig && t.__u26s === st()) return;
      let n = 0; const lv = () => FT.forEach((c, i) => t.classList.toggle(c, i < n)); lv(); while (n < FT.length && over()) { n++; lv(); if (n === 4) chipW(t); }
      t.__u26o = sig; twm(w, t, over()); t.__u26s = st(); if (n) cnt("fitT");
    });
  }

  const chipW = (t) => $$("td > span:is(.p,.tag)", t).forEach((e) => { const m = /^([ァ-ヶー]{3,6})([一-龠]{2,5})$/.exec(txt(e)); if (m && !e.style.maxWidth) { e.style.setProperty("max-width", "calc(" + Math.max(m[1].length, m[2].length) + "em + 18px)", "important"); e.style.setProperty("word-break", "normal", "important"); } });





  const dNx = Object.getOwnPropertyDescriptor(Element.prototype, "nextElementSibling");
  function seat() {
    $$("[data-v103-deal-pib]").forEach((p) => {
      if (p.__u26seat || !dNx) return; p.__u26seat = 1; cnt("seat");
      Object.defineProperty(p, "nextElementSibling", { configurable: true, get() { let n = dNx.get.call(this); if (on("seat")) while (n && n.hasAttribute("data-v105-deal-pi")) n = dNx.get.call(n); return n; } });
    });
  }
  function pwKeep() {
    const p = D.querySelector("#rdjny .k-jny-hd > .k-jny-prod"), g = Element.prototype.getBoundingClientRect; if (!p || p.__u26pw) return; p.__u26pw = 1;
    Object.defineProperty(p, "getBoundingClientRect", { configurable: true, value: function () {
      const r = g.call(this), w = this.querySelector(":scope > .v120j-pw"); if (!w || !on("pw")) return r;
      const a = g.call(w); let used = 0; for (const c of this.children) { if (c === w) continue; const b = g.call(c); if (b.width > 1 && b.top < a.bottom && b.bottom > a.top) used += b.width + 10; }
      return new W.DOMRect(r.x, r.y, Math.max(0, r.width - used), r.height);
    } });
    cnt("pw");
  }


  function tag0() {
    if (key() !== "cty") return;
    $$("#well .k-tiles").forEach((t) => { const L = $$(".k-card > .k-v92tags", t); if (!L.length) return; 
      const off = (e) => Array.from(e.attributes).some((a) => /^data-v1\d\dzh$/.test(a.name));
      const any = L.some((e) => e.children.length && !off(e) && vis(e));
      L.forEach((e) => { const n = e.children.length; tog(e, "u26-tag0", !n && !any); tog(e, "u26-tag1", n > 0 && any && off(e)); });
    });
  }



  const N50 = {
    ax: { mkt: ["市場性", "Market", "市场性", "Mercado"], reg: ["規制", "Regulation", "法规", "Regulación"], comp: ["競合", "Competition", "竞争", "Competencia"], base: ["拠点", "Base", "据点", "Base"] },
    tip: ["：未評価（この国のデータが無いため、総合点では真ん中の50点で数えています。0点ではありません）", ": not rated (no data for this country; counted as a neutral 50 in the total, not 0)", "：未评价（无该国数据，总分中按中间值50分计算，不是0分）", ": sin evaluar (sin datos; cuenta como 50 en el total, no 0)"],
    thin: ["市場性と競合がどちらも未評価です。総合点では、この2つを真ん中の50点で数えています", "Market and Competition are both not rated. The total counts each of them as a neutral 50", "市场性和竞争均未评价。总分中，这两项按中间值50分计算", "Mercado y Competencia sin evaluar. En el total, cada uno cuenta como 50"],
    nan: ["", ": not rated (no data for this country; no line on the chart, counted as a neutral 50 in the total).", "未评价（无该国数据，雷达图不画线，总分中按中间值50分计算）。", ": sin evaluar (sin datos; sin línea en el gráfico, cuenta como 50 en el total)."],
    box: ["", "“Not rated” means there is no data for that criterion in that country. It is not 0 points: the total counts it as a neutral 50.", "“未评价”表示该国在这一项上没有数据。不是0分：总分中按中间值50分计算。", "“Sin evaluar” significa que no hay datos de ese criterio para ese país. No son 0 puntos: en el total cuenta como 50."],
  };
  function na50() {
    if (key() !== "cty") return; const i = LI(), tip = (e, t) => { if (e.title !== t) { e.title = t; cnt("na50"); } };
    $$("#well .k-tiles [data-v92na]").forEach((e) => { const a = N50.ax[e.dataset.v92na]; if (a) tip(e, a[i] + N50.tip[i]); });
    $$("#well .k-v92thin,#well .v92thin").forEach((e) => tip(e, N50.thin[i]));
    if (!i) return; const put = (p, t) => { p.textContent = t; p.setAttribute("data-noi18n", "1"); cnt("na50"); };
    $$("#well .k-v92nan").forEach((p) => { const m = /^(.+?)\s*(?:: not rated|未评[估价]|: sin evaluar)[^]*(?:exclu|不计入|剔除)[^]*$/i.exec((p.textContent || "").trim()); if (m) put(p, m[1] + N50.nan[i]); });
    $$("#well .k-v92cty > p").forEach((p) => {
      const t = (p.textContent || "").trim(); if (/^(?:「未評価」|“?Not rated”|“未评[估价]”|[“«]?Sin evaluar[”»])/i.test(t)) { if (t !== N50.box[i]) put(p, N50.box[i]); return; }
      if (i > 1 && /not rated/.test(t)) { p.textContent = t.replace(/not rated/g, i === 2 ? "未评价" : "sin evaluar"); cnt("na50"); }
    });
  }



  const TIEX = [/^(.+?)は同点（([\d.]+)点）です/, /^(.+?) are tied \(([\d.]+) pts\)/, /^(.+?)同分（([\d.]+)分）/, /^(.+?) empatan \(([\d.]+) pts\)/];
  function ties() {
    if (key() !== "cty") return;
    $$("#well .k-v92cty").forEach((b) => {
      const L = Array.from(b.children).filter((p) => p.tagName === "P" && !p.classList.contains("u26-tie1")).map((p) => [p, TIEX[LI()].exec((p.textContent || "").trim())]).filter((x) => x[1]);
      let q = $(":scope > .u26-tie1", b); if (L.length < 2) { if (q) { q.remove(); L.forEach((x) => tog(x[0], "u26-tie0", false)); } return; }
      const J = (a, z, s) => L.map((x) => x[1][1] + a + x[1][2] + z).join(s);
      const t = M(J("（", "点）", "、") + "は、それぞれ同点です。同点の国は、配点の大きい観点（市場性→規制→競合→拠点）の点が高い順に並べています。4つとも同じなら、国名の順です。",
        "Tied: " + J(" (", " pts)", "; ") + ". Tied countries are ordered by the heavier criteria first (market → regulation → competition → base). If all four are equal, they are in name order.",
        J("（", "分）", "；") + "，各自同分。同分的国家，按配分大的项目（市场性→法规→竞争→据点）得分从高到低排列。四项都相同时，按国名排列。",
        "Empates: " + J(" (", " pts)", "; ") + ". Los países empatados se ordenan por los criterios de más peso (mercado → normativa → competencia → base). Si los cuatro son iguales, por nombre.");
      if (!q) { q = mk("p", "u26-tie1"); L[0][0].before(q); cnt("ties"); }
      setT(q, t); L.forEach((x) => tog(x[0], "u26-tie0", true));
    });
  }


  const NB = /([ァ-ヺー]{2,})(?=[一-龥]{2})|([ぁ-ん一-龥々]{2,})(?=[ァ-ヺー]{2})/g;
  const NX = "#dO .doc,.doc,.v85doc-paper,.w16-tp,.k-dd,.v96dk-ed,[contenteditable]";
  const TK = /[0-9A-Za-z.]+(?:[-‐/][0-9A-Za-z.]+)+/g;
  V.nmb = function (L) {
    if (LI() || !on("nmb")) return;
    const d = dat() || {}, N = [d.item, d.itemEn].map((x) => String(x || "").trim()).filter((x) => x.length > 5); if (!N.length) return;
    Array.from(L).forEach((e) => {
      const t = e.childNodes.length === 1 ? e.firstChild : null, nm = t && t.nodeType === 3 ? N.find((x) => t.data.includes(x)) : ""; if (!nm || e.closest(NX)) return;
      const r = t.splitText(t.data.indexOf(nm)), z = r.splitText(nm.length), s = D.createElement("span"); s.className = "u26-nmb";
      const put = (x) => { let a = 0; for (let m; (m = TK.exec(x)); a = m.index + m[0].length) { s.appendChild(D.createTextNode(x.slice(a, m.index))); const b = D.createElement("span"); b.className = "u26-nb1"; b.textContent = m[0]; s.appendChild(b); } s.appendChild(D.createTextNode(x.slice(a))); };
      nm.replace(NB, (x) => x + "\u0000").split("\u0000").forEach((x, k) => { if (k) s.appendChild(D.createElement("wbr")); put(x); });
      r.replaceWith(s); [t, z].forEach((x) => { if (!x.data) x.remove(); });
    });
  };
  V.conm = (L) => {
    if (LI() || !on("nmb")) return;
    Array.from(L).forEach((e) => Array.from(e.childNodes).forEach((n) => {
      const m = n.nodeType === 3 ? /(株式会社|有限会社|合同会社)([^\s（）()「」、。]{2,11}[）)]に?)/.exec(n.data) : null; if (!m) return;
      const a = n.splitText(m.index + m[1].length); a.splitText(m[2].length); const s = D.createElement("span"); s.className = "u26-nb1"; a.replaceWith(D.createElement("wbr"), s); s.appendChild(a);
    }));
  };
  const nmOff = (s) => { const p = s.parentNode; s.replaceWith(D.createTextNode(s.textContent)); p.normalize(); };
  const NC = new Set(), nk = (e) => e.textContent + "|" + W.innerWidth + "|" + (/dens-\w+/.exec(D.body.className) || [""])[0];
  const nmbs = () => {
    if (LI()) { $$(".u26-nmb").forEach(nmOff); return; }
    const B = $$("#rdjny .v120j-pn"); V.nmb($$("#well :is(h1,h2,h3,b,strong,.v33mute)").concat(B.filter((e) => !NC.has(nk(e)))));
    if (CALM) B.forEach((e) => { const s = $(".u26-nmb", e); if (s && e.scrollHeight - e.clientHeight > 3) { NC.add(nk(e)); nmOff(s); } });
  };


  const SB = /・(?=[^・\s]{2})|[)）](?=[^\s、。，．・)）])|[^\s(（](?=[(（][^)）]{3})/g;
  const KR = /[一-龥々]+/g, tnodes = (e) => { const T = D.createTreeWalker(e, 4), L = []; while (T.nextNode()) L.push(T.currentNode); return L; };
  const kwrap = (n) => {
    const s = n.data, f = D.createDocumentFragment(); let a = 0;
    for (let m; (m = KR.exec(s)); ) { const w = m[0].length; if (w < 2 || w > 5) continue; if (m.index > a) f.appendChild(D.createTextNode(s.slice(a, m.index))); const b = D.createElement("span"); b.className = "u26-nb1"; b.textContent = m[0]; f.appendChild(b); a = m.index + w; }
    if (!a) return; if (a < s.length) f.appendChild(D.createTextNode(s.slice(a))); n.replaceWith(f);
  };
  const stts = () => $$("#well .v92istr > .stt").forEach((e) => {
    if (LI()) { if (e.__u26st) { e.__u26st = 0; $$("wbr", e).forEach((x) => x.remove()); $$(".u26-nb1", e).forEach((x) => x.replaceWith(D.createTextNode(x.textContent))); e.normalize(); } return; }
    if (e.closest(NX)) return;
    if (!e.__u26st) { e.__u26st = 1; tnodes(e).forEach((n) => { const P = n.data.replace(SB, (x) => x + "\u0000").split("\u0000"); if (P.length < 2) return; const f = D.createDocumentFragment(); P.forEach((x, k) => { if (k) f.appendChild(D.createElement("wbr")); f.appendChild(D.createTextNode(x)); }); n.replaceWith(f); }); }
    if (CALM && e.__u26st === 1) { e.__u26st = 2; tnodes(e).forEach(kwrap); }
  });



  const TC = /\d{4}[-\/]\d{1,2}[-\/]\d{1,2}|(?:USD|JPY|EUR|CNY|GBP|US\$|HK\$|S\$|[¥$€£])\s?\d[\d,]*(?:\.\d+)?(?:\s?\/\s?[^\s\d、。（(／/]{1,4})?|[A-Z0-9]{1,10}(?:-[A-Z0-9]{1,12}){1,4}|\d[\d,]*(?:\.\d+)?\s?(?:件|社|個|台|脚|着|本|袋|箱|kg|％|%|か国|万円|円|日|か月)/g, TN = new Map();
  const tok = () => {
    if (LI()) { $$(".u26-tok").forEach(nmOff); return; }
    if (!CALM) return; const r = D.createRange(), nw = Date.now(), PS = new Set(), OK2 = new Set(); TN.forEach((v, k) => { if (nw - v[0] > 4000) TN.delete(k); else if (v[1] >= 3) OK2.add(k); });
    [$("#well"), $("#dw"), sp() ? $("#v110mob") : null].concat($$(".v112n-note.on")).forEach((o) => {
      if (!o || !vis(o)) return; const T = D.createTreeWalker(o, 4), L = []; while (T.nextNode()) { const n = T.currentNode; TC.lastIndex = 0; if (n.data.length < 1500 && TC.test(n.data)) L.push(n); }
      L.forEach((n) => {
        const p = n.parentElement; if (!p || !vis(p) || p.closest(NX.replace("[contenteditable]", '[contenteditable]:not([contenteditable="false"])') + ",.u26-nb1,select,textarea,script,style,svg,noscript")) return;
        r.selectNodeContents(n); if (r.getClientRects().length < 2) return;
        const c = getComputedStyle(p); if (/flex|grid/.test(c.display) || /nowrap/.test(c.whiteSpace)) return;
        let b = p; while (b !== o && getComputedStyle(b).display === "inline") b = b.parentElement; const w = b.getBoundingClientRect().width - 6, q = [];
        TC.lastIndex = 0; for (let m; (m = TC.exec(n.data)); ) {
          r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const z = Array.from(r.getClientRects()).filter((x) => x.width > 1);
          if (z.length > 1 && Math.abs(z[0].top - z[z.length - 1].top) > 6 && z.reduce((a, x) => a + x.width, 0) < w) q.push([m.index, m[0].length]);
        }
        if (!q.length || !p.textContent.includes(n.data)) return;
        if (OK2.has(n.data)) return;
        PS.add(n.data);
        for (let i = q.length - 1; i >= 0; i--) { const a = n.splitText(q[i][0]); a.splitText(q[i][1]); const s = D.createElement("span"); s.className = "u26-nb1 u26-tok"; a.replaceWith(s); s.appendChild(a); }
      });
    });
    PS.forEach((k) => { const v = TN.get(k); if (v) v[1]++; else TN.set(k, [nw, 1]); });
  };



  function prods() {
    const a = D.getElementById("rdjnyProd"), b = D.getElementById("psw"); if (!a || !b || a === D.activeElement || b.options.length < 3) return;
    const A = Array.from(a.options), C = Array.from(b.options), ids = (L) => L.map((o) => o.value).join("|"); if (ids(A) === ids(C)) return;
    const had = new Map(A.map((o) => [o.value, o])), cur = b.value || a.value, L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : [], f = D.createDocumentFragment();
    C.forEach((o) => {
      const v = o.value, t = (o.textContent || "").trim(), m = /^t:(\d+)$/.exec(v); let x = had.get(v);
      if (!x) { x = D.createElement("option"); x.value = v; const s = t.split("／"); x.textContent = m ? String((L[+m[1]] || {}).item || t.split("（")[0]) : s.length > 1 ? s.slice(1).join("／") + "（見本）" : t; }
      else if (/^__/.test(v)) { if (x.textContent !== t) x.textContent = t; }
      else if (x.hasAttribute("data-v107t")) { x.textContent = x.getAttribute("data-v107t"); x.removeAttribute("data-v107t"); }
      f.appendChild(x);
    });
    a.textContent = ""; a.appendChild(f); a.value = cur; cnt("prods");
    if (W.V113NAV && typeof W.V113NAV.markJny === "function") W.V113NAV.markJny();
  }




  const newco = () => { const g = key() === "up" ? $("#well > .rd-x > .rd-3col") : null; if (!g) return; let k = ""; try { k = (V1811.focus || {}).k; } catch (e) {  } tog(g, "u26-newco", LI() > 0 && k === "newco" && vis($("#well #drop"))); };

  let busy = false, CALM = false;

  const jiPin = () => $$(".k-dens small,#v107cSum span.v107c-mu").forEach((e) => { if (parseFloat(e.style.fontSize) < 14) e.style.setProperty("font-size", "14px", "important"); });

  const roomOf = (e) => { let c = e.parentElement; while (c && /^(inline|contents)/.test(getComputedStyle(c).display)) c = c.parentElement; if (!c) return 0; const s = getComputedStyle(c); return c.getBoundingClientRect().width - ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"].reduce((t, k) => t + (parseFloat(s[k]) || 0), 0) * (c.currentCSSZoom || 1); };
  function qmk() {
    const A = [], B = [];
    $$(".tm,.k-term,.k7-term,.w16-t,.v54term").forEach((e) => {
      const R = Array.from(e.getClientRects()).filter((r) => r.width > 0); if (!R.length) return;
      if (e.classList.contains("u26-qn")) { if (R[0].width > roomOf(e) + 1) B.push(e); return; }
      if (R.length === 2 && R[1].width < 26 * (e.currentCSSZoom || 1) && R[1].top > R[0].top + R[0].height * .6 && R[0].width + R[1].width <= roomOf(e)) A.push(e);
    });
    A.forEach((e) => { e.classList.add("u26-qn"); cnt("qmk"); }); B.forEach((e) => e.classList.remove("u26-qn"));
  }

  const over = (a, b, m) => a.right > b.left + m && a.left < b.right - m && a.bottom > b.top + m && a.top < b.bottom - m;
  function pinPut(w) {
    const mr = w.getBoundingClientRect(); if (mr.width < 10) return;
    const L = Array.from(w.querySelectorAll(".pin")).map((p) => ({ p, s: p.querySelector("span"), o: p.classList.contains("o") ? 0 : 1 })).filter((x) => x.s); if (L.length < 2) return;
    L.forEach((x) => { x.p.classList.remove("v92mdot"); x.p.classList.remove("v92mleft"); });
    L.forEach((x) => {
      const d = (x.d = (x.p.querySelector("i") || x.p).getBoundingClientRect()), r = x.s.getBoundingClientRect(), g = Math.max(2, r.left - d.right), c = Math.max(0, (r.height - (parseFloat(getComputedStyle(x.s).fontSize) || 14) * (x.s.currentCSSZoom || 1)) / 2); x.w = r.width;
      x.R = { left: r.left, right: r.right, top: r.top + c, bottom: r.bottom - c }; x.L = { left: d.left - g - r.width, right: d.left - g, top: x.R.top, bottom: x.R.bottom };
    });
    const done = []; L.sort((a, b) => a.o - b.o);
    L.forEach((x) => {
      if (x.w < 1) return; const free = (b) => b.left >= mr.left + 2 && b.right <= mr.right - 2 && !done.some((q) => over(b, q, 1)) && !L.some((y) => y !== x && over(b, y.d, 2));
      const b = free(x.R) ? x.R : free(x.L) ? x.L : null; if (b === x.L) x.p.classList.add("v92mleft"); if (b) done.push(b); else x.p.classList.add("v92mdot");
    });
  }
  function pinMap() {
    const w = D.getElementById("mapw"); if (!w || !vis(w)) return;
    const f = () => { try { pinPut(w); } catch (e) { err("pinm", e); } if (w.__u26m) w.__u26m.takeRecords(); };
    if (!w.__u26m) { w.__u26m = new MutationObserver(f); w.__u26m.observe(w, { subtree: true, attributes: true, attributeFilter: ["class"] }); }
    f();
  }
  function run() {
    if (busy) return; busy = true;
    try {
      tog(H, "u26-ui", on()); ["fob", "aa", "gloss", "pi", "form", "dock", "ink", "ji", "thk"].forEach((k) => tog(H, "u26-" + k, on(k))); tog(H, "u26-msg", on("dm") && key() === "msg"); tog(H, "u26-team", on("team") && key() === "team"); tog(H, "u26-navz", on("navz") && "currentCSSZoom" in Element.prototype); tog(H, "u26-flg", on("flg")); tog(H, "u26-nofl", on("flg") && WIN);
      const P = { loop: () => { guard(); calmTerm(); calmTip(); }, pw: pwKeep, pinm: pinMap, seat, prods, stepw: hookStep, pal, inc: () => { const U = W.V126UI1; if (U && U.sw !== false && typeof U.chipFix === "function") U.chipFix(); }, gloss, pi, txt: texts, exp, tag0, na50, ties, ji: jiPin, nmb: nmbs, stt: stts, newco, tok, qmk, flg };
      Object.keys(P).forEach((k) => { try { if (on(k)) P[k](); } catch (e) { err(k, e); } });
      try { fitT(); } catch (e) { err("fitT", e); }
      try { if (key() === "docs" && V.opt.docGo !== false) D.querySelectorAll("#well small.nn > a[data-v56docslg]").forEach((a) => { const t = a.previousSibling, s = t && t.nodeType === 3 ? t.nodeValue.trimEnd() : ""; if (s.endsWith("・") || s.endsWith("·")) { t.nodeValue = s.slice(0, -1).trimEnd(); a.style.display = "block"; a.style.width = "fit-content"; } }); } catch (e) { err("docGo", e); }
      if (CALM || !H.style.getPropertyValue("--u26side")) try { const r = D.getElementById("rdside"), w = r && vis(r) ? Math.round(r.getBoundingClientRect().right) : 0; if (on("dock") && w > 40) { const t = w + "px"; if (H.style.getPropertyValue("--u26side") !== t) H.style.setProperty("--u26side", t); } } catch (e) { err("side", e); }
      if (ST && EL && ST.k1 && key() !== ST.k1 && Date.now() - ST.at > 3200) stepOff(); else if (EL) { place(); if (CALM) stepAgain(); }
      if (ST && on("step") && !sp() && Date.now() - ST.at < 5000 && !dwOpen()) { const f = facts(); if (f && (!f.lack.length || isMu(f.lack[0]))) headUp(); }
    } finally { busy = false; }
  }
  V.run = run;
  let t1 = 0, t2 = 0, t3 = 0, t4 = 0;
  const calm = () => { CALM = true; try { run(); } finally { CALM = false; } };
  const later = () => { clearTimeout(t1); t1 = setTimeout(run, 80); clearTimeout(t2); t2 = setTimeout(calm, 560); clearTimeout(t3); t3 = setTimeout(calm, 1500); const late = (ms) => { clearTimeout(t4); t4 = setTimeout(() => { try { if (on("qmk")) qmk(); } catch (e) { err("qmk", e); } if (ms === 3200) late(3400); }, ms); }; late(3200); };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    if (R.after.__u26ui) return true;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { guardWell(); guard(); run(); later(); } catch (e) { err("after", e); } return r; };
    copyKeys(o, f); f.__u26ui = 1; R.after = f; return true;
  }


  V.tpl = function () {
    try {
      const d = dat(), g = d && d.regs, NO = /ひな形[はが]、アプリにまだありません/; if (V.opt.tpl === false || !g || typeof W.regsFor !== "function" || typeof W.syncTenant !== "function") return 0;
      const C = Object.keys(g).filter((c) => g[c] && NO.test(String(g[c].warn || ""))); if (!C.length) return 0;
      const R = W.regsFor(d.catKey, C) || {}; if (!C.some((c) => R[c] && !NO.test(String(R[c].warn || "")))) return 0;
      W.syncTenant(); V.tplN = (V.tplN || 0) + 1; return 1;
    } catch (e) { err("tpl", e); return 0; }
  };


  V.pswFix = function () {
    try {
      const s = D.getElementById("psw"), N = W.V112NAV; if (V.opt.prods === false || (V.pswN || 0) > 1 || !s || s.hidden || s.options.length < 3 || !N || typeof N.all !== "function" || typeof W.buildNav !== "function") return 0;
      const have = Array.from(s.options).map((o) => o.value).filter((v) => v && !/^(__|custom$)/.test(v)), want = N.all().map((e) => e && e.v).filter(Boolean); if (want.every((v) => have.indexOf(v) >= 0) && have.every((v) => want.indexOf(v) >= 0)) return 0;
      V.pswN = (V.pswN || 0) + 1; W.buildNav(); return 1;
    } catch (e) { err("psw", e); return 0; }
  };



  let NBR = null, NKY = "", NPU = 0;
  const NTX = {
    off: () => M("インターネットにつながっていません", "You are offline", "当前没有网络连接", "Sin conexión a internet"),
    slow: () => M("つながりにくくなっています", "The connection is not working right now", "当前连接不稳定", "La conexión no funciona ahora"),
    keep: () => M("書いた内容はこの端末に保存済み。つながったら自動で送ります", "Your changes are saved on this device. They are sent when the connection is back", "填写的内容已保存在此设备上，恢复连接后会自动发送", "Sus cambios están guardados en este dispositivo. Se enviarán al reconectar"),
    demo: () => M("書いた内容は、この端末に残っています", "Your changes are kept on this device", "填写的内容保留在此设备上", "Sus cambios se conservan en este dispositivo"),
    go: () => M("もう一度つなぐ", "Try again", "重新连接", "Reintentar"),
    busy: () => M("つないでいます…", "Connecting…", "正在连接…", "Conectando…"),
    ok: () => M("つながりました", "You are connected again", "已恢复连接", "Conexión recuperada"),
    sent: () => M("つながりました。書いた内容を送りました", "Connected again. Your changes were sent", "已恢复连接，填写的内容已发送", "Conexión recuperada. Sus cambios se han enviado"),
    ng: () => M("まだつながりません。自動で、つなぎ直しを続けます", "Still not connected. We keep trying automatically", "仍未连接，将自动继续重试", "Aún sin conexión. Seguimos intentándolo automáticamente"),
    solo: () => M("サーバーにつながりませんでした。この端末に保存しながら続けられます", "Could not reach the server. You can go on; changes are saved on this device", "无法连接服务器。可以继续使用，内容会保存在此设备上", "No se pudo conectar con el servidor. Puede continuar: los cambios se guardan en este dispositivo")
  };
  const NSAYS = [[/^☁ (同期サーバーにつながりました|Connected to the sync|已连接同步|Conectado al servidor)/, "ok"], [/^☁ (まだつながりません|Still not connected|仍未连接|Aún sin conexión)/, "ng"], [/^☁ 同期サーバーに接続できないため/, "solo"]];
  function netState() {
    if (!on("net") || !D.body || D.body.classList.contains("locked") || typeof SYNC === "undefined" || typeof V217 === "undefined") return null;
    const off = navigator.onLine === false, demo = typeof V57DEMO !== "undefined" && !!(V57DEMO && V57DEMO.on);
    if (typeof v217Want === "function" && v217Want() && !SYNC.boot) return V217.fail || (V217.busy && Date.now() - V217.at > 8000) ? { k: "open", busy: !!V217.busy, off, demo } : null;
    if (demo || !SYNC.on || !SYNC.started || !SYNC.dirty || SYNC.kicked || /⚠|他の端末|復号/.test(String(SYNC.err || "")) || (typeof v43PushBlocked === "function" && v43PushBlocked())) return null;
    return (SYNC.retry || 0) >= (off ? 1 : 2) ? { k: "send", busy: !!NPU, off, demo } : null;
  }
  function netPut(b) {
    const sp = H.classList.contains("v110sp"), jn = D.getElementById("rdjny"), st = $(".app > .main > .stage"), ref = sp ? D.getElementById("v110p-main") : $(".app > .main > .v118j-cont") || jn || st;
    if (!ref || !ref.parentNode) return false;
    if (b.nextSibling !== ref) ref.parentNode.insertBefore(b, ref);
    const al = sp ? null : vis(jn) ? jn : st, g = al && getComputedStyle(al), k = al === jn ? "margin" : "padding"; b.style.marginLeft = g ? g[k + "Left"] : ""; b.style.marginRight = g ? g[k + "Right"] : "";
    return true;
  }
  function net() {
    const m = netState(), b0 = NBR;
    if (!m) { if (b0 && !b0.hidden) { const was = NKY; b0.hidden = true; NKY = ""; if (/^send/.test(was) && typeof SYNC !== "undefined" && !SYNC.dirty && typeof W.toast === "function") W.toast(NTX.sent()); } return; }
    if (!NBR) {
      NBR = D.createElement("div"); NBR.id = "u26net"; NBR.setAttribute("data-noi18n", ""); NBR.hidden = true;
      NBR.innerHTML = '<span class="u26-ntx" role="status"><b></b><span></span></span><button type="button" class="btn g"></button>'; NBR.lastChild.addEventListener("click", netGo);
    }
    if (!netPut(NBR)) return;
    const k = [m.k, +m.off, +m.demo, LI()].join(), t = m.busy ? NTX.busy() : NTX.go(), g = NBR.lastChild;
    if (k !== NKY) { NKY = k; NBR.firstChild.firstChild.textContent = m.off ? NTX.off() : NTX.slow(); NBR.firstChild.lastChild.textContent = m.demo ? NTX.demo() : NTX.keep(); cnt("net"); }
    if (g.textContent !== t) { g.textContent = t; g.setAttribute("aria-disabled", m.busy ? "true" : "false"); }
    const first = NBR.hidden; NBR.hidden = false;
    if (first && typeof W.toast === "function") { const r = NBR.getBoundingClientRect(); if (r.bottom < 60 || r.top > W.innerHeight - 40) W.toast(NBR.firstChild.firstChild.textContent + M("。", ". ", "。", ". ") + NBR.firstChild.lastChild.textContent); }
  }
  function netGo() {
    const m = netState(); if (!m || m.busy) return;
    if (m.k === "open") { V217.next = 0; if (typeof v217Start === "function") v217Start(true); net(); return; }
    NPU = 1; net(); clearTimeout(SYNC.timer);
    Promise.resolve().then(() => (typeof syncPushAcct === "function" ? syncPushAcct() : 0)).then(() => 1, () => 0).then((ok) => { NPU = 0; net(); if (!ok && typeof W.toast === "function") W.toast(NTX.ng()); });
  }
  function netWrap() {
    const o = W.toast; if (typeof o !== "function" || o.__u26net) return;
    const f = function (s) { const a = Array.from(arguments); try { const x = on("net") && typeof s === "string" && s.charAt(0) === "☁" && NSAYS.find((y) => y[0].test(s)); if (x) a[0] = NTX[x[1]](); } catch (e) { err("netSay", e); } return o.apply(this, a); };
    copyKeys(o, f); f.__u26net = 1; W.toast = f; H.classList.toggle("u26-net", on("net"));
    setInterval(() => { try { H.classList.toggle("u26-net", on("net")); net(); } catch (e) { err("net", e); } }, 1000);
  }


  const FLN = { en: ["英語", "English", "英语", "Inglés"], zhCN: ["中国語（簡体字）", "Chinese (Simplified)", "中文（简体）", "Chino simplificado"], zhTW: ["中国語（繁体字）", "Chinese (Traditional)", "中文（繁体）", "Chino tradicional"], es: ["スペイン語", "Spanish", "西班牙语", "Español"], ko: ["韓国語", "Korean", "韩语", "Coreano"],
    th: ["タイ語", "Thai", "泰语", "Tailandés"], vi: ["ベトナム語", "Vietnamese", "越南语", "Vietnamita"], id: ["インドネシア語", "Indonesian", "印尼语", "Indonesio"], ms: ["マレー語", "Malay", "马来语", "Malayo"], fr: ["フランス語", "French", "法语", "Francés"], de: ["ドイツ語", "German", "德语", "Alemán"] };
  const WIN = /^win/i.test(String((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ""));
  function flg() {
    if (key() !== "deck") return; const i = LI();
    $$("#dk14 .dk14-tabs button[data-dk14tab]").forEach((b) => { const f = b.querySelector(".ux32flag"), n = FLN[b.getAttribute("data-dk14tab")]; if (f && n && f.getAttribute("data-u26fl") !== n[i]) { f.setAttribute("data-u26fl", n[i]); cnt("flg"); } });
    $$("#well .dk3-langs > .smp[data-dk3lang]").forEach((b) => { const h = b.querySelector("b"), f = h && h.querySelector(".ux32flag"); tog(b, "u26-fl1", !!f && !Array.from(h.children).some((x) => x !== f && vis(x)) && vis(b.querySelector("span.nn"))); });
    const p = W.dk14Paint; if (typeof p === "function" && !p.__u26) { const g = function () { const r = p.apply(this, arguments); try { if (on("flg")) flg(); } catch (e) { err("flg", e); } return r; }; copyKeys(p, g); g.__u26 = 1; W.dk14Paint = g; }
  }
  const once = () => { V.tpl(); V.pswFix(); };
  once(); if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", once, { once: true });
  let tries = 0; (function wait() { try { exp(); wrapPal(); dmWrap(); payFix(); sortWrap(); sayWrap(); thkWrap(); jobWrap(); netWrap(); } catch (e) { err("wrap", e); } if (hook()) { later(); return; } if (tries++ < 200) setTimeout(wait, 150); })();

  try {
    const U = W.V110MUST;
    if (U && typeof U.openStep === "function" && !U.openStep.__u26) { const o = U.openStep, f = function () { const r = o.apply(this, arguments); try { hookStep(); decoStep($("dialog.v110m-sdlg")); } catch (e) { err("openStep", e); } return r; }; copyKeys(o, f); f.__u26 = 1; U.openStep = f; }
  } catch (e) { err("must", e); }
  W.addEventListener("click", (e) => { try { const t = e.target && e.target.closest ? e.target : null; if (t && t.closest("#uxsearch")) setTimeout(pal, 0); if (t && !$("dialog.v110m-sdlg.u26-chk") && $("dialog.v110m-sdlg")) hookStep(); } catch (x) { err("click", x); } }, false);
  W.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") setTimeout(pal, 0); }, false);
  let rz = 0; W.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { run(); place(); later(); }, 200); });
})(() => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } });
