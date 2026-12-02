/* 22.07 zt（2026-12-01・第20回 UAT〔22.06.1〕の直し）：22.06 zt（文字の半減・v106\rd_v106zt.js）の外側を包む層。
   ① No.721 ほか：「何の項目か分かる文（題）」が ⓘ に入り、ⓘ とボタンだけになった所を戻す
      決まり（一般）：項目（通知センターの行・一覧の項目 li・表の行・同じ形の行・カード・ダイアログの中の段）の「いちばん前の文（題）」は畳まない
        R1 題：行の形の項目は、題が zt の ⓘ に入っていたら戻す。カード・段は、題が入って ⓘ とボタンだけになったときに戻す
        R2 見出しと値：「取引年月日」「一人前までの目安」のような見出し（値の名前）と、見出しの見える値の組は、片方だけを畳まない
        R3 警告：中身が ⓘ だけになった段で、畳んだ所に警告（⚠・できません など）があれば、警告の1文目を見せる
      しくみ：戻す所に data-zskeep="t7"（22.06 zt・22.03 zs が畳まない印）を付け、22.06 zt の畳みを外し、zt・zs をその場で1回見直す（画面が描かれる前＝ちらつかない）
   ② 22.06 zt の D7（keep1：data-zskeep の長い注記は1文目だけ見せ、残りを ⓘ）が、畳む↔戻すを数秒ごとに繰り返していた（ちらつき）→ 同じ決まりを、往復しない形でこの層が受け持つ
      （22.06 zt の opt.keep1 を false にし、この層の ⓘ〔.z7-i〕で畳む。AIバイヤー開拓の根拠の列 td.v71why は buy の層が描き直すので触らない＝22.06.1 のふだんの見え方と同じ）
   ③ P1（貿易素人）向けの用語のやさしい説明：画面（#well）の文字の中の用語に控えめな下線。指を置く（PC）／押す（スマホ）と 1〜2文の説明（日英中西）
      データは logic_v2207zt.js（V107ZT_TERMS・出どころで確かめたもの）。今のアプリの用語の仕組み（rd の .k-term・用語集）がある語はそちらに任せ、無い語・ほかの言語をこの層が受け持つ
      ボタン・リンク・入力欄・編集中の文・資料の見本・やりとりの本文・AI の答えには付けない。同じ画面で同じ用語は最初の1回だけ。描き直しのたびに全文を走査しない（見た文字は覚える・1回 6ms まで）
   切り替え：window.V107ZT.sw = false（または読み込み前に window.V107ZT = false）で直す前（22.06.1）に戻る。V107ZT.opt.<名前> = false で1つずつ（title・kv・warn・keep1・term・termCalm）
   V107ZT.err＝最後のエラー。V107ZT.n＝数。CSP：eval・インラインの onclick・style 属性は使わない（位置は CSSOM の style.left だけ＝今のアプリの用語の窓と同じ） */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V107ztAPI) return; // 二重に読まれても1回だけ
  const pre = W.V107ZT;
  const OPT = { title: true, kv: true, warn: true, keep1: true, term: true, termCalm: false }; // termCalm：12/1 15時の大森さんの指示（「？」表示は認める）で既定を false に（決め1 は取りやめ）
  const API = { ver: "22.07 zt", __v107zt: 1, err: null, n: {}, sw: pre !== false && !(pre && pre.sw === false), opt: OPT, runs: 0, run: null, restore: null, termRun: null };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V107ztAPI = API;
  W.V107ZT = API;
  const err = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const flat = (s) => String(s || "").replace(/[\s　]+/g, "");
  const mean = (s) => flat(s).replace(/[\p{Extended_Pictographic}\p{S}\p{P}\p{N}️‍]/gu, "");
  const shown = (e) => !!e && (e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : e.getClientRects().length > 0);
  const v6 = () => W.V106ztAPI || null;
  const zs = () => W.V103zsAPI || null;
  function ses() { try { const R = W.RDX; return (R && R.G ? R.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } } // eslint-disable-line no-undef
  const on = () => API.sw !== false && W.V107ZT !== false && W.V106ZT !== false && !!v6() && !!D.body && !D.body.classList.contains("locked") && !!ses();
  const roots = () => ["well", "dw", "ft"].map((id) => D.getElementById(id)).filter((r) => r && r.getClientRects().length);

  /* ───── ① 題を畳まない ───── */
  const ACT = "button,a,input,select,textarea,summary,[role=button],[role=tab],[role=link],[role=checkbox],[role=switch]";
  const IBTN = ".z6-i,.zs-i,.z7-i,[data-z6i],[data-zsi],[data-z7i]";
  const ROWSEL = ".nf, li, tbody > tr, [role=listitem], [role=row]";
  const CARDSEL = ".k-card, .rd-card, .c, [class*=card], [class*=Card], #dgList, .dwbody";
  const HIDF = "[data-z6f]:not([data-z6open])";
  const shortAct = (c) => c.matches(IBTN) || mean(c.textContent).length <= 8;
  const WARN = /⚠|注意|法的|助言ではありません|要確認|未確認|削除|消え|取り消|元に戻せ|戻せません|送らない|送りません|送れません|送っていません|まだ送|送信する前|送信すると|送信前|送る前|勝手に|確定すると|確定した後|料金|請求|支払|入金|返金|課金|手数料|個人情報|パスワード|期限切れ|禁止|販売不可|違反|罰|危険|できません|作れません|失われ|承認|上限|Coming Soon|開発中/;
  // 数の入った注意（重なっています（3組・7本）・未回答 4件 など）＝大森さんの決め「数字・警告は畳まない」（fwd の指摘・物流レート管理）
  const NOTICE = /重な|重複|ずれ|食い違|不足|足りな|未登録|未回答|未設定|抜け|漏れ|切れ|超え|多すぎ|少なすぎ|合いません|対象外/;
  const noticeNum = (t) => NOTICE.test(t || "") && /[0-9０-９]/.test(t || "");
  const fsOf = (el) => { try { return parseFloat(getComputedStyle(el).fontSize) || 14; } catch (e) { return 14; } };
  // 同じ形の兄弟（同じ札・同じクラス）が2つ以上あり、押せる部品（ⓘ は除く）か押せる形を持つもの＝一覧の項目
  function repeated(e) {
    const p = e.parentElement; const cls = typeof e.className === "string" ? e.className : "";
    if (!p || !cls) return false;
    let s = 0; for (const x of p.children) if (x.tagName === e.tagName && x.className === cls) s++;
    if (s < 2) return false;
    const real = $$(ACT, e).some((c) => !c.matches(IBTN));
    if (real) return true;
    try { return getComputedStyle(e).cursor === "pointer"; } catch (x) { return false; }
  }
  const rowlike = (e) => e.matches(ROWSEL) || repeated(e);
  const isItem = (e) => e.matches(ROWSEL) || e.matches(CARDSEL) || repeated(e);
  function itemOf(el, root) {
    let e = el;
    while (e && e !== root && e !== D.body) { if (e.nodeType === 1 && isItem(e)) return e; e = e.parentElement; }
    return null;
  }
  // 項目のテキストノード（ⓘ・短いボタン・zt／zs の部品・小さすぎる字〔10.5px 未満の補足〕を除く）
  function textsOf(item, all) {
    const out = [];
    const tw = D.createTreeWalker(item, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const n = tw.currentNode, pe = n.parentElement;
      if (!pe || !n.data.trim()) continue;
      if (pe.closest("script,style,template,option,select,textarea,[data-z6],.z6-one,.zs-sum,[data-z6t],[aria-hidden=true]")) continue;
      const c = pe.closest(ACT);
      if (c && item.contains(c) && (c === item || shortAct(c))) continue;
      if (!all && fsOf(pe) < 10.5) continue; // 題を探すときだけ、小さすぎる字（10.5px 未満の補足）を外す
      out.push(n);
    }
    return out;
  }
  const titleNode = (item) => textsOf(item).find((n) => mean(n.data).length >= 2) || null;
  // 見えている意味のある文字（zs の1行の要点〔data-zst〕が見えていれば、それも数える）
  function visMean(item) {
    let s = textsOf(item, true).filter((n) => shown(n.parentElement)).map((n) => n.data).join("");
    $$(".zs-st[data-zst]", item).forEach((st) => { if (!st.hasAttribute("data-z6zh") && shown(st)) s += st.getAttribute("data-zst"); });
    return mean(s).length;
  }
  const hasVisI = (item) => $$(IBTN, item).some((b) => shown(b));
  // 22.03 zs の畳みをその場で外す（zs の unfold と同じ：part の隠す部分〔data-zsp〕を包みから出す・1行の要点を消す）。
  //   zs の見直しを待つと、zs が忙しいときに題が隠れたまま残ることがあった（本物の同期サーバーで1回）
  function zsUnfold(el) {
    if (!el || !el.hasAttribute("data-zsf")) return;
    $$("[data-zsp]", el).forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    const nx = el.nextElementSibling; if (nx && nx.classList.contains("zs-sum") && nx.hasAttribute("data-zs")) nx.remove();
    $$(":scope > .zs-sum[data-zsin]", el).forEach((x) => x.remove());
    el.removeAttribute("data-zsf"); el.removeAttribute("data-zsopen");
    cnt("zsUnfold");
  }
  function unfoldZt(F) { if (!F || !F.hasAttribute("data-z6f")) return; F.removeAttribute("data-z6f"); F.removeAttribute("data-z6g"); F.removeAttribute("data-z6open"); cnt("unfold"); }
  function mark(el, why) { if (!el || el.hasAttribute("data-zskeep")) return false; el.setAttribute("data-zskeep", "t7"); el.setAttribute("data-z7k", why); cnt(why); return true; }
  // 題（テキストノード tn）を見せる：zs が畳んだ段の中なら、その段に印（zs が戻す）。そうでなければ tn のいちばん近い要素に印を付け、zt の畳みを外す
  function keepNode(tn, why) {
    const te = tn.parentElement; if (!te) return false;
    const Fs = te.closest("[data-zsf]");
    const tgt = Fs && !Fs.hasAttribute("data-zsp") ? Fs : te;
    if (tgt.closest("[data-zskeep]")) { const F0 = te.closest(HIDF); if (F0) { unfoldZt(F0); return true; } return false; }
    let ok = mark(tgt, why);
    let F = te.closest(HIDF); while (F) { unfoldZt(F); ok = true; F = F.parentElement ? F.parentElement.closest(HIDF) : null; }
    if (Fs) { zsUnfold(Fs); API._zsDirty = 1; ok = true; }
    return ok;
  }
  // R2：見出しと値の組（片方だけ畳まない）
  const KVBOX = ".dl, dl, [class*=kv], [class*=-kv], .rd-kv";
  function sibVis(el, dir) { let x = dir > 0 ? el.nextElementSibling : el.previousElementSibling; while (x && (x.hasAttribute("data-z6") || x.matches(IBTN) || x.tagName === "BR")) x = dir > 0 ? x.nextElementSibling : x.previousElementSibling; return x; }
  function kvPair(F) {
    const t = norm(F.textContent), f = flat(t);
    if (/。/.test(t) || f.length < 2 || f.length > 60 || F.querySelector(ACT) || WARN.test(t)) return false;
    const box = F.parentElement; if (!box) return false;
    let grid = false; try { grid = getComputedStyle(box).display === "grid"; } catch (e) { /* 無視 */ }
    const kvb = box.matches(KVBOX) || grid;
    const nx = sibVis(F, 1), pv = sibVis(F, -1);
    // 見出し（F）＋見える値（nx）
    // （見出しの箱〔.dl・dl・grid など〕の中か、すぐ後ろが太字・dd・td の値のときだけ。数字があるだけでは見出しとみなさない）
    if (nx && shown(nx) && !nx.hasAttribute("data-z6f") && flat(nx.textContent).length >= 1 && flat(nx.textContent).length <= 80 && f.length <= 30 && (kvb || /^(B|STRONG|DD|TD)$/.test(nx.tagName))) return "kvlabel";
    // 見える見出し（pv）＋値（F）：見出しと値の箱の中だけ
    if (kvb && pv && shown(pv) && !pv.hasAttribute("data-z6f") && flat(pv.textContent).length >= 2 && flat(pv.textContent).length <= 30 && !/。/.test(pv.textContent)) return "kvvalue";
    return false;
  }
  function titlePass(rs) {
    let changed = 0;
    const folds = [];
    rs.forEach((r) => {
      $$(HIDF, r).forEach((f) => folds.push(f));
      // zs が畳んだ段のうち、zt が1行の要点まで見せなくした（zsum）もの
      $$(".zs-st[data-z6zh]", r).forEach((st) => { const sm = st.closest(".zs-sum"); const z = sm && (sm.hasAttribute("data-zsin") ? sm.parentElement : sm.previousElementSibling); if (z && z.hasAttribute("data-zsf")) folds.push(z); });
    });
    const done = new Set();
    for (const F of folds) {
      try {
        if (!F.isConnected || F.closest("[data-zskeep]")) continue;
        const kind = F.getAttribute("data-z6f") || "zs";
        if (/^(row|sec|guide|keep2)$/.test(kind)) continue; // 表の6行目から・段・3つの手順の帯＝見出しが見えている畳み方（決まりどおり）
        const root = rs.find((r) => r.contains(F)) || null;
        // 行そのもの（押せる部品のある行）が畳まれたときは、その行を項目として見る
        const self = rowlike(F) && $$(ACT, F).some((c) => !c.matches(IBTN));
        const it = self ? F : itemOf(F.parentElement || F, root);
        if (OPT.title && it && !done.has(it) && shown(self ? F.parentElement : it)) {
          const tn = titleNode(it);
          if (tn && F.contains(tn) && !shown(tn.parentElement)) {
            if (rowlike(it) || visMean(it) < 2) { if (keepNode(tn, rowlike(it) ? "title" : "blank")) changed++; done.add(it); continue; }
          }
        }
        if (OPT.kv && kind !== "zs" && kvPair(F)) { if (mark(F, "kv")) { unfoldZt(F); changed++; } continue; }
        if (OPT.warn && kind !== "zs") {
          const blk = F.parentElement && F.parentElement.closest("p,li,dd,td,div,section,article");
          if (blk && !done.has(blk) && shown(blk) && (WARN.test(F.textContent || "") || noticeNum(F.textContent)) && visMean(blk) < 2 && hasVisI(blk)) {
            // 警告・数の入った注意の1文目（畳んだ所の、その言葉のある最初のテキストノード）を見せる
            const tn = textsOf(F, true).find((n) => WARN.test(n.data) || noticeNum(n.data)) || textsOf(F, true).find((n) => mean(n.data).length >= 2);
            if (tn && keepNode(tn, "warn")) changed++;
            done.add(blk);
          }
        }
      } catch (e) { err("title", e); }
    }
    return changed;
  }

  /* ───── ② D7（keep1）を往復しない形で：data-zskeep の長い注記は1文目を見せ、2文目から（数字・警告・打ち消しの無い文）を ⓘ へ ───── */
  const NUM = /[0-9０-９]/;
  const MONEY = /US\$|\$\s?\d|[0-9][0-9,.]*\s?(円|万円|億円|ドル)|¥\s?\d|€\s?\d|￥/;
  const KEEPW = /スポット見積/;
  const KEYNEG = /ません|しない|入れない|できない|反映|下書き/;
  const foldable = (s) => flat(s).length >= 4 && !NUM.test(s) && !WARN.test(s) && !MONEY.test(s) && !KEEPW.test(s) && !KEYNEG.test(s) && !/見本|架空|デモ/.test(s);
  const ICO_I = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 7.2v4.2M8 4.6v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const L4 = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  let KG = 0;
  const KSEEN = new Map();
  const NOTXT = "button,a,summary,label,select,option,textarea,input,[data-z6],[data-z6f],[data-z6b],[data-z6h],[data-z6s],[data-zsp],[data-zsh],[data-zsf],.zs-sum,[data-z7w],.z7-i,svg,script,style";
  function unwrapK(k) {
    $$(".z7-i[data-z7i]", k).forEach((b) => b.remove());
    $$("[data-z7w]", k).forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    k.removeAttribute("data-z7k1");
    delete k.__z7sig;
  }
  function keepOne(k) {
    const sig = flat(k.textContent);
    if (k.__z7sig === sig) return false;
    if (k.querySelector("[data-z7w]")) unwrapK(k);
    k.__z7sig = sig;
    const t = norm(k.textContent);
    const ss = t.split(/(?<=[。！？])/).filter((x) => flat(x).length);
    if (ss.length < 2 && sig.length <= 60) return false;
    if (!ss.slice(1).some(foldable)) return false;
    // 往復の止め：同じ注記を 10秒に3回より多く畳み直すとき（その層が描き直している）は畳まない（見せたまま）
    const now = Date.now(); const rec = KSEEN.get(sig) || { n: 0, t: now };
    if (now - rec.t > 10000) { rec.n = 0; rec.t = now; }
    if (rec.n >= 3) { cnt("keep1stop"); return false; }
    rec.n++; KSEEN.set(sig.slice(0, 120), rec); KSEEN.set(sig, rec);
    // テキストノードを文に分ける（文が要素をまたいでも、1つの文として決める）
    const tw = D.createTreeWalker(k, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data && !(n.parentElement && n.parentElement.closest(NOTXT)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    const sents = []; let cur = { pieces: [], text: "" };
    while (tw.nextNode()) {
      const n = tw.currentNode; const s = n.data; let a = 0;
      const re = /[。！？]/g; let m;
      while ((m = re.exec(s))) { const b = m.index + 1; cur.pieces.push([n, a, b]); cur.text += s.slice(a, b); sents.push(cur); cur = { pieces: [], text: "" }; a = b; }
      if (a < s.length) { cur.pieces.push([n, a, s.length]); cur.text += s.slice(a); }
    }
    if (cur.pieces.length) sents.push(cur);
    const first = sents.findIndex((x) => mean(x.text).length >= 2);
    const fold = sents.filter((x, i) => i > first && foldable(x.text));
    if (!fold.length) return false;
    const gid = "k" + (++KG);
    // 後ろから包む（前の位置がずれないように）
    const pieces = []; fold.forEach((x) => x.pieces.forEach((p) => pieces.push(p)));
    let lastSp = null;
    for (let i = pieces.length - 1; i >= 0; i--) {
      const [n, a, b] = pieces[i];
      if (!n.parentNode || b <= a || !n.data.slice(a, b).trim()) continue;
      let mid = n; if (b < mid.data.length) mid.splitText(b); if (a > 0) mid = mid.splitText(a);
      const sp = D.createElement("span"); sp.setAttribute("data-z7w", "1"); sp.setAttribute("data-z7f", "keep"); sp.setAttribute("data-z7g", gid);
      mid.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
      if (!lastSp) lastSp = sp;
    }
    if (!lastSp) return false;
    const btn = D.createElement("button"); btn.type = "button"; btn.className = "z6-i z6-in z7-i"; btn.setAttribute("data-z7i", gid); btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", L4("くわしく：", "More: ", "详情：", "Más: ") + norm(ss[0]).slice(0, 24)); btn.title = L4("くわしく", "More", "详情", "Más");
    btn.innerHTML = ICO_I + '<span class="z6-il" aria-hidden="true"></span>';
    lastSp.parentNode.insertBefore(btn, lastSp.nextSibling);
    k.setAttribute("data-z7k1", gid);
    k.__z7sig = flat(k.textContent);
    cnt("keep1");
    return true;
  }
  let K1 = null; // 22.06 zt の opt.keep1 のもとの値
  function keepPass(rs) {
    const Z = v6();
    if (!OPT.keep1) { if (Z && K1 != null) { Z.opt.keep1 = K1; K1 = null; } $$("[data-z7k1]").forEach(unwrapK); return 0; }
    if (Z && Z.opt && K1 == null) { K1 = Z.opt.keep1; Z.opt.keep1 = false; }
    let n = 0;
    rs.forEach((r) => $$("[data-zskeep]", r).forEach((k) => {
      try {
        if (k.parentElement && k.parentElement.closest("[data-zskeep]")) return;
        if (k.matches("td.v71why") || k.closest("[data-z6],button,a")) return;
        if (!shown(k)) return;
        if (keepOne(k)) n++;
      } catch (e) { err("keep1", e); }
    }));
    return n;
  }

  /* ───── ③ 用語のやさしい説明 ───── */
  function lang() { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const isAdm = () => { const S = ses(); return !!(S && S.t === "admin"); };
  const TSKIP = "[role=status],script,style,textarea,input,select,option,button,a,code,pre,abbr,svg,summary,label,h1,iframe,[contenteditable=''],[contenteditable='true'],.k-term,.tm,.v54term,.k7-term,[role=button],[role=tab],[data-onclick],[data-kact],.k-tag,.bb,[lang]:not([lang^=ja]),#k-tp,#k7-tp,[data-z6],.z6-one,.zs-sum,.zs-fig,#rdjny,[data-noterm],"
    + "#dO,.doc,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,[role=log],[class*=msgbody],[class*=mbody],[class*=thread],[class*=dmsg],.msg,.growlog";
  const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  const KANA = /[぀-ヿ]/;
  let RX = null, RXL = "", RXN = -1, ALI = null, OLDK = null, OLDA = new Set();
  // 22.07 zu の辞書の用語（window.V107ZU_TERMS＝{term, ja}）も、日本語の画面の用語の説明（？）に足す
  let ALLT = null, ALLN = -1;
  function allTerms() {
    const Z = W.V107ZU_TERMS || [];
    if (ALLT && ALLN === Z.length) return ALLT;
    const base = W.V107ZT_TERMS || [];
    const have = new Set(); base.forEach((x) => { x.lat.concat(x.ja_al).forEach((a) => have.add(a)); have.add(x.k); });
    const add = Z.filter((z) => z && z.term && z.ja && !have.has(z.term)).map((z) => ({ k: z.term, lat: [], ja_al: [z.term], na: "", t: { ja: z.ja, en: z.en || z.ja, zh: z.zh || z.ja, es: z.es || z.ja }, zu: 1 }));
    ALLT = base.concat(add); ALLN = Z.length;
    return ALLT;
  }
  API.terms = () => allTerms(); // 用語の印の番号（data-k7）で引く一覧＝zt の用語＋辞書の担当の V107ZU_TERMS（試験 t_term が使う）
  function oldKeys() {
    if (OLDK) return OLDK;
    const s = new Set();
    try { const R = W.RDX; const d = R && typeof R.termDict === "function" ? R.termDict() : null; if (d) Object.keys(d).forEach((k) => s.add(k)); } catch (e) { /* 無視 */ }
    OLDK = s;
    return s;
  }
  function rx() {
    const l = lang();
    const nzu = (W.V107ZU_TERMS || []).length;
    if (RX && RXL === l && RXN === nzu) return RX;
    RXN = nzu;
    const T = allTerms();
    const old = l === "ja" ? oldKeys() : new Set();
    ALI = new Map(); OLDA = new Set(); const parts = [];
    T.forEach((x, i) => {
      const al = x.lat.concat(l === "ja" ? x.ja_al : []);
      al.forEach((a) => {
        // 今のアプリの用語の仕組み（日本語の画面の .k-term）がある語は、そちらに任せる。ただし、その画面で今のアプリが1つも印を付けていないときだけ、この層が最初の1回に付ける
        if (l === "ja" && old.has(a)) OLDA.add(a);
        ALI.set(a, i);
        const ascii = /^[\x20-\x7E®⁻⁰-⁹^]+$/.test(a);
        const pre = ascii ? "(?<![A-Za-z0-9\\-_/.])" : "";
        const post = x.na || (ascii ? "(?![A-Za-z0-9\\-])" : "");
        parts.push({ len: a.length, src: pre + ESC(a) + post });
      });
    });
    parts.sort((a, b) => b.len - a.len);
    RX = parts.length ? new RegExp(parts.map((p) => p.src).join("|"), "g") : null;
    RXL = l;
    return RX;
  }
  const keyOfMatch = (m) => { if (ALI.has(m)) return ALI.get(m); for (const [a, i] of ALI) if (a.toLowerCase() === m.toLowerCase()) return i; return -1; };
  const SEENT = new WeakSet();
  let tBusy = false, tT = 0, tT0 = 0;
  function termPass() {
    if (tBusy) return 0;
    const w = D.getElementById("well");
    if (!OPT.term || !on() || !w || isAdm()) return 0;
    const tb = performance.now(); const fresh = !RX || RXL !== lang();
    const re = rx(); if (!re) return 0;
    if (fresh) API.tbuild = Math.round((performance.now() - tb) * 10) / 10; // 辞書の組み立て（言語ごとに1回だけ）
    const l = lang();
    tBusy = true; const t0 = performance.now(); let made = 0, more = false;
    try {
      // この画面ですでに印のある用語（見えている所の、この層の印・今のアプリの印）
      const have = new Set($$(".k7-term[data-k7]", w).filter(shown).map((x) => +x.getAttribute("data-k7")));
      const oldMarks = l === "ja" ? $$(".k-term:not(.k-termdemo), .tm, .v54term", w) : [];
      const oldRan = oldMarks.length > 0;
      oldMarks.forEach((x) => { if (!shown(x)) return; const k = x.dataset.kterm || norm(x.textContent); const i = keyOfMatch(k); if (i >= 0) have.add(i); });
      if (have.size >= 60) return 0;
      // テキストノードだけを見る（要素の大きさは調べない）。用語の無い文字は覚えて、次からは見ない（描き直しのたびに全文を走査しない）
      //   用語のある文字だけ、祖先（ボタン・入力欄・資料の見本など）と見えているかを調べる
      const tw = D.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      let n0 = 0; const todo = [];
      for (let t0n = tw.nextNode(); t0n; t0n = tw.nextNode()) {
        if (SEENT.has(t0n)) continue;
        if ((++n0 & 63) === 0 && performance.now() - t0 > 6) { more = true; break; } // 間引き：1回 6ms まで（続きは少しあと）
        const v = t0n.nodeValue || "";
        re.lastIndex = 0;
        if (!re.test(v)) { SEENT.add(t0n); continue; }
        // ほかの言語の画面では、まだ訳されていない日本語の文（かな入り）には触らない（訳の照合を崩さない）
        if (l !== "ja" && KANA.test(v)) { SEENT.add(t0n); continue; }
        const pe = t0n.parentElement;
        const sk = pe && pe.closest(TSKIP); // （#well の外の祖先〔html の lang など〕は見ない）
        if (!pe || (sk && w.contains(sk))) { SEENT.add(t0n); continue; }
        if (!shown(pe)) continue; // 畳まれている・隠れている（開いたら付ける）
        // 読む段：どこに付けるかだけ決める（DOM はまだ変えない＝見えているかの確かめで何度もレイアウトし直さない）
        re.lastIndex = 0; let m, guard = 0, wait = false; const hits = [];
        while ((m = re.exec(v)) && guard++ < 20) {
          const i = keyOfMatch(m[0]); if (i < 0 || have.has(i)) continue;
          if (OLDA.has(m[0]) && !oldRan) { wait = true; continue; } // 今のアプリの印がまだ付いていない（あとで見直す）
          hits.push([m.index, m[0].length, i]); have.add(i);
        }
        if (hits.length) todo.push([t0n, hits]);
        if (!wait) SEENT.add(t0n);
      }
      // 今のアプリの印（.k-term）も、同じ画面の2回目からは下線を出さない（押せば説明は出る）。読む段のうちに決める
      const rep = [], unrep = [];
      if (OPT.termCalm) {
        const seenK = new Set();
        $$(".k-term:not(.k-termdemo), .k7-term", w).forEach((x) => { const k = x.dataset.kterm || ("#" + x.getAttribute("data-k7")); if (!shown(x)) return; if (seenK.has(k)) { if (!x.classList.contains("z7-rep")) rep.push(x); } else { seenK.add(k); if (x.classList.contains("z7-rep")) unrep.push(x); } });
      }
      // 書く段：後ろから包む（前の位置がずれないように）
      for (const [node, hits] of todo) {
        for (let j = hits.length - 1; j >= 0; j--) {
          const [ix, len, i] = hits[j];
          if (!node.parentNode || ix + len > node.data.length) continue;
          const mid = node.splitText(ix); const rest = mid.splitText(len);
          const ab = D.createElement("abbr"); ab.className = "k7-term"; ab.tabIndex = 0; ab.setAttribute("data-k7", String(i)); ab.setAttribute("aria-description", L4("押すと説明", "tap for meaning", "点按查看说明", "toca para ver"));
          mid.parentNode.replaceChild(ab, mid); ab.appendChild(mid);
          SEENT.add(mid); SEENT.add(rest); made++; cnt("term");
        }
      }
      rep.forEach((x) => { if (!x.classList.contains("z7-rep")) x.classList.add("z7-rep"); }); unrep.forEach((x) => { if (x.classList.contains("z7-rep")) x.classList.remove("z7-rep"); }); // 変わるときだけ（同じ値でも属性の変化が出る）
      a11yTerms();
    } catch (e) { err("term", e); } finally { tBusy = false; const dt = performance.now() - t0; API.tmax = Math.max(API.tmax || 0, Math.round(dt * 10) / 10); (API.tlog = API.tlog || []).push(Math.round(dt * 10) / 10 + (made ? "+" + made : "")); if (API.tlog.length > 30) API.tlog.shift(); cnt("termPass"); }
    if (more) { clearTimeout(tT); tT = setTimeout(termSoon, 60); }
    return made;
  }
  API.termRun = termPass;
  // 画面が描かれた直後（レイアウトが済んでいて、見えているかを調べても重くない時）に見直す
  function termSoon() { try { requestAnimationFrame(() => setTimeout(termPass, 0)); } catch (e) { setTimeout(termPass, 0); } }
  function termUnwrap() { $$(".k7-term").forEach((ab) => { const p = ab.parentNode; if (!p) return; while (ab.firstChild) p.insertBefore(ab.firstChild, ab); ab.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } }); $$(".z7-rep").forEach((x) => x.classList.remove("z7-rep")); tpClose(); }
  // 説明の窓
  let tpFor = null, tpPin = false, tpT = 0;
  function tpClose() { const d = D.getElementById("k7-tp"); if (d) d.remove(); if (tpFor) tpFor.removeAttribute("aria-describedby"); tpFor = null; tpPin = false; }
  function tpOpen(ab, pin) {
    const T = allTerms(); const x = T[+ab.getAttribute("data-k7")]; if (!x) return;
    if (tpFor === ab && D.getElementById("k7-tp")) { if (pin) tpPin = true; return; }
    tpClose();
    const l = lang();
    const d = D.createElement("div"); d.id = "k7-tp"; d.setAttribute("role", "tooltip");
    const b = D.createElement("b"); b.textContent = norm(ab.textContent) === x.k ? x.k : norm(ab.textContent) + "（" + x.k + "）";
    if (l !== "ja") b.textContent = norm(ab.textContent);
    const p = D.createElement("p"); p.textContent = x.t[l] || x.t.ja;
    d.appendChild(b); d.appendChild(p);
    D.body.appendChild(d);
    ab.setAttribute("aria-describedby", "k7-tp");
    const r = ab.getBoundingClientRect(), Wd = Math.min(340, innerWidth - 24);
    d.style.width = Wd + "px";
    const left = Math.max(12, Math.min(r.left, innerWidth - Wd - 12)); let top = r.bottom + 8;
    const h = d.offsetHeight; if (top + h > innerHeight - 8 && r.top - h - 8 > 8) top = r.top - h - 8;
    d.style.left = Math.round(left) + "px"; d.style.top = Math.round(top) + "px";
    tpFor = ab; tpPin = !!pin; cnt(pin ? "tpPin" : "tpHover");
  }
  const termAt = (t) => (t && t.closest ? t.closest(".k7-term") : null);
  D.addEventListener("mouseover", (e) => { const ab = termAt(e.target); if (!ab) return; clearTimeout(tpT); tpT = setTimeout(() => tpOpen(ab, false), 160); });
  D.addEventListener("mouseout", (e) => { const ab = termAt(e.target); if (!ab || tpPin) return; clearTimeout(tpT); tpT = setTimeout(() => { if (!tpPin) tpClose(); }, 250); });
  D.addEventListener("click", (e) => {
    const k = e.target && e.target.closest ? e.target.closest(".z7-i[data-z7i]") : null;
    if (k) {
      e.preventDefault(); e.stopPropagation();
      const gid = k.getAttribute("data-z7i"), open = k.getAttribute("aria-expanded") !== "true";
      $$('[data-z7g="' + gid + '"]').forEach((m) => { if (open) m.setAttribute("data-z7open", "1"); else m.removeAttribute("data-z7open"); });
      k.setAttribute("aria-expanded", String(open)); k.classList.toggle("z6-on", open); cnt(open ? "kOpen" : "kClose");
      return;
    }
    const ab = termAt(e.target);
    if (ab) { e.preventDefault(); e.stopPropagation(); if (tpFor === ab && tpPin) tpClose(); else { clearTimeout(tpT); tpOpen(ab, true); } return; }
    if (!(e.target && e.target.closest && e.target.closest("#k7-tp"))) tpClose();
  }, true);
  D.addEventListener("keydown", (e) => { if (e.key === "Escape") tpClose(); const ab = termAt(e.target); if (ab && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tpOpen(ab, true); } });
  W.addEventListener("scroll", () => { if (!tpPin) tpClose(); }, { passive: true, capture: true });

  /* ───── ② cty の引き継ぎ（12/1 15時）：zt の ⓘ で開いた所の中で、22.03 zs が畳み直した文も開いた形にする ─────
     zt の ⓘ を押す → 中の文が見える → zs の次の見直しがその文を「1行の要点＋ⓘ」に畳む → 開いても全文が出ない（販売先国の ⓘ 77個のうち43個）
     → zt で開いている間は、その中の zs の畳みに zs 自身の「開いた」印（data-zsopen・要点の zs-on）を付ける。zt でとじたら戻す（この層が付けた分だけ） */
  const zsSum = (z) => { const nx = z.nextElementSibling; if (nx && nx.classList.contains("zs-sum") && nx.hasAttribute("data-zs") && !nx.hasAttribute("data-zsin")) return nx; return z.querySelector(":scope > .zs-sum[data-zsin]"); };
  function zsOpenSet(z, open) {
    if (open) { z.setAttribute("data-zsopen", "1"); z.setAttribute("data-z7zo", "1"); } else { z.removeAttribute("data-zsopen"); z.removeAttribute("data-z7zo"); }
    const sm = zsSum(z); if (sm) { sm.classList.toggle("zs-on", open); const b = sm.querySelector("[data-zsi]"); if (b) { b.setAttribute("aria-expanded", String(open)); b.setAttribute("title", open ? "とじる" : "くわしく"); } }
  }
  function openPass() {
    $$("[data-z6open]").forEach((m) => {
      if (!m.hasAttribute("data-z6f")) return;
      // 開いた塊の中に、別の ⓘ の畳み（zt の入れ子）があれば、それも一緒に開く（外の ⓘ でとじると一緒にとじる）
      $$("[data-z6f]:not([data-z6open])", m).forEach((x) => { x.setAttribute("data-z6open", "1"); x.setAttribute("data-z7zo6", "1"); cnt("ztNestOpen"); });
      (m.hasAttribute("data-zsf") ? [m] : []).concat($$("[data-zsf]", m)).forEach((z) => { if (!z.hasAttribute("data-zsopen")) { zsOpenSet(z, true); cnt("zsOpen"); } });
    });
    $$("[data-z7zo6]").forEach((x) => { const m = x.parentElement && x.parentElement.closest("[data-z6f]"); if (!m || !m.hasAttribute("data-z6open")) { x.removeAttribute("data-z6open"); x.removeAttribute("data-z7zo6"); } });
    $$("[data-z7zo]").forEach((z) => { const m = z.closest("[data-z6f]"); if (!m || !m.hasAttribute("data-z6open")) zsOpenSet(z, false); });
  }
  /* ───── ① cty の引き継ぎ：用語の印（今のアプリの .k-term・.v54term・.tm）の読み上げに語そのものを残す ─────
     aria-label「関税（押すと説明）」だと、読み上げの文字（StaticText）から語が抜けることがある（「香港はが0%」）→ aria-label を外し、語は本文のまま・「押すと説明」は aria-description へ */
  function a11yTerms() {
    const w = D.getElementById("well"); if (!w) return;
    $$(".k-term[aria-label], .v54term[aria-label], .tm[aria-label], .k7-term[aria-label]", w).forEach((x) => {
      if (x.hasAttribute("data-z7al")) return;
      const al = x.getAttribute("aria-label") || "", word = norm(x.textContent);
      x.setAttribute("data-z7al", al); x.removeAttribute("aria-label");
      const rest = norm(al.replace(word, "")).replace(/^[（(]|[）)]$/g, "");
      if (rest && !x.hasAttribute("aria-description")) x.setAttribute("aria-description", rest);
      cnt("a11y");
    });
  }
  function a11yRestore() { $$("[data-z7al]").forEach((x) => { const al = x.getAttribute("data-z7al"); if (al) x.setAttribute("aria-label", al); const ds = x.getAttribute("aria-description"); if (ds && al.indexOf(ds) >= 0) x.removeAttribute("aria-description"); x.removeAttribute("data-z7al"); }); }

  /* ───── 1回の見直し・戻す ───── */
  let busy = false;
  function restore() {
    $$('[data-zskeep="t7"]').forEach((el) => { el.removeAttribute("data-zskeep"); el.removeAttribute("data-z7k"); });
    $$("[data-z7k1]").forEach(unwrapK);
    $$("[data-z7zo]").forEach((z) => zsOpenSet(z, false));
    $$("[data-z7zo6]").forEach((x) => { x.removeAttribute("data-z6open"); x.removeAttribute("data-z7zo6"); });
    a11yRestore();
    const Z = v6(); if (Z && K1 != null) { Z.opt.keep1 = K1; K1 = null; }
    termUnwrap();
    if (H.classList.contains("z7") || H.classList.contains("z7t")) H.classList.remove("z7", "z7t");
  }
  function run() {
    if (busy) return;
    busy = true;
    try {
      API.runs++;
      if (!on()) { if (H.classList.contains("z7") || D.querySelector('[data-zskeep="t7"],[data-z7k1],.k7-term')) { restore(); try { const Z = v6(); if (Z && Z.run) Z.run(); } catch (e) { /* 無視 */ } } return; }
      if (!H.classList.contains("z7")) H.classList.add("z7"); // 変わるときだけ（同じ値でも add は属性の変化を出す）
      if (H.classList.contains("z7t") !== !!OPT.termCalm) H.classList.toggle("z7t", !!OPT.termCalm);
      const rs = roots();
      let ch = 0;
      for (let i = 0; i < 3; i++) {
        const c = titlePass(rs); ch += c;
        if (!c) break;
        // 印を付けたら、zs・zt をその場で1回見直す（画面が描かれる前に終わる＝ちらつかない）
        if (API._zsDirty) { API._zsDirty = 0; try { const Z = zs(); if (Z && Z.run) Z.run(); } catch (e) { err("zs", e); } }
        try { const Z = v6(); if (Z && Z.run) Z.run(); } catch (e) { err("zt6", e); }
      }
      if (!OPT.title || !OPT.kv || !OPT.warn) $$('[data-zskeep="t7"]').forEach((el) => { const w = el.getAttribute("data-z7k"); if ((w === "kv" && !OPT.kv) || (w === "warn" && !OPT.warn) || (/^(title|blank)$/.test(w) && !OPT.title)) { el.removeAttribute("data-zskeep"); el.removeAttribute("data-z7k"); ch++; } });
      keepPass(rs);
      try { openPass(); } catch (e) { err("open", e); }
      if (!OPT.term) termUnwrap();
      if (ch) cnt("fix", ch);
    } catch (e) { err("run", e); } finally { busy = false; try { if (MO) MO.takeRecords(); } catch (e) { /* 無視 */ } }
  }
  API.run = run;
  API.restore = restore;

  /* ───── いつ見直すか ─────
     ・22.06 zt／22.03 zs が畳んだ・戻した（data-z6f・data-zsf・data-z6zh が変わった）→ その場で（マイクロタスク＝画面が描かれる前）
     ・中身が描き直された → 用語は 0.6秒まとめて（最長 1.5秒） */
  let MO = null;
  const OWN = (r) => { const t = r.target && r.target.nodeType === 1 ? r.target : r.target && r.target.parentElement; return !!(t && t.closest && t.closest("#k7-tp")); };
  function start() {
    try {
      MO = new MutationObserver((recs) => {
        if (busy) return;
        let fold = false, kids = false;
        for (const r of recs) {
          if (OWN(r)) continue;
          if (r.type === "attributes") { if (/^data-(z6f|zsf|z6zh|z6open|zsopen)$/.test(r.attributeName)) fold = true; }
          else kids = true;
        }
        if (fold) run();
        if (kids || fold) { if (!tT0) tT0 = Date.now(); clearTimeout(tT); tT = setTimeout(() => { tT0 = 0; termSoon(); }, Date.now() - tT0 > 1500 ? 0 : 600); }
      });
      MO.observe(H, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-z6f", "data-zsf", "data-z6zh", "data-z6open", "data-zsopen"] });
      // 切り替え（sw・opt）を後から変えても効くように、ときどき見る（軽い）
      let last = "";
      setInterval(() => { const s = String(API.sw) + String(W.V107ZT === false) + String(W.V106ZT === false) + JSON.stringify(OPT) + lang(); if (s !== last) { last = s; RX = null; run(); termPass(); } }, 700);
      setTimeout(run, 800);
    } catch (e) { err("start", e); }
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
})();
