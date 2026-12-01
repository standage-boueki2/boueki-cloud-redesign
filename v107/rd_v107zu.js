/* 22.07 zu エンジン（2026-12-01・zt の担当）：大森さん「閉じて隠す記号は一切なくす。Must Have だけ残し、ほかは用語集・ヘルプ・『？』へ。Nice to Have は AI商社マンの能動的な提案に。敬語は要らない」
   ① 畳みを全部外す：22.03 zs（要点＋ⓘ・説明の残りを開く）・22.06 zt（ⓘ・D2〜D4・D7・一覧の2行目の ⓘ・3つの手順の帯の ⓘ）・22.07 zt（keep1 の ⓘ）・前の層の「続きを読む」・中身の隠れる details（開いた形にする）。
      残す：今日の1手・図（zs-fig）・短い現在地バー・D6（ボタンの短い名前）・押せる部品の中の説明→title・用語の「？」
   ② 辞書 window.V107ZU_DICT を画面に当てる（日本語の画面だけ）。元の文は DOM に残し（隠すだけ）、V107ZU.sw = false で戻る。描き直しのたびに、画面が描かれる前（マイクロタスク）に当てる＝ちらつかない
   ③ 用語 window.V107ZU_TERMS（{term, ja}）は 22.07 zt の用語の説明（「？」の印）に足す（rd_v107zt.js が読む）
   ④ AI商社マンの提案：tip のある行を画面ごとに集め、AI商社マンのボタンに 💡と数。AI商社マンに相談の画面に「この画面での提案」のボタン（押すと ask を相談の入力に入れて聞く）
   ⑤ help のある行を、ヘルプ（？ヘルプ・使い方）の窓に「この画面の説明」として入れる
   ⑥ V107ZU.dump()：いま見えている文の塊を、辞書の ja にそのまま貼れる形で返す
   切り替え：window.V107ZU.sw = false（読み込む前なら window.V107ZU = false）で直す前。V107ZU.opt.<unfold|dict|tips|help>。V107ZU.err＝最後のエラー
   CSP：eval・インラインの onclick・style 属性は使わない。外から来た文字は textContent。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V107zuAPI) return;
  const pre = W.V107ZU;
  const OPT = { unfold: true, dict: true, tips: true, help: true };
  const API = { ver: "22.07 zu", __v107zu: 1, err: null, n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT, runs: 0, applied: {}, warns: [], tips: {}, helps: {} };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V107zuAPI = API; W.V107ZU = API;
  const err = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const shown = (e) => !!e && (e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : e.getClientRects().length > 0);
  function ses() { try { const R = W.RDX; return (R && R.G ? R.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } } // eslint-disable-line no-undef
  const on = () => API.sw !== false && W.V107ZU !== false && !!D.body && !D.body.classList.contains("locked") && !!ses();
  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const roots = () => ["well", "dw", "ft"].map((id) => D.getElementById(id)).filter((r) => r && (r.id !== "dw" || (r.dataset && r.dataset.open === "true")));

  /* ───── 画面のキー（scr） ─────
     #well の中：RDX.curKey()（例 dash:home・item・ops:reg・fhome）。管理者の画面は "adm:" ＋ 選んでいるタブの名前（例 adm:毎日の作業）
     #dw（右から出る窓）の中："dw:" ＋ 窓の見出し（番号・ID は # に。例 dw:通知センター） */
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, " ").trim();
  function admTab() {
    try {
      const b = $$("#well button, #well [role=tab]").find((x) => (x.getAttribute("aria-selected") === "true" || /(^|\s)(on|act|active|sel|cur)(\s|$)/.test(String(x.className || ""))) && x.closest("[role=tablist], .v96tabs, .admtabs, .k-admtabs, .tabs, nav"));
      return b ? norm(b.textContent) : "";
    } catch (e) { return ""; }
  }
  function wellKey() {
    const S = ses();
    if (S && S.t === "admin") return "adm:" + (admTab() || "?");
    try { return (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { return ""; }
  }
  function dwKey() {
    const dw = D.getElementById("dw"); if (!dw || dw.dataset.open !== "true") return "";
    const h = dw.querySelector("h1, h3, h2");
    return "dw:" + norm(norm(h ? h.textContent : "").replace(/[\p{Extended_Pictographic}️‍✎⚙★☆✓✔]/gu, "").replace(/\b[A-Z]{1,4}-[A-Z0-9-]+\b/g, "#").replace(/[0-9０-９]+/g, "#")).slice(0, 30);
  }
  const keyOf = (el) => (el.closest("#dw") ? dwKey() : wellKey());
  API.key = () => ({ well: wellKey(), dw: dwKey() });

  /* ───── ① 畳みを全部外す ───── */
  const SAVE = { v6: null, v7: null, zs: null };
  const V6OFF = ["fold", "col", "list", "dup", "secfold", "rows", "warn1", "keep1", "guide", "zsum"];
  const ZSOFF = { flow: 0, aisum: 0, cell: 0, hint: 0, warn1: 0, dup: 0, numdup: 0 };
  function unfoldOpts(want) {
    const Z6 = W.V106ztAPI, Z7 = W.V107ztAPI;
    if (want) {
      if (Z6 && Z6.opt && !SAVE.v6) { SAVE.v6 = {}; V6OFF.forEach((k) => { SAVE.v6[k] = Z6.opt[k]; Z6.opt[k] = false; }); try { Z6.run(); } catch (e) { err("z6run", e); } }
      if (Z7 && Z7.opt && !SAVE.v7) { SAVE.v7 = { keep1: Z7.opt.keep1 }; Z7.opt.keep1 = false; }
      if (!SAVE.zs) { SAVE.zs = { sw: W.V103ZS_SW }; W.V103ZS_SW = Object.assign({}, W.V103ZS_SW || {}, ZSOFF); try { if (W.V103zsAPI && W.V103zsAPI.run) W.V103zsAPI.run(); } catch (e) { err("zsrun", e); } }
    } else {
      if (Z6 && Z6.opt && SAVE.v6) { V6OFF.forEach((k) => { Z6.opt[k] = SAVE.v6[k]; }); SAVE.v6 = null; try { Z6.run(); } catch (e) { /* 無視 */ } }
      if (Z7 && Z7.opt && SAVE.v7) { Z7.opt.keep1 = SAVE.v7.keep1; SAVE.v7 = null; }
      if (SAVE.zs) { if (SAVE.zs.sw === undefined) delete W.V103ZS_SW; else W.V103ZS_SW = SAVE.zs.sw; SAVE.zs = null; try { if (W.V103zsAPI && W.V103zsAPI.run) W.V103zsAPI.run(); } catch (e) { /* 無視 */ } }
    }
  }
  const DSKIP = "#rdjny, .z6-one, nav, #nav, #rdside";
  function unfoldDom(rs) {
    rs.forEach((r) => {
      // 中身の隠れる details は開いた形に（この層が開いたもの＝data-z7udo）
      $$("details:not([open])", r).forEach((d) => { if (d.closest(DSKIP)) return; d.open = true; d.setAttribute("data-z7udo", "1"); cnt("details"); });
      // 前の層の「続きを読む」（2行でたたむ）：全文は CSS で見せる。ボタンは出さない
      // 管理：「あまり使わない項目を表示（…）」＝区画を隠す開け閉め → 1回押して開き、ボタンは出さない（「…をたたむ」も出さない）
      $$("button", r).forEach((b) => { const t = norm(b.textContent); if (/^あまり使わない項目を表示/.test(t) && !b.__z7uclick) { b.__z7uclick = 1; try { b.click(); cnt("admMore"); } catch (e) { err("admMore", e); } } if (/^あまり使わない項目を(表示|たたむ)/.test(t) && !b.hasAttribute("data-z7uh")) b.setAttribute("data-z7uh", "1"); });
      // スマホ（820px 以下）の入力欄の畳み（22.03 v92 の .composer.v92mcmin＝入力欄を押すまで宛先・定型文・送信などを隠す・記号は無い）を開いた形に。
      //   v92 は入力欄から外れるたびに畳み直すので、入力欄の class を見張り、畳まれたらすぐ（描く前に）開き直す（zua の報告 21時）
      $$(".composer", r).forEach((c) => { if (!c.hasAttribute("data-z7ucm")) { c.setAttribute("data-z7ucm", "1"); try { CMO.observe(c, { attributes: true, attributeFilter: ["class"] }); } catch (e) { /* 無視 */ } } compOpen(c); });
      // 「はじめの設定」のカード（ux32setup）の「たたむ」／畳んだときの「すべて表示」：畳んでいたら1回押して開き、「たたむ」は出さない（21:3x の洗い出しで分析・レポートに残っていた）
      $$("button.ux32sfold", r).forEach((b) => { if (b.dataset.v === "0") { if (!b.__z7uclick) { b.__z7uclick = 1; try { b.click(); cnt("setupFold"); } catch (e) { err("setupFold", e); } } } else if (!b.hasAttribute("data-z7uh")) b.setAttribute("data-z7uh", "1"); });
      $$("button.rd-more", r).forEach((b) => { if (b.hasAttribute("data-z7uh")) return; const t = norm(b.textContent); const pv = b.previousElementSibling; if (/^(続きを読む|閉じる|Read more|Show less|阅读更多|Leer más)$/.test(t) || (pv && pv.hasAttribute("data-rdcl"))) { b.setAttribute("data-z7uh", "1"); cnt("more"); } });
    });
  }
  function compOpen(c) { if (c.classList.contains("v92mcmin")) { c.__v92open = 1; c.classList.remove("v92mcmin"); cnt("composer"); } }
  const CMO = new MutationObserver((recs) => { if (!on() || !OPT.unfold) return; recs.forEach((r) => { if (r.target && r.target.classList && r.target.classList.contains("v92mcmin")) compOpen(r.target); }); });
  // 開いた details を、とじる押し方で閉じない（中身を隠さない）
  D.addEventListener("click", (e) => {
    if (!on() || !OPT.unfold) return;
    const s = e.target && e.target.closest ? e.target.closest("summary") : null;
    if (!s) return;
    const d = s.parentElement; if (!d || d.tagName !== "DETAILS" || d.closest(DSKIP)) return;
    if (d.open && d.closest("#well, #dw") && !e.target.closest("button, a, input, select, label")) { e.preventDefault(); cnt("detailsKeep"); }
  }, true);
  function unfoldRestore() {
    $$("[data-z7udo]").forEach((d) => { d.open = false; d.removeAttribute("data-z7udo"); });
    $$("[data-z7ucm]").forEach((c) => { c.removeAttribute("data-z7ucm"); if (c.__v92open === 1) { c.__v92open = 0; const ta = c.querySelector("#mtext"); if (W.matchMedia && W.matchMedia("(max-width:820px)").matches && !c.contains(D.activeElement) && ta && !String(ta.value || "").trim()) c.classList.add("v92mcmin"); } });
    $$("[data-z7uh]").forEach((b) => b.removeAttribute("data-z7uh"));
  }

  /* ───── ② 辞書 ───── */
  // 触らない所：AI の答え・やりとりの本文・PI／CI／PL／営業資料の中身・入力欄・外国語の欄・data-noterm・表・現在地バー・今日の1手・図・押せる部品
  const SKIP = "script,style,template,textarea,input,select,option,button,a,svg,code,pre,iframe,table,[contenteditable=''],[contenteditable='true'],[data-noterm],"
    + "#rdjny,.z6-one,.zs-fig,.zs-sum,[data-z6],.z7u-tips,.z7u-help,#k-tp,#k7-tp,"
    + "[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,[role=log],[class*=msgbody],[class*=mbody],[class*=thread],[class*=dmsg],.msg,.k-tl,.k-cdmsgs,.growlog,"
    + "#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover";
  const INTSEL = "button,a,input,select,textarea,summary,[role=button],[role=tab],[role=link],[role=checkbox],[data-onclick],[onclick]";
  const BLOCK = /^(P|DIV|LI|DD|DT|H1|H2|H3|H4|H5|H6|SECTION|ARTICLE|HEADER|FOOTER|LABEL|SUMMARY|FIGCAPTION|BLOCKQUOTE|ASIDE|UL|OL|DL|DETAILS|FORM|FIELDSET|MAIN|NAV)$/;
  // 文の正規化：エンジン・22.06／22.07 zt・22.03 zs が足した部品（ⓘ・要点・今日の1手）を除き、空白をまとめる。「？」の印は CSS なので文字に入らない
  const NOTXT = "[data-z6],.z6-i,.z7-i,.zs-i,.zs-sum,svg,script,style,[data-z7ut],[aria-hidden=true]";
  function textOf(el) {
    let s = "";
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) { const n = tw.currentNode, pe = n.parentElement; if (!pe || pe.closest(NOTXT)) continue; s += n.data; }
    return norm(s);
  }
  // 塊＝ブロックの要素で、中に文字のあるブロックの要素を持たないもの（文字の葉）。中に押せる部品があってもよい（そのときは ja／re の言い直し・消すはしない＝部品を守る。part は使える）
  const BLOCKSEL = "p,div,li,dd,dt,h1,h2,h3,h4,h5,h6,section,article,header,footer,label,summary,figcaption,blockquote,aside,ul,ol,dl,details,form,fieldset,main,nav,table";
  function isLeafBlock(el) {
    if (!BLOCK.test(el.tagName)) return false;
    for (const c of el.querySelectorAll(BLOCKSEL)) { if (c.closest(NOTXT)) continue; if (norm(c.textContent)) return false; }
    return true;
  }
  function chunks(root) {
    const out = [];
    const tw = D.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, { acceptNode: (n) => (n.matches(SKIP) || (n.hasAttribute("lang") && !/^ja/.test(n.getAttribute("lang"))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    if (root.nodeType === 1 && root.id !== "well" && root.id !== "dw" && !root.closest(SKIP) && isLeafBlock(root)) out.push(root);
    while (tw.nextNode()) { const e = tw.currentNode; if (isLeafBlock(e)) out.push(e); }
    return out;
  }
  // 辞書を引きやすく（ja は Map・re と part は配列）。DICT が増えたら作り直す
  let IDX = null, IDXN = -1;
  function idx() {
    const L = W.V107ZU_DICT || [];
    if (IDX && IDXN === L.length) return IDX;
    const ja = new Map(), re = [], part = [], sel = [];
    L.forEach((x, i) => {
      if (!x || typeof x !== "object") return;
      try {
        if (x.sel) { sel.push(x); return; }
        if (x.ja != null) { const k = norm(x.ja); if (!ja.has(k)) ja.set(k, []); ja.get(k).push(x); return; }
        if (x.re) { re.push(Object.assign({ _re: new RegExp(x.re) }, x)); return; }
        if (x.part || x.partRe) part.push(x);
      } catch (e) { API.warns.push("辞書 " + (x.id || i) + "：" + String(e.message || e).slice(0, 80)); }
    });
    IDX = { ja, re, part, sel }; IDXN = L.length;
    return IDX;
  }
  const scrOk = (x, k) => !x.scr || x.scr === "*" || x.scr === k || (Array.isArray(x.scr) && x.scr.includes(k)) || (typeof x.scr === "string" && x.scr.endsWith("*") && k.indexOf(x.scr.slice(0, -1)) === 0);
  function noteApplied(x, k) {
    API.applied[x.id || "?"] = (API.applied[x.id || "?"] || 0) + 1;
    if (x.tip && OPT.tips) { const t = API.tips[k] || (API.tips[k] = new Map()); t.set(x.id || x.tip, { tip: x.tip, ask: x.ask || x.tip, id: x.id }); }
    if (x.help && OPT.help) { const h = API.helps[k] || (API.helps[k] = new Map()); h.set(x.id || x.help, { title: x.help, text: x.ja || x.part || "" }); }
  }
  // 押せる部品（▶ の見出し summary は除く・もう消した所の中は除く）・絵があるか
  const ctlIn = (el, withImg) => { for (const x of el.querySelectorAll(INTSEL + (withImg ? ",img,canvas,video,.zs-fig" : ""))) { if (x.tagName === "SUMMARY" || x.closest("[data-z7ud],[data-z7ue]")) continue; return true; } return false; };
  function hideEl(el, why) { if (!el.hasAttribute("data-z7ud")) { el.setAttribute("data-z7ud", why || "1"); cnt("del"); } }
  // 消したあとに空になった箱（文字も押せる部品も絵も見えないもの）を隠す（表のマスは隠さない）
  function dropEmpty(el) {
    let p = el.parentElement;
    for (let i = 0; i < 6 && p && !/^(well|dw|pn)$/.test(p.id || ""); i++) {
      if (/^(TD|TH|TR|TBODY|TABLE|BODY|MAIN)$/.test(p.tagName) || p.matches("#rdjny,.z6-one,.rd-hero")) break;
      // 押せる部品・絵があるか、消していない文字が1つでもあれば、そこで止める（見つけたらすぐやめる＝大きい箱でも軽い）
      //   ▶（details）は、見出し（summary）以外が全部消えたら、見出しごと隠す（中身が説明だけの ▶＝zua の報告 21時）。summary 以外の部品があれば止める
      const det = p.tagName === "DETAILS";
      if (ctlIn(p, true) || (!det && $$("summary", p).some((x) => !x.closest("[data-z7ud],[data-z7ue]")))) break;
      let visTxt = false;
      const tw = D.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) { const n = tw.currentNode; if (!n.data.trim()) continue; const pe = n.parentElement; if (!pe || pe.closest("[data-z7ud],[data-z7ue],[data-z7uo]") || pe.closest(NOTXT)) continue; const sm = pe.closest("summary"); if (det && sm && sm.parentElement === p) continue; visTxt = true; break; }
      if (visTxt) break;
      if (!p.hasAttribute("data-z7ue")) { p.setAttribute("data-z7ue", "1"); cnt("empty"); }
      p = p.parentElement;
    }
  }
  // 元の文は DOM から外して覚えておく（WeakMap）。DOM に隠して残すと、ほかの層が textContent を読んだときに元の文と新しい文が重なる
  //   （zuc の報告 17:2x：営業資料の目次のボタン〔v102 の fixSec が見出しの textContent から作る〕が「全文＋短い名前…」になった）
  const ORIG = new WeakMap();
  // 往復の歯止め：同じ要素に「すぐの当て直し」（前に当ててから 0.7秒以内）が 10秒のあいだに 8回を超えたら（ほかの層が、こちらの言い直しに反応してすぐ元の文に書き戻している）、
  //   その要素には当てるのを休む（warns に残す）。1回目は 30秒休んでからもう一度当てる（画面を開いた直後に描き直しが続いただけのときに戻るため）。2回目からは、もう当てない。
  //   アプリが決まった間隔（1秒より長い）で描き直す所（例：AIバイヤー開拓の「最新のリスト：N件」＝2.5秒ごと）は数えない＝当て続ける。
  //   （zub の報告 21時：規制を調べるの該非判定の行で、22.04 deal が書き戻し、6秒で 33〜46回の見直し。管理の「体験用の共通コード」も 0.13秒ごとの往復＝辞書なしでは 4秒に 9回・ありでは 81回）
  let GUARD = new WeakMap();
  API.guardReset = () => { GUARD = new WeakMap(); API.glog = []; };
  function guardOk(el, x) {
    const now = Date.now(); let g = GUARD.get(el);
    if (!g) { g = { n: 0, t: now, stop: 0, k: 0, last: 0 }; GUARD.set(el, g); }
    if (g.stop) return false;
    if (g.last) { const dt = now - g.last; const L = API.glog || (API.glog = []); L.push([x.id || "", dt]); if (L.length > 300) L.shift(); if (dt < 700) { if (now - g.t > 10000) { g.n = 0; g.t = now; } g.n++; } }
    g.last = now;
    if (g.n > (API.guardMax || 8)) {
      g.stop = 1; g.k++; cnt("guardStop");
      const w = "往復のため当てるのを" + (g.k === 1 ? "30秒休む" : "やめた") + "（ほかの層が書き戻す）：" + (x.id || "") + "：" + norm(el.textContent).slice(0, 30);
      if (API.warns.indexOf(w) < 0) API.warns.push(w);
      if (g.k === 1) setTimeout(() => { g.stop = 0; g.n = 0; g.t = Date.now(); g.last = 0; if (el.isConnected) { try { run(new Set([el])); } catch (e) { err("guard", e); } } }, 30000);
      return false;
    }
    return true;
  }
  const isMine = (el) => el.hasAttribute("data-z7urw") && el.childNodes.length === 1 && el.firstChild.nodeType === 1 && el.firstChild.hasAttribute("data-z7ut");
  function setText(el, to, x) {
    // 押せる部品がある塊は、まるごとの言い直し・消すはしない（部品を守る）→ part で書くよう警告
    if (el.querySelector(INTSEL)) { const w = "部品を含む塊には ja／re で当てられない（part を使う）：" + (x.id || "") + "：" + textOf(el).slice(0, 40); if (API.warns.indexOf(w) < 0) API.warns.push(w); return false; }
    if (to === "") { hideEl(el, x.id); dropEmpty(el); return true; }
    if (isMine(el)) return true;
    if (!guardOk(el, x)) return false;
    ORIG.set(el, { nodes: Array.from(el.childNodes), text: textOf(el) });
    const nw = D.createElement("span"); nw.setAttribute("data-z7ut", x.id || "1"); nw.textContent = to;
    el.replaceChildren(nw);
    el.setAttribute("data-z7urw", x.id || "1");
    cnt("rew");
    return true;
  }
  // part：文字のつながり／partRe：正規表現（1つのテキストノードの中・g で全部・to の $1 が使える）。btn:true はボタン・リンクの中にも当てる（全文は aria-label・title に残す）
  function partApply(el, x) {
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); const hits = [];
    let rx = null; if (x.partRe) { try { rx = x._prx || (x._prx = new RegExp(x.partRe, "g")); } catch (e) { return false; } }
    while (tw.nextNode()) {
      const n = tw.currentNode, pe = n.parentElement;
      if (!pe || pe.closest("[data-z7up],[data-z7ut]") || pe.closest(NOTXT)) continue;
      const host = pe.closest(INTSEL);
      if (host && !x.btn) continue;
      if (rx) { rx.lastIndex = 0; let m; while ((m = rx.exec(n.data))) { if (!m[0]) { rx.lastIndex++; continue; } hits.push([n, m.index, m[0], m[0].replace(new RegExp(x.partRe), x.to || ""), host]); } }
      else { const i = n.data.indexOf(x.part); if (i >= 0) hits.push([n, i, x.part, x.to || "", host]); }
    }
    if (hits.length && !guardOk(el, x)) return false;
    // 後ろから入れ替える（同じテキストノードの前の位置がずれないように）
    for (let j = hits.length - 1; j >= 0; j--) {
      const [n, i, str, rep, host] = hits[j];
      if (!n.parentNode || n.data.substr(i, str.length) !== str) continue;
      if (host) { const full = norm(host.textContent); if (!host.hasAttribute("aria-label")) { host.setAttribute("aria-label", full); host.setAttribute("data-z7ual", "1"); } if (!host.getAttribute("title")) { host.setAttribute("title", full); host.setAttribute("data-z7uti", "1"); } }
      const mid = n.splitText(i); mid.splitText(str.length);
      const sp = D.createElement("span"); sp.setAttribute("data-z7up", x.id || "1"); sp.textContent = rep;
      ORIG.set(sp, { nodes: [mid], text: mid.data });
      mid.parentNode.replaceChild(sp, mid);
    }
    if (hits.length) { cnt("part", hits.length); if (!textOfVisible(el) && !el.querySelector(INTSEL)) { hideEl(el, x.id); dropEmpty(el); } }
    return hits.length > 0;
  }
  function textOfVisible(el) { let s = ""; const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const n = tw.currentNode, pe = n.parentElement; if (pe && !pe.closest("[data-z7ud]") && !pe.closest("script,style,svg,[data-z6],.z6-i,.z7-i,.zs-i,.zs-sum")) s += n.data; } return norm(s); }
  function subst(s) {
    let item = "", cty = "", co = "";
    try { const T = typeof TEN !== "undefined" ? TEN : null; if (T) { item = T.item || ""; co = T.co || ""; cty = (Array.isArray(T.ctys) && T.ctys[0]) || T.cty || ""; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    try { if (!cty) { const j = W.RDX && W.RDX._jny; const c = j && (j.cty || (j.ctys && j.ctys[0])); if (c) cty = c; } } catch (e) { /* 無視 */ }
    return String(s || "").replace(/\{商品\}/g, item || "この商品").replace(/\{国\}/g, cty || "販売先の国").replace(/\{会社\}/g, co || "うちの会社");
  }
  let FULLSIG = "";
  function dictPass(rs, scopes) {
    if (!OPT.dict || lang() !== "ja") return 0;
    const I = idx(); if (!I.ja.size && !I.re.length && !I.part.length && !I.sel.length) return 0;
    let n = 0;
    const sig = wellKey() + "|" + dwKey() + "|" + IDXN;
    const full = !scopes || sig !== FULLSIG; FULLSIG = sig;
    if (!full) cnt("dictPart"); else cnt("dictFull");
    rs.forEach((r) => {
      const k = r.id === "dw" ? dwKey() : wellKey();
      const sc = full ? [r] : [...scopes].filter((x) => x.isConnected && r.contains(x));
      if (!sc.length) return;
      // sel＋act（open／drop）
      I.sel.forEach((x) => { if (!scrOk(x, k)) return; try { $$(x.sel, r).forEach((el) => { if (el.closest("[data-z7ud]")) return; if (x.act === "open" && el.tagName === "DETAILS") { if (!el.open) { el.open = true; el.setAttribute("data-z7udo", "1"); } } else if (x.act === "drop") { if ((el.matches(INTSEL) && el.tagName !== "SUMMARY") || ctlIn(el, false)) { const w = "sel の drop は部品（ボタン・リンク・入力欄。▶ の見出しは除く）を含む箱には効かない（部品を減らさない）：" + x.id; if (API.warns.indexOf(w) < 0) API.warns.push(w); return; } hideEl(el, x.id); dropEmpty(el); } noteApplied(x, k); n++; }); } catch (e) { const w = "sel が使えない：" + x.id; if (API.warns.indexOf(w) < 0) API.warns.push(w); } });
      const seen = new Set(); const list = []; sc.forEach((x) => chunks(x).forEach((el) => { if (!seen.has(el)) { seen.add(el); list.push(el); } }));
      // btn:true の part／partRe：ボタン・リンクの中の文字にも当てる（見える文字からは消し、aria-label・title に全文を残す）
      const PB = I.part.filter((x) => x.btn && scrOk(x, k));
      if (PB.length) sc.forEach((x) => $$("button, a, [role=button]", x).concat(x.matches && x.matches("button, a, [role=button]") ? [x] : []).forEach((b) => { if (b.closest(SKIP.replace(/(^|,)(button|a),/g, "$1"))) return; const bt = norm(b.textContent); PB.forEach((e) => { if (e.part && bt.indexOf(e.part) < 0) return; if (partApply(b, e)) { noteApplied(e, k); n++; } }); }));
      list.forEach((el) => {
        if (el.hasAttribute("data-z7ud") || el.closest("[data-z7ud],[data-z7ue]")) return;
        if (el.hasAttribute("data-z7urw")) { if (isMine(el)) return; el.removeAttribute("data-z7urw"); ORIG.delete(el); } // もう言い直した（中身をアプリが描き直したときは、もう一度見る）
        const t = textOf(el); if (!t) return;
        let hit = null;
        const js = I.ja.get(t); if (js) hit = js.find((x) => scrOk(x, k));
        if (!hit) hit = I.re.find((x) => scrOk(x, k) && x._re.test(t));
        if (hit) {
          let to = hit.to == null ? "" : String(hit.to);
          if (hit._re && /\$[&1-9]/.test(to)) to = t.replace(hit._re, to);
          if (setText(el, subst(to), hit)) { noteApplied(hit, k); n++; }
          return;
        }
        I.part.forEach((x) => { if (!scrOk(x, k)) return; if (x.part && t.indexOf(x.part) < 0) return; if (partApply(el, x)) { noteApplied(x, k); n++; } });
      });
    });
    return n;
  }
  function dictRestore() {
    $$("[data-z7urw]").forEach((el) => { const o = ORIG.get(el); if (o && isMine(el)) el.replaceChildren(...o.nodes); el.removeAttribute("data-z7urw"); ORIG.delete(el); });
    $$("[data-z7up]").forEach((sp) => { const o = ORIG.get(sp); const p = sp.parentNode; if (!p) return; if (o) p.replaceChild(o.nodes[0], sp); else sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    $$("[data-z7ut]").forEach((x) => x.remove());
    $$("[data-z7ual]").forEach((b) => { b.removeAttribute("aria-label"); b.removeAttribute("data-z7ual"); });
    $$("[data-z7uti]").forEach((b) => { b.removeAttribute("title"); b.removeAttribute("data-z7uti"); });
    $$("[data-z7ud]").forEach((x) => x.removeAttribute("data-z7ud"));
    $$("[data-z7ue]").forEach((x) => x.removeAttribute("data-z7ue"));
  }

  /* ───── ④ AI商社マンの提案の置き場 ───── */
  let LAST = { key: "", name: "" };
  const screenName = () => { const h = D.querySelector("#well .rd-hero h1, #well h1, #well h2"); return norm(h ? h.textContent : "").slice(0, 24); };
  const isFwd = () => { const S = ses(); return !!(S && (S.role === "fwd" || S.fwd || /^fwd/.test(String(S.t || "")))) || (typeof FWDON !== "undefined" && !!FWDON); }; // eslint-disable-line no-undef
  const aiKey = () => (isFwd() ? "fai" : "ai");
  function aiButtons() { const re = isFwd() ? /AI物流マン/ : /AI商社マン/; return $$("#nav .nb, #rdside a, #rdside button, #guide button, .rd-side button, .rd-side a, .bar button").filter((b) => re.test(b.textContent || "") && !b.closest(".z7u-tips")); }
  function tipsPass() {
    const k = wellKey();
    if (k && k !== aiKey()) { LAST = { key: k, name: screenName() || k }; }
    const T = API.tips[LAST.key]; const nT = T ? T.size : 0;
    aiButtons().forEach((b) => { if (OPT.tips && nT) { if (b.getAttribute("data-z7utip") !== String(nT)) b.setAttribute("data-z7utip", String(nT)); } else if (b.hasAttribute("data-z7utip")) b.removeAttribute("data-z7utip"); });
    const w = D.getElementById("well"); if (!w) return;
    let box = w.querySelector(":scope > .z7u-tips");
    if (k !== aiKey() || !OPT.tips || !nT) { if (box) box.remove(); return; }
    const sig = LAST.key + "|" + [...T.keys()].join(",");
    if (box && box.__sig === sig) return;
    if (!box) { box = D.createElement("section"); box.className = "z7u-tips"; box.setAttribute("aria-label", "この画面での提案"); }
    box.textContent = "";
    const h = D.createElement("h3"); h.textContent = "💡 この画面での提案（" + LAST.name + "）"; box.appendChild(h);
    const ul = D.createElement("div"); ul.className = "z7u-tl";
    T.forEach((v) => { const b = D.createElement("button"); b.type = "button"; b.setAttribute("data-z7uask", subst(v.ask)); b.textContent = subst(v.tip); ul.appendChild(b); });
    box.appendChild(ul); box.__sig = sig;
    const one = w.querySelector(":scope > .z6-one"), hero = w.querySelector(":scope > .rd-hero");
    const after = one || hero; if (after) after.after(box); else w.prepend(box);
    cnt("tipsBox");
  }
  // 押すと、相談の入力に ask を入れて聞く（今の相談の入力の道＝#k-ask の form を送る）
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-z7uask]") : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const q = b.getAttribute("data-z7uask"); let n = 0;
    // 荷主＝AI商社マンの相談の入力（#k-askq の form を送る）／物流会社＝AI物流マンの入力（#fwdq と「質問する」#fwdqgo）
    const tm = setInterval(() => { n++; const x = D.getElementById("k-askq") || D.getElementById("fwdq"); if (x || n > 30) { clearInterval(tm); if (x) { x.value = q; x.dispatchEvent(new Event("input", { bubbles: true })); try { if (x.id === "fwdq") { const g = D.getElementById("fwdqgo"); if (g) g.click(); } else { const f = x.closest("form"); if (f && f.requestSubmit) f.requestSubmit(); else if (f) f.querySelector("[type=submit]").click(); } } catch (er) { err("ask", er); } cnt("ask"); } } }, 100);
  }, true);

  /* ───── ⑤ ヘルプに「この画面の説明」 ───── */
  function helpPass() {
    const pn = D.getElementById("pn"); const dw = D.getElementById("dw");
    if (!pn || !dw || dw.dataset.open !== "true" || !pn.querySelector(".k-helphd")) return;
    const k = LAST.key || wellKey(); const Hm = API.helps[k];
    let box = pn.querySelector(".z7u-help");
    if (!OPT.help || !Hm || !Hm.size) { if (box) box.remove(); return; }
    const sig = k + "|" + [...Hm.keys()].join(",");
    if (box && box.__sig === sig) return;
    if (!box) { box = D.createElement("section"); box.className = "z7u-help"; }
    box.textContent = "";
    const h = D.createElement("h3"); h.textContent = "この画面の説明（" + (LAST.name || k) + "）"; box.appendChild(h);
    const dl = D.createElement("dl");
    Hm.forEach((v) => { const dt = D.createElement("dt"); dt.textContent = v.title; const dd = D.createElement("dd"); dd.textContent = v.text; dl.appendChild(dt); dl.appendChild(dd); });
    box.appendChild(dl); box.__sig = sig;
    const hd = pn.querySelector(".k-helphd"); hd.after(box);
    cnt("helpBox");
  }

  /* ───── ⑥ dump ───── */
  API.dump = function (opt) {
    const o = opt || {}; const out = [];
    roots().forEach((r) => {
      const k = r.id === "dw" ? dwKey() : wellKey();
      chunks(r).forEach((el) => {
        const done = el.getAttribute("data-z7urw") || el.getAttribute("data-z7ud") || "";
        if (!o.all && !shown(el) && !done) return;
        const og = ORIG.get(el); const t = og ? og.text : textOf(el); if (!t) return;
        out.push({ scr: k, ja: t, len: t.replace(/\s/g, "").length, parts: !!el.querySelector(INTSEL), done: done || undefined });
      });
    });
    if (o.text) return out.map((x) => JSON.stringify({ scr: x.scr, ja: x.ja }) + (x.parts ? "  // 部品あり＝part で" : "") + (x.done ? "  // 当て済み " + x.done : "")).join("\n");
    return out;
  };

  // エンジンが開いた details（もとは閉じていて中身が隠れていたもの）の一覧：辞書で sel＋act:"drop"（丸ごと消す）か、中の文を消す・言い直すかを決めるため
  API.details = function () {
    const sel = (el) => { const parts = []; let e = el; for (let i = 0; i < 4 && e && !/^(well|dw|pn)$/.test(e.id || ""); i++) { const c = typeof e.className === "string" ? e.className.trim().split(/\s+/).filter((x) => x && !/^(z6|z7|zs)/.test(x)).slice(0, 2).map((x) => "." + x).join("") : ""; parts.unshift(e.tagName.toLowerCase() + (e.id ? "#" + e.id : c)); if (e.id) break; e = e.parentElement; } return parts.join(" > "); };
    return $$("[data-z7udo]").filter((d) => d.isConnected).map((d) => { const s = d.querySelector(":scope > summary"); return { scr: keyOf(d), summary: norm(s ? s.textContent : "").slice(0, 60), len: norm(d.textContent).length, sel: sel(d) }; });
  };

  /* ───── 1回の見直し・戻す ───── */
  let busy = false, MO = null;
  function restore() { unfoldOpts(false); unfoldRestore(); dictRestore(); $$("[data-z7utip]").forEach((b) => b.removeAttribute("data-z7utip")); $$(".z7u-tips, .z7u-help").forEach((x) => x.remove()); if (H.classList.contains("z7u")) H.classList.remove("z7u"); }
  function run(scopes) {
    if (busy) return;
    busy = true; const t0 = performance.now();
    try {
      API.runs++;
      if (!on()) { if (H.classList.contains("z7u") || SAVE.v6 || SAVE.zs) restore(); return; }
      if (!H.classList.contains("z7u")) H.classList.add("z7u"); // 同じ値でも add は属性の変化を出す（ほかの層の見張りが反応する）ので、無いときだけ
      if (OPT.unfold) unfoldOpts(true); else unfoldOpts(false);
      const rs = roots();
      if (OPT.unfold) unfoldDom(rs); else unfoldRestore();
      if (OPT.dict) dictPass(rs, scopes); else dictRestore();
      tipsPass(); helpPass();
    } catch (e) { err("run", e); } finally { busy = false; const dt = performance.now() - t0; API.tmax = Math.max(API.tmax || 0, Math.round(dt * 10) / 10); (API.tlog = API.tlog || []).push(Math.round(dt * 10) / 10); if (API.tlog.length > 60) API.tlog.shift(); try { if (MO) MO.takeRecords(); } catch (e) { /* 無視 */ } }
  }
  API.run = run; API.restore = restore;
  function start() {
    try {
      MO = new MutationObserver((recs) => {
        if (busy) return;
        // 自分の足した部品（提案・ヘルプの箱）だけの変化は見ない
        const QUIET = ".z7u-tips, .z7u-help, #k7-tp, #k-tp, [class*=chat], [class*=bubble], [class*=ai-ans], [class*=aians], .k-aiund, [role=log], [class*=thread], .k-tl, textarea, input, #tst, #aiThink";
        const scopes = new Set(); let fold = false;
        for (const r of recs) {
          const t = r.target && r.target.nodeType === 1 ? r.target : r.target && r.target.parentElement;
          if (!t || !t.closest || t.closest(QUIET)) continue;
          if (r.type === "attributes") fold = true;
          const sc = t.closest(".c, section, .k-card, .rd-card, li, tr, #pn > *, #well > *") || t;
          scopes.add(sc);
        }
        if (!scopes.size && !fold) return;
        run(scopes.size > 40 ? null : scopes); // 画面が描かれる前（マイクロタスク）に当てる＝ちらつかない
      });
      MO.observe(H, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-open", "open", "data-z6f", "data-zsf"] });
      let last = "";
      setInterval(() => { const s = String(API.sw) + String(W.V107ZU === false) + JSON.stringify(OPT) + lang() + (W.V107ZU_DICT || []).length; if (s !== last) { last = s; IDX = null; if (!on() || !OPT.dict) dictRestore(); run(); } }, 700);
      setTimeout(run, 600);
    } catch (e) { err("start", e); }
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
})();
