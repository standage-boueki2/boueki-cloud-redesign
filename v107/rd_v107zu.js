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
  const API = { ver: "22.07 zu", __v107zu: 1, err: null, n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT, runs: 0, applied: {}, warns: [], tips: {}, helps: {}, srcs: {} };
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
      togPass(r);
      // 案件の詳細のやりとり（v90）の「…」で切った文と「全文を表示」：1回押して全文にし、「たたむ」は出さない（12/2 zuc の報告）
      $$("button.v90more", r).forEach((b) => { if (b.getAttribute("aria-expanded") === "false" && !b.__z7uclick) { b.__z7uclick = 1; try { b.click(); cnt("fullMsg"); } catch (e) { err("fullMsg", e); } } if (!b.hasAttribute("data-z7uh")) b.setAttribute("data-z7uh", "1"); });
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
    if (WIN.open && WIN.open.x.act === "tog") winClose(true, true);
    $$(".z7u-togbtn").forEach((b) => b.remove());
    $$("[data-z7udo]").forEach((d) => { d.open = false; d.removeAttribute("data-z7udo"); });
    $$("[data-z7ucm]").forEach((c) => { c.removeAttribute("data-z7ucm"); if (c.__v92open === 1) { c.__v92open = 0; const ta = c.querySelector("#mtext"); if (W.matchMedia && W.matchMedia("(max-width:820px)").matches && !c.contains(D.activeElement) && ta && !String(ta.value || "").trim()) c.classList.add("v92mcmin"); } });
    $$("[data-z7uh]").forEach((b) => b.removeAttribute("data-z7uh"));
  }

  /* ───── ② 辞書 ───── */
  // 触らない所：AI の答え・やりとりの本文・PI／CI／PL／営業資料の中身・入力欄・外国語の欄・data-noterm・表・現在地バー・今日の1手・図・押せる部品
  const SKIP = "script,style,template,textarea,input,select,option,button,a,svg,code,pre,iframe,table,[contenteditable=''],[contenteditable='true'],[data-noterm],"
    + "#rdjny,.z6-one,.v107o-one,.zs-fig,.zs-sum,[data-z6],.z7u-tips,.z7u-help,.z7u-winbar,[data-z7ush],.z7u-winhd,caption[data-z7uwcap],#k-tp,#k7-tp,"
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
    if (x.tip && OPT.tips) { const t = API.tips[k] || (API.tips[k] = new Map()); t.set((x.g || "") + ":" + (x.id || x.tip), { tip: x.tip, ask: x.ask || x.tip, id: x.id }); }
    if (x.help && OPT.help) { const h = API.helps[k] || (API.helps[k] = new Map()); h.set((x.g || "") + ":" + (x.id || x.help), { title: x.help, text: x.ja || x.part || "" }); }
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
      g.stop = 1; g.k++; cnt("guardStop"); (API.gstops = API.gstops || []).push({ id: x.id || "", tag: el.tagName, cls: String(el.className || "").slice(0, 40), par: el.parentElement ? el.parentElement.tagName + "." + String(el.parentElement.className || "").slice(0, 30) : "", t: norm(el.textContent).slice(0, 40), part: !!x.part || !!x.partRe });
      const w = "往復のため当てるのを" + (g.k === 1 ? "30秒休む" : "やめた") + "（ほかの層が書き戻す）：" + (x.id || "") + "：" + norm(el.textContent).slice(0, 30);
      if (API.warns.indexOf(w) < 0) API.warns.push(w);
      if (g.k === 1) setTimeout(() => { if (g.fb) return; g.stop = 0; g.n = 0; g.t = Date.now(); g.last = 0; if (el.isConnected) { try { run(new Set([el])); } catch (e) { err("guard", e); } } }, 30000);
      return false;
    }
    return true;
  }
  const isMine = (el) => el.hasAttribute("data-z7urw") && el.childNodes.length === 1 && el.firstChild.nodeType === 1 && el.firstChild.hasAttribute("data-z7ut");
  /* 往復の歯止めが働いたら：元の要素は隠したまま（data-z7uo）、言い直しを「隣の要素」（同じタグ・class）として出す（12/2 zue の申し送り）。
     ほかの層が元の要素に文を書き戻しても、隠れているので見え方は変わらない＝元の文が見えない・往復も止まる。元の文が本当に変わったら、隣の文を作り直す（辞書に当たらなくなったら元に戻す）。
     表のマス・リストの行・部品を含む箱は隣に出せないので、これまでどおり当てるのを休む。 */
  function origText(el) {
    if (isMine(el)) { const o = ORIG.get(el); if (o) return o.text; }
    let s2 = ""; const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); const done = new Set();
    while (tw.nextNode()) { const n = tw.currentNode, pe = n.parentElement; if (!pe || pe.closest(NOTXT)) continue; const up = pe.closest("[data-z7up]"); if (up) { if (!done.has(up)) { done.add(up); const o = ORIG.get(up); s2 += o ? o.text : ""; } continue; } s2 += n.data; }
    return norm(s2);
  }
  function shadowText(t, x) {
    try {
      if (x.part || x.partRe) { if (x.partRe) { if (!new RegExp(x.partRe).test(t)) return null; return t.replace(new RegExp(x.partRe, "g"), x.to || ""); } return t.indexOf(x.part) >= 0 ? t.split(x.part).join(x.to || "") : null; }
      if (x.ja != null) return t === norm(x.ja) ? String(x.to == null ? "" : x.to) : null;
      if (x._re) { if (!x._re.test(t)) return null; let to = x.to == null ? "" : String(x.to); if (/\$[&1-9]/.test(to)) to = t.replace(x._re, to); return to; }
    } catch (e) { /* 無視 */ }
    return null;
  }
  function unshadow(el) { const sh = el.__z7ush; if (sh && sh.isConnected) sh.remove(); el.__z7ush = null; el.__z7ushx = null; if (el.hasAttribute("data-z7uo")) el.removeAttribute("data-z7uo"); }
  function shadowKeep(el) {
    const sh = el.__z7ush, x = el.__z7ushx;
    if (!sh || !sh.isConnected || !x) { unshadow(el); return false; }
    const t = textOf(el); if (t === el.__z7ushT) return false;
    const nt = shadowText(t, x); if (nt == null) { unshadow(el); return false; }
    el.__z7ushT = t; const v = subst(nt); if (sh.textContent !== v) sh.textContent = v; cnt("shadowUpd");
    return false;
  }
  // 一部を消す（part・partRe の to が空）：消す文字を「隠す印の span」で包むだけにする＝要素の文字（textContent）は変わらないので、
  //   「文字が違ったら書き戻す」ほかの層が反応しない（ボタン・表のマスの中でも使える）
  function hideWrap(el, x) {
    if (!(x.part || x.partRe) || String(x.to || "") !== "") return false;
    $$("[data-z7up]", el).forEach((sp) => { const o = ORIG.get(sp); if (o && sp.parentNode) sp.parentNode.replaceChild(o.nodes[0], sp); });
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); const hits = [];
    let rx = null; if (x.partRe) { try { rx = new RegExp(x.partRe, "g"); } catch (e) { return false; } }
    while (tw.nextNode()) { const n = tw.currentNode, pe = n.parentElement; if (!pe || pe.closest("[data-z7uph]") || pe.closest(NOTXT)) continue; if (rx) { rx.lastIndex = 0; let m; while ((m = rx.exec(n.data))) { if (!m[0]) { rx.lastIndex++; continue; } hits.push([n, m.index, m[0].length]); } } else { const i = n.data.indexOf(x.part); if (i >= 0) hits.push([n, i, x.part.length]); } }
    for (let j = hits.length - 1; j >= 0; j--) { const [n, i, len] = hits[j]; if (!n.parentNode) continue; const mid = n.splitText(i); mid.splitText(len); const sp = D.createElement("span"); sp.setAttribute("data-z7uph", x.id || "1"); mid.parentNode.replaceChild(sp, mid); sp.appendChild(mid); }
    if (hits.length) { cnt("hideWrap"); const w = "往復のため、消す文字を包んで隠す形にした（元の文字は変えない）：" + (x.id || "") + "：" + norm(el.textContent).slice(0, 30); if (API.warns.indexOf(w) < 0) API.warns.push(w); }
    return hits.length > 0;
  }
  const SHCSS = ["display", "margin-top", "margin-right", "margin-bottom", "margin-left", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top", "border-right", "border-bottom", "border-left", "border-radius", "background-color", "background-image", "color", "font-size", "font-weight", "font-style", "font-family", "line-height", "letter-spacing", "text-align", "box-shadow", "white-space", "word-break", "max-width"];
  function shadow(el, x) {
    const g = GUARD.get(el);
    if (el.hasAttribute("data-z7uo")) { shadowKeep(el); return false; }
    // 消すだけ（to が空の part）は、包んで隠す（どの要素でも）
    if (hideWrap(el, x)) { if (g) g.fb = true; return false; }
    if ((x.part || x.partRe) && String(x.to || "") === "") return false;
    if (/^(TD|TH|TR|LI|DT|DD|OPTION|TBODY|THEAD|TFOOT|TABLE|SUMMARY|BUTTON|A|LABEL)$/.test(el.tagName) || el.matches(INTSEL) || el.querySelector(INTSEL)) return false;
    const t = origText(el); const nt = shadowText(t, x); if (nt == null) return false;
    // 元の要素の中のこの層の印（言い直し・一部の言い直し）を元に戻してから隠す（ほかの層が読む文を元の文だけに）
    if (isMine(el)) { const o = ORIG.get(el); if (o) el.replaceChildren(...o.nodes); el.removeAttribute("data-z7urw"); ORIG.delete(el); }
    $$("[data-z7up]", el).forEach((sp) => { const o = ORIG.get(sp); if (o && sp.parentNode) sp.parentNode.replaceChild(o.nodes[0], sp); });
    const sh = D.createElement(el.tagName); sh.className = "z7u-sh"; sh.setAttribute("data-z7ush", x.id || "1"); sh.textContent = subst(nt);
    try { const cs = getComputedStyle(el); SHCSS.forEach((k) => { const v = cs.getPropertyValue(k); if (v) sh.style.setProperty(k, k === "display" && v === "none" ? "block" : v); }); } catch (e) { /* 無視 */ }
    if (g) g.fb = true;
    el.after(sh); el.setAttribute("data-z7uo", x.id || "1"); el.__z7ush = sh; el.__z7ushx = x; el.__z7ushT = textOf(el); sh.__src = el;
    const w = "往復のため、言い直しを隣の要素に出した（元の要素は隠した）：" + (x.id || "") + "：" + t.slice(0, 30); if (API.warns.indexOf(w) < 0) API.warns.push(w);
    cnt("shadow");
    return true;
  }
  function shadowSweep() { $$("[data-z7ush]").forEach((sh) => { const src = sh.__src; if (!src || !src.isConnected || src.__z7ush !== sh) sh.remove(); }); }
  function setText(el, to, x) {
    // 押せる部品がある塊は、まるごとの言い直し・消すはしない（部品を守る）→ part で書くよう警告
    if (el.querySelector(INTSEL)) { const w = "部品を含む塊には ja／re で当てられない（part を使う）：" + (x.id || "") + "：" + textOf(el).slice(0, 40); if (API.warns.indexOf(w) < 0) API.warns.push(w); return false; }
    if (to === "") { hideEl(el, x.id); dropEmpty(el); return true; }
    if (isMine(el)) return true;
    if (!guardOk(el, x)) return shadow(el, x);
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
      if (!pe || pe.closest("[data-z7up],[data-z7ut],[data-z7uph]") || pe.closest(NOTXT)) continue;
      const host = pe.closest(INTSEL);
      if (host && !x.btn) continue;
      if (rx) { rx.lastIndex = 0; let m; while ((m = rx.exec(n.data))) { if (!m[0]) { rx.lastIndex++; continue; } hits.push([n, m.index, m[0], m[0].replace(new RegExp(x.partRe), x.to || ""), host]); } }
      else { const i = n.data.indexOf(x.part); if (i >= 0) hits.push([n, i, x.part, x.to || "", host]); }
    }
    if (hits.length) { const g0 = GUARD.get(el); if (g0 && g0.fb && hideWrap(el, x)) return false; }
    if (hits.length && !guardOk(el, x)) return shadow(el, x);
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
    if (!OPT.dict || lang() !== "ja") { if (D.querySelector("[data-z7urw],[data-z7ud],[data-z7up],[data-z7uw],.z7u-winbar,[data-z7usrc]")) dictRestore(); return 0; }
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
      winSweep(); shadowSweep();
      I.sel.forEach((x) => { if (!scrOk(x, k)) return; try { $$(x.sel, r).forEach((el, ix) => { if (el.closest("[data-z7ud]")) return;
        if (x.act === "win" || x.act === "cols") { if ((x.act === "cols" ? colsApply(el, x, ix) : winApply(el, x, ix))) { noteApplied(x, k); n++; } return; }
        if (x.act === "src") { if (srcApply(el, x, k)) { noteApplied(x, k); n++; } return; }
        if (x.act === "open" && el.tagName === "DETAILS") { if (!el.open) { el.open = true; el.setAttribute("data-z7udo", "1"); } } else if (x.act === "drop") { if ((el.matches(INTSEL) && el.tagName !== "SUMMARY") || ctlIn(el, false)) { const w = "sel の drop は部品（ボタン・リンク・入力欄。▶ の見出しは除く）を含む箱には効かない（部品を減らさない）：" + x.id; if (API.warns.indexOf(w) < 0) API.warns.push(w); return; } hideEl(el, x.id); dropEmpty(el); } noteApplied(x, k); n++; }); } catch (e) { const w = "sel が使えない：" + x.id; if (API.warns.indexOf(w) < 0) API.warns.push(w); } });
      const seen = new Set(); const list = []; sc.forEach((x) => chunks(x).forEach((el) => { if (!seen.has(el)) { seen.add(el); list.push(el); } }));
      // btn:true の part／partRe：ボタン・リンクの中の文字にも当てる（見える文字からは消し、aria-label・title に全文を残す）
      const PB = I.part.filter((x) => x.btn && scrOk(x, k));
      if (PB.length) sc.forEach((x) => $$("button, a, [role=button]", x).concat(x.matches && x.matches("button, a, [role=button]") ? [x] : []).forEach((b) => { if (b.closest(SKIP.replace(/(^|,)(button|a),/g, "$1"))) return; const bt = norm(b.textContent); PB.forEach((e) => { if (e.part && bt.indexOf(e.part) < 0) return; if (partApply(b, e)) { noteApplied(e, k); n++; } }); }));
      list.forEach((el) => {
        if (el.hasAttribute("data-z7uo")) { shadowKeep(el); return; }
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
    winRestore();
    $$("[data-z7ush]").forEach((x) => x.remove());
    $$("[data-z7uph]").forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    $$("[data-z7uo]").forEach((el) => { el.removeAttribute("data-z7uo"); el.__z7ush = null; el.__z7ushx = null; });
    $$("[data-z7urw]").forEach((el) => { const o = ORIG.get(el); if (o && isMine(el)) el.replaceChildren(...o.nodes); el.removeAttribute("data-z7urw"); ORIG.delete(el); });
    $$("[data-z7up]").forEach((sp) => { const o = ORIG.get(sp); const p = sp.parentNode; if (!p) return; if (o) p.replaceChild(o.nodes[0], sp); else sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    $$("[data-z7ut]").forEach((x) => x.remove());
    $$("[data-z7ual]").forEach((b) => { b.removeAttribute("aria-label"); b.removeAttribute("data-z7ual"); });
    $$("[data-z7uti]").forEach((b) => { b.removeAttribute("title"); b.removeAttribute("data-z7uti"); });
    $$("[data-z7ud]").forEach((x) => x.removeAttribute("data-z7ud"));
    $$("[data-z7ue]").forEach((x) => x.removeAttribute("data-z7ue"));
  }

  /* ───── ⑦ 第2段（12/2 大森さん「もう1段減らす」）：win（めったに直さない入力欄を窓へ）・cols（長い表は要る列だけ）・src（出どころをヘルプへ） ─────
     窓は、その要素そのもの（DOM を動かさない）を CSS で窓の形にして見せる＝アプリの描き直しに強い。中の欄はアプリのまま使える（保存も今のアプリの道）。
     窓のあいだは、窓の外を inert（押せない・読み上げない）にし、Esc・「閉じる」で閉じる。描き直しで要素が入れ替わっても、同じ sel の同じ番目に窓を付け直す。 */
  const WIN = { open: null };
  let WT = 0;
  const FOC = "input:not([type=hidden]):not([disabled]),select:not([disabled]),textarea:not([disabled]),button:not([disabled]),a[href],[tabindex]:not([tabindex='-1'])";
  const labelOfInput = (el, i) => { const l = i.closest("label") || (i.id ? el.querySelector('label[for="' + (W.CSS && CSS.escape ? CSS.escape(i.id) : i.id) + '"]') : null); let t = l ? textOf(l) : ""; if (!t) { let s = i.nextSibling; while (s && s.nodeType === 3 && !s.data.trim()) s = s.nextSibling; t = norm(s ? s.textContent : ""); } return t.slice(0, 24); };
  // いまの値の1行（now）："checked"＝チェックの数（選択 n／21）・"value"＝選んだ値と入れた値・関数名（window の関数・要素を渡す）・それ以外は文字（{checked}{total}{sel}{value} を置き換え）
  function nowText(el, x) {
    const nw = x.now; if (nw == null || nw === "") return "";
    try { if (typeof nw === "string" && /^[A-Za-z_$][\w$.]*$/.test(nw) && nw !== "checked" && nw !== "value") { const f = nw.split(".").reduce((o, k) => (o ? o[k] : undefined), W); if (typeof f === "function") return norm(f(el)).slice(0, 80); } } catch (e) { err("now", e); return ""; }
    const cbs = $$("input[type=checkbox]", el), ck = cbs.filter((i) => i.checked);
    const sel = $$("input[type=radio]", el).filter((i) => i.checked).map((i) => labelOfInput(el, i)).concat($$("select", el).map((s) => { const o = s.selectedOptions && s.selectedOptions[0]; return o && o.value !== "" ? norm(o.textContent) : ""; })).filter(Boolean);
    const vals = $$("input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=button]):not([type=submit]):not([type=file]),textarea", el).map((i) => norm(i.value)).filter(Boolean);
    const vs = sel.concat(vals).join("・").slice(0, 60);
    if (nw === "checked") return cbs.length ? "選択 " + ck.length + "／" + cbs.length + (ck.length && ck.length <= 3 ? "：" + ck.map((i) => labelOfInput(el, i)).filter(Boolean).join("・") : "") : (sel.join("・") || "未選択");
    if (nw === "value") return vs || "未入力";
    return String(nw).replace(/\{checked\}/g, ck.length).replace(/\{total\}/g, cbs.length).replace(/\{sel\}/g, sel.join("・") || "未選択").replace(/\{value\}/g, vs || "未入力");
  }
  // 画面の上の1行（いまの値＋「label」ボタン）。表（cols）は、表を包むだけの箱があればその前に
  function anchorOf(el) { const p = el.parentElement; return el.tagName === "TABLE" && p && p.children.length === 1 && !/^(well|dw|pn)$/.test(p.id || "") && !/^(TD|TH|LI)$/.test(p.tagName) ? p : el; }
  function ensureBar(el, x, now) {
    const id = String(x.id || "w"); const an = anchorOf(el);
    let bar = el.__z7ubar;
    if (!(bar && bar.isConnected && bar.nextElementSibling === an)) {
      if (bar && bar.isConnected) bar.remove();
      bar = D.createElement("div"); bar.className = "z7u-winbar"; bar.setAttribute("data-z7uwb", id);
      const sp = D.createElement("span"); sp.className = "z7u-now"; bar.appendChild(sp);
      const b = D.createElement("button"); b.type = "button"; b.className = "btn g z7u-winbtn"; b.setAttribute("data-z7uwo", id); b.setAttribute("aria-haspopup", "dialog");
      b.textContent = String(x.label || (x.act === "cols" ? "全部の列を見る" : "開く")); bar.appendChild(b);
      an.before(bar); el.__z7ubar = bar; bar.__el = el; cnt("winBar");
    }
    const sp = bar.firstChild; if (sp.textContent !== now) sp.textContent = now; if (sp.hidden !== !now) sp.hidden = !now;
    return bar;
  }
  // 要素が入れ替わって残った1行を片付ける
  function winSweep() { $$(".z7u-winbar").forEach((b) => { const el = b.__el; if (!el || !el.isConnected || el.__z7ubar !== b) b.remove(); }); }
  // 同じ要素に win／cols が2つ当たったら、先に当たった方だけ（もう1つは warns）
  function dupWin(el, x) { const cur = el.getAttribute("data-z7uw"); if (cur && cur !== String(x.id || "w") && el.__z7ux && el.__z7ux !== x) { const w = "同じ要素に win／cols が2つ（先の " + cur + " だけ当てる）：" + (x.id || ""); if (API.warns.indexOf(w) < 0) API.warns.push(w); return true; } return false; }
  function winApply(el, x, ix) {
    if (dupWin(el, x)) return false;
    const first = el.getAttribute("data-z7uw") !== String(x.id || "w");
    if (first) { el.setAttribute("data-z7uw", String(x.id || "w")); el.setAttribute("data-z7ukind", "win"); cnt("win"); }
    el.__z7ux = x; el.__z7uix = ix;
    ensureBar(el, x, nowText(el, x));
    return first;
  }
  // cols：見出しの文字（keep：そのまま・前の一致。keepRe・{re}：正規表現）で残す列を決め、ほかの列のマスに印（data-z7uc）。行は畳まない
  const hdrText = (c) => norm(textOf(c).replace(/[？?ⓘ▲▼△▽↑↓⇅↕⬍]/g, ""));
  function keepOk(h, x) {
    const L = Array.isArray(x.keep) ? x.keep : x.keep ? [x.keep] : [];
    for (const k of L) { if (k && typeof k === "object" && k.re) { try { if (new RegExp(k.re).test(h)) return true; } catch (e) { /* 無視 */ } } else if (typeof k === "string" && k && (h === k || h.indexOf(k) === 0)) return true; }
    if (x.keepRe) { try { if (new RegExp(x.keepRe).test(h)) return true; } catch (e) { /* 無視 */ } }
    return false;
  }
  function colsApply(el, x, ix) {
    const t = el.tagName === "TABLE" ? el : el.querySelector("table"); if (!t) return false;
    const rows = Array.from(t.rows); if (!rows.length) return false;
    if (t.__z7ux && t.__z7ux.id !== x.id && dupWin(t, Object.assign({}, x, { id: x.id }))) return false;
    const first = t.getAttribute("data-z7uw") !== String(x.id || "c");
    const need = first || rows.some((r) => Array.from(r.cells).some((c) => !c.__z7ucol)) || t.__z7un !== rows.length;
    if (need) {
      const grid = [];
      rows.forEach((row, ri) => { grid[ri] = grid[ri] || []; let ci = 0; Array.from(row.cells).forEach((c) => { while (grid[ri][ci]) ci++; const cs = Math.max(1, c.colSpan || 1), rs = Math.max(1, c.rowSpan || 1); for (let a = 0; a < rs; a++) for (let b = 0; b < cs; b++) { (grid[ri + a] = grid[ri + a] || [])[ci + b] = c; } c.__z7ucol = [ci, ci + cs - 1]; ci += cs; }); });
      const hr = (t.tHead && t.tHead.rows.length ? t.tHead.rows[t.tHead.rows.length - 1] : null) || rows.find((r) => r.querySelector("th")) || rows[0];
      const hri = rows.indexOf(hr); const ncol = grid.reduce((m, g) => Math.max(m, g ? g.length : 0), 0);
      const keepCol = []; for (let ci = 0; ci < ncol; ci++) { const c = grid[hri] && grid[hri][ci]; keepCol[ci] = c ? keepOk(hdrText(c), x) : false; }
      const nk = keepCol.filter(Boolean).length;
      if (!nk) { const w = "cols の keep が見出しに1つも当たらない（表はそのまま）：" + (x.id || ""); if (API.warns.indexOf(w) < 0) API.warns.push(w); return false; }
      rows.forEach((row) => Array.from(row.cells).forEach((c) => { const [a, b] = c.__z7ucol; let kp = false; for (let i = a; i <= b; i++) if (keepCol[i]) kp = true; if (kp) { if (c.hasAttribute("data-z7uc")) c.removeAttribute("data-z7uc"); } else if (!c.hasAttribute("data-z7uc")) c.setAttribute("data-z7uc", "1"); }));
      t.__z7un = rows.length; t.__z7unow = "列 " + nk + "／" + ncol;
      if (first) { t.setAttribute("data-z7uw", String(x.id || "c")); t.setAttribute("data-z7ukind", "cols"); cnt("cols"); }
    }
    t.__z7ux = Object.assign({ label: "全部の列を見る" }, x); t.__z7uix = ix;
    ensureBar(t, t.__z7ux, t.__z7unow || "");
    return first;
  }
  // src：出どころのリンク・行を画面から外し、ヘルプに「この画面の出どころ」として同じリンクを並べる
  function srcApply(el, x, k) {
    if (el.hasAttribute("data-z7usrc")) return false;
    const links = el.matches("a[href]") ? [el] : $$("a[href]", el);
    const other = (el.matches(INTSEL) && !el.matches("a[href]")) || $$(INTSEL, el).some((c) => !c.matches("a[href]") && c.tagName !== "SUMMARY");
    if (other) { const w = "src は、リンク以外の部品（ボタン・入力欄）を含む箱には効かない：" + (x.id || ""); if (API.warns.indexOf(w) < 0) API.warns.push(w); return false; }
    const M = API.srcs[k] || (API.srcs[k] = new Map());
    if (links.length) links.forEach((a) => { const href = a.getAttribute("href") || ""; const tx = norm(a.textContent) || href; M.set(tx + "|" + href, { text: tx, href, abs: a.href, title: norm(el.textContent).slice(0, 120) }); });
    else { const tx = textOf(el); if (tx) M.set(tx + "|", { text: tx, href: "", abs: "" }); }
    el.setAttribute("data-z7usrc", String(x.id || "s")); hideEl(el, x.id); dropEmpty(el); cnt("src");
    return true;
  }
  function winSave(el) { if (!el.__z7uwsave) el.__z7uwsave = { role: el.getAttribute("role"), am: el.getAttribute("aria-modal"), al: el.getAttribute("aria-labelledby"), ti: el.getAttribute("tabindex") }; }
  function setA(el, k, v) { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
  function applyOpen(el, x) {
    winSave(el);
    if (!el.hasAttribute("data-z7uwopen")) el.setAttribute("data-z7uwopen", "1");
    // 見出し（label）と「閉じる」。表は caption に入れる
    const isT = el.tagName === "TABLE";
    let hd = isT ? el.querySelector(":scope > caption > .z7u-winhd") : el.querySelector(":scope > .z7u-winhd");
    if (!hd) {
      hd = D.createElement("div"); hd.className = "z7u-winhd";
      const h = D.createElement("h2"); h.id = "z7u-wt" + (++WT); h.textContent = String(x.label || (x.act === "cols" ? "全部の列を見る" : "")); hd.appendChild(h);
      const c = D.createElement("button"); c.type = "button"; c.className = "btn g z7u-winx"; c.textContent = "閉じる"; hd.appendChild(c);
      if (isT) { let cap = el.caption; if (!cap) { cap = D.createElement("caption"); cap.setAttribute("data-z7uwcap", "1"); el.prepend(cap); } cap.prepend(hd); } else el.prepend(hd);
    }
    setA(el, "role", "dialog"); setA(el, "aria-modal", "true"); setA(el, "aria-labelledby", hd.firstChild.id); if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    // 窓の外を inert に（押せない・読み上げない）。祖先の transform などは、窓が画面に固定できるよう外す
    let nd = el;
    while (nd && nd !== D.body && nd.parentElement) {
      Array.from(nd.parentElement.children).forEach((sb) => { if (sb === nd || /^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(sb.tagName) || sb.inert) return; sb.inert = true; sb.setAttribute("data-z7uwinert", "1"); });
      nd = nd.parentElement;
      if (nd !== D.body && /^(button|link|img|presentation|none|option|tab)$/.test(nd.getAttribute("role") || "") && !nd.hasAttribute("data-z7urole")) { nd.setAttribute("data-z7urole", nd.getAttribute("role")); nd.removeAttribute("role"); }
      if (nd !== D.body && !nd.hasAttribute("data-z7uwanc")) { const cs = getComputedStyle(nd); if (cs.transform !== "none" || cs.filter !== "none" || /paint|layout|strict|content/.test(cs.contain || "") || cs.willChange !== "auto" || cs.zIndex !== "auto" || cs.isolation === "isolate" || cs.opacity !== "1") nd.setAttribute("data-z7uwanc", "1"); }
    }
    if (!H.classList.contains("z7u-wopen")) H.classList.add("z7u-wopen");
  }
  function winOpen(el, x, opener) {
    if (WIN.open) winClose(true);
    WIN.open = { el, x, ix: el.__z7uix || 0, key: wellKey() + "|" + dwKey(), fi: 0 };
    applyOpen(el, x);
    const f = $$(FOC, el).find((e) => !e.closest(".z7u-winhd") && shown(e));
    try { (f || el.querySelector(".z7u-winx") || el).focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
    cnt("winOpen");
  }
  function winClose(silent, noTog) {
    const o = WIN.open; WIN.open = null;
    $$("[data-z7uwinert]").forEach((sb) => { sb.inert = false; sb.removeAttribute("data-z7uwinert"); });
    $$("[data-z7uwanc]").forEach((a) => a.removeAttribute("data-z7uwanc"));
    $$(".z7u-winhd").forEach((h) => { const c = h.closest("caption[data-z7uwcap]"); (c || h).remove(); });
    $$("[data-z7uwopen]").forEach((el) => { el.removeAttribute("data-z7uwopen"); const sv = el.__z7uwsave || {}; setA(el, "role", sv.role); setA(el, "aria-modal", sv.am); setA(el, "aria-labelledby", sv.al); setA(el, "tabindex", sv.ti); el.__z7uwsave = null; });
    if (H.classList.contains("z7u-wopen")) H.classList.remove("z7u-wopen");
    if (!o) return;
    cnt("winClose");
    // 「▸／▾ 閉じる」型：アプリの開け閉めをもう一度押して閉じる（窓の外の inert を外してから）
    $$("[data-z7urole]").forEach((a) => { a.setAttribute("role", a.getAttribute("data-z7urole")); a.removeAttribute("data-z7urole"); });
    if (o.x.act === "tog" && !noTog) { const f = togFind(o.tog); if (f && TOGOPEN.test(norm(f.b.textContent))) { try { f.b.click(); } catch (e) { err("togClose", e); } } }
    try { run(); } catch (e) { /* 無視 */ }
    if (!silent) { const sel = o.x.act === "tog" ? '[data-z7utog="' + String(o.tog).replace(/"/g, "") + '"]' : '[data-z7uwo="' + String(o.x.id || "w").replace(/"/g, "") + '"]'; const b = D.querySelector(sel); try { if (b) b.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }
  }
  // 見直しのたび：開いている窓の要素が描き直しで入れ替わったら、同じ sel の同じ番目に付け直す。画面が変わったら閉じる
  function winKeep() {
    const o = WIN.open; if (!o) return;
    if (o.key !== wellKey() + "|" + dwKey()) { winClose(true, true); return; }
    if (o.x.act === "tog") {
      const f = togFind(o.tog); const box = f && TOGOPEN.test(norm(f.b.textContent)) ? f.T.box(f.b) : null;
      if (!box) { winClose(true, true); return; }
      if (box !== o.el) { $$("[data-z7uwinert]").forEach((sb) => { sb.inert = false; sb.removeAttribute("data-z7uwinert"); }); o.el = box; cnt("winRebind"); applyOpen(box, o.x); const fe = $$(FOC, box).filter((e) => !e.closest(".z7u-winhd"))[o.fi]; try { if (fe && !box.contains(D.activeElement)) fe.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }
      else applyOpen(o.el, o.x);
      return;
    }
    if (!o.el.isConnected || !o.el.hasAttribute("data-z7uw")) {
      let nx = null; roots().some((r) => { const L = $$(o.x.sel, r).map((e) => (o.x.act === "cols" && e.tagName !== "TABLE" ? e.querySelector("table") : e)).filter(Boolean); nx = L[o.ix] || L[0] || null; return !!nx; });
      if (!nx) { winClose(true); return; }
      $$("[data-z7uwinert]").forEach((sb) => { sb.inert = false; sb.removeAttribute("data-z7uwinert"); });
      o.el = nx; cnt("winRebind");
      applyOpen(nx, o.x);
      const f = $$(FOC, nx).filter((e) => !e.closest(".z7u-winhd"))[o.fi] || $$(FOC, nx).find((e) => !e.closest(".z7u-winhd"));
      try { if (f && !nx.contains(D.activeElement)) f.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
    } else applyOpen(o.el, o.x);
  }
  function winRestore() {
    winClose(true);
    $$(".z7u-winbar").forEach((b) => b.remove());
    $$("[data-z7uw]").forEach((el) => { el.removeAttribute("data-z7uw"); el.removeAttribute("data-z7ukind"); el.__z7ubar = null; el.__z7un = 0; });
    $$("[data-z7uc]").forEach((c) => c.removeAttribute("data-z7uc"));
    $$("[data-z7usrc]").forEach((el) => el.removeAttribute("data-z7usrc"));
  }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const ob = t.closest("[data-z7uwo]");
    if (ob) { e.preventDefault(); e.stopPropagation(); const bar = ob.closest(".z7u-winbar"); const el = bar && bar.__el; if (el && el.isConnected && el.__z7ux) winOpen(el, el.__z7ux, ob); return; }
    const tb = t.closest("[data-z7utog]");
    if (tb) { e.preventDefault(); e.stopPropagation(); const k = tb.getAttribute("data-z7utog"); if (WIN.open && WIN.open.tog === k) return; if (WIN.open) winClose(true); const f = togFind(k); if (f && !TOGOPEN.test(norm(f.b.textContent))) { try { f.b.click(); cnt("togClick"); } catch (er) { err("togClick", er); } } return; }
    if (t.closest(".z7u-winx")) { e.preventDefault(); e.stopPropagation(); winClose(); }
  }, true);
  D.addEventListener("keydown", (e) => { if (WIN.open && (e.key === "Escape" || e.key === "Esc")) { e.preventDefault(); e.stopPropagation(); winClose(); } }, true);
  D.addEventListener("focusin", (e) => { const o = WIN.open; if (!o || !o.el.contains(e.target)) return; const i = $$(FOC, o.el).filter((x) => !x.closest(".z7u-winhd")).indexOf(e.target); if (i >= 0) o.fi = i; }, true);
  API.win = () => (WIN.open ? { id: WIN.open.x.id, label: WIN.open.x.label || "", act: WIN.open.x.act } : null);
  API.winClose = () => winClose();

  /* ───── ⑦b「▸ …／▾ 閉じる」型の開け閉めを、名前の付いた窓に（12/2 zua の報告・まとめ役の決め） ─────
     アプリが押されたときにその場で中身を描く開け閉め（例：タスクの AI の提案の「▸ やるべきタスク一覧（5件・残り3）」→「▾ 閉じる」）。
     アプリの開け閉めのボタンは画面から外し（押すのはエンジン）、代わりに「やるべきタスク一覧を見る（5件・残り3）」のボタン。押すとアプリで開き、描かれた中身を win と同じ窓にする。
     閉じる・Esc で、アプリの開け閉めをもう一度押して閉じる。中のチェック欄・ボタンはアプリのまま（保存も今のアプリの道）。 */
  const TOGS = [
    { id: "tdsteps", is: (b) => /tdStepsToggle\(\s*\d+\s*\)/.test(b.getAttribute("data-onclick") || ""), key: (b) => (/tdStepsToggle\(\s*(\d+)/.exec(b.getAttribute("data-onclick") || "") || [])[1],
      box: (b) => { const c = b.closest(".c") || b.parentElement; const l = c && c.querySelector("label.tds"); return l ? l.closest("div[data-onclick]") : null; },
      label: (t, lg) => (lg === "ja" ? t.replace(/^やるべきタスク一覧（/, "やるべきタスク一覧を見る（") : t) },
  ];
  const TLAB = new Map();
  const TOGOPEN = /^[▾▼▿]/, TOGARR = /^[▸▶►▹▾▼▿]\s*/;
  function togFind(k) { const [id, key] = String(k).split(":"); const T = TOGS.find((x) => x.id === id); if (!T) return null; for (const r of roots()) { const b = $$("button", r).find((x) => T.is(x) && String(T.key(x)) === key); if (b) return { b, T }; } return null; }
  function togPass(r) {
    $$("button", r).forEach((b) => {
      if (b.closest(".z7u-winhd")) return;
      const T = TOGS.find((x) => x.is(b)); if (!T) return;
      const k = T.id + ":" + T.key(b);
      const txt = norm(b.textContent); const isOpen = TOGOPEN.test(txt);
      if (!isOpen && txt) TLAB.set(k, txt.replace(TOGARR, ""));
      const base = TLAB.get(k) || txt.replace(TOGARR, "");
      const lab = T.label(base, lang());
      if (!b.hasAttribute("data-z7uh")) b.setAttribute("data-z7uh", "1");
      let ob = b.__z7utb;
      if (!(ob && ob.isConnected && ob.previousElementSibling === b)) {
        if (ob && ob.isConnected) ob.remove();
        ob = D.createElement("button"); ob.type = "button"; ob.className = (b.className || "btn g") + " z7u-winbtn z7u-togbtn"; ob.setAttribute("data-z7utog", k); ob.setAttribute("aria-haspopup", "dialog");
        b.after(ob); b.__z7utb = ob; cnt("togBtn");
      }
      if (ob.textContent !== lab) ob.textContent = lab;
      ob.__base = base;
      // アプリで開いている（▾ 閉じる）→ 描かれた中身を窓に。ほかの窓が開いているときは、アプリの方を閉じる
      if (isOpen) {
        const box = T.box(b); if (!box) return;
        if (!WIN.open) { WIN.open = { el: box, x: { act: "tog", id: k, label: base }, ix: 0, key: wellKey() + "|" + dwKey(), fi: 0, tog: k }; applyOpen(box, WIN.open.x); const f = $$(FOC, box).find((e) => !e.closest(".z7u-winhd") && shown(e)); try { (f || box.querySelector(".z7u-winx")).focus({ preventScroll: true }); } catch (e) { /* 無視 */ } cnt("togOpen"); }
        else if (WIN.open.tog !== k && WIN.open.el !== box) { try { b.click(); } catch (e) { err("tog", e); } }
      }
    });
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
    const k = LAST.key || wellKey(); const Hm = API.helps[k]; const Sm = API.srcs[k];
    let box = pn.querySelector(".z7u-help");
    const nH = OPT.help && Hm ? Hm.size : 0, nS = OPT.help && Sm ? Sm.size : 0;
    if (!nH && !nS) { if (box) box.remove(); return; }
    const sig = k + "|" + (Hm ? [...Hm.keys()].join(",") : "") + "|" + (Sm ? [...Sm.keys()].join(",") : "");
    if (box && box.__sig === sig) return;
    if (!box) { box = D.createElement("section"); box.className = "z7u-help"; }
    box.textContent = "";
    if (nH) {
      const h = D.createElement("h3"); h.textContent = "この画面の説明（" + (LAST.name || k) + "）"; box.appendChild(h);
      const dl = D.createElement("dl");
      Hm.forEach((v) => { const dt = D.createElement("dt"); dt.textContent = v.title; const dd = D.createElement("dd"); dd.textContent = v.text; dl.appendChild(dt); dl.appendChild(dd); });
      box.appendChild(dl);
    }
    // 第2段 src：この画面の出どころ（画面から外したリンクの写し。href と文字はそのまま）
    if (nS) {
      const h = D.createElement("h3"); h.textContent = "この画面の出どころ（" + (LAST.name || k) + "）"; box.appendChild(h);
      const ul = D.createElement("ul"); ul.className = "z7u-srcs";
      Sm.forEach((v) => { const li = D.createElement("li"); if (v.href && /^(https?:|mailto:)/i.test(v.abs || v.href)) { const a = D.createElement("a"); a.href = v.abs || v.href; a.textContent = v.text; a.target = "_blank"; a.rel = "noopener noreferrer"; li.appendChild(a); } else li.textContent = v.text; ul.appendChild(li); });
      box.appendChild(ul);
    }
    box.__sig = sig;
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
      if (WIN.open) winKeep();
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
          if (!t || !t.closest) continue;
          if (t.closest(QUIET)) { if (r.addedNodes && Array.prototype.some.call(r.addedNodes, (n) => n.nodeType === 1 && n.matches && n.matches(".v90more"))) scopes.add(t); continue; }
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
