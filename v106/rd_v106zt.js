/* 22.06 zt：見える文字の半減（引き算の美学・2026-11-30 大森さん「まだまだシステムの文字数が多い…現状の文字数を更に ▲50% を目指して」）
   ほかの層（v95〜v106 の adm〜item・22.03 zs）のいちばん後に効く（読む順の最後）。中身（事実・数字・金額・期限・AI の答え・やりとりの本文・入力欄）は変えず、見せ方だけを変える。
   ・各画面の先頭に「今日の1手」（いまやること1つ＝大きなボタン1つ＋1行）。押すと、今のアプリの「次の一手／抜けを埋める」と同じ所へ移る（その部品を押す＝行き先の決め方は今のアプリのまま）
   ・現在地バー（7ステップ）は短い形（番号・いまここ・％）。全文は各ステップの title（今のアプリのまま）
   ・説明の文は ⓘ へ（押すと全文）。数字の入った文でも、同じ数が画面のほかの所（カード・表・リング・図・見出し）に見えているもの・進み具合の言い直しは ⓘ へ
     進み具合そのもの（いま N%）・金額・期限・警告（⚠・送信・お金・要確認・見本／架空）・data-zskeep は畳まない（同じ警告の2回目からだけ ⓘ）
   ・押せる部品の中の補足の小さい字・2行目は部品の title と読み上げ（aria-description）へ。長いボタンの（…）は title と data-kfull へ（主な文字は残す）
   ・表の説明の列（備考・使い方など文の列／全部の行が同じ文字の列）は ⓘ へ（数字・名前・状態の列は残す）
   ・ボタン・入力欄・タブ・メニュー・リンク・表の数字は1つも消さない。ⓘ（折りたたみ）の中に押せる部品は入れない
   ・zt が足す文字は CSS の ::before（data-z6t）で出す＝DOM の文字に入らない（ほかの層の数え・試験の innerText に入らない）。読み上げは aria-label
   切り替え：window.V106ZT = false で全部外す（すぐ元に戻る）。V106ZT.opt.<名前> = false で1つずつ外す（名前は下の OPT）。V106ZT.err＝最後のエラー
   CSP：eval・インラインの onclick・style 属性は使わない（数値は style.setProperty も使わない）。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V106ztAPI) return; // 二重に読まれても1回だけ
  const pre = W.V106ZT;
  // OPT（決め）：one＝今日の1手／jny＝現在地バーを短く／chrome＝上の帯の補助の文字を title へ／guide＝上の「3つの手順」の帯を ⓘ へ／fold＝説明の文を ⓘ へ／numdup＝同じ数が見えている数字の文も ⓘ へ
  //   sub＝押せる部品の中の補足を title へ／btn＝長いボタンの（…）を title へ／col＝表の説明の列を ⓘ へ／dup＝同じ文・同じ警告の2回目から ⓘ へ／zsum＝zs の「1行の要点」の文字も出さない（ⓘ だけ）
  //   list＝一覧の行の2行目を一覧ごとに1つの ⓘ で
  //   決めの案（既定は外す・大森さんの決めが要る）：secfold＝押せる部品の無い段（表・数字だけ）を見出し＋ⓘ に／numall＝説明の文は数字があっても ⓘ へ（金額・期限・いま N% は残す）
  //     warn1＝警告は最初の1文だけ見せ、2文目からは ⓘ へ／rows＝押せる部品の無い表の行は5行目まで見せ、6行目からは ⓘ へ
  const OPT = { one: true, jny: true, chrome: true, guide: true, fold: true, numdup: true, sub: true, btn: true, col: true, dup: true, zsum: true, list: true, secfold: true, numall: true, warn1: true, rows: true, btn8: true, keep1: true, hsub: true };
  // 11/30 第2弾（まとめ役の決め）：secfold・numall・warn1・rows を既定で入れる。btn8＝ボタン等の見える文字を短く（D6）・keep1＝data-zskeep の長い注記を1文目＋ⓘ（D7）・hsub＝見出しの後ろの補足を title へ
  const API = { ver: "22.06 zt", err: null, n: {}, runs: 0, opt: OPT, run: null, restore: null, oneOf: null };
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.V106ztAPI = API;
  W.V106ZT = pre === false ? false : API;
  const err = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const flat = (s) => String(s || "").replace(/[\s　]+/g, "");
  const tlen = (n) => norm(n.textContent).length;
  const RD = () => W.RDX || null;
  const enabled = () => W.V106ZT !== false && D.body && !D.body.classList.contains("locked");
  const on = (k) => !!OPT[k];
  const vis = (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
  function ses() { try { const R = RD(); return (R && R.G ? R.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } } // eslint-disable-line no-undef
  function mode() { const S = ses(); if (!S) return ""; if (S.t === "admin") return "adm"; if (/^fwd/.test(String(S.t || "")) || S.fwd || S.role === "fwd") return "fwd"; try { const k = RD() && RD().curKey ? RD().curKey() : ""; if (/^f[a-z]/.test(k) && /^(fhome|finbox|fcase|frq|frates|fagg|fai|fteam)$/.test(k)) return "fwd"; } catch (e) { /* 無視 */ } return "ship"; }
  function curKey() { try { const R = RD(); return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } }

  /* ───── 形の決まり ───── */
  // 押せる部品（畳む塊の中にあってはいけないもの）
  const INT = "button,a,input,select,textarea,[role=button],[role=tab],[role=link],[role=checkbox],[role=switch],[onclick],[data-onclick],summary,label,canvas,video,iframe,[contenteditable=''],[contenteditable='true'],[tabindex]:not([tabindex='-1']):not(abbr):not(.tm):not(.k-term)";
  // 用語の説明（点線の言葉）は押せる部品ではなく説明の一部（ⓘ の中に入ってもよい）
  const HOSTSEL = "button,a,label,summary,[role=button],[role=tab],[role=link],[data-onclick],[onclick],[data-act],tr[tabindex]";
  // 中身そのもの・すでに見せ方の決まった所（触らない）
  const EXCL = "#rdjny,.bar,[data-v103-deal-pib],[data-v103-deal-qn],[data-zskeep],select,textarea,pre,code,[contenteditable=''],[contenteditable='true'],.bb,.m,.th-s,.rd-lt,.growlog,.k-cover,.k-q,.k-qhide,[role=log],[role=alert],[aria-live],#tst,.zs-fig,.zs-sum,[data-zs],thead,.dk3,.k-dkprev,.k-slide,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,.v85dk-prev,[data-z6],.z6-one,.v100f-rh,svg,[class*=msgbody],[class*=mbody],.dwbody .msg,.fwdx,[data-v46av],.growlog,[class*=thread],[class*=dmsg]";
  // 注意（見せる）：⚠・送信・お金・要確認・見本／架空・取り消せない操作 など（zs と同じ考え）
  const WARN = /⚠|注意|法的|助言ではありません|見本|架空|デモ|要確認|未確認|削除|消え|取り消|元に戻せ|戻せません|送らない|送りません|送れません|送っていません|まだ送|送信する前|送信すると|送信前|送る前|勝手に|確定すると|確定した後|料金|請求|支払|入金|返金|課金|手数料|個人情報|パスワード|期限切れ|禁止|販売不可|違反|罰|危険|できません|作れません|止まり|失われ|承認|上限|Coming Soon|開発中|だけ見え|にも見え|公開され|共有され/;
  const KEEP = /スポット見積/;
  const KEEPSEL = "[data-zskeep],.v100f-rh,[data-v103-deal-pib],[data-v103-deal-qn]";
  // 金額・期限・進み具合そのもの（畳まない）
  const MONEY = /US\$|\$\s?\d|[0-9][0-9,.]*\s?(円|万円|億円|ドル)|¥\s?\d|€\s?\d|￥/;
  const DUE = /(期限|締切|締め切り|有効期限|納期|まで)[^。]{0,14}(\d{4}[-/年]\d{1,2}|\d{1,2}\/\d{1,2}|\d{1,2}月\d{1,2}日)|(\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?|\d{1,2}\/\d{1,2})[^。]{0,8}(まで|期限|締切)/;
  const NOWP = /いま\s*[0-9０-９]+\s*[%％]/;
  const NUM = /[0-9０-９]/;
  // 説明の文（です・ます で終わる言い方）
  const POLITE = /(です|ます|ません|ください|ましょう|でした|ました|できます)(?=$|[。）)」！!、\s（(])/;
  const NTOK = /\d[\d,.]*(?:\s*\/\s*\d[\d,.]*)?\s*(?:%|％|件|社|か国|項目|点|名|回|本|行|日|か月|円|枚|書類|位|m³|kg|g|mm|個|袋|箱|台)?/g;
  const NOTEC = /(^|\s|-)(nn|kd|ts|sub|subt|desc|note|hint|why|how|lead|tip|help|guide|mute|muted|basis|expl|cap|caption|from|smp|lvs|small|meta|ex|dim|gray|grey|aux|s)(\s|$|-)/;
  const INLINE = /^(B|STRONG|EM|I|SPAN|SMALL|MARK|U|SUP|SUB|ABBR|TIME|BR|Q|S|BDI|WBR|FONT|KBD|IMG|svg)$/;
  const jpRatio = (t) => { const f = flat(t); if (!f.length) return 0; const j = (f.match(/[぀-ヿ㐀-鿿！-｠]/g) || []).length; return j / f.length; };
  function headish(el) {
    try {
      if (/^H[1-6]$/.test(el.tagName) || el.closest("h1,h2,h3,h4,h5,h6,dt,th,legend")) return true;
      const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize) || 14;
      return fs >= 17 || (+cs.fontWeight >= 650 && tlen(el) <= 40);
    } catch (e) { return false; }
  }
  let BODYC = null;
  function lum(c) { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || ""); if (!m) return null; return { l: (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) / 255, a: m[4] == null ? 1 : +m[4], sat: Math.max(m[1], m[2], m[3]) - Math.min(m[1], m[2], m[3]) }; }
  // 補足の字（小さい・淡い・説明の札）
  function minorish(el) {
    try {
      if (el.tagName === "SMALL" || NOTEC.test(String(el.className || ""))) return true;
      const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 14;
      if (fs <= 12.6) return true;
      const p = el.parentElement; if (p) { const pf = parseFloat(getComputedStyle(p).fontSize) || fs; if (fs < pf * 0.9) return true; }
      if (+cs.opacity < 0.9) return true;
      if (BODYC == null) BODYC = lum(getComputedStyle(D.querySelector("#well") || D.body).color);
      const c = lum(cs.color);
      if (c && BODYC && c.sat < 52 && Math.abs(c.l - BODYC.l) > 0.17) return true;
      return false;
    } catch (e) { return false; }
  }
  function clickableHost(el) {
    let e = el.parentElement;
    while (e && e !== D.body && !/^(well|dw)$/.test(e.id || "")) {
      if (e.matches(HOSTSEL)) return e;
      try { if (getComputedStyle(e).cursor === "pointer" && !e.classList.contains("nnc") && !e.hasAttribute("data-rdcl")) { const p = e.parentElement; if (!p || getComputedStyle(p).cursor !== "pointer") return e; } } catch (x) { /* 無視 */ }
      e = e.parentElement;
    }
    return null;
  }

  /* ───── 1回の見直しで使う「画面に見えている文字」（同じ数・同じ文が見えているかを調べる） ───── */
  let CORPUS = "";
  // 番号・ID（MY-JLW26・IN-2734・RQ-DD23YZ・MN-JD720 など）は「数」ではなく名前として扱う
  const IDTOK = /\b[A-Z][A-Z0-9]{0,6}-[A-Z0-9-]*[0-9][A-Z0-9-]*\b/g;
  function corpusOf(roots) { let s = ""; roots.forEach((r) => { try { s += " | " + norm(r.innerText); } catch (e) { /* 無視 */ } }); const j = D.getElementById("rdjny"); if (j && vis(j)) s += " | " + norm(j.innerText); return s; }
  const occ = (hay, nd) => { if (!nd) return 0; let n = 0, i = 0; while ((i = hay.indexOf(nd, i)) >= 0) { n++; i += nd.length; } return n; };
  // 数字の入った文：入っている数（単位つき）が、この文の外にも見えているか
  function numShownElsewhere(el, t) {
    // 数（2桁以上の数字のかたまり）が、この文の外にも見えているか。単位は言い方が変わる（21件・21/21・21項目）ので数字だけで比べる。1桁の数は数えない
    const toks = (norm(t.replace(IDTOK, "")).match(/\d[\d,.]*/g) || []).map((x) => x.replace(/[,.]$/, "")).filter((x) => x.replace(/\D/g, "").length >= 2);
    if (!toks.length) return true;
    const own = norm(el.textContent);
    const re = (x) => new RegExp("(^|[^0-9])" + x.replace(/[.,]/g, "[.,]?") + "(?![0-9])", "g");
    return toks.every((x) => { const r = re(x); return ((CORPUS.match(r) || []).length) > ((own.match(re(x)) || []).length); });
  }

  /* ───── ⓘ（くわしく）の部品 ───── */
  const ICO_I = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 7.2v4.2M8 4.6v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  let GID = 0;
  const GROUPS = new Map(); // gid → button
  function mkI(gid, label) {
    const b = D.createElement("button"); b.type = "button"; b.className = "z6-i"; b.setAttribute("data-z6", "i"); b.setAttribute("data-z6i", gid);
    b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "くわしく：" + label); b.title = "くわしく";
    b.innerHTML = ICO_I + '<span class="z6-il" aria-hidden="true"></span>';
    GROUPS.set(gid, b);
    return b;
  }
  const membersOf = (gid) => $$('[data-z6g="' + gid + '"]');
  // 畳む：el を見せない（data-z6f）。ⓘ は、すぐ前の畳んだ塊の ⓘ に足すか、新しく el の後ろに置く
  function fold(el, kind, groupKey) {
    if (el.hasAttribute("data-z6f")) return false;
    let gid = null, btn = null;
    if (groupKey) {
      // 一覧の行の2行目：一覧ごとに1つの ⓘ（最初の行の後ろ）
      const k = groupKey.__z6gid || null;
      if (k && GROUPS.get(k) && GROUPS.get(k).isConnected) { gid = k; btn = GROUPS.get(k); }
    }
    if (!gid) {
      const pv = el.previousElementSibling;
      if (!groupKey && pv && pv.classList && pv.classList.contains("z6-i") && GROUPS.get(pv.getAttribute("data-z6i")) === pv && pv.getAttribute("aria-expanded") !== "true") { gid = pv.getAttribute("data-z6i"); btn = pv; el.parentNode.insertBefore(btn, el.nextSibling); }
    }
    if (!gid) {
      gid = "g" + (++GID);
      btn = mkI(gid, norm(el.textContent).slice(0, 24));
      el.parentNode.insertBefore(btn, el.nextSibling);
      if (groupKey) groupKey.__z6gid = gid;
      try { const cs = getComputedStyle(el); if (cs.display === "inline" || /^(SPAN|B|SMALL|EM|I)$/.test(el.tagName)) btn.classList.add("z6-in"); } catch (e) { /* 無視 */ }
    }
    el.setAttribute("data-z6f", kind); el.setAttribute("data-z6g", gid);
    cnt("fold");
    return true;
  }
  function unfoldAll() {
    $$("[data-z6f]").forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); el.removeAttribute("data-z6open"); });
    $$(".z6-i[data-z6]").forEach((b) => b.remove());
    GROUPS.clear();
  }
  // 迷子の ⓘ（中の塊が描き直しで消えた）を消す
  function sweepI() {
    GROUPS.forEach((b, gid) => { if (!b.isConnected || !membersOf(gid).length) { b.remove(); GROUPS.delete(gid); } });
    $$(".z6-i[data-z6]").forEach((b) => { if (!GROUPS.has(b.getAttribute("data-z6i"))) b.remove(); });
  }

  /* ───── 文字の一部を見せない（span で包む・中身は DOM に残す） ───── */
  function hideRange(textNode, from, to, attr) {
    if (!textNode || textNode.nodeType !== 3) return null;
    let mid = textNode;
    if (to < mid.data.length) mid.splitText(to);
    if (from > 0) mid = mid.splitText(from);
    if (!mid.data.trim()) return null;
    const sp = D.createElement("span"); sp.setAttribute(attr || "data-z6h", "1");
    mid.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
    return sp;
  }
  function unwrapAll(sel) { $$(sel).forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } }); }
  // 押せる部品の全文を title・data-kfull・読み上げ（aria-description）に残す
  function keepFull(host, extra) {
    if (!host.hasAttribute("data-z6ot")) { host.setAttribute("data-z6ot", host.getAttribute("title") || ""); host.setAttribute("data-z6okf", host.hasAttribute("data-kfull") ? host.getAttribute("data-kfull") : "\u0000"); }
    const full = norm(host.textContent);
    const base = host.getAttribute("data-z6ot");
    const want = base && base.indexOf(full) >= 0 ? base : norm((base ? base + " " : "") + full);
    if (host.getAttribute("title") !== want) host.setAttribute("title", want);
    if (!host.hasAttribute("data-kfull") || host.getAttribute("data-kfull") === " " || host.getAttribute("data-kfull") !== full) { if (host.getAttribute("data-z6okf") === "\u0000" || host.getAttribute("data-kfull") !== full) host.setAttribute("data-kfull", full); }
    if (extra) { const d = norm(extra); if (host.getAttribute("aria-description") !== d) { if (!host.hasAttribute("data-z6oad")) host.setAttribute("data-z6oad", host.getAttribute("aria-description") || ""); host.setAttribute("aria-description", d); } }
  }
  function restoreFull() {
    $$("[data-z6ot]").forEach((h) => { const o = h.getAttribute("data-z6ot"); if (o) h.setAttribute("title", o); else h.removeAttribute("title"); h.removeAttribute("data-z6ot"); const k = h.getAttribute("data-z6okf"); if (k === "\u0000") h.removeAttribute("data-kfull"); else if (k != null) h.setAttribute("data-kfull", k); h.removeAttribute("data-z6okf"); });
    $$("[data-z6oad]").forEach((h) => { const o = h.getAttribute("data-z6oad"); if (o) h.setAttribute("aria-description", o); else h.removeAttribute("aria-description"); h.removeAttribute("data-z6oad"); });
  }

  /* ───── 上の帯・現在地バー・3つの手順の帯（CSS の印と、部品の title だけ） ───── */
  function chromePass() {
    H.classList.toggle("z6-chrome", on("chrome"));
    H.classList.toggle("z6-jny", on("jny"));
    if (on("chrome")) {
      const d = D.querySelector(".k-dens"); if (d) keepFull(d);
      const s = D.getElementById("uxsearch"); if (s && !s.title) s.title = "検索（Ctrl+K または /）";
    }
    if (on("jny")) {
      const j = D.getElementById("rdjny");
      if (j) {
        $$(".k-jny-st", j).forEach((b) => { if (!b.hasAttribute("data-kfull")) b.setAttribute("data-kfull", norm(b.textContent)); });
        // 各ステップの「STEP 01」→「01」（「STEP」は見出しの「いまここ STEP 06」に1回だけ）
        $$(".k-jny-st .k-jny-no", j).forEach((n) => { const tn = n.firstChild; if (tn && tn.nodeType === 3 && /^STEP\s/.test(tn.data) && !n.querySelector("[data-z6h]")) hideRange(tn, 0, 5, "data-z6h"); });
        const nx = j.querySelector(".k-jny-next"); if (nx && !nx.hasAttribute("data-kfull")) nx.setAttribute("data-kfull", norm(nx.textContent));
        const gr = j.querySelector(".v101d-grow"); if (gr && !gr.hasAttribute("data-kfull")) { gr.setAttribute("data-kfull", norm(gr.textContent)); if (!gr.title) gr.title = norm(gr.textContent); }
      }
    }
    // 上の「3つの手順」の帯（資料を登録 › 足りない情報を埋める › AIと一緒に使う）：今日の1手と同じ役 → 手順の札と説明は ⓘ へ。ボタンは残す（文字の補足は title へ）
    const g = D.getElementById("guide");
    if (g && on("guide") && vis(g)) {
      const parts = Array.from(g.children).filter((c) => !c.matches(INT) && !c.querySelector(INT) && !c.hasAttribute("data-z6") && tlen(c) > 0 && !WARN.test(c.textContent || ""));
      parts.forEach((c) => fold(c, "guide"));
      $$("button", g).forEach((b) => { const subs = $$(".lvs,.lv,small", b).filter((x) => !x.hasAttribute("data-z6s") && tlen(b) - tlen(x) >= 3); if (subs.length) { const ex = subs.map((x) => norm(x.textContent)).join(" "); keepFull(b, ex); subs.forEach((x) => x.setAttribute("data-z6s", "1")); cnt("sub"); } });
    }
  }

  /* ───── 今日の1手 ───── */
  const ARR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const shortT = (s) => norm(String(s || "").replace(/（[^（）]*(「[^」]*」[^（）]*)?）\s*$/, "").replace(/（[^（）]*）\s*$/, "")) || norm(s);
  // 押す先（今のアプリの部品）を探す。見つからなければ画面のキーへ移る
  function oneOf() {
    const md = mode(), k = curKey();
    if (md === "ship") {
      let R = null; try { const X = RD(); R = X && X._jny ? X._jny : (X && X.jnyNow ? X.jnyNow() : null); } catch (e) { R = null; }
      if (R && R.nextStep && R.nextItem) {
        const s = R.nextStep;
        return { line: "STEP " + String(s.no).padStart(2, "0") + " " + s.nm + (s.gap ? "（抜け）" : ""), btn: shortT(R.nextItem.t), full: "STEP " + String(s.no).padStart(2, "0") + " " + s.nm + "：" + R.nextItem.t, how: "jny", go: R.nextItem.go };
      }
      const kn = D.querySelector("#well .rd-hero .k-next");
      if (kn && vis(kn)) return { line: "次の手順", btn: norm(kn.querySelector("b") ? kn.querySelector("b").textContent : kn.textContent), full: norm(kn.title || kn.textContent), how: "el", el: kn };
      if (R && !R.nextStep) return { line: "7ステップの項目はそろっています", btn: "案件を見る", full: "案件（一覧）を開く", how: "key", key: "dash:home" };
      return { line: "まず商品を登録", btn: "商品情報を登録する", full: "商品情報を登録する", how: "key", key: "up" };
    }
    if (md === "fwd") {
      if (k === "fhome") {
        const rows = $$("#well button").filter((b) => /^(対応する|確認する|開く)$/.test(norm(b.textContent)) && vis(b));
        for (const b of rows) {
          const card = b.parentElement && (b.closest("li,.c,.k-card,div") || b.parentElement);
          let box = b.parentElement; for (let i = 0; i < 3 && box && !/\d+\s*件/.test(box.textContent || ""); i++) box = box.parentElement;
          const m = box && /(\d+)\s*件/.exec(box.textContent || "");
          if (m && +m[1] > 0) { const ttl = box.querySelector("b,strong,h3,h4,.t,.tt") || card; return { line: "今日やること（" + m[1] + "件）", btn: shortT(norm(ttl.textContent).split(/\s/)[0] || norm(b.textContent)), full: norm(box.textContent).slice(0, 80), how: "el", el: b }; }
        }
      }
      const kn = D.querySelector("#well .rd-hero .k-next");
      if (kn && vis(kn)) return { line: "次の手順", btn: norm(kn.querySelector("b") ? kn.querySelector("b").textContent : kn.textContent), full: norm(kn.title || kn.textContent), how: "el", el: kn };
      return { line: "今日やること", btn: "見積受信箱を開く", full: "見積受信箱を開く", how: "key", key: "finbox" };
    }
    if (md === "adm") {
      const b = $$("#well button, #well [role=button], #well a").find((x) => /^要対応/.test(norm(x.textContent)) && vis(x));
      if (b) return { line: "要対応", btn: shortT(norm(b.textContent).replace(/^要対応\s*/, "").split(/\s/)[0]), full: norm(b.textContent), how: "el", el: b };
      const tab = $$("#well button, #well [role=tab]").find((x) => norm(x.textContent) === "毎日の作業" && vis(x));
      if (tab) return { line: "今日の作業", btn: "毎日の作業を見る", full: "毎日の作業（今日の作業）を見る", how: "el", el: tab };
      return null;
    }
    return null;
  }
  API.oneOf = oneOf;
  function goOne(o) {
    if (!o) return;
    cnt("oneGo");
    if (o.how === "jny") {
      const nx = D.querySelector("#rdjny [data-jnynext]");
      if (nx) { nx.click(); return; }
      try { const X = RD(); const g = o.go || {}; if (X && X.goKey && g.k) X.goKey(g.k === "case" ? "deal" : g.k); } catch (e) { err("one", e); }
      return;
    }
    if (o.how === "el" && o.el && o.el.isConnected) { o.el.click(); return; }
    if (o.how === "key") { try { const X = RD(); if (X && X.goKey) X.goKey(o.key); } catch (e) { err("one", e); } }
  }
  let ONE = null;
  function onePass() {
    const w = D.getElementById("well");
    const old = $$(".z6-one[data-z6]");
    if (!on("one") || !w || !vis(w)) { old.forEach((x) => x.remove()); H.classList.remove("z6-has1"); return; }
    const o = oneOf();
    if (!o) { old.forEach((x) => x.remove()); H.classList.remove("z6-has1"); return; }
    ONE = o;
    let box = old.find((x) => x.parentElement === w) || null;
    old.forEach((x) => { if (x !== box) x.remove(); });
    const sig = o.line + "|" + o.btn + "|" + o.full;
    if (!box) {
      box = D.createElement("section"); box.className = "z6-one"; box.setAttribute("data-z6", "one"); box.setAttribute("aria-label", "今日の1手");
      cnt("one");
    }
    if (box.__z6sig !== sig) {
      box.innerHTML = '<span class="z6-one-l" aria-hidden="true"><span data-z6t="今日の1手"></span><span class="z6-one-s" data-z6t="' + esc(o.line) + '"></span></span>' +
        '<button type="button" class="z6-one-b" data-z6one="1" aria-label="' + esc("今日の1手：" + o.full) + '" title="' + esc(o.full) + '"><span data-z6t="' + esc(o.btn) + '"></span>' + ARR + "</button>";
      box.__z6sig = sig;
    }
    // 置き場所：見出し（.rd-hero）のすぐ後ろ。見出しが無ければ先頭
    // 相談の画面で、相談の欄が見出しのすぐ下に上がっている時は、その後ろ（同じ場所を取り合うと、描き直しが止まらなくなる）
    let hero = w.querySelector(":scope > .rd-hero");
    if (hero && hero.nextElementSibling && hero.nextElementSibling.hasAttribute("data-dz5u2-g2")) hero = hero.nextElementSibling;
    const want = hero ? hero.nextSibling : w.firstChild;
    if (box.parentElement !== w || (hero ? box.previousElementSibling !== hero : w.firstElementChild !== box)) w.insertBefore(box, want);
    H.classList.add("z6-has1");
  }

  /* ───── 説明の文を ⓘ へ ───── */
  function hasBlockKid(el) { for (const c of el.children) { if (INLINE.test(c.tagName) || c.hasAttribute("data-z6")) continue; if (tlen(c) >= 4) return true; } return false; }
  // 葉の塊（中に文字のある塊を持たない要素）を集める。押せる部品の中は sub へ。表は col へ
  function collect(root, out, subs, tables) {
    for (const c of root.children) {
      const tn = c.tagName;
      if (/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|IMG|svg|SVG|BR|HR)$/.test(tn)) continue;
      if (c.hasAttribute("data-z6")) continue;
      if (c.hasAttribute("data-z6f")) { out.push(c); continue; }
      if (c.matches(EXCL)) continue;
      if (c.hidden || !vis(c)) continue;
      const L = tlen(c);
      if (L < 4) continue;
      if (tn === "TABLE") {
        tables.push(c);
        // セルの中の補足（2行目）も見る。ただし、やりとり・メッセージ・件名の列（本文の抜粋）は中身なので触らない
        const hr = c.querySelector("thead tr"); const hs = hr ? Array.from(hr.children).map((x) => norm(x.textContent)) : [];
        $$(":scope > tbody > tr > td, :scope > tr > td", c).forEach((td) => { if (/最終|メッセージ|やりとり|本文|件名|返信/.test(hs[td.cellIndex] || "")) return; if (td.children.length && !td.matches(EXCL)) collect(td, out, subs, tables); });
        continue;
      }
      if (c.matches(HOSTSEL)) { subs.push(c); continue; }
      try { if (getComputedStyle(c).cursor === "pointer" && !c.classList.contains("nnc") && !c.hasAttribute("data-rdcl") && !c.querySelector("button,a,input,select,textarea")) { subs.push(c); continue; } } catch (e) { /* 無視 */ }
      if (hasBlockKid(c) || c.querySelector(INT)) {
        // 押せる部品と並ぶ長い地の文（テキストノード）は span で包んで候補に
        if (c.querySelector(INT)) { wrapText(c, out); if (!hasBlockKid(c)) brLines(c, out); }
        collect(c, out, subs, tables);
        continue;
      }
      out.push(c);
    }
  }
  // <br> で区切った行が並ぶ塊（押せる部品のある行もある）：押せる部品の無い行を span で包んで候補に
  function brLines(el, out) {
    if (!el.querySelector(":scope > br")) return;
    const groups = []; let g = [];
    for (const n of Array.from(el.childNodes)) { if (n.nodeType === 1 && n.tagName === "BR") { groups.push(g); g = []; } else g.push(n); }
    groups.push(g);
    groups.forEach((ns) => {
      if (!ns.length) return;
      if (ns.length === 1 && ns[0].nodeType === 1 && ns[0].hasAttribute("data-z6w")) { out.push(ns[0]); return; }
      if (ns.some((n) => n.nodeType === 1 && (n.matches(INT) || n.querySelector(INT) || n.hasAttribute("data-z6") || n.matches(".zs-sum,[data-zs]")))) return;
      const tx = flat(ns.map((n) => n.textContent).join("")); if (tx.length < 8) return;
      const sp = D.createElement("span"); sp.setAttribute("data-z6w", "1");
      el.insertBefore(sp, ns[0]); ns.forEach((n) => sp.appendChild(n));
      out.push(sp);
    });
  }
  function wrapText(el, out) {
    for (const n of Array.from(el.childNodes)) {
      if (n.nodeType !== 3) continue;
      const t = norm(n.data);
      if (t.length < 14 || jpRatio(t) < 0.3 || !/。/.test(t)) continue;
      const sp = D.createElement("span"); sp.setAttribute("data-z6w", "1");
      el.insertBefore(sp, n); sp.appendChild(n);
      out.push(sp);
    }
  }
  // 一覧の行（同じ形の兄弟が3つ以上ある塊）の中の2行目か
  function listKeyOf(el) {
    let e = el.parentElement;
    for (let d = 0; d < 4 && e && !/^(well|dw)$/.test(e.id || ""); d++) {
      const p = e.parentElement; if (!p) break;
      const cls = e.className && typeof e.className === "string" ? e.className : "";
      const same = Array.from(p.children).filter((x) => x.tagName === e.tagName && (x.className || "") === cls).length;
      if ((same >= 3 && (cls || /^(LI|TR|DT|DD)$/.test(e.tagName))) || e.tagName === "LI") return p;
      e = p;
    }
    return null;
  }
  // 前に出ている文字（重なりを見つけるため）：画面の文字を文書の順に並べ、塊ごとに「それより前の文字」を引けるようにする
  //   zs・zt が ⓘ の中に入れた文字も「前に出ている」に数える（ⓘ で読める＝同じことを2回出さない）。アプリが隠している所は数えない
  let PFX = null;
  const HIDM = "[data-z6f],[data-z6s],[data-z6h],[data-zsf],[data-zsp],[data-zsh]";
  function buildPrefix(roots) {
    const m = new Map(); let s = ""; const vc = new Map();
    const shown = (pe) => { if (vc.has(pe)) return vc.get(pe); let v; if (pe.closest("script,style,option,template,[hidden],[data-z6],.zs-sum")) v = false; else if (pe.closest(HIDM)) v = true; else v = pe.checkVisibility ? pe.checkVisibility() : vis(pe); vc.set(pe, v); return v; };
    roots.forEach((r) => { const tw = D.createTreeWalker(r, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const n = tw.currentNode; m.set(n, s.length); const pe = n.parentElement; if (pe && shown(pe)) s += flat(n.data); } s += "|"; });
    PFX = { m, s };
  }
  function prevText(el) { if (!PFX) return ""; const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); const n = tw.nextNode(); if (!n || !PFX.m.has(n)) return ""; return PFX.s.slice(0, PFX.m.get(n)); }
  // 重なり：同じ文がそのまま前にある／文のかたまり（／・。・、 などで区切る）の7割以上が前にある
  function dupOf(el, t) {
    const f = flat(t); if (f.length < 12) return false;
    const pv = prevText(el); if (!pv) return false;
    if (pv.indexOf(f) >= 0) return true;
    if (WARN.test(t)) return false; // 注意は、同じ文がそのまま前にあるときだけ
    const segs = t.split(/[／。、：・（）()「」\s]+/).map(flat).filter((x) => x.length >= 4);
    const tot = segs.reduce((a, x) => a + x.length, 0); if (tot < 12) return false;
    const hit = segs.filter((x) => pv.indexOf(x) >= 0).reduce((a, x) => a + x.length, 0);
    return hit >= tot * 0.7;
  }
  // 1つの葉を見て決める：keep／fold（ⓘ へ）
  const SEEN = new Set();
  function judge(el) {
    const t = norm(el.textContent);
    const f = flat(t);
    if (f.length < 8) return null;
    if (el.closest("[data-zskeep],.v100f-rh,[data-v103-deal-pib],[data-v103-deal-qn]") || el.querySelector("[data-zskeep],.v100f-rh,[data-v103-deal-pib],[data-v103-deal-qn]")) return null;
    if (KEEP.test(t)) return null;
    if (jpRatio(t) < 0.3) return null; // 外国語の本文・資料の見本
    if (headish(el)) return null;
    // 太字の題＋補足の小さい字（例：今日やることの「AIが回答できない見積依頼を確認」＋「レーン未登録…の依頼です」）は、塊ごと畳まない（題は残し、補足だけ minorKids で畳む）
    const fe = el.firstElementChild;
    if (fe && (/^(B|STRONG|H[1-6])$/.test(fe.tagName) || headish(fe)) && flat(fe.textContent).length >= 4) {
      const rest = Array.from(el.childNodes).filter((n) => n !== fe && flat(n.textContent).length);
      let blk = false; try { blk = /block|flex|grid/.test(getComputedStyle(fe).display); } catch (e) { /* 無視 */ }
      if (blk || (rest.length && rest.every((n) => n.nodeType === 1 && minorish(n)))) return null;
    }
    const minor = minorish(el);
    const sentence = /。/.test(t) || POLITE.test(t);
    // 同じ文・同じ警告の2回目から（前の段にそのまま出ている／7割以上が出ている）
    if (on("dup") && dupOf(el, t)) return "dup";
    // 「見出し：値」の表（dl の dd）の値は、文でなければ残す（データ）
    if (el.closest("dd") && !/。/.test(t)) return null;
    if (WARN.test(t) && !smpCovered(el, t)) { if (on("warn1")) warnTail(el); return null; }
    // 「反映しません・入れません・使いません・含めません」＝やらないことの断り（UAT で見せると決めた要点が多い・fwd No.625）は、数字があっても畳まない
    if (/反映しません|入れません|使いません|含めません|届きません|数えません/.test(t)) return null;
    if (MONEY.test(t) || DUE.test(t) || NOWP.test(t)) return null;
    const notec = NOTEC.test(String(el.className || "") + " " + String((el.parentElement && el.parentElement.className) || ""));
    // 説明の形（文・補足の字・説明の札）でないもの＝ラベル・値・データは残す
    if (!sentence && !minor && !notec) return null;
    if (!sentence && f.length < 14) return null; // 札・短いラベル（状態の札など）は残す
    // 一覧の項目（li）・流れの図（→）は、文でなければ中身そのもの（成長の道筋のチェック項目など）
    if (!/。/.test(t) && (el.tagName === "LI" || /→|›/.test(t))) return null;
    // いまの状態の短い一言（返信はまだありません・未登録 など）は残す
    if (!/。/.test(t) && f.length < 18 && /まだ|ありません|いません|未登録|未設定|未着手|未共有/.test(t)) return null;
    if (NUM.test(t.replace(IDTOK, ""))) { if (!on("numdup")) return null; if (!on("numall") && !numShownElsewhere(el, t)) return null; return "num"; }
    // 「見出し：値」の値（前の兄弟が短いラベル）は、文でなければ残す
    const pv = el.previousElementSibling;
    if (!sentence && !minor && pv && tlen(pv) <= 14 && !/。/.test(pv.textContent || "")) return null;
    return "exp";
  }
  // 見本・架空・デモの注意で、同じ行・カードに「見本」の札が見えているもの（ほかの種類の注意を含まないもの）＝重なり
  const SMPW = /見本|架空|デモ/g;
  function smpCovered(el, t) {
    const ks = t.match(SMPW); if (!ks) return false;
    const rest = t.replace(SMPW, "");
    if (WARN.test(rest)) return false;
    const box = el.closest("tr,li,.c,.k-card,.rd-card,section") || el.parentElement;
    if (!box || box === el) return false;
    let s = ""; const tw = D.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) { const n = tw.currentNode; if (el.contains(n)) continue; const pe = n.parentElement; if (pe && (pe.closest("[data-z6f],[data-z6s],[data-z6h],[hidden]") || !vis(pe))) continue; s += n.data; }
    return ks.every((k) => s.indexOf(k) >= 0);
  }
  // 残した塊の中の、補足の小さい字（span.sub など）を1つずつ見る
  function minorKids(el) {
    const out = [];
    for (const c of el.children) {
      if (!INLINE.test(c.tagName) || /^(B|STRONG|BR|IMG|svg|WBR)$/.test(c.tagName) || c.hasAttribute("data-z6")) continue;
      if (flat(c.textContent).length < 6 || !minorish(c) || c.closest(KEEPSEL) || c.querySelector(KEEPSEL)) continue;
      out.push(c);
    }
    return out;
  }
  function foldPass(roots) {
    if (!on("fold")) return;
    const out = [], subs = [], tables = [];
    // 画面の下の帯（#ft）の地の文：zs が畳んでいないときは、文ごとに候補に
    roots.forEach((r) => { if (r.id === "ft" && !r.hasAttribute("data-zsf")) wrapText(r, out); });
    roots.forEach((r) => collect(r, out, subs, tables));
    buildPrefix(roots);
    const want = new Set();
    for (const el of out) {
      try {
        // 畳んだものも毎回見直す（描き直しで中身が変わった＝警告・金額が入ったら戻す）
        const k0 = el.getAttribute("data-z6f");
        if (k0 && !/^(exp|num|dup)$/.test(k0)) { want.add(el); continue; }
        const k = judge(el);
        if (k0) {
          if (k) { if (k !== k0) el.setAttribute("data-z6f", k); want.add(el); continue; }
          el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); el.removeAttribute("data-z6open");
        }
        if (!k) {
          // 塊は残すが、中の補足の小さい字（出どころ・単位の言い直し など）は ⓘ へ
          minorKids(el).forEach((c) => { if (c.hasAttribute("data-z6f")) { want.add(c); return; } const k2 = judge(c); if (k2 && fold(c, k2)) want.add(c); });
          continue;
        }
        const lk = on("list") && minorish(el) ? listKeyOf(el) : null;
        if (fold(el, k, lk)) want.add(el);
      } catch (e) { err("fold", e); }
    }
    if (on("sub")) subs.forEach((h) => { try { subPass(h); } catch (e) { err("sub", e); } });
    if (on("col")) tables.forEach((t) => { try { colPass(t, want); } catch (e) { err("col", e); } });
    try { rowPass(tables); } catch (e) { err("rows", e); }
    // 前に畳んだのに、警告・数字の決まりで見せることになったもの（描き直しで中身が変わった）は戻す
    $$("[data-z6f]").forEach((el) => {
      if (want.has(el) || /^(guide|cell|sec|row|warn2)$/.test(el.getAttribute("data-z6f") || "")) return;
      if (!el.isConnected) return;
      const t = norm(el.textContent);
      if ((WARN.test(t) && el.getAttribute("data-z6f") !== "dup") || MONEY.test(t) || NOWP.test(t) || el.closest("[data-zskeep]")) { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); el.removeAttribute("data-z6open"); }
    });
  }
  // 押せる部品（行・カード・ボタン）の中の補足 → 部品の title と読み上げへ
  function subPass(host) {
    if (host.closest(EXCL) || host.closest("#rdjny,.bar")) return;
    const leaves = [];
    const walk = (e) => { for (const c of e.children) { if (c.hasAttribute("data-z6") || c.hasAttribute("data-z6s")) continue; if (/^(svg|SVG|IMG)$/.test(c.tagName)) continue; if (c.matches("input,select,textarea")) continue; if (hasBlockKid(c) && !c.matches(HOSTSEL)) walk(c); else if (!c.matches(HOSTSEL) || c === host) leaves.push(c); else walk(c); } };
    walk(host);
    if (leaves.length < 2) {
      // 1つの塊だけ：後ろの（…）を見せない（ボタン）
      if (on("btn") && host.matches("button,a,[role=button],[role=tab],[role=link]")) parenTail(host);
      return;
    }
    const total = flat(host.textContent).length;
    const hide = [];
    for (const c of leaves) {
      const t = norm(c.textContent), f = flat(t);
      if (f.length < 4 || c.matches(INT) && c !== host) continue;
      if (c.closest(KEEPSEL) || c.querySelector(KEEPSEL)) continue;
      if (headish(c) && !minorish(c)) continue;
      if (!minorish(c) && !/。/.test(t)) continue;
      if (WARN.test(t) || MONEY.test(t) || DUE.test(t) || NOWP.test(t) || KEEP.test(t)) continue;
      if (NUM.test(t) && !numShownElsewhere(c, t)) continue;
      hide.push(c);
    }
    const left = total - hide.reduce((a, c) => a + flat(c.textContent).length, 0);
    if (!hide.length || left < 2) { if (on("btn") && host.matches("button,a,[role=button],[role=tab],[role=link]")) parenTail(host); return; }
    keepFull(host, hide.map((c) => norm(c.textContent)).join(" "));
    hide.forEach((c) => { c.setAttribute("data-z6s", "1"); cnt("sub"); });
    if (on("btn") && host.matches("button,a,[role=button],[role=tab],[role=link]")) parenTail(host);
  }
  // 長いボタン・リンク・タブの後ろの（…）を見せない（主な文字は残す。全文は title・data-kfull）
  function parenTail(b) {
    if (b.querySelector("[data-z6h]") || b.closest("#rdjny,.bar,[data-zskeep]") || !vis(b)) return;
    const t = norm(b.innerText || b.textContent);
    if (t.length < 9) return;
    const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() && !(n.parentElement && n.parentElement.closest("[data-z6s],[data-zsh],[hidden]")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    let last = null; while (tw.nextNode()) last = tw.currentNode;
    if (!last) return;
    const m = /[（(]([^（）()]{3,})[）)]\s*$/.exec(last.data);
    if (!m) return;
    const par = m[1];
    if (WARN.test(par) || MONEY.test(par)) return;
    if (NUM.test(par) && !/(調査|更新|日付|ページ|最終)/.test(par)) return;
    const main = norm(t.slice(0, t.lastIndexOf(m[0].trim().charAt(0)) >= 0 ? t.length - m[0].trim().length : t.length));
    if (flat(main).length < 2) return;
    // 同じ主な文字で（…）だけ違うボタンが近くにあれば、見分けに要るので残す
    const sib = b.parentElement ? $$("button,a", b.parentElement).filter((x) => x !== b && norm(x.textContent).indexOf(main) === 0 && norm(x.textContent) !== t) : [];
    if (sib.length) return;
    keepFull(b);
    if (hideRange(last, m.index, last.data.length, "data-z6h")) cnt("btn");
  }
  // 表：説明の列（文の列・全部の行が同じ文字の列）は ⓘ へ
  function colPass(tb, want) {
    if (tb.closest(EXCL) || !vis(tb)) return;
    const rows = $$(":scope > tbody > tr, :scope > tr", tb).filter((r) => vis(r));
    if (rows.length < 1) return;
    const ncol = Math.max(...rows.map((r) => r.children.length));
    const head = tb.querySelector("thead tr") || null;
    const hs = head ? Array.from(head.children).map((c) => norm(c.textContent)) : [];
    for (let i = 0; i < ncol; i++) {
      const cells = rows.map((r) => r.children[i]).filter((c) => c && c.tagName === "TD");
      if (!cells.length) continue;
      const txt = cells.map((c) => norm(c.textContent));
      const hdr = hs[i] || "";
      const explainHdr = /説明|使い方|備考|根拠|理由|メモ|補足|出どころ|の欄から|ヒント|注記|Note|Memo/i.test(hdr);
      // 名前・相手・状態・数・やりとりの列は中身（畳まない）。見出しが無い列は、ほとんどの行が「。」の文のときだけ説明の列とみなす
      const dataHdr = /相手|会社|名|商品|件名|最終|メッセージ|やりとり|次の|状態|ステータス|国|区間|形態|運賃|金額|合計|日|期限|見込み|窓口|担当|荷主|貨物|数|点|順位|所要|レート|容積|単価|価格|税/.test(hdr);
      const sentences = txt.filter((x) => /。/.test(x)).length;
      const same = !dataHdr && cells.length >= 3 && txt.every((x) => x === txt[0]) && txt[0].length >= 3 && !NUM.test(txt[0]) && !WARN.test(txt[0]) && !MONEY.test(txt[0]);
      if (dataHdr && !explainHdr) continue;
      if (!(explainHdr || sentences >= Math.max(1, Math.ceil(cells.length * 0.6)) || same)) continue;
      cells.forEach((td, j) => {
        if (same && j === 0) return; // 同じ文字の列は1行目だけ見せる
        if (td.querySelector("button,a,input,select,textarea,[role=button]") || td.closest(KEEPSEL) || td.querySelector(KEEPSEL)) return;
        if (td.querySelector("[data-z6f]")) { want.add(td.querySelector("[data-z6f]")); return; }
        const t = norm(td.textContent);
        if (flat(t).length < 3) return;
        // 警告の入ったセルは見せる。同じ表の中で同じ警告の文がもう出ているときだけ（2回目から）ⓘ へ
        const dupW = WARN.test(t) && on("dup") && SEEN.has(flat(t));
        if (!same && WARN.test(t) && !dupW) { SEEN.add(flat(t)); return; }
        if (MONEY.test(t) || DUE.test(t)) return;
        if (!same && NUM.test(t) && !numShownElsewhere(td, t)) return;
        // セルの中身を span で包んで畳む（セルは残す＝列はそろったまま）
        const sp = D.createElement("span"); sp.setAttribute("data-z6w", "1");
        while (td.firstChild) sp.appendChild(td.firstChild);
        td.appendChild(sp);
        if (fold(sp, dupW ? "dup" : "cell")) { want.add(sp); cnt("cell"); }
      });
    }
  }
  // zs の「1行の要点」の文字も出さない（ⓘ だけ）。警告・数字の入った要点は出す
  function zsumPass() {
    $$(".zs-sum[data-zs] .zs-st[data-zst]").forEach((s) => {
      const v = s.getAttribute("data-zst") || "";
      // 数字の入った要点は、その数（2桁以上）が画面のほかの所に見えているときだけ出さない（例：「＝現在地バーの STEP 01 と同じ数」）
      const numOk = !NUM.test(v) || (on("numdup") && (flat(v).match(/\d[\d,.]*/g) || []).filter((x) => x.length >= 2).every((x) => CORPUS.indexOf(x) >= 0));
      const want = on("zsum") && v && !WARN.test(v) && numOk && !KEEP.test(v) && !MONEY.test(v) && !NOWP.test(v);
      if (want !== s.hasAttribute("data-z6zh")) { if (want) s.setAttribute("data-z6zh", "1"); else s.removeAttribute("data-z6zh"); }
    });
  }
  // 決めの案（既定は外す）：押せる部品の無い段（表・数字だけ）を見出し＋ⓘ に
  // 決めの案 warn1：警告の2文目から ⓘ へ（最初の「。」の後ろ）
  function warnTail(el) {
    if (el.querySelector("[data-z6w]") || el.closest("[data-zskeep]")) return;
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n = null;
    while (tw.nextNode()) { const x = tw.currentNode; const i = x.data.indexOf("。"); if (i >= 0 && i < x.data.length - 6) { n = x; break; } }
    if (!n || n.parentElement.closest("button,a")) return;
    const i = n.data.indexOf("。");
    const sp = hideRange(n, i + 1, n.data.length, "data-z6w");
    if (sp && flat(sp.textContent).length >= 8) fold(sp, "warn2");
  }
  // 決めの案 rows：押せる部品の無い表の行は5行目まで（6行目からは表の下の ⓘ で開く）
  function rowPass(tables) {
    if (!on("rows")) return;
    tables.forEach((tb) => {
      if (tb.closest(EXCL) || !vis(tb)) return;
      const rows = Array.from(tb.querySelectorAll(":scope > tbody > tr, :scope > tr")).filter((r) => r.querySelector("td") && (vis(r) || r.hasAttribute("data-z6f")));
      if (rows.length <= 6) return;
      const rest = rows.slice(5).filter((r) => !r.querySelector(INT));
      if (rest.length < 2) return;
      let gid = tb.__z6rg && GROUPS.get(tb.__z6rg) && GROUPS.get(tb.__z6rg).isConnected ? tb.__z6rg : null;
      if (!gid) { gid = "r" + (++GID); const bt = mkI(gid, "表の残り " + rest.length + "行"); bt.classList.add("z6-rows"); (tb.closest(".tw") || tb).insertAdjacentElement("afterend", bt); tb.__z6rg = gid; }
      rest.forEach((r) => { if (!r.hasAttribute("data-z6f")) { r.setAttribute("data-z6f", "row"); r.setAttribute("data-z6g", gid); cnt("row"); } });
    });
  }
  // 第2弾（11/30 まとめ役の決め）D3：押せる部品の無い段は見出し＋ⓘ。ただし成長度・Lv・いま N%・％・金額・期限・警告・data-zskeep を含む段は畳まない（「成長を実感できる」を消さない）
  const SECKEEP = /成長|Lv\.?\s*\d|一人前|いま\s*[0-9０-９]+\s*[%％]|[0-9０-９]\s*[%％]/;
  function secPass() {
    if (!on("secfold")) return;
    $$("#well > .c, #well > section, #well > .rd-card").forEach((c) => {
      if (c.hasAttribute("data-z6f") || c.closest(EXCL) || c.matches(EXCL) || c.querySelector(INT) || c.querySelector(KEEPSEL) || !vis(c)) return;
      const t = norm(c.textContent); if (WARN.test(t) || NOWP.test(t) || DUE.test(t) || MONEY.test(t) || SECKEEP.test(t)) return;
      const h = c.querySelector("h2,h3,h4"); if (!h) return;
      Array.from(c.children).forEach((x) => { if (x !== h && !x.contains(h) && !x.hasAttribute("data-z6") && tlen(x) > 0) fold(x, "sec"); });
    });
  }

  /* ───── 第2弾 D6（btn8）：ボタン・リンク・タブの見える文字を短く（目的語＋動詞を残す・部品は減らさない） ─────
     削った部分は見せない span（data-z6b）に入れるだけ＝textContent・title・data-kfull・aria-label に全文が残る（ほかの層の試験が文字で探しても見つかる）
     短くしない：送信・確定・反映・削除・取り下げ・お金・承認・ログイン、警告の色のボタン、短くすると同じ画面に同じ見える文字のボタンができるとき */
  const BTN_KEEP = /送信|送る|送り|送ら|送れ|確定|反映|削除|取り下げ|取下げ|取り消|取消|支払|入金|請求|返金|料金|決済|購入|承認|ログイン|ログアウト|お金|課金|⚠/;
  // 決まった形の削り方：[正規表現, 削るかたまりの番号]（テキストノードの中で当てる）
  const BTN_RULES = [
    [/^(\s*[①-⑳]?\s*)(選んだ\s*\d+\s*社の)(.{3,})$/, 2],            // 選んだ0社の文面を作る → 文面を作る
    [/(を)(AI商社マン(?:と|に))(.{2,})/, 2],                          // 推奨FOB価格をAI商社マンと試算 → 推奨FOB価格を試算
    [/^(\s*🤖?\s*)(AI商社マンに)(.{2,}を.{2,})$/, 2],                  // 🤖 AI商社マンにリストを作らせる → 🤖 リストを作らせる
    [/^(\s*)(この商品で輸出の)(次のステップへ)/, 2],                   // この商品で輸出の次のステップへ → 次のステップへ
    [/^(.{3,}?[るすくうむぶつぬ])(・(?:条件を|もう一度|まとめて|あわせて).{3,})$/, 2], // リストを見る・条件を変えて作り直す → リストを見る
    [/^(すべての国の点数と、)(.{4,})$/, 1],                            // すべての国の点数と、くわしい決め方 → くわしい決め方
    [/^(.{4,}?)(（[^（）0-9０-９]{2,}）)$/, 2],                         // 後ろの（…）（数字の無いもの）
  ];
  const visText = (b) => norm(b.innerText || "");
  const redish = (b) => { try { const cs = getComputedStyle(b); const c = lum(cs.color), bg = lum(cs.backgroundColor); const red = (x) => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/.exec(x || ""); return m && +m[1] > 170 && +m[2] < 120 && +m[3] < 120; }; return red(cs.color) || (red(cs.backgroundColor) && bg && bg.a > 0.3) || /danger|warn|del|red|alert/.test(String(b.className || "")); } catch (e) { return false; } };
  function btn8Pass(roots) {
    if (!on("btn8")) return;
    const all = []; roots.forEach((r) => all.push(...$$("button,a,[role=button],[role=tab],[role=link]", r)));
    const shown = all.filter((b) => !b.closest("[data-z6],#rdjny,.bar,[data-zskeep],.zs-sum") && vis(b));
    const labels = new Map(); shown.forEach((b) => { const v = visText(b); labels.set(v, (labels.get(v) || 0) + 1); });
    shown.forEach((b) => {
      try {
        if (b.querySelector("[data-z6b]")) return;
        const full = norm(b.textContent), v = visText(b);
        if (flat(v).length < 9 || BTN_KEEP.test(full) || redish(b)) return;
        const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() && !(n.parentElement && n.parentElement.closest("[data-z6s],[data-z6h],[data-zsh],[hidden],[data-z6b]")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
        const nodes = []; while (tw.nextNode()) { const x = tw.currentNode, pe = x.parentElement; if (pe && (pe.checkVisibility ? pe.checkVisibility() : vis(pe))) nodes.push(x); }
        for (const n of nodes) {
          for (const [re, g] of BTN_RULES) {
            const m = re.exec(n.data); if (!m) continue;
            let off = m.index; for (let i = 1; i < g; i++) off += (m[i] || "").length;
            const seg = m[g] || ""; if (!seg.trim()) continue;
            const after = norm(v.replace(seg.trim(), ""));
            if (flat(after).length < 3 || labels.get(after)) continue;       // 短くして同じ見える文字のボタンができるときはしない
            if (WARN.test(seg) && !/^（/.test(seg)) continue;
            if (/^（/.test(seg) && (WARN.test(seg) || MONEY.test(seg))) continue;
            keepFull(b);
            if (!b.hasAttribute("aria-label")) { b.setAttribute("aria-label", full); b.setAttribute("data-z6al", "1"); }
            if (hideRange(n, off, off + seg.length, "data-z6b")) { cnt("btn8"); labels.set(after, 1); }
            return;
          }
        }
      } catch (e) { err("btn8", e); }
    });
  }

  /* ───── 第2弾 D7（keep1）：data-zskeep の長い注記は1文目（数字・警告の入った文は全部）を見せ、残りを ⓘ へ ───── */
  const KEEP_SEEN = new Map();
  function keep1Pass(roots) {
    if (!on("keep1")) return;
    roots.forEach((r) => $$("[data-zskeep]", r).forEach((k) => {
      try {
        if (!vis(k) || k.parentElement && k.parentElement.closest("[data-zskeep]")) return;
        if (k.querySelector('[data-z6f="keep2"]')) return; // もう畳んである
        // 往復の止め：同じ注記（文字が同じ）を 10秒に3回より多く畳み直すとき（その層が描き直している）は、その注記は畳まない
        const sig = flat(k.textContent).slice(0, 80), now = Date.now();
        const rec = KEEP_SEEN.get(sig) || { n: 0, t: now };
        if (now - rec.t > 10000) { rec.n = 0; rec.t = now; }
        if (rec.n >= 3) { cnt("keep1stop"); return; }
        rec.n++; KEEP_SEEN.set(sig, rec);
        const t = norm(k.textContent); const f = flat(t);
        // AIバイヤー開拓の「合う理由・根拠」の列（td.v71why）：1行目を見せ、2行目からは ⓘ
        if (k.matches("td.v71why")) {
          const kids = Array.from(k.children).filter((c) => !c.hasAttribute("data-z6") && flat(c.textContent).length && !c.querySelector(INT) && !c.matches(INT));
          if (kids.length < 2) return;
          kids.slice(1).forEach((c) => { if (!c.hasAttribute("data-z6f")) fold(c, "keep2", k); });
          return;
        }
        const ss = t.split(/(?<=[。！？])/).filter((x) => flat(x).length);
        if (ss.length < 2 && f.length <= 60) return;
        // 畳める文（2文目から・数字も警告も打ち消しも無い文）が無ければ、何も触らない（DOM を切らない）
        if (!ss.slice(1).some((s) => flat(s).length >= 4 && !NUM.test(s) && !WARN.test(s) && !MONEY.test(s) && !KEEP.test(s) && !KEYNEG.test(s))) return;
        if (k.querySelector(INT) && !k.querySelector("abbr,.tm")) { /* 押せる部品を含む注記は、部品の無い文のかたまりだけを見る */ }
        // テキストノードを文で切り、1文目のあとの「数字も警告も無い文」だけを span で包んで畳む
        let seenEnd = false;
        const tw = D.createTreeWalker(k, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() && !(n.parentElement && n.parentElement.closest("button,a,summary,label,[data-z6],[data-z6f],[data-z6b],[data-zsp],[data-zsh]")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
        const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
        for (const n of nodes) {
          const parts = n.data.split(/(?<=[。！？])/);
          if (!seenEnd) {
            // まだ1文目の中：最初の「。」までは見せる
            const i = n.data.search(/[。！？]/);
            if (i < 0) continue;
            seenEnd = true;
            if (i + 1 >= n.data.length) continue;
            const rest = n.splitText(i + 1);
            wrapRest(rest, k);
            continue;
          }
          wrapRest(n, k);
          void parts;
        }
      } catch (e) { err("keep1", e); }
    }));
  }
  // 「…しません・入れません・反映しません」のような打ち消しの文は、UAT で見せると決めた要点のことが多い（fwd No.625）→ 畳まない
  const KEYNEG = /ません|しない|入れない|できない|反映|下書き/;
  function wrapRest(n, k) {
    // n の中の文を、数字・警告の無いものだけ畳む（数字・警告の文は見せる）
    let cur = n;
    while (cur && cur.data.length) {
      const j = cur.data.search(/[。！？]/);
      const end = j < 0 ? cur.data.length : j + 1;
      let next = null;
      if (end < cur.data.length) next = cur.splitText(end);
      const s = cur.data;
      if (flat(s).length >= 4 && !NUM.test(s) && !WARN.test(s) && !MONEY.test(s) && !KEEP.test(s) && !KEYNEG.test(s)) {
        const sp = D.createElement("span"); sp.setAttribute("data-z6w", "1");
        cur.parentNode.insertBefore(sp, cur); sp.appendChild(cur);
        fold(sp, "keep2", k);
      }
      cur = next;
    }
  }

  /* ───── 第2弾 6：見出しの後ろの補足の小さい字 → 見出しの title と読み上げ（aria-description）へ ───── */
  function headSubPass(roots) {
    if (!on("hsub")) return;
    roots.forEach((r) => $$("h1,h2,h3,h4,.rd-ch", r).forEach((h) => {
      try {
        if (h.closest("[data-z6],#rdjny,[data-zskeep]") || !vis(h) || h.querySelector(INT)) return;
        const kids = Array.from(h.children).filter((c) => !c.hasAttribute("data-z6s") && INLINE.test(c.tagName) && flat(c.textContent).length >= 4 && minorish(c));
        const hide = kids.filter((c) => { const t = norm(c.textContent); return !WARN.test(t) && !MONEY.test(t) && !DUE.test(t) && !NOWP.test(t) && !/[%％]|必須/.test(t) && !NUM.test(t) && !/[A-Za-z]{2,}/.test(t) && jpRatio(t) > 0.6 && !c.querySelector(KEEPSEL); }); // 番号・ID・英字・数の入った補足（案件番号など）は中身なので残す
        if (!hide.length || flat(h.textContent).length - hide.reduce((a, c) => a + flat(c.textContent).length, 0) < 2) return;
        const ex = hide.map((c) => norm(c.textContent)).join(" ");
        if (!h.hasAttribute("data-z6ot")) h.setAttribute("data-z6ot", h.getAttribute("title") || "");
        h.setAttribute("title", norm(h.textContent));
        if (!h.hasAttribute("data-z6oad")) h.setAttribute("data-z6oad", h.getAttribute("aria-description") || "");
        h.setAttribute("aria-description", ex);
        hide.forEach((c) => { c.setAttribute("data-z6s", "1"); cnt("hsub"); });
      } catch (e) { err("hsub", e); }
    }));
  }

  /* ───── 1回の見直し・戻す ───── */
  let busy = false;
  function restore() {
    $$(".z6-one[data-z6]").forEach((x) => x.remove());
    unfoldAll();
    $$("[data-z6s]").forEach((x) => x.removeAttribute("data-z6s"));
    $$("[data-z6zh]").forEach((x) => x.removeAttribute("data-z6zh"));
    unwrapAll("[data-z6h]"); unwrapAll("[data-z6w]"); unwrapAll("[data-z6b]");
    $$("[data-z6al]").forEach((b) => { b.removeAttribute("aria-label"); b.removeAttribute("data-z6al"); });
    restoreFull();
    ["z6", "z6-chrome", "z6-jny", "z6-has1"].forEach((c) => H.classList.remove(c));
    SEEN.clear();
  }
  function run() {
    if (busy) return;
    busy = true;
    try {
      API.runs++;
      if (!enabled() || !ses()) {
        if (H.classList.contains("z6") || D.querySelector("[data-z6],[data-z6f],[data-z6s],[data-z6h],[data-z6w],[data-z6ot]")) restore();
        return;
      }
      H.classList.add("z6");
      BODYC = null;
      SEEN.clear();
      const roots = [D.getElementById("well"), D.getElementById("dw"), D.getElementById("ft")].filter((r) => r && vis(r));
      // ほかの塊（#well の外で .main の中：上の帯・3つの手順の帯）は chromePass だけ
      chromePass();
      onePass();
      CORPUS = corpusOf(roots);
      foldPass(roots);
      secPass();
      keep1Pass(roots);
      headSubPass(roots);
      btn8Pass(roots);
      zsumPass();
      // 念のため：畳んだ所・title へ移した所の中に、押せる部品が入っていたら戻す（あとからほかの層・zs が部品を足したときも）
      $$("[data-z6f],[data-z6s]").forEach((el) => { if (el.getAttribute("data-z6f") === "row") return; if (el.querySelector("button,a,input,select,textarea,summary,[role=button],[role=tab],[role=link]")) { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); el.removeAttribute("data-z6s"); cnt("unsafe"); } });
      sweepI();
      sweepI();
      // 切り替えで外した種類は戻す
      if (!on("fold")) { $$("[data-z6f]").forEach((el) => { const k = el.getAttribute("data-z6f"); if (k !== "guide" && k !== "sec") { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); } }); sweepI(); }
      if (!on("guide")) { $$('[data-z6f="guide"]').forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); }); $$("#guide [data-z6s]").forEach((x) => x.removeAttribute("data-z6s")); sweepI(); }
      if (!on("sub")) $$("[data-z6s]").forEach((x) => { if (!x.closest("#guide")) x.removeAttribute("data-z6s"); });
      if (!on("btn")) unwrapAll("[data-z6h]");
      if (!on("btn8") && D.querySelector("[data-z6b]")) { unwrapAll("[data-z6b]"); $$("[data-z6al]").forEach((b) => { b.removeAttribute("aria-label"); b.removeAttribute("data-z6al"); }); }
      if (!on("keep1") && D.querySelector('[data-z6f="keep2"]')) { $$('[data-z6f="keep2"]').forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); }); sweepI(); }
      if (!on("hsub")) $$("h1[data-z6oad],h2[data-z6oad],h3[data-z6oad],h4[data-z6oad]").forEach((h) => $$("[data-z6s]", h).forEach((x) => x.removeAttribute("data-z6s")));
      if (!on("rows")) { $$('[data-z6f="row"]').forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); }); sweepI(); }
      if (!on("warn1") && D.querySelector('[data-z6f="warn2"]')) { $$('[data-z6f="warn2"]').forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); }); sweepI(); }
      if (!on("secfold")) { $$('[data-z6f="sec"]').forEach((el) => { el.removeAttribute("data-z6f"); el.removeAttribute("data-z6g"); }); sweepI(); }
    } catch (e) { err("run", e); }
    finally { busy = false; try { if (MO) MO.takeRecords(); } catch (e) { /* 無視 */ } }
  }
  API.run = run;
  API.restore = restore;
  // 調べ用：文字を含むいちばん小さい要素について、なぜ畳む／畳まないかを返す
  API.why = (txt) => {
    const all = $$("#well *, #dw *").filter((e) => (e.textContent || "").indexOf(txt) >= 0);
    const el = all.reduce((a, e) => (!a || tlen(e) < tlen(a) ? e : a), null);
    if (!el) return null;
    const chain = []; let e = el; for (let i = 0; i < 7 && e && e.id !== "well"; i++) { chain.push(e.tagName + "." + String(e.className || "").slice(0, 40) + (e.matches(EXCL) ? "[EXCL]" : "") + (e.matches(HOSTSEL) ? "[HOST]" : "") + (getComputedStyle(e).cursor === "pointer" ? "[ptr]" : "") + (e.hasAttribute("data-z6f") ? "[F]" : "") + (e.hasAttribute("data-zsf") ? "[zsf]" : "") + (vis(e) ? "" : "[novis]")); e = e.parentElement; }
    const cs = getComputedStyle(el);
    SEEN.clear(); CORPUS = corpusOf([D.getElementById("well")].filter(Boolean));
    buildPrefix([D.getElementById("well"), D.getElementById("dw")].filter((r) => r && vis(r)));
    return { chain, fs: cs.fontSize, fw: cs.fontWeight, color: cs.color, minor: minorish(el), head: headish(el), judge: judge(el), ns: numShownElsewhere(el, norm(el.textContent)), keep: !!(el.closest(KEEPSEL) || el.querySelector(KEEPSEL)), dup: dupOf(el, norm(el.textContent)), pv: prevText(el).length, blockKid: hasBlockKid(el) };
  };

  /* ───── 押す（ⓘ の開く・とじる／今日の1手） ───── */
  D.addEventListener("click", (e) => {
    const o = e.target && e.target.closest ? e.target.closest("[data-z6one]") : null;
    if (o) { e.preventDefault(); e.stopPropagation(); goOne(ONE || oneOf()); return; }
    const b = e.target && e.target.closest ? e.target.closest(".z6-i[data-z6i]") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const gid = b.getAttribute("data-z6i"), open = b.getAttribute("aria-expanded") !== "true";
    membersOf(gid).forEach((m) => { if (open) m.setAttribute("data-z6open", "1"); else m.removeAttribute("data-z6open"); });
    b.setAttribute("aria-expanded", String(open)); b.classList.toggle("z6-on", open);
    cnt(open ? "open" : "close");
  }, true);

  /* ───── いつ見直すか：描き直しのあと（0.35秒まとめて）・画面を移ったあと ───── */
  //   管理者の画面は、描き直しのたびにタイマー（setTimeout・setInterval）をまとめて止めることがある → 予定は requestAnimationFrame でも見る（タイマーが止められても動く）
  let tm = 0, last = 0, MO = null, due = 0, rafOn = false, beat = 0;
  const tick = () => {
    rafOn = false;
    const now = Date.now();
    if (due && now >= due) { if (now - last < 300) due = last + 300; else { due = 0; last = now; run(); } }
    if (now - beat > 1000) { beat = now; heart(); }
    if (due) { rafOn = true; requestAnimationFrame(tick); }
  };
  const kick = (ms) => {
    const t = Date.now() + (ms == null ? 350 : ms);
    if (!due || t < due) due = t;
    try { clearTimeout(tm); tm = setTimeout(tick, (ms == null ? 350 : ms) + 10); } catch (e) { /* 無視 */ }
    if (!rafOn) { rafOn = true; requestAnimationFrame(tick); }
  };
  // 1秒ごと：切り替えが変わった／今日の1手が描き直しで消えた（見張りが届かなかった）ときは見直す
  function heart() { if ((W.V106ZT === false) === H.classList.contains("z6")) { run(); return; } if (W.V106ZT !== false && on("one") && ses() && D.getElementById("well") && !D.querySelector(".z6-one[data-z6]") && !due) kick(0); }
  function start() {
    try {
      MO = new MutationObserver((recs) => {
        if (busy) return;
        // zt 自身の変化（ⓘ・今日の1手・印の付け外し）だけなら見直さない
        const mine = recs.every((r) => { const t = r.target && r.target.nodeType === 1 ? r.target : r.target && r.target.parentElement; return t && (t.closest && t.closest("[data-z6]")); });
        if (!mine) kick();
      });
      // 見張るのは html 全体（管理者の画面などで body が入れ替わっても切れない）
      MO.observe(H, { childList: true, subtree: true, characterData: true });
      const R = RD();
      if (R && typeof R.after === "function" && !R.after.__z6) { const a0 = R.after; R.after = function () { const r = a0.apply(this, arguments); kick(120); return r; }; R.after.__z6 = 1; }
      setInterval(() => { if (Date.now() - beat > 1500) { beat = Date.now(); heart(); } if (due && Date.now() >= due) tick(); }, 1000);
      kick(600);
    } catch (e) { err("start", e); }
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
})();
