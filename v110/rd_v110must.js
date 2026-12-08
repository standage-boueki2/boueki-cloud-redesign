/* 22.10 must の見せ方（数えは logic_v2210must.js・window.V110MUST_LOGIC）
   ① ステップの画面の上に1行：「この商品（〇〇）で要るものを AI商社マンが選んでいます」＋そのステップの要るもの n/m＋小さい「業種を変える」（窓）
      ＋「あると良いもの n件（AI商社マンの提案）」。進み 0% のステップは、その下に大きく「まずこれを1つ」（押すと、その所へ移って光る）
   ② Nice to Have（物差しの「重要」「あると良い」・この業種で要らない項目）を、そのステップの画面の「AI商社マンの提案」（V107ZU.tips）へ漏れなく
   ③ 画面の Nice to Have の箱を、名前のある窓「〇〇を見る」へ（22.07 zu エンジンの act:"win"・中の部品はそのまま動く）
   ④ 商談を記録する窓：業種と状況で要る欄だけを出し、ほかは「ほかの項目も入れる（n）」の窓へ（欄は消さない・値はそのまま）。議事録の自動入力も窓へ
   ⑤ 現在地バーの項目の一覧の li に data-v110who（ball が2列に並べるときに使う）
   切り替え：V110MUST.sw=false で直す前（1行・窓・欄の移動を全部戻す）。V110MUST.opt.<bar|first|tips|win|deal>。V110MUST.err＝最後のエラー
   CSP：インラインの onclick・style 属性は使わない（クラスと addEventListener）。外から来た文字は textContent。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V110MUST, L = W.V110MUST_LOGIC;
  if (!V || !L || V.__rd) return;
  V.__rd = 1;
  const L4 = V.L4, lang = V.lang;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 160); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = () => V.sw !== false;
  const curKey = () => { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() : ""; } catch (e) { return ""; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const btn = (cls, txt) => { const b = mk("button", cls, txt); b.type = "button"; return b; };
  const SCR2STEP = { item: 1, up: 1, cty: 2, "ops:reg": 3, deck: 4, db: 5, msg: 5, deal: 6, "dash:case": 6, "ops:doc": 7, "ops:ship": 7, "ops:ord": 7 };
  const STEPSCR = { 1: ["item", "up"], 2: ["cty"], 3: ["ops:reg"], 4: ["deck"], 5: ["db", "msg"], 6: ["deal", "dash:case"], 7: ["ops:doc", "ops:ship", "ops:ord"] };
  V.SCR2STEP = SCR2STEP; V.STEPSCR = STEPSCR;
  // 1行（この商品で要るもの）を出す画面＝ステップの主な画面だけ（やりとり・案件は出さない＝情報を最小に。提案〔tips〕は出す）
  const NOBAR = { msg: 1, "dash:case": 1 };
  const barScr = (k) => !!SCR2STEP[k] && !NOBAR[k];
  const WHO = { cust: ["お客様", "You", "客户", "Usted"], stg: ["STANDAGE", "STANDAGE", "STANDAGE", "STANDAGE"], ai: ["AI がつくる→お客様が確かめる", "AI drafts, you check", "AI 起草→客户确认", "La IA prepara, usted revisa"] };
  const w4 = (a) => L4(a[0], a[1], a[2], a[3]);
  const sn = (n) => (n < 10 ? "0" : "") + n;

  /* ───── 移る・光らせる（現在地バーと同じ動き） ───── */
  const vis = (el) => !!el && !!el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
  function findIn(w, needles) {
    if (!w) return null;
    const cand = $$("h1,h2,h3,h4,h5,summary,button,label,b,strong,dt,li,td,th,p,span,a", w).filter((el) => !el.closest("#rdjny,.rd-hero,.v110m-bar") && vis(el));
    for (const nd of needles || []) {
      if (!nd) continue;
      let best = null, bl = 1e9;
      cand.forEach((el) => { const t = (el.innerText || el.textContent || "").trim(); if (t && t.indexOf(nd) >= 0 && t.length < bl && t.length < nd.length + 120) { best = el; bl = t.length; } });
      if (best) return best;
    }
    return null;
  }
  function flash(el) {
    const box = el.closest(".rd-card, .k-card, .c, section, li, tr, .rd-x") || el;
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { el.scrollIntoView(); }
    [box, el].forEach((x) => { clearTimeout(x._jnyT); x.classList.remove("k-jnyhit"); void x.offsetWidth; x.classList.add("k-jnyhit"); x._jnyT = setTimeout(() => x.classList.remove("k-jnyhit"), 3200); });
  }
  // 聞くことは AI商社マンの入力に入れるだけ（送らない＝お客様が「質問する」を押す）
  function prefillAsk(q) {
    try { W.RDX.goKey("ai"); } catch (e) { err("goAi", e); return; }
    let n = 0;
    const put = () => { const x = D.getElementById("k-askq"); if (x) { x.value = q; x.dispatchEvent(new Event("input", { bubbles: true })); try { x.focus({ preventScroll: false }); } catch (e) { /* 無視 */ } cnt("prefill"); return; } if (++n < 15) setTimeout(put, 200); };
    setTimeout(put, 300);
  }
  function goAct(a) {
    if (!a) return;
    cnt("go");
    const k = a.k || "item";
    const after = (t) => {
      const w = $("#well"); const el = findIn(w, a.find);
      if (el) { flash(el); if (a.act && typeof W[a.act] === "function") setTimeout(() => { try { W[a.act](); } catch (e) { /* 無視 */ } }, 650); return; }
      if (t < 8) { setTimeout(() => after(t + 1), 300); return; }
      if (a.act && typeof W[a.act] === "function") { try { W[a.act](); } catch (e) { /* 無視 */ } return; }
      if (a.ask) prefillAsk(a.ask);
    };
    if (curKey() !== k) { try { if (typeof closeDW === "function") closeDW(); } catch (e) { /* 無視 */ } try { W.RDX.goKey(k); } catch (e) { err("goKey", e); } setTimeout(() => after(0), 700); } else after(0); // eslint-disable-line no-undef
  }
  V.goAct = goAct;

  /* ───── ① 1行と「まずこれを1つ」 ───── */
  let AIQ = "";
  function bar() {
    const w = $("#well"); if (!w) return;
    let el = $(":scope > .v110m-bar", w);
    const k = curKey(); const st = barScr(k) ? SCR2STEP[k] : 0; const T = ten();
    if (!on() || !V.opt.bar || !st || !T || !T.item || D.body.classList.contains("locked")) { if (el) el.remove(); return; }
    let ty, must, nice, R, s;
    try { ty = L.type(T); must = L.items(T, st); nice = L.nice(T, st); R = W.RDX && W.RDX._jny; s = R && R.S ? R.S[st - 1] : null; } catch (e) { err("bar", e); return; }
    const n = must.filter((x) => x.done).length, m = must.length;
    const pct = s && typeof s.pct === "number" ? s.pct : (m ? Math.round((n / m) * 100) : 0);
    const first = V.opt.first && m && pct === 0 ? must.find((x) => !x.done) : null;
    // 業種が表で決まらない商品は、本物の AI に1回だけ聞く（AI につながっているときだけ・同じ商品で2回聞かない）
    const aiKey = (T.item || "") + "|" + (T.hs || "");
    if (ty.by === "未定" && AIQ !== aiKey && typeof V.aiDecide === "function") { AIQ = aiKey; V.aiDecide(T).then((r) => { if (r) { try { W.RDX.jnyPaint(true); } catch (e) { /* 無視 */ } later(); } }).catch((e) => err("aiDecide", e)); }
    const sig = [lang(), k, T.item, ty.type, ty.by, n, m, nice.length, pct, first ? first.key : "", V.aiBusy ? 1 : 0].join("|");
    const anchor = (() => { let a = null; $$(":scope > .rd-hero, :scope > .z6-one, :scope > .v107o-one", w).forEach((x) => { a = x; }); return a; })();
    // 置き場所：上のかたまり（今日の1手・22.08 zud の行・pi の PI の札など）の中にあれば動かさない
    //   （ほかの層と「〇〇のすぐ後ろ」を取り合うと、互いに入れ直して動き続ける＝22.10 の /L-all で 10秒に 45回。12/7 20:30 に直した）
    const posOk = () => {
      if (!el || el.parentElement !== w) return false;
      if (!anchor) return $$(":scope > *", w).indexOf(el) <= 3;
      if (!(anchor.compareDocumentPosition(el) & 4)) return false;
      let n2 = 0; for (let x = anchor.nextElementSibling; x && x !== el; x = x.nextElementSibling) { if (++n2 > 3) return false; }
      return true;
    };
    if (el && el.__sig === sig && posOk()) return;
    if (!el) { el = mk("div", "v110m-bar"); el.setAttribute("role", "region"); el.setAttribute("data-noterm", "1"); }
    el.textContent = "";
    const t = mk("div", "v110m-t");
    t.appendChild(D.createTextNode("🧭 "));
    t.appendChild(D.createTextNode(L4("この商品（", "AI Trade Partner picks what this product (", "AI 贸易专员为该商品（", "El asistente IA elige lo que este producto (")));
    t.appendChild(mk("b", "", ty.label));
    t.appendChild(D.createTextNode(L4("）で要るものを AI商社マンが選んでいます。", ") needs. ", "）挑选必需的项目。", ") necesita. ")));
    // 数（そろった a / m）は上の現在地バーの ％ と、ステップの入力の窓の見出しにある（同じ数を2度書かない・1行で言い切る）。読み上げには残す
    const s1b = s1Split(must, st);
    if (s1b) el.setAttribute("aria-label", L4("この商品で要るもの（STEP 01：商品の情報 " + s1b.bn + " / " + s1b.bm + "・" + ty.labelJa + "で足すもの " + s1b.en + " / " + s1b.em + "）",
      "What this product needs (STEP 01: product info " + s1b.bn + " / " + s1b.bm + ", extra " + s1b.en + " / " + s1b.em + ")",
      "该商品必需的项目（STEP 01：商品信息 " + s1b.bn + " / " + s1b.bm + "，补充 " + s1b.en + " / " + s1b.em + "）",
      "Lo que necesita este producto (PASO 01: información " + s1b.bn + " / " + s1b.bm + ", extra " + s1b.en + " / " + s1b.em + ")"));
    else el.setAttribute("aria-label", L4("この商品で要るもの（STEP " + sn(st) + "：" + n + " / " + m + "）", "What this product needs (STEP " + sn(st) + ": " + n + " / " + m + ")", "该商品必需的项目（STEP " + sn(st) + "：" + n + " / " + m + "）", "Lo que necesita este producto (PASO " + sn(st) + ": " + n + " / " + m + ")"));
    if (V.aiBusy) t.appendChild(mk("span", "v110m-by", " " + L4("（AI商社マンが業種を考えています…）", "(AI is choosing the industry…)", "（AI 正在判断行业…）", "(La IA está eligiendo el sector…)")));
    else if (ty.by === "AI") t.appendChild(mk("span", "v110m-by", " " + L4("（業種は AI商社マンの判断）", "(industry chosen by AI)", "（行业由 AI 判断）", "(sector elegido por la IA)")));
    else if (ty.by === "選択") t.appendChild(mk("span", "v110m-by", " " + L4("（業種は御社が選んだもの）", "(industry you chose)", "（行业由贵司选择）", "(sector elegido por usted)")));
    el.appendChild(t);
    const cb = btn("v110m-chg", L4("業種を変える", "Change industry", "更改行业", "Cambiar sector"));
    cb.setAttribute("data-v110m", "chg"); cb.setAttribute("aria-haspopup", "dialog");
    el.appendChild(cb);
    if (nice.length && V.opt.tips) {
      const nb = btn("v110m-nice", L4("あると良いもの " + nice.length + "件は AI商社マンの提案に", nice.length + " nice-to-have → AI suggestions", "加分项 " + nice.length + " 件 → AI 建议", nice.length + " opcionales → sugerencias de la IA"));
      nb.setAttribute("data-v110m", "nice");
      el.appendChild(nb);
    }
    if (first) {
      const o = mk("div", "v110m-one");
      o.appendChild(mk("span", "v110m-oh", L4("STEP " + sn(st) + " はまだ 0%。まずこれを1つ：", "STEP " + sn(st) + " is at 0%. Start with this one:", "STEP " + sn(st) + " 仍为 0%。先做这一项：", "PASO " + sn(st) + " está en 0%. Empiece por esto:")));
      const ol = mk("span", "v110m-ol", first.label);
      ol.appendChild(mk("span", "v110m-who", w4(WHO[first.who] || WHO.cust)));
      o.appendChild(ol);
      const g = btn("v110m-go", L4("これをする →", "Do this →", "去做 →", "Hacerlo →"));
      g.setAttribute("data-v110m", "first");
      o.appendChild(g);
      el.appendChild(o);
      el.__first = first;
    } else el.__first = null;
    el.__sig = sig;
    if (!posOk()) { if (anchor) anchor.after(el); else w.prepend(el); cnt("barMove"); }
    cnt("bar");
  }
  V.bar = bar;

  /* ───── 業種を変える窓 ───── */
  let OPENER = null;
  function dlgType() {
    let d = $("dialog.v110m-dlg.v110m-tdlg");
    if (!d) { d = mk("dialog", "v110m-dlg v110m-tdlg"); d.setAttribute("aria-labelledby", "v110m-th"); d.setAttribute("data-noterm", "1"); d.setAttribute("data-z7ukind", "win"); D.body.appendChild(d); }
    const T = ten() || {}; const ty = L.type(T);
    d.textContent = "";
    const hd = mk("div", "v110m-dhd");
    const h = mk("h2", "", L4("業種を変える", "Change industry", "更改行业", "Cambiar sector")); h.id = "v110m-th"; hd.appendChild(h);
    const x = btn("btn g v110m-x", L4("閉じる", "Close", "关闭", "Cerrar")); hd.appendChild(x);
    d.appendChild(hd);
    const bd = mk("div", "v110m-dbd");
    bd.appendChild(mk("p", "", L4("いま：" + ty.label + "（" + ({ "表": "商品情報から", AI: "AI商社マンの判断", "選択": "御社が選んだもの", "未定": "まだ決まっていません" }[ty.by] || "") + "）。変えると、全部のステップの「要るもの」と、AI商社マンの成長レベルの物差しが一緒に変わります。",
      "Now: " + ty.label + ". Changing it updates what every step needs and the AI growth yardstick.", "当前：" + ty.label + "。更改后，各步骤的必需项目和 AI 成长标尺会一起变化。", "Ahora: " + ty.label + ". Al cambiarlo se actualiza lo que necesita cada paso y la medida de crecimiento de la IA.")));
    const g = mk("div", "v110m-tys"); g.setAttribute("role", "group"); g.setAttribute("aria-label", L4("業種", "Industry", "行业", "Sector"));
    L.types().forEach((o) => { const b = btn("", o.label); b.setAttribute("data-v110mty", o.key); b.setAttribute("aria-pressed", o.key === ty.type ? "true" : "false"); g.appendChild(b); });
    bd.appendChild(g);
    const aiOn = !!W.__llmMock || (typeof W.v73AiOn === "function" && W.v73AiOn());
    if (aiOn && V.opt.ai) {
      const ab = btn("btn v110m-aib", L4("AI商社マンに業種を決めてもらう", "Let the AI choose", "让 AI 判断行业", "Que la IA elija")); ab.setAttribute("data-v110m", "ai"); bd.appendChild(ab);
      const a = V.aiLast; if (a && a.ok === false && a.why) bd.appendChild(mk("p", "v110m-why", L4("前回の AI：", "Last AI: ", "上次 AI：", "Última IA: ") + a.why));
    }
    d.appendChild(bd);
    return d;
  }
  function openType(opener) {
    try { const d = dlgType(); OPENER = opener || null; d.showModal(); const f = $("[aria-pressed=true]", d) || $(".v110m-x", d); if (f) f.focus({ preventScroll: true }); cnt("tOpen"); } catch (e) { err("openType", e); }
  }
  V.openType = openType;
  const closeDlg = (d) => { try { if (d && d.open) d.close(); } catch (e) { if (d) d.removeAttribute("open"); } };
  D.addEventListener("close", (e) => { const t = e.target; if (t && t.matches && t.matches("dialog.v110m-dlg")) { const o = OPENER; OPENER = null; try { if (o && o.isConnected) o.focus({ preventScroll: true }); } catch (x) { /* 無視 */ } } }, true);

  /* ───── クリック（1か所で） ───── */
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest("[data-v110m],[data-v110mty]");
    if (!b) { if (t.matches && t.matches("dialog.v110m-dlg[open]")) { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDlg(t); } if (t.closest("dialog.v110m-dlg .v110m-x")) { e.preventDefault(); closeDlg(t.closest("dialog")); } return; }
    e.preventDefault();
    const a = b.getAttribute("data-v110m");
    if (b.hasAttribute("data-v110mty")) { const k = b.getAttribute("data-v110mty"); closeDlg(b.closest("dialog")); V.setType(k); cnt("pick"); setTimeout(later, 60); return; }
    if (a === "chg") { openType(b); return; }
    if (a === "nice") { cnt("niceGo"); try { W.RDX.goKey("ai"); } catch (x) { err("niceGo", x); } return; }
    if (a === "first") { const bar0 = b.closest(".v110m-bar"); if (bar0 && bar0.__first) goAct(bar0.__first.act); return; }
    if (a === "ai") { const d = b.closest("dialog"); b.disabled = true; V.aiDecide(ten(), true).then(() => { closeDlg(d); try { W.RDX.jnyPaint(true); } catch (x) { /* 無視 */ } later(); }).catch((x) => err("aiBtn", x)); return; }
    if (a === "more" || a === "mins") { openForm(a, b); return; }
    if (/^s(save|next|ask|go)$/.test(a)) stepClick(a, b);
  }, true);

  /* ───── ② Nice to Have → AI商社マンの提案（V107ZU.tips）・漏れなく ───── */
  let TSIG = "";
  function tips() {
    const Z = W.V107ZU; if (!Z || !Z.tips) return;
    const T = ten();
    const want = new Map(); // 画面のキー → [{id, tip, ask}]
    if (on() && V.opt.tips && T && T.item) {
      for (let st = 1; st <= 7; st++) {
        let list = []; try { list = L.nice(T, st); } catch (e) { err("nice", e); }
        list.forEach((x) => {
          const tip = L4("「" + x.label + "」もそろえますか？（" + (x.done ? "済み" : "あると良い") + "）", "Add “" + x.label + "”? (nice to have)", "要补充「" + x.label + "」吗？（加分项）", "¿Añadir «" + x.label + "»? (opcional)");
          const ask = x.ask && x.ask !== x.label ? x.ask : "「" + x.label + "」について、{商品}では何を用意すればよいか、短く教えてください。";
          STEPSCR[st].forEach((k) => { if (!want.has(k)) want.set(k, []); want.get(k).push({ id: "must:" + x.key, tip, ask }); });
        });
      }
    }
    const sig = [...want.entries()].map(([k, l]) => k + ":" + l.map((x) => x.id + x.tip).join(",")).join("|");
    if (sig === TSIG) return;
    TSIG = sig;
    Object.keys(Z.tips).forEach((k) => { const m = Z.tips[k]; if (m && m.forEach) [...m.keys()].forEach((id) => { if (/^must:/.test(id)) m.delete(id); }); });
    want.forEach((l, k) => { const m = Z.tips[k] || (Z.tips[k] = new Map()); l.forEach((x) => m.set(x.id, { tip: x.tip, ask: x.ask, id: x.id })); });
    cnt("tips");
  }
  V.tips = tips;
  // 漏れの確かめ：nice の項目が全部、そのステップの画面の提案にあるか（試験で使う）
  V.leak = function () {
    const Z = W.V107ZU; const T = ten(); const out = [];
    for (let st = 1; st <= 7; st++) L.nice(T, st).forEach((x) => STEPSCR[st].forEach((k) => { const m = Z && Z.tips && Z.tips[k]; if (!m || !m.has("must:" + x.key)) out.push(k + ":" + x.key); }));
    return out;
  };

  /* ───── ③ 画面の Nice to Have の箱を「〇〇を見る」の窓へ（エンジンの act:"win"） ───── */
  // 12/7 23:10 mu03（商品の「価格の条件」＝#v83pxc）を外した：22.06 No.679 が「商品情報に価格の有効期限が出る」と決めた所（qa106 t679 の1件が /L-must でも NG・must なしで OK）。価格の有効期限・物流費・供給量は見積・PI・AI の答えに使う Must の中身
  // 12/7 23:06 mu63（出荷の「この手続きでやっていること」＝.stk.fx18keep）を外した：22.08 zud が Must とした「受注内容 → 下の手続きパネル」の行き先（#stepart0）と、V108ZUD.sw=false で戻る開け閉めがこの箱の中にある（qa108 t_zud8 の2件が /L-must でも NG）。土台の fx18 も「残す」と決めた箱
  // 12/7 22:51 mu21 は #v107cSum の箱ごとではなく中の表（.v107c-tw）を窓に：22.07 cty の regSumPass が「箱のすぐ前は #sec-0」を守り、窓の札（箱のすぐ前に入る）と入れ替え合って、何もしない間も 1秒に約10回 描き直していた（まとめ役・cty の知らせ）
  // 12/7 22:13 22.08 zua が「その画面の Must Have」と決めた文（AI相談の成長レベル〔いちばん伸びる次の一手・一人前まで・6つの分野〕と任せる範囲の「社外への送信…必ずあなたが決めます。」・やりとりの「要対応・返信待ち」・タスクの「停滞中の案件・動きなし・対応する」）を隠していた窓 mua3・mua2・mu45・mu81 を外した（前の版の試験 t_must で見つけた）
  // 12/7 21:39 sec-N（土台が並び順で付ける番号）で選ばない：商品や国のカードの数で番号がずれ、別の箱（国のカード・AI の読み取り）を隠していた（cty の知らせ）。中身（押す先・子の並び）で選ぶ
  const DICT = [
    { id: "mu01", scr: "item", sel: "#well #v801nt", act: "win", label: "AIの気づきを見る" },
    { id: "mu02", scr: "item", sel: "#well #v103v1sales", act: "win", label: "営業用の資料を見る・足す" },
    // mu04（通関統計コネクトの箱＝関税込みの概算の表）は外した（12/8 まとめ役）：22.07 zub の決め「表の『関税込み概算』の列と FOB との比は見える所に・1行ずつの内訳は窓 s2i05」が先（qa107 t_ke_c）。窓の中に s2i05 の窓が入る形にもなっていた
    // mu05（商品の「AIはこの資料をこう理解しました」の箱＝#sec-7）も外した（12/8 まとめ役）：箱の最後の「商品の情報はそろいました。［営業資料へ］」が 22.08 zub の Must Have（完了と次の一手）・V108ZUB.sw=false の「資料から強みを」も見える（qa108 zub t_zub8）
    // mu06（商品のまとめ＝商品の情報はそろいました・営業資料へ・AIが使える状態か）・mu12（開拓しない国を登録する）も外した（12/8 まとめ役）：22.08 zub の Must Have（qa108 zub t_zub8）が先
    { id: "mu11", scr: "cty", sel: "#well div.c:has(> .rw > [data-onclick=\"go('ship')\"]):has(> .rw > [data-onclick=\"go('db')\"])", act: "win", label: "国を確定した後に進む画面を見る" },
    // mu21（規制のまとめ表）・mu22（出荷の進み具合＝国別レポート・見本を消す）・mu23（輸入時の税の目安）は外した（12/8 まとめ役）：22.07 zub の Must Have（qa107 zub t_zub の「香港・シンガポールの Must Have が全部見える」「規制のまとめ表の列と全部の列を見る」）が先
    // mu31（営業資料の #k-deckdone）・mu41（現地の STANDAGE ネットワーク＝拠点と担当者を見る）・mu43（商談パイプライン）・mu46（商談の状況）も外した（12/8 まとめ役）：22.07 zuc の Must Have（qa107 zuc t_must）が先。mu31 は「あと1項目」の箱の「バイヤーへの提案に進む」も隠していた
    { id: "mu32", scr: "deck", sel: "#well #v103v1dsl", act: "win", label: "営業用の資料を見る・足す" },
    // mu42（開拓・商談のサマリー＝連絡した相手・返信が届いた相手・商談が進んでいる相手・見積・契約の段階）も外した（12/8 まとめ役）：22.07 zuc の Must Have が先
    // 12/8 mu44 は「最近のアクティビティ」の箱（見出しに［すべてのやりとりを見る］＝data-rdgo="msg"）だけ：前は .rd-list の箱すべてに当たり、「連絡した相手（n社・新しい順）」の一覧まで同じ名前「最近のアクティビティを見る」の窓に入れていた（名前と中身が違う・2つ並ぶ）。連絡した相手は見えるまま
    { id: "mu44", scr: "db", sel: "#well section.rd-card:has(> .rd-list):has(> .rd-ch > [data-rdgo=\"msg\"])", act: "win", label: "最近のアクティビティを見る" },
    { id: "mu51", scr: "ops:doc", sel: "#well #fwdhist", act: "win", label: "AI見積の履歴を見る" },
    { id: "mu61", scr: "ops:ship", sel: "#well > .rd-x.rd-p2", act: "win", label: "出荷の関連画面を見る" },
    { id: "mu62", scr: "ops:ship", sel: "#well #fwdhist", act: "win", label: "AI見積の履歴を見る" },
    { id: "mu64", scr: "ops:ship", sel: "#well .g2 > #sec-2.c:has(#schat)", act: "win", label: "AI商社マンにまかせる（チャットで出荷を進める）を開く" },
    { id: "mu71", scr: "ops:ord", sel: "#well > .rd-x.rd-p2", act: "win", label: "受注・請求・入金の関連画面を見る" },
    { id: "mu82", scr: "today", sel: "#well > .rd-x.k-rm88", act: "win", label: "目標と道筋の提案を見る" },
    { id: "mua1", scr: "ai", sel: "#well > .rd-x.k-rm88", act: "win", label: "目標と道筋の提案を見る" },
    { id: "mua4", scr: "ai", sel: "#well #v73gp", act: "win", label: "この商品の育て方（商材の種類）を見る" },
    { id: "mua5", scr: "ai", sel: "#well > .rd-x.rd-p2 > .k-grid", act: "win", label: "AI があなたの代わりにできることを見る" },
  ].map((x) => Object.assign({ g: "must" }, x));
  V.DICT = DICT;
  function dictOn() {
    try {
      const A = W.V107ZU_DICT; if (!Array.isArray(A)) return;
      const has = A.some((x) => x && x.g === "must");
      if (on() && V.opt.win && !has) { DICT.forEach((x) => A.push(x)); cnt("dict"); }
      else if ((!on() || !V.opt.win) && has) { for (let i = A.length - 1; i >= 0; i--) if (A[i] && A[i].g === "must") A.splice(i, 1); cnt("dictOff"); }
    } catch (e) { err("dict", e); }
  }
  V.dictOn = dictOn;

  /* ───── ④ 商談を記録する窓：業種と状況で要る欄だけ ───── */
  // 1つの単位＝画面で並んで動くもの（見出しの p.lbl と欄・g2 の片側の箱など）
  function unitOf(id, root) {
    const el = D.getElementById(id); if (!el || !root.contains(el)) return null;
    // g2 の片側の箱
    let c = el; while (c && c.parentElement && c.parentElement !== root) { if (c.parentElement.classList && c.parentElement.classList.contains("g2")) return [c]; c = c.parentElement; }
    // 根の直下：前の p.lbl と一緒に
    if (el.parentElement === root) { const p = el.previousElementSibling; return p && p.matches("p.lbl") ? [p, el] : [el]; }
    return null;
  }
  const FR = { sec: null, ph: new Map(), dlg: null, mdlg: null, key: "" };
  // 単位の名前（ほかの項目の窓の並び）・どの単位を窓へ出せるか
  const UNITS = [
    { k: "date", ids: ["dfD", "dfOwner"], whole: true },
    { k: "per", ids: ["v56dper"] },
    { k: "ch", ids: ["dfCh"] },
    { k: "p", ids: ["dfP"] },
    { k: "l", ids: ["dfL"] },
    { k: "fp", ids: ["v61dlfp"] },
    { k: "pay", ids: ["v61dlpay"] },
    { k: "t", ids: ["dfT"] },
    { k: "c30", ids: ["c30rd", "c30src"], box: "c30fx" },
    { k: "pl", ids: ["v56dpl"], promise: true },
    { k: "spec", ids: ["dfSpec"] },
    { k: "note", ids: ["dfNote"] },
  ];
  function mustUnits(stage, prof) {
    const M = new Set();
    const specFirst = /^(food|alcohol|supp|cosme|fresh|med|ind|elec)$/.test(prof);
    if (stage === "見積提示") ["p", "l", "t", "pay"].forEach((k) => M.add(k));
    else if (stage === "サンプル発送") ["l", "spec"].forEach((k) => M.add(k));
    else if (stage === "受注") ["fp", "l", "t", "pay"].forEach((k) => M.add(k));
    else if (stage === "失注") { /* 断られた理由はアプリが出す */ }
    else { if (specFirst) M.add("spec"); else if (prof === "car") { M.add("p"); M.add("pay"); } else M.add("l"); }
    return M;
  }
  function unitNodes(u, root) {
    if (u.whole) { const a = D.getElementById(u.ids[0]); let c = a; while (c && c.parentElement !== root) c = c.parentElement; return c ? [c] : null; }
    if (u.box) { const b = D.getElementById(u.box); return b && root.contains(b) ? [b] : null; }
    if (u.promise) { const pl = D.getElementById("v56dpl"); if (!pl || !root.contains(pl)) return null; const out = []; const p = pl.previousElementSibling; if (p && p.matches("p.lbl")) out.push(p); out.push(pl); const n = pl.nextElementSibling; if (n && n.matches("div.rw")) out.push(n); return out; }
    return unitOf(u.ids[0], root);
  }
  const hasVal = (nodes) => nodes.some((n) => $$("input:not([type=file]):not([type=hidden]),textarea,select", n).concat(n.matches && n.matches("input,textarea,select") ? [n] : []).some((x) => (x.tagName === "SELECT" ? x.selectedIndex > 0 : String(x.value || "").trim() !== "")) || (n.id === "v56dpl" && n.children.length > 0));
  function formRoot() { const b = D.getElementById("dfB"); const pn = D.getElementById("pn"); return b && pn && pn.contains(b) ? b.parentElement : null; }
  function ensureDlg(kind, root) {
    const key = kind === "more" ? "dlg" : "mdlg";
    let d = FR[key];
    if (!d || !d.isConnected || d.parentElement !== root) {
      d = mk("dialog", "v110m-dlg v110m-fdlg"); d.setAttribute("aria-labelledby", "v110m-fh-" + kind); d.setAttribute("data-noterm", "1"); d.setAttribute("data-z7ukind", "win");
      const hd = mk("div", "v110m-dhd"); const h = mk("h2", "", kind === "more" ? L4("ほかの項目も入れる", "More fields", "其他项目", "Más campos") : L4("議事録から自動で入れる", "Fill from meeting notes", "从会议记录自动填写", "Rellenar desde las notas"));
      h.id = "v110m-fh-" + kind; hd.appendChild(h);
      hd.appendChild(btn("btn g v110m-x", L4("閉じる（入れた値はそのまま）", "Close (values are kept)", "关闭（已填内容保留）", "Cerrar (se conservan los valores)")));
      d.appendChild(hd); const bd = mk("div", "v110m-dbd"); d.appendChild(bd);
      root.appendChild(d); FR[key] = d;
    }
    return d;
  }
  function moveOut(id, nodes, d) {
    if (FR.ph.has(id)) { const r = FR.ph.get(id); if (r.nodes[0] && r.nodes[0].isConnected && d.contains(r.nodes[0])) return; }
    const ph = D.createComment("v110must:" + id);
    nodes[0].parentNode.insertBefore(ph, nodes[0]);
    const bd = $(".v110m-dbd", d);
    nodes.forEach((n) => bd.appendChild(n));
    FR.ph.set(id, { ph, nodes });
  }
  function moveBack(id) {
    const r = FR.ph.get(id); if (!r) return;
    if (r.ph.isConnected) { const p = r.ph.parentNode; r.nodes.forEach((n) => p.insertBefore(n, r.ph)); r.ph.remove(); }
    FR.ph.delete(id);
  }
  function restoreForm() { [...FR.ph.keys()].forEach(moveBack); $$(".v110m-more").forEach((x) => x.remove()); [FR.dlg, FR.mdlg].forEach((d) => { if (d) { closeDlg(d); d.remove(); } }); FR.dlg = FR.mdlg = null; }
  function deal() {
    const root = formRoot();
    if (!root) { if (FR.ph.size) FR.ph.clear(); return; }
    if (!on() || !V.opt.deal) { restoreForm(); return; }
    try {
      // アプリが窓を描き直した（前の印が無い）ときは控えを捨てる
      [...FR.ph.entries()].forEach(([id, r]) => { if (!r.ph.isConnected && !(r.nodes[0] && r.nodes[0].isConnected)) FR.ph.delete(id); });
      const stEl = D.getElementById("dfSt"); const stage = stEl ? stEl.value : "商談中";
      const T = ten(); const prof = T ? L.type(T).prof : "other";
      const M = mustUnits(stage, prof);
      const d = ensureDlg("more", root);
      let nOut = 0, nVal = 0;
      UNITS.forEach((u) => {
        const id = "u:" + u.k;
        const moved = FR.ph.get(id);
        const nodes = moved ? moved.nodes : unitNodes(u, root);
        if (!nodes || !nodes.length) return;
        if (M.has(u.k)) { if (moved) moveBack(id); return; }
        moveOut(id, nodes, d); nOut++; if (!/^(date|c30)$/.test(u.k) && hasVal(nodes)) nVal++;
      });
      // 議事録の自動入力（textarea#dfMin の箱）は別の窓
      const mn = D.getElementById("dfMin");
      let hasMin = false;
      if (mn) {
        const md = ensureDlg("mins", root);
        let box = mn; while (box && box.parentElement && box.parentElement !== root && box.parentElement !== $(".v110m-dbd", md)) box = box.parentElement;
        if (box && box.parentElement === root) moveOut("u:min", [box], md);
        hasMin = FR.ph.has("u:min");
      }
      // 入口（記録する・やめるの段の上）
      const foot = $$(":scope > div.rw", root).filter((x) => /記録する|Save|保存|Guardar/.test(x.textContent || "")).pop();
      let mo = $(":scope > .v110m-more", root);
      if (!mo) { mo = mk("div", "v110m-more"); mo.setAttribute("data-noterm", "1"); }
      const sig = [lang(), nOut, nVal, hasMin ? 1 : 0].join("|");
      if (mo.__sig !== sig) {
        mo.textContent = "";
        if (nOut) { const b = btn("", L4("ほかの項目も入れる（" + nOut + "）", "More fields (" + nOut + ")", "填写其他项目（" + nOut + "）", "Más campos (" + nOut + ")")); b.setAttribute("data-v110m", "more"); b.setAttribute("aria-haspopup", "dialog"); mo.appendChild(b); }
        if (hasMin) { const b = btn("", L4("📋 議事録から自動で入れる", "📋 Fill from meeting notes", "📋 从会议记录自动填写", "📋 Rellenar desde notas")); b.setAttribute("data-v110m", "mins"); b.setAttribute("aria-haspopup", "dialog"); mo.appendChild(b); }
        if (nVal) mo.appendChild(mk("span", "v110m-mn", L4("（入力済み " + nVal + "）", "(" + nVal + " filled)", "（已填 " + nVal + "）", "(" + nVal + " con datos)")));
        mo.__sig = sig;
      }
      if (foot) { if (mo.nextElementSibling !== foot) root.insertBefore(mo, foot); } else if (mo.parentElement !== root) root.appendChild(mo);
      FR.key = stage + "|" + prof;
      cnt("deal");
    } catch (e) { err("deal", e); }
  }
  V.deal = deal;
  function openForm(kind, opener) {
    const d = kind === "more" ? FR.dlg : FR.mdlg; if (!d) return;
    try { OPENER = opener; d.showModal(); const f = $(".v110m-dbd input:not([type=file]),.v110m-dbd select,.v110m-dbd textarea", d) || $(".v110m-x", d); if (f) f.focus({ preventScroll: true }); cnt(kind + "Open"); } catch (e) { err("openForm", e); }
  }
  V.openForm = openForm;
  // 状況を変えたら、要る欄を入れ替える（その場で）
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "dfSt" || t.id === "v68trtsel")) setTimeout(deal, 0); }, true);
  // 窓（#pn）を開いた・描き直したとき（タイマーで見張らない）
  let MO = null;
  function watchPn() {
    const pn = D.getElementById("pn"); if (!pn || MO) return;
    try { MO = new MutationObserver(() => { if (DP) return; DP = setTimeout(() => { DP = 0; deal(); }, 40); }); MO.observe(pn, { childList: true }); } catch (e) { err("mo", e); }
  }
  let DP = 0;

  /* ───── ⑤ 現在地バーの項目の li に担い手 ───── */
  const normT = (s) => String(s || "").replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, "");
  function markLi() {
    const ul = $$("#rdjny ul.k-jny-ul"); if (!ul.length) return;
    const R = W.RDX && W.RDX._jny; if (!R || !R.S) return;
    const all = []; R.S.forEach((s) => (s.it || []).forEach((x) => all.push(x)));
    ul.forEach((u) => $$(":scope > li", u).forEach((li) => {
      if (!on()) { if (li.hasAttribute("data-v110who")) li.removeAttribute("data-v110who"); return; }
      const t = normT(li.textContent);
      const x = all.find((y) => y.v110who && normT(y.t) && t.indexOf(normT(y.t).slice(0, 24)) >= 0);
      const v = x ? x.v110who : "";
      if (v && li.getAttribute("data-v110who") !== v) li.setAttribute("data-v110who", v);
    }));
  }
  V.markLi = markLi;
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("#rdjny")) setTimeout(markLi, 0); }, false);

  /* ───── ⑥ ステップの入力フォーム（12/7 システム会議 B・D・F）
     ホームの「あなたの番」を押すと、その場で窓が開く（タブへ移らない）：そのステップの Must だけ／資料を入れる（今の読み取り v54upldFillMany＝AI が読んで埋める）／
     AI に聞く（質問を用意して AI商社マンの入力に入れるだけ・送らない）／保存して次の宿題へ／次のステップへ。
     入れ方は今のアプリの関数だけ：商品情報の項目＝applyAnswer（AI の質問に答えると同じ）＋syncTenant＋saveTen／物差しの項目＝st.ans（v73Answer と同じ形）＋v73Save。 ───── */
  const STNM = [null, ["商品", "Product", "商品", "Producto"], ["展開国", "Markets", "目标国家", "Mercados"], ["規制", "Regulations", "法规", "Normativa"], ["商品紹介資料", "Sales deck", "商品介绍资料", "Presentación"], ["販路開拓", "Find buyers", "开拓买家", "Buscar compradores"], ["見積・契約", "Quote & contract", "报价·合同", "Cotización y contrato"], ["書類・出荷・入金", "Docs, shipping & payment", "单据·出货·收款", "Documentos, envío y cobro"]];
  const LONGK = /^(priceRows|dimRows|compRows|strengths)$/;
  const stripTags = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  const needOf = (k) => { try { return (typeof NEED !== "undefined" && Array.isArray(NEED)) ? NEED.find((x) => x.k === k) : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const SF = { step: 1, key: "", msg: "" };
  function dlgStep() {
    let d = $("dialog.v110m-dlg.v110m-sdlg");
    if (!d) { d = mk("dialog", "v110m-dlg v110m-sdlg"); d.setAttribute("aria-labelledby", "v110m-sh"); d.setAttribute("data-noterm", "1"); d.setAttribute("data-z7ukind", "win"); D.body.appendChild(d); }
    return d;
  }
  function stepRows(T, st) { const must = L.items(T, st); return { must, todo: must.filter((x) => !x.done), done: must.filter((x) => x.done) }; }
  // STEP 01 を21項目のまま数えるとき（V110MUST.opt.s1 が false・既定）：商品情報（base）と業種で足すもの（物差し・細かい型）の数を分ける
  function s1Split(must, st) {
    if (st !== 1 || (V.opt && V.opt.s1)) return null;
    const b = must.filter((x) => x.src === "base"), e = must.filter((x) => x.src !== "base");
    if (!e.length) return null;
    return { bn: b.filter((x) => x.done).length, bm: b.length, en: e.filter((x) => x.done).length, em: e.length };
  }
  function renderStep(d) {
    const T = ten() || {}; const st = SF.step; const ty = L.type(T);
    const { must, todo, done } = stepRows(T, st);
    d.textContent = "";
    const hd = mk("div", "v110m-dhd");
    const h = mk("h2", "", L4("STEP " + sn(st) + " " + w4(STNM[st]) + "：要るものを入れる", "STEP " + sn(st) + " " + w4(STNM[st]) + ": fill in what is needed", "STEP " + sn(st) + " " + w4(STNM[st]) + "：填写必需项目", "PASO " + sn(st) + " " + w4(STNM[st]) + ": complete lo necesario")); h.id = "v110m-sh"; hd.appendChild(h);
    hd.appendChild(btn("btn g v110m-x", L4("閉じる", "Close", "关闭", "Cerrar")));
    d.appendChild(hd);
    const bd = mk("div", "v110m-dbd");
    const s1 = s1Split(must, st);
    if (s1) {
      // STEP 01：商品情報の21項目（上の現在地バー・商品の画面の輪と同じ数）と、業種で足すものを分けて書く（No.714）
      bd.appendChild(mk("p", "v110m-sl", L4("商品の情報：そろった " + s1.bn + " / " + s1.bm + "（上の数と同じ）・" + ty.labelJa + "で足すもの：そろった " + s1.en + " / " + s1.em,
        "Product info: " + s1.bn + " / " + s1.bm + " ready (same as above) · extra for " + ty.label + ": " + s1.en + " / " + s1.em,
        "商品信息：已完成 " + s1.bn + " / " + s1.bm + "（与上方相同）·" + ty.label + "需补充：" + s1.en + " / " + s1.em,
        "Información del producto: " + s1.bn + " / " + s1.bm + " (igual que arriba) · extra para " + ty.label + ": " + s1.en + " / " + s1.em)));
    } else bd.appendChild(mk("p", "v110m-sl", L4("この商品（" + ty.label + "）で要るもの：そろった " + (must.length - todo.length) + " / " + must.length, "Needed for this product (" + ty.label + "): " + (must.length - todo.length) + " / " + must.length + " ready", "该商品（" + ty.label + "）必需：已完成 " + (must.length - todo.length) + " / " + must.length, "Necesario para este producto (" + ty.label + "): " + (must.length - todo.length) + " / " + must.length)));
    // 道具：資料を入れる（AI が読んで埋める）・AI に聞く
    const tools = mk("div", "v110m-tools");
    if (typeof W.v54upldFillMany === "function" || typeof W.fillAttach === "function") {
      const lab = mk("label", "v110m-file"); lab.appendChild(D.createTextNode(L4("📄 資料を入れる（AI が読んで埋める）", "📄 Add files (AI reads and fills in)", "📄 上传资料（AI 读取并填写）", "📄 Subir archivos (la IA los lee y rellena)")));
      const fi = mk("input"); fi.type = "file"; fi.multiple = true; fi.className = "v110m-fi"; fi.setAttribute("data-v110mfile", "1"); fi.setAttribute("accept", ".xlsx,.xls,.csv,.pdf,.docx,.pptx,.txt,.png,.jpg,.jpeg,.zip"); lab.appendChild(fi);
      tools.appendChild(lab);
    }
    const ab = btn("v110m-ask", L4("🤖 AI に聞く", "🤖 Ask the AI", "🤖 问 AI", "🤖 Preguntar a la IA")); ab.setAttribute("data-v110m", "sask"); tools.appendChild(ab);
    bd.appendChild(tools);
    if (SF.msg) bd.appendChild(mk("p", "v110m-msg", SF.msg));
    // まだの項目
    const list = mk("div", "v110m-rows");
    if (!todo.length) list.appendChild(mk("p", "v110m-alldone", L4("このステップで要るものは、全部そろっています。", "Everything needed for this step is ready.", "本步骤的必需项目已全部完成。", "Todo lo necesario para este paso está listo.")));
    todo.forEach((x, i) => {
      const row = mk("div", "v110m-row"); row.setAttribute("data-key", x.key);
      const top = mk("div", "v110m-rt"); top.appendChild(mk("b", "", x.label)); top.appendChild(mk("span", "v110m-who v110m-w-" + x.who, w4(WHO[x.who] || WHO.cust))); row.appendChild(top);
      const nk = x.src === "base" && st === 1 && /^b1:/.test(x.key) ? x.key.slice(3) : "";
      const nd = nk ? needOf(nk) : null;
      const fid = "v110mf-" + i;
      if (nd) {
        const q = stripTags(nd.q); if (q) row.appendChild(mk("p", "v110m-q", q));
        const f = LONGK.test(nk) ? mk("textarea") : mk("input"); if (f.tagName === "INPUT") f.type = "text";
        f.id = fid; f.className = "v110m-in"; f.setAttribute("data-v110mk", nk); f.setAttribute("aria-label", x.label); if (nd.ex) f.placeholder = stripTags(nd.ex);
        row.appendChild(f);
      } else if (x.src === "v73" || x.src === "sub") {
        if (x.ask && x.ask !== x.label) row.appendChild(mk("p", "v110m-q", x.ask));
        const f = mk("textarea"); f.id = fid; f.className = "v110m-in"; f.setAttribute("data-v110ma", x.key.replace(/^[vx]:/, "")); f.setAttribute("aria-label", x.label);
        f.placeholder = L4("分かる範囲で（確かめただけなら「確かめた」）", "As far as you know (or “checked”)", "就您所知填写（仅确认则写“已确认”）", "Lo que sepa (o «revisado»)");
        row.appendChild(f);
      } else if (x.who === "stg") {
        row.appendChild(mk("p", "v110m-q", L4("STANDAGE が進めます。進みはホームの「STANDAGE がいまやっていること」に出ます。", "STANDAGE handles this; progress shows on Home.", "由 STANDAGE 推进，进度显示在首页。", "STANDAGE se encarga; el avance aparece en Inicio.")));
      } else {
        const g = btn("v110m-sgo", L4("この画面でする →", "Do it on its screen →", "在该页面操作 →", "Hacerlo en su pantalla →")); g.setAttribute("data-v110m", "sgo"); g.setAttribute("data-i", String(must.indexOf(x))); row.appendChild(g);
      }
      list.appendChild(row);
    });
    bd.appendChild(list);
    if (done.length) bd.appendChild(mk("p", "v110m-done", L4("✓ そろったもの（" + done.length + "）：", "✓ Ready (" + done.length + "): ", "✓ 已完成（" + done.length + "）：", "✓ Listo (" + done.length + "): ") + done.map((x) => x.label).join("・")));
    d.appendChild(bd);
    const ft = mk("div", "v110m-dft");
    const sv = btn("v110m-save", L4("保存して次の宿題へ", "Save and go to the next task", "保存并进入下一项", "Guardar e ir a la siguiente tarea")); sv.setAttribute("data-v110m", "ssave"); ft.appendChild(sv);
    if (st < 7) { const nx = btn("v110m-next", L4("次のステップへ →（STEP " + sn(st + 1) + " " + w4(STNM[st + 1]) + "）", "Next step → (STEP " + sn(st + 1) + ")", "下一步 →（STEP " + sn(st + 1) + "）", "Siguiente paso → (PASO " + sn(st + 1) + ")")); nx.setAttribute("data-v110m", "snext"); ft.appendChild(nx); }
    d.appendChild(ft);
    d.__todo = todo; d.__must = must;
    cnt("stepRender");
  }
  function openStep(step, key, opener) {
    try {
      const T = ten(); if (!T || !on()) return false;
      SF.step = Math.min(7, Math.max(1, +step || 1)); SF.key = String(key || ""); SF.msg = "";
      const d = dlgStep(); renderStep(d);
      if (!d.open) { OPENER = opener || D.activeElement || null; d.showModal(); }
      const row = SF.key ? $('.v110m-row[data-key="' + (W.CSS && CSS.escape ? CSS.escape(SF.key) : SF.key) + '"]', d) : null;
      const f = (row && $(".v110m-in, button", row)) || $(".v110m-in", d) || $(".v110m-save", d);
      if (f) { try { f.focus({ preventScroll: false }); if (row) row.scrollIntoView({ block: "center" }); } catch (e) { /* 無視 */ } }
      cnt("stepOpen");
      return true;
    } catch (e) { err("openStep", e); return false; }
  }
  V.openStep = openStep;
  // 入れた値を今のアプリの関数で入れる（何か入れたら true）
  function saveStep(d) {
    const T = ten(); if (!T) return 0;
    let n = 0, nA = 0;
    $$("[data-v110mk]", d).forEach((f) => { const v = String(f.value || "").trim(); if (!v) return; try { if (typeof W.applyAnswer === "function" && W.applyAnswer(T, f.getAttribute("data-v110mk"), v)) n++; } catch (e) { err("applyAnswer", e); } });
    const ans = $$("[data-v110ma]", d).filter((f) => String(f.value || "").trim());
    if (ans.length) {
      try {
        const cur = (typeof W.v73Cur === "function") ? W.v73Cur() : null;
        const st = cur && typeof W.v73St === "function" ? W.v73St(cur.dd, cur.tt) : null;
        if (st) {
          st.ans = st.ans || {};
          ans.forEach((f) => {
            const id = f.getAttribute("data-v110ma"); const a = String(f.value).trim().slice(0, 1000);
            st.ans[id] = { a, at: Date.now() }; nA++;
            try { if (cur.tt && cur.tt.src !== "sample") { const row = f.closest(".v110m-row"); const q = row ? ($("b", row) || {}).textContent || id : id; cur.tt.extraQA = (cur.tt.extraQA || []).filter((x) => !(x && x.v73 === id)).concat([{ q, a, v73: id }]); } } catch (e) { /* 無視 */ }
          });
        }
      } catch (e) { err("ans", e); }
    }
    if (n || nA) {
      try { if (L && typeof L.flush === "function") L.flush(); } catch (e) { err("flush", e); } // 1秒の控えを捨てて、入れた答えで数え直す（12/8）
      try { if (n && typeof W.syncTenant === "function") W.syncTenant(); } catch (e) { err("syncTenant", e); }
      try { if (typeof W.saveTen === "function") W.saveTen(); } catch (e) { err("saveTen", e); }
      try { W.RDX.jnyPaint(true); } catch (e) { /* 無視 */ }
      cnt("stepSave");
    }
    return n + nA;
  }
  // 次の宿題（お客様の番のまだの項目：このステップの後ろ → 次のステップ）
  function nextTask(step) {
    const T = ten(); if (!T) return null;
    for (let s = step; s <= 7; s++) { const x = L.items(T, s).find((y) => !y.done && y.who !== "stg"); if (x) return { step: s, key: x.key }; }
    for (let s = 1; s < step; s++) { const x = L.items(T, s).find((y) => !y.done && y.who !== "stg"); if (x) return { step: s, key: x.key }; }
    return null;
  }
  V.nextTask = nextTask;
  function stepClick(a, b) {
    const d = b.closest("dialog.v110m-sdlg"); if (!d) return;
    if (a === "ssave") {
      const n = saveStep(d);
      const nx = nextTask(SF.step);
      if (nx) { openStep(nx.step, nx.key); SF.msg = n ? L4("保存しました（" + n + "件）。次の宿題です。", "Saved (" + n + "). Here is the next task.", "已保存（" + n + " 项）。下一项任务：", "Guardado (" + n + "). Siguiente tarea:") : ""; renderStep(d); const f = $(".v110m-in", d) || $(".v110m-save", d); if (f) f.focus(); }
      else { closeDlg(d); try { if (typeof toast === "function") toast(L4("宿題はすべて済みました", "All tasks are done", "所有任务已完成", "Todas las tareas están listas")); } catch (e) { /* 無視 */ } } // eslint-disable-line no-undef
      later(); return;
    }
    if (a === "snext") { if (SF.step < 7) { SF.step++; SF.key = ""; SF.msg = ""; renderStep(d); const f = $(".v110m-in", d) || $(".v110m-save", d); if (f) f.focus(); cnt("stepNext"); } return; }
    if (a === "sask") {
      const T = ten() || {}; const ty = L.type(T); const todo = d.__todo || [];
      const q = "{商品}（" + ty.labelJa + "）の STEP " + sn(SF.step) + "（" + STNM[SF.step][0] + "）" + (todo.length ? "で、まだの「" + todo.slice(0, 6).map((x) => x.label).join("・") + "」を進めたいです。何から、どう進めればよいか" : "は要るものがそろいました。次に何をすればよいか") + "、80点の答えで短く教えてください。";
      closeDlg(d); prefillAsk(q.replace(/\{商品\}/g, T.item || "この商品")); cnt("stepAsk"); return;
    }
    if (a === "sgo") { const x = (d.__must || [])[+b.getAttribute("data-i")]; closeDlg(d); if (x) goAct(x.act); }
  }
  // 資料を入れる：今の読み取り（Excel・PDF・画像…→ AI が読んで商品情報を埋める）
  D.addEventListener("change", async (e) => {
    const f = e.target; if (!f || !f.matches || !f.matches("[data-v110mfile]")) return;
    const d = f.closest("dialog.v110m-sdlg"); const files = Array.from(f.files || []); if (!files.length || !d) return;
    const T = ten(); const before = T && typeof W.scoreOf === "function" ? W.scoreOf(T).filled.length : 0;
    SF.msg = L4("読み取っています…（" + files.length + "件）", "Reading… (" + files.length + ")", "正在读取…（" + files.length + "）", "Leyendo… (" + files.length + ")"); renderStep(d);
    cnt("ingest");
    try {
      if (typeof W.v54upldFillMany === "function") await W.v54upldFillMany(files);
      else for (const x of files) await W.fillAttach(x);
      const after = T && typeof W.scoreOf === "function" ? W.scoreOf(ten()).filled.length : 0;
      SF.msg = L4("資料から読み取りました（商品情報の項目 " + Math.max(0, after - before) + "件が増えました）。", "Read the files (" + Math.max(0, after - before) + " product fields added).", "已读取（新增 " + Math.max(0, after - before) + " 项商品信息）。", "Archivos leídos (" + Math.max(0, after - before) + " campos añadidos).");
    } catch (x) { err("ingest", x); SF.msg = L4("読み取れませんでした：", "Could not read: ", "无法读取：", "No se pudo leer: ") + String((x && x.message) || x).slice(0, 120); }
    try { W.RDX.jnyPaint(true); } catch (x) { /* 無視 */ }
    if (d.isConnected) renderStep(d);
  }, true);
  // ホームの「あなたの番」（ball）：ジャーニーの宿題を押したら、タブへ移らずに、この窓を開く
  function hookBall() {
    const B = W.V110BALL; if (!B || typeof B.go !== "function" || B.go.__v110must) return;
    const g0 = B.go;
    const g1 = function (it) {
      try { if (on() && V.opt.form && it && it.kind === "jny" && it.side !== "stg" && +it.step >= 1 && openStep(+it.step, it.key)) { cnt("ballForm"); return true; } } catch (e) { err("ballGo", e); }
      return g0.apply(this, arguments);
    };
    g1.__v110must = 1; B.go = g1; cnt("hookBall");
  }
  V.hookBall = hookBall;
  // 窓の中の Esc は窓だけを閉じる（下の引き出し〔商談の記録〕まで閉じない）
  W.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("dialog.v110m-dlg[open]")) e.stopPropagation(); }, true);
  // 画面（#well）をアプリが描き直して1行が消えたとき（タイマーで見張らない）
  let MW = null, MWel = null;
  function watchWell() {
    const w = $("#well"); if (!w || MWel === w) return;
    try { if (MW) MW.disconnect(); MW = new MutationObserver(() => { if (on() && barScr(curKey()) && !$(":scope > .v110m-bar", w)) later(); }); MW.observe(w, { childList: true }); MWel = w; } catch (e) { err("mw", e); }
  }

  /* ───── 描くとき（画面が変わった・押した後だけ） ───── */
  let LSIG = "";
  function apply() {
    try {
      H.classList.toggle("v110m-off", !on());
      dictOn();
      bar(); tips(); deal(); markLi(); watchPn(); watchWell(); hookBall();
      // 切り替え（sw）が変わったら、現在地バーを描き直す（数え方が変わるため）
      const s = String(on()) + "|" + String(V.opt.jny);
      if (LSIG && LSIG !== s) { try { W.RDX.jnyPaint(true); } catch (e) { /* 無視 */ } }
      LSIG = s;
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  let pend = 0;
  function later() { if (pend) return; pend = setTimeout(() => { pend = 0; apply(); }, 80); }
  V.later = later;
  try {
    const RD = W.RDX;
    if (RD && typeof RD.after === "function" && !RD.after.__v110must) { const a0 = RD.after; RD.after = function () { const r = a0.apply(this, arguments); later(); return r; }; RD.after.__v110must = 1; }
  } catch (e) { err("after", e); }
  D.addEventListener("change", (e) => { const t = e.target; if (t && (t.id === "psw" || t.id === "lang")) setTimeout(later, 400); }, true);
  // 切り替え（V110MUST.sw）は、押した後・画面を移ったとき（RDX.after）に効く。すぐ戻すときは V110MUST.apply()
  dictOn();
  if (D.readyState === "complete") setTimeout(apply, 200); else W.addEventListener("load", () => setTimeout(apply, 200));
})();
