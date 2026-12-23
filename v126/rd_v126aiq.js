/* 22.26 aiq の画面の手直し（両版）。logic_v2226aiq.js（window.V126AIQ）の後に読む。
   F06 AI 相談の会話の最初の吹き出しを「商品名・目的と推奨の質問・読み込んだ中身」の3点に言い直す（文字は増やさない・畳まない）。
       推奨の質問は商品の要点（V126AIQ.prodKey の値）入り。同じ問いの質問の例がある時はその例を押す（同じ行き先）、無い時は自由文で聞く。
       質問の例（.qb）の長い見本の問いを短い言い方に（日本語だけ・答えは同じ）。AI の数え方の文（v99 adm）を短い言い方に。
       相談に戻った時（この商品の AI 相談に2回目から入った時・会話がある時）は、入力欄の上に「商品名：要点」の1行を置き、吹き出しの商品名と推奨の質問の要点は省く。
   F07 提案の箱（22.16 v116 sug）の最初の1件に目的（例「国を絞るため：」）を添える。丸（工程）の説明（title）に目的を入れ、丸が目的の絞り込みであることを示す。
   opt：intro（F06 吹き出し）・revisit（F06 再訪の1行）・sugp（F07）。V126AIQ.sw = false で 22.25 と同じ（書いた所は元に戻す）。
   opt.lean（12/21 夜）：同期サーバーにつながらない時（AI の利用の欄が出ない時）も字数を 22.25 以下に。推奨の質問＝同じ問いの質問の例の言い方＋（要点）
       （段6は［価格は？］にまとめる・要点は10字より長ければ短い方の値）・読み込んだ中身「参照：」・再訪の1行は要点だけ・提案の目的「国を絞る：」（日本語）。
   いつ：RDX.after（仕上げ）の後に1回＋60ms・650ms 後、押した 1.15秒後、読み込みの後。常時の見張り・繰り返しのタイマーは作らない。同じ中身なら書き換えない。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V126AIQ;
  if (!V || V === false || V.__rd) return;
  V.__rd = 1;
  const RD = W.RDX;
  const M = V.M, E = V.E, on = V.on;
  const err = (k, e) => { try { V._err("rd:" + k, e); } catch (x) { /* 記録だけ */ } };
  const DD = () => { try { return typeof D !== "undefined" ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  // 工程ごとの目的（4か国語）
  const PUR = [
    ["商品の情報をそろえる", "complete product info", "完善商品信息", "completar los datos"],
    ["国を絞る", "narrow down countries", "缩小目标国家", "acotar países"],
    ["規制を確かめる", "check regulations", "确认法规", "revisar normas"],
    ["資料をつくる", "make sales materials", "制作资料", "crear materiales"],
    ["相手を探す", "find buyers", "寻找买家", "buscar compradores"],
    ["条件を決める", "set terms", "确定条件", "fijar condiciones"],
    ["出荷と入金を進める", "ship and get paid", "推进出货与收款", "enviar y cobrar"],
  ];
  const pur = (V.purpose = (n) => { const p = PUR[(+n || 1) - 1] || PUR[0]; return M(p[0], p[1], p[2], p[3]); });
  // lean（12/21 夜）：同期サーバーにつながらない時（AI の利用の欄が出ない時）も字数を 22.25 以下に。日本語の言い方だけ短く（英中西は今のまま・段6のまとめは全部の言語）
  const lean = () => on("lean");
  const ja = () => V.lang() === "ja";
  // 提案の1件目の目的：lean の日本語は吹き出しと同じ「国を絞る：」
  const purFor = (n) => M(pur(n) + (lean() ? "：" : "ため："), "To " + pur(n) + ": ", "为了" + pur(n) + "：", "Para " + pur(n) + ": ");
  function phNow() {
    try { const S = W.V116SUG; if (S && typeof S.cur === "function") { const c = S.cur(); if (c && c.now) return +c.now; } } catch (e) { err("ph", e); }
    return 1;
  }
  V.phNow = phNow;
  // 商品名の短い形（容量・型番・かっこを外す）
  function shortName(item) {
    let s = String(item || "").normalize("NFKC").replace(/[（(][^）)]*[）)]/g, "").replace(/\s+\d[\d.,]*\s*(?:g|kg|ml|mL|L|oz|本|個|袋)\b.*$/i, "").trim();
    const t = s.split(/\s+/);
    if (Array.from(s).length > 12 && t.length > 1) s = t.slice(-1)[0].length >= 2 ? t.slice(-1)[0] : t[0];
    if (Array.from(s).length > 12) s = Array.from(s).slice(0, 12).join("");
    return s;
  }
  V.shortName = shortName;
  // 推奨の質問に入れる要点の値：1つ目（lean の時、10字より長ければ短い方の値。例 チェア「W450×D520×H780mm」→「個装箱2脚入」）
  const ALEN = (s) => Array.from(String(s || "")).length;
  function recKey(d, noKey) {
    const P = (!noKey && V.keyParts) ? V.keyParts(d, { cty: V.premCty ? V.premCty() : "" }) : [];
    let k = P[0] ? P[0].v : "";
    if (k && lean() && ALEN(k) > 10) { const s = P.map((x) => x.v).sort((a, b) => ALEN(a) - ALEN(b))[0]; if (s && ALEN(s) < ALEN(k)) k = s; }
    return k;
  }
  V.recKey = recKey;
  // 推奨の質問（工程ごと・商品の要点入り）
  function recQ(d, ph, noKey) {
    const k1 = recKey(d, noKey);
    const cty = V.premCty ? V.premCty() : "";
    const sub = k1 ? M("この商品（" + k1 + "）", "this product (" + k1 + ")", "本商品（" + k1 + "）", "este producto (" + k1 + ")") : M("この商品", "this product", "本商品", "este producto");
    switch (+ph) {
      case 1: return M(sub + "で、輸出に足りない情報は？", "What info is missing to export " + sub + "?", "出口" + sub + "还缺少哪些信息？", "¿Qué falta para exportar " + sub + "?");
      case 3: return cty ? M(cty + "で" + sub + "に要る規制は？", "What rules apply to " + sub + " in " + cty + "?", sub + "在" + cty + "需要哪些法规？", "¿Qué normas aplican a " + sub + " en " + cty + "?") : M(sub + "に要る規制は？", "What rules apply to " + sub + "?", sub + "需要哪些法规？", "¿Qué normas aplican a " + sub + "?");
      case 4: return M(sub + "の強みは？", "What are the strengths of " + sub + "?", sub + "的优势是什么？", "¿Puntos fuertes de " + sub + "?");
      case 5: return M(sub + "に合うバイヤーは？", "Which buyers fit " + sub + "?", "适合" + sub + "的买家？", "¿Qué compradores encajan con " + sub + "?");
      // 段6：lean の時は質問の例［価格は？］と同じ問い（推奨の側に1つにまとめる）
      case 6: return lean() ? M(sub + "の価格は？", "Price of " + sub + "?", sub + "的价格？", "¿Precio de " + sub + "?")
        : M(sub + "の価格と最小ロットと納期を教えて", "Price, MOQ and lead time of " + sub + "?", sub + "的价格、最小起订量和交货期？", "¿Precio, pedido mínimo y plazo de " + sub + "?");
      case 7: return M((cty ? cty + "へ" : "") + sub + "を出す時に要る書類は？", "Documents to ship " + sub + (cty ? " to " + cty : "") + "?", (cty ? "向" + cty : "") + "出货" + sub + "需要哪些单据？", "¿Documentos para enviar " + sub + (cty ? " a " + cty : "") + "?");
      default: return M(sub + "が売れる国は？", "Which countries can buy " + sub + "?", sub + "能卖到哪些国家？", "¿En qué países se vende " + sub + "?");
    }
  }
  V.recQ = recQ;
  // 推奨の質問のボタンの文字：lean の日本語は、同じ問いの質問の例の言い方＋（要点）（再訪は例の言い方だけ）。押した時に聞く問いは recQ のまま
  const EXL = { 1: "足りない情報は？", 2: "どの国に売れる？", 4: "強みは？", 6: "価格は？" };
  function recLabel(d, ph, noKey) {
    if (lean() && ja() && EXL[+ph]) { const k = recKey(d, noKey); return EXL[+ph] + (k ? "（" + k + "）" : ""); }
    return recQ(d, ph, noKey);
  }
  V.recLabel = recLabel;
  function ask(q) {
    try { if (typeof W.askFree === "function") { W.askFree(q); return true; } } catch (e) { err("ask", e); }
    try { const t = Dc.getElementById("aiq"), b = Dc.getElementById("aisend"); if (t && b) { t.value = q; b.click(); return true; } } catch (e) { err("ask2", e); }
    return false;
  }

  /* ════════════ F06 あいさつの吹き出し ════════════ */
  // AI 相談の画面に入った回数（商品ごと・このタブの間）。画面の描き直しでは数えない（ほかの画面に移った後に入った時だけ）
  const SEEN = "v126aiq_visit";
  let wasAi = false, lastItem = "";
  function vGet() { try { return JSON.parse(sessionStorage.getItem(SEEN) || "{}") || {}; } catch (e) { return {}; } }
  function visits(k) { return +(vGet()[k] || 0); }
  function track() {
    const d = DD(); const isAi = !!Dc.getElementById("chat") && !!inputBox();
    const it = d && d.item ? String(d.item) : "";
    if (isAi && it && (!wasAi || lastItem !== it)) { try { const o = vGet(); o[it] = (+o[it] || 0) + 1; const ks = Object.keys(o); if (ks.length > 40) delete o[ks[0]]; sessionStorage.setItem(SEEN, JSON.stringify(o)); } catch (e) { /* 控えなし */ } }
    wasAi = isAi; lastItem = isAi ? it : "";
  }
  function hiBubble() {
    const c = Dc.getElementById("chat"); if (!c) return null;
    const m = c.querySelector(":scope > .m.a"); if (!m) return null;
    const bb = m.querySelector(".bb"); if (!bb) return null;
    if (bb.getAttribute("data-v126aiq") === "hi") return bb;
    return /を読み込んでいます/.test(bb.textContent || "") ? bb : null;
  }
  function loadedTxt(d) {
    return M((lean() ? "参照：" : "読み込み済み：") + "{c} {n}項目／規制 {r}か国／商談 {f}件", "Loaded: {c} {n} / rules {r} countries / deals {f}", "已读取：{c} {n} 项／法规 {r} 国／商谈记录 {f} 件", "Cargado: {c} {n} / normas {r} países / tratos {f}")
      .replace("{c}", d.compTitle || M("成分表", "Composition", "成分表", "Composición")).replace("{n}", String((d.compRows || []).length)).replace("{r}", String(Object.keys(d.regs || {}).length)).replace("{f}", String((d.fb || []).length));
  }
  function paintHi() {
    const bb = hiBubble();
    const d = DD();
    if (!bb || !d || !d.item) return;
    if (!on("intro") || !on("key")) { restoreHi(bb); return; }
    const c = Dc.getElementById("chat");
    // 再訪：ほかの画面からこの商品の AI 相談に戻ってきた（このタブの間で2回目から）・会話がもうある
    const revisit = visits(String(d.item)) >= 2 || !!(c && c.querySelector(".m.u"));
    const key = V.prodKey(d);
    const ph = phNow();
    // 入力欄が見つからない画面では、要点は吹き出しの推奨の質問の中に残す
    const keyIn = !(revisit && on("revisit") && !!inputBox());
    // 再訪の時は要点が入力欄の上に出るので、推奨の質問の（要点）は省く（同じ文を2回出さない）
    const q = recQ(d, ph, !keyIn);
    const lab = recLabel(d, ph, !keyIn);
    const dup = dupChip(ph);
    bb.__v126aiqKeyIn = keyIn;
    markDup(dup);
    const sig = [V.lang(), d.item, key, ph, q, lab, keyIn ? 1 : 0, lean() ? 1 : 0].join("|");
    if (bb.getAttribute("data-v126aiq-s") === sig) return;
    if (bb.__v126aiq0 == null) bb.__v126aiq0 = bb.innerHTML;
    // 再訪は商品名を吹き出しから外し、入力欄の上の要点の行へ（lean は要点だけ・商品名は上の帯と title。lean を切ると「商品名：要点」）
    const L1 = keyIn ? "<b>" + E(d.item) + "</b>" : "";
    const L2 = E(M(pur(ph) + "：", "To " + pur(ph) + ": ", "为了" + pur(ph) + "：", "Para " + pur(ph) + ": ")) + '<button type="button" class="q v126aiq-rq" data-v126aiq-q="' + E(q) + '"' + (lab !== q ? ' title="' + E(q) + '"' : "") + ">" + E(lab) + "</button>";
    const L3 = E(loadedTxt(d));
    bb.innerHTML = (L1 ? '<span class="v126aiq-l" data-noi18n="1">' + L1 + "</span>" : "") + '<span class="v126aiq-l" data-noi18n="1">' + L2 + '</span><span class="v126aiq-l v126aiq-ld" data-noi18n="1">' + L3 + "</span>";
    bb.setAttribute("data-v126aiq", "hi");
    bb.setAttribute("data-v126aiq-s", sig);
    bb.setAttribute("data-v126aiq-k", String(d.item));
    const b = bb.querySelector(".v126aiq-rq");
    if (b) b.addEventListener("click", (e) => {
      e.preventDefault();
      // 下の質問の例に同じ問いがある時は、その例を押したのと同じ行き先（今までの答え）へ
      const c0 = dupChip(phNow());
      if (c0) { c0.click(); return; }
      ask(b.getAttribute("data-v126aiq-q") || "");
    });
    V.n.hi = (V.n.hi || 0) + 1;
  }
  // 推奨の質問と同じ問いの「質問の例」（22.25 までの #chat .qb の button.q）は、推奨の側に1つにまとめる（同じ問いを2回出さない）。
  //  押した時の行き先は同じ（推奨のボタンがその例を押す）。段 1・2・4 だけ（意味が同じ例がある段）
  //  段6（条件を決める）は lean の時だけ［価格は？］（推奨の質問も同じ「この商品の価格は？」）
  const DUPRE = { 1: /足りない情報|missing|缺少|falta/i, 2: /どの国に売れ|which countr|哪些国家|qué países/i, 4: /^強みは|^strength|^优势|^puntos fuertes/i, 6: /^価格(は|を教えて)|^price|^价格|^precio/i };
  function dupChip(ph) {
    const re = DUPRE[+ph]; if (!re || !on("intro") || (+ph === 6 && !lean())) return null;
    const qb = qbOf(); if (!qb) return null;
    let hit = null;
    qb.querySelectorAll("button.q[data-q], button.q[data-free]").forEach((x) => { if (!hit && re.test(String(x.__v126aiq0 != null ? x.__v126aiq0 : x.textContent || "").trim())) hit = x; });
    return hit;
  }
  // 質問の例の並び（#chat のすぐ後ろの .qb・22.25 までの vAI）
  function qbOf() { const c = Dc.getElementById("chat"); const n = c && c.parentNode ? c.parentNode.querySelector(":scope > .qb") : null; return n; }
  function markDup(x) {
    const qb = qbOf(); if (!qb) return;
    qb.querySelectorAll("[data-v126aiq-dup]").forEach((y) => { if (y !== x) y.removeAttribute("data-v126aiq-dup"); });
    if (x && x.getAttribute("data-v126aiq-dup") !== "1") x.setAttribute("data-v126aiq-dup", "1");
  }
  function restoreHi(bb) {
    try { markDup(null); if (bb && bb.__v126aiq0 != null && bb.getAttribute("data-v126aiq") === "hi") { bb.innerHTML = bb.__v126aiq0; bb.removeAttribute("data-v126aiq"); bb.removeAttribute("data-v126aiq-s"); } } catch (e) { err("restoreHi", e); }
  }
  // 再訪：入力欄の上に要点の1行
  // 相談の入力欄のかたまり（PC：#aiq の .composer／スマホの専用の画面：#chat の後ろの最初の入力欄のかたまり）
  function inputBox() {
    const t = Dc.getElementById("aiq");
    if (t && t.offsetParent !== null) return t.closest(".composer") || t;
    const c = Dc.getElementById("chat"); const w = Dc.getElementById("well");
    if (!c || !w) return null;
    const all = [...w.querySelectorAll("textarea, input[type=text]")].filter((x) => c.compareDocumentPosition(x) & 4 && x.offsetParent !== null);
    const x = all[0]; if (!x) return null;
    return x.closest(".composer, form") || x.parentElement || x;
  }
  function paintKeyLine() {
    const cm = inputBox();
    const old = Dc.querySelector(".v126aiq-kl");
    const d = DD();
    const bb = hiBubble();
    const want = !!(cm && d && d.item && on("intro") && on("revisit") && on("key") && bb && bb.getAttribute("data-v126aiq") === "hi" && bb.__v126aiqKeyIn === false);
    if (!want) { if (old) old.remove(); return; }
    const key = V.prodKey(d);
    if (!key) { if (old) old.remove(); return; }
    // lean：要点だけ（商品名は上の帯・商品の札にある。要点の中の「容量」「販売国」などの言葉で何の値か分かる）。何の行かは title・読み上げに
    const lab = lean() ? "" : d.item + M("：", ": ", "：", ": ");
    const txt = lab + key;
    if (old && old.textContent === txt && old.nextElementSibling === cm) return;
    if (old) old.remove();
    const p = Dc.createElement("p");
    p.className = "v126aiq-kl"; p.setAttribute("data-noi18n", "1");
    if (lab) { const b = Dc.createElement("b"); b.textContent = lab; p.appendChild(b); }
    else { const t = M("この商品の要点", "Key facts of this product", "本商品要点", "Datos clave del producto") + "（" + d.item + "）"; p.title = t; p.setAttribute("aria-label", t + "：" + key); }
    p.appendChild(Dc.createTextNode(key));
    cm.parentNode.insertBefore(p, cm);
  }

  /* ════════════ F07 提案の箱：最初の1件に目的 ════════════ */
  function paintSug() {
    const box = Dc.querySelector("section.v116s-box"); if (!box) return;
    const sel = box.querySelector("button.v116s-c[aria-pressed=true]");
    const ph = sel ? +sel.getAttribute("data-v116sph") : phNow();
    const first = box.querySelector(".v116s-tl > button.v116s-t");
    const has = first && first.querySelector(".v126aiq-pp");
    if (!on("sugp")) { box.querySelectorAll(".v126aiq-pp").forEach((x) => x.remove()); return; }
    if (first) {
      const t = purFor(ph);
      if (!has || has.textContent !== t) { if (has) has.remove(); const s = Dc.createElement("span"); s.className = "v126aiq-pp"; s.setAttribute("data-noi18n", "1"); s.textContent = t; first.insertBefore(s, first.firstChild); }
    }
    box.querySelectorAll("button.v116s-c").forEach((c) => {
      const n = +c.getAttribute("data-v116sph");
      const t0 = c.getAttribute("data-v126aiq-t0") != null ? c.getAttribute("data-v126aiq-t0") : (c.getAttribute("title") || "");
      if (c.getAttribute("data-v126aiq-t0") == null) c.setAttribute("data-v126aiq-t0", t0);
      const t = M("目的：", "Goal: ", "目的：", "Objetivo: ") + pur(n) + (t0 ? M("（", " (", "（", " (") + t0 + M("）", ")", "）", ")") : "");
      if (c.getAttribute("title") !== t) c.setAttribute("title", t);
    });
  }

  // AI 相談の画面の「今日の AI の利用」の数え方の文（21.99 v99 adm）を、同じ中身の短い言い方に（文字を減らす）
  const HOW0 = /^数え方：STANDAGE の AI に頼むたびに1回|^How it is counted: one per request to STANDAGE AI|^计数方法：每次请求 STANDAGE 的 AI|^Cómo se cuenta: una por cada solicitud a la IA de STANDAGE/;
  const howShort = () => M("数え方：AI に頼むたびに1回（質問・Web 検索・資料・写真・訳も1回。答えが無くても1回、内蔵エンジンの答えは数えない）。毎日0時（日本時間）に0へ。", "Counting: 1 per AI request (questions, web search, documents, photos, translations; unanswered requests count, built-in engine answers don't). Resets at midnight JST.", "计数：每次请求 AI 计 1 次（提问・网络搜索・资料・照片・翻译；未返回答案也计入，内置引擎不计）。每天 0 点（日本时间）归零。", "Cómo se cuenta: 1 por solicitud a la IA (preguntas, web, documentos, fotos, traducciones; cuentan las sin respuesta, no el motor integrado). Vuelve a 0 a medianoche (JST).");
  function paintHow() {
    const w = Dc.getElementById("well"); if (!w || !Dc.getElementById("chat")) return;
    w.querySelectorAll(".v99adm-how").forEach((el) => {
      if (!on("intro")) { if (el.__v126aiq0 != null && el.textContent !== el.__v126aiq0) el.textContent = el.__v126aiq0; return; }
      const t = el.textContent || "";
      const n = howShort();
      if (t === n) return;
      if (!HOW0.test(t)) return;
      el.__v126aiq0 = t; el.textContent = n; el.setAttribute("data-v126aiq", "how");
    });
  }
  // 質問の例（22.25 までの vAI の .qb・見本の3つの問い）を短い言い方に。「どの国」の例には商品の要点を入れる（F06：質問の例に要点）。
  //  押した時の行き先（data-q・今までの答え）は変えない。日本語の時だけ（ほかの言語は今までの訳のまま）
  const CHIPS = [
    [/^明日の商談、何を聞かれそうですか？$/, () => "商談で聞かれそうなことは？"],
    [/^なぜ話が止まったのか、まとめてください。$/, () => "話が止まった理由は？"],
    [/^この商品[、は]どの国に売れますか？$/, (k1) => k1 ? (lean() ? "どの国に売れる？（" + k1 + "）" : "この商品（" + k1 + "）が売れる国は？") : ""],
    [/^価格を教えてください$/, () => "価格は？"],
    [/^フルパワーで動かすには何が足りませんか？$/, () => "フルパワーに足りないものは？"],
  ];
  function paintChips() {
    const qb = qbOf(); if (!qb) return;
    const ja = V.lang() === "ja";
    qb.querySelectorAll(":scope > button.q[data-q]").forEach((x) => {
      if (!on("intro") || !ja) { if (x.__v126aiq0 != null && x.textContent !== x.__v126aiq0) { x.textContent = x.__v126aiq0; x.removeAttribute("data-v126aiq-c"); } return; }
      const t0 = x.__v126aiq0 != null ? x.__v126aiq0 : (x.textContent || "").trim();
      const hit = CHIPS.find((c) => c[0].test(t0)); if (!hit) return;
      const d = DD();
      const n = hit[1](d ? recKey(d) : ""); if (!n) return;
      if (x.textContent === n) return;
      if (x.__v126aiq0 == null) x.__v126aiq0 = x.textContent;
      x.textContent = n; x.setAttribute("data-v126aiq-c", "1"); x.title = t0;
    });
  }
  function paint() {
    if (V.sw === false) { try { restoreHi(hiBubble()); const o = Dc.querySelector(".v126aiq-kl"); if (o) o.remove(); Dc.querySelectorAll(".v126aiq-pp").forEach((x) => x.remove()); } catch (e) { err("off", e); } return; }
    try { track(); } catch (e) { err("track", e); }
    try { paintHi(); } catch (e) { err("hi", e); }
    try { paintHow(); } catch (e) { err("how", e); }
    try { paintChips(); } catch (e) { err("chips", e); }
    try { paintKeyLine(); } catch (e) { err("kl", e); }
    try { paintSug(); } catch (e) { err("sug", e); }
  }
  V.paint = paint;
  let soonT = 0;
  let lateT = 0;
  // 21.90 v90 の区切りの文は描き直しの 0・400ms 後に入るので、その後にもう1回だけ（繰り返さない）
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); clearTimeout(lateT); lateT = setTimeout(() => { lateT = 0; paint(); }, 650); };
  function wrapAfter() {
    try {
      if (!RD) return;
      const a0 = RD.after;
      if (typeof a0 === "function" && !a0.__v126aiq) {
        const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); } catch (e) { err("after", e); } return r; };
        fn.__v126aiq = 1;
        Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
        RD.after = fn;
      }
    } catch (e) { err("after0", e); }
  }
  wrapAfter();
  W.addEventListener("load", () => { setTimeout(() => { wrapAfter(); paint(); }, 2700); }, { once: true });
  let clickT = 0;
  Dc.addEventListener("click", (e) => {
    // 提案の丸を押した後は v116 が描き直す（0秒）ので、その後に目的を付け直す
    try { if (e.target && e.target.closest && e.target.closest("button.v116s-c")) setTimeout(paint, 0); } catch (x) { /* 次へ */ }
    clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1150);
  }, true);
})();
