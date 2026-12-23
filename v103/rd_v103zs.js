/* 22.03 zs：引き算の美学（2026-11-29 大森さん「情報過多や余計な情報がないよう、必要なさそうな情報はどんどん削り、文字数も減らし、図解を増やし、余白も」）
   全部の層のいちばん後に読まれる（abc 順で z が最後）。中身（事実・数字・金額・AI の答え）は変えず、見せ方だけを変える。
   ・長い説明（目安 40字超）→「1行の要点」＋ⓘ（押すと全文）。全文は DOM に残す（data-zsf を付けて見せないだけ）
   ・同じ説明の繰り返し → 2回目からは ⓘ だけ（1か所に）
   ・押せる部品の中の説明 → 部品の title（マウスを乗せると出る）へ
   ・注意（法的・安全・お金・取り消せない操作・見本／デモ・要確認）は、その文を見える所に残す
   ・流れ・内訳・進み具合 → 図（番号つきの流れ・矢印・じょうご・横棒・リング）
   ・ボタン・リンク・入力欄・タブ・メニュー・表の列・数字は1つも減らさない（押せる部品の中・表の中は畳まない）
   切り替え：window.V103ZS = false で層全体を外す（すぐ元の見た目に戻る）／window.V103ZS_OFF = ["画面の名前" か "画面のキー", ...] で画面ごとに外す。
   画面の名前は刷新版の左のメニュー（RDX.NAV_S・NAV_F）と同じ。インラインの onclick・style 属性は使わない（CSP）。 */
(function () {
  "use strict";
  if (window.V103zsAPI) return; // 二重に読まれても1回だけ
  const W = window, D = document, H = D.documentElement;
  const API = (W.V103zsAPI = { ver: "22.03 zs", err: null, n: {}, runs: 0, sw: { dup: 1, fig: 1, v103: 1, src: 1, warn1: 1, jny: 1, hint: 1, flow: 1, aisum: 1, cell: 1, btn: 1, numdup: 1 } });
  // 細かい切り替え（決め）：window.V103ZS_SW = { dup: 0 } のように 0 を入れると、その引き算だけ外れる
  //   dup＝同じ説明の2回目を ⓘ へ／fig＝図を出す／v103＝22.03 のほかの層が足した説明も畳む／src＝出どころ（確認済み）を短く／warn1＝注意は種類ごとに最初の1文を残し2文目から ⓘ へ（0＝注意の文は全部見せる）／jny＝現在地バーの説明は ⓘ も出さない（0＝ⓘ を出す）／hint＝1行の使い方のひとこと（押すと…・…できます）も ⓘ だけに
  //   2回目（11/29 まとめ役の決め）：flow＝はじめの設定を札1行・現在地バーのある画面では畳む／aisum＝AIの読み取りの要約を見出し＋くわしく／cell＝表のセルの長い根拠の文を最初のかたまり＋ⓘ／btn＝長いボタンの（…）を title へ／numdup＝同じ数が近くに見えている説明の文は畳む
  const swSync = () => { const o = W.V103ZS_SW; if (o && typeof o === "object") Object.keys(API.sw).forEach((k) => { if (k in o) API.sw[k] = o[k] ? 1 : 0; }); };
  const err = (k, e) => { API.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const cnt = (k, n) => { API.n[k] = (API.n[k] || 0) + (n || 1); };
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const flat = (s) => String(s || "").replace(/[\s　]+/g, "");
  const RD = () => W.RDX || null;
  const G = (n) => { try { const R = RD(); return R && R.G ? R.G(n) : undefined; } catch (e) { return undefined; } };

  /* ───── いまの画面と切り替え ───── */
  function isAdm() { try { const S = G("SES") || (typeof SES !== "undefined" ? SES : null); return !!(S && S.t === "admin"); } catch (e) { return false; } } // eslint-disable-line no-undef
  function curKey() { if (isAdm()) return "adm"; try { const R = RD(); return R && R.curKey ? R.curKey() : ""; } catch (e) { return ""; } }
  const NAMES = { "dash:home": "案件", "dash:prod": "商品", "dash:case": "案件の詳細", adm: "管理者コンソール", fhome: "ホーム" };
  function scrNames(k) {
    const out = [k];
    try {
      const R = RD();
      [].concat((R && R.NAV_S) || [], (R && R.NAV_F) || []).forEach((g) => (g.items || []).forEach((it) => { if (it[0] === k) out.push(it[1]); }));
      [].concat((R && R.MAIN_S) || [], (R && R.MAIN_F) || []).forEach((it) => { if (it[0] === k || (Array.isArray(it[4]) && it[4].indexOf(k) >= 0)) out.push(it[1]); });
    } catch (e) { /* 無視 */ }
    if (NAMES[k]) out.push(NAMES[k]);
    const h = D.querySelector(".well .rd-hero h1"); if (h) out.push(norm(h.textContent));
    return out;
  }
  function offHere(k) {
    const L = W.V103ZS_OFF;
    if (!Array.isArray(L) || !L.length) return false;
    const names = scrNames(k);
    return L.some((x) => names.indexOf(String(x)) >= 0);
  }
  const enabled = () => W.V103ZS !== false;

  /* ───── 形の判定 ───── */
  const MIN = 40;                     // 1行（PC で約40字）を超える説明が対象
  const SUMLEN = 30;                  // 1行の要点の長さの目安（スマホでも1〜2行）
  // 押せる部品・見出し・表（畳むと押せなくなる・数字が隠れるもの）
  const INT = "button,a,input,select,textarea,[role=button],[role=tab],[role=link],[onclick],[data-onclick],summary,label,h1,h2,h3,h4,h5,table,canvas,video,iframe,progress,meter,[tabindex]:not([tabindex='-1'])";
  // 中身そのもの（AI の答え・やりとりの本文・資料の見本・入力）や、すでにたたんである所は触らない
  const EXCL = "#rdjny,[data-v103-deal-pib],[data-v103-deal-qn],select,textarea,pre,code,[contenteditable=''],[contenteditable='true'],.bb,.m,.th-s,.rd-lt,.growlog,.k-cover,.k-jny-det,.k-q,.k-qhide,[data-zs],[data-zskeep],[role=log],[role=alert],[aria-live],#tst,.zs-fig,thead,.dk3,.k-dkprev,.k-slide,[class*=chat],[class*=bubble],[class*=ai-ans],[class*=aians],.k-aiund,.v85dk-prev";
  // 注意（見える所に残す）：法的・安全・お金・取り消せない操作・見本／デモ・要確認
  const WARN = /⚠|注意|法的|助言ではありません|見本|架空|デモ|要確認|未確認|削除|消え|取り消|元に戻せ|戻せません|送信|送らない|送りません|送ります|送られ|送って|送れません|勝手に|確定すると|確定した後|料金|費用|請求|支払|入金|返金|課金|手数料|個人情報|パスワード|期限切れ|禁止|販売不可|違反|罰|危険|できません|作れません|止まり|失われ|承認/;
  const NOTEC = /(^|\s)(nn|kd|[\w-]*(note|hint|why|how|lead|desc|tip|help|guide|mute|basis|expl|xslt|-p|rn|cap|from|smp|omk|rec)\b[\w-]*)/;
  const INLINE = /^(B|STRONG|EM|I|SPAN|SMALL|MARK|U|SUP|SUB|ABBR|TIME|BR|Q|S|BDI|WBR|FONT)$/;
  const jpRatio = (t) => { const f = flat(t); if (!f.length) return 0; const j = (f.match(/[぀-ヿ㐀-鿿！-｠]/g) || []).length; return j / f.length; };

  // 畳まない文（第16回 UAT で「入力の前に見えない」などと指摘され、各分野が見える所に出した注記。1行に縮めるのもしない）
  //   No.628 スポット見積は出せない（fwd）／deal の PI の上の1行・見積の窓の1行（data-v103-deal-pib・-qn）／各分野が data-zskeep を付けたもの
  const KEEP = /スポット見積/;
  /* 言い換えの辞書（元の文 → 短い文）。元の文が見つからなければ何もしない。短い文が "" のときは ⓘ だけ（同じことが近くに出ている） */
  const DICT = [
    [/^この一覧の案件 ?\d+件は、すべて見本（架空）の商品のものです/, (m) => "この一覧の案件 " + /\d+/.exec(m[0])[0] + "件は、すべて見本（架空）です（実在の取引は入っていません）", 1],
    [/^評価の配点：市場性/, "", 2],                                               // 上の「評価の配点」の横棒と同じ
    [/^出荷までの流れ（下の 1〜4 は/, "出荷までの流れ（タブで切り替え）"],
    [/^旅程の進み：/, ""],                                                     // 現在地バーの見出し（いまここ・このステップ％・7ステップ中 N 完了）と同じ
    [/^% はステップごとの数です/, ""],
    [/^＝貿易の旅程の STEP ?0?1/, "＝現在地バーの STEP 01 と同じ数"],
    [/^%は、登録の項目（全 ?(\d+)件）がそろっている割合です/, (m) => "％＝登録の項目（全" + m[1] + "件）のうち、入っている割合"],
    [/^営業資料の%（完成度）は、/, "営業資料の％は別の項目で数えます"],
    [/^この完成度は、営業資料の材料/, "完成度＝営業資料の材料の項目で数えます"],
    [/^AI商社マンは、この準備の状況と登録した商品/, "準備の状況を踏まえて答えます"],
    [/^数字を押すと、その一覧に移ります/, "数字を押すと一覧へ"],
    [/^点数は0〜100点の目安（高いほど有利）。配点は/, "点数は0〜100点（高いほど有利）"],
    [/^日付の欄は「\d{4}\/\d{2}\/\d{2}」のように/, "日付は「2027/03/31」の形でも入ります"],
    [/^↑ 3つのボタンは、相手を選ぶと押せます/, "↑ 相手を選ぶと押せます"],
    [/^会社名・URL・国・業種など、公開されている会社の情報です/, "公開されている会社の情報です（個人の情報は含みません）"],
    [/^ログインの名前・メンバーの部署/, "ログインの名前・部署・メールから入れています"],
  ];
  const WKIND = [["smp", /見本|架空|デモ/], ["send", /送信|送らない|送りません|送ります|送られ|送って|送れません|勝手に|承認/], ["del", /削除|消え|取り消|元に戻せ|戻せません/], ["money", /料金|費用|請求|支払|入金|返金|課金|手数料/], ["legal", /法的|助言ではありません|違反|罰|禁止|販売不可/], ["chk", /要確認|未確認/], ["gen", /⚠|注意|危険|個人情報|パスワード|期限切れ|できません|作れません|止まり|失われ|確定すると|確定した後/]];
  function dictOf(t) {
    for (const [re, s, kw] of DICT) { const m = re.exec(t); if (m) { const r = typeof s === "function" ? s(m) : s; return kw ? { s: r, kw: 1, fig: kw === 2 } : r; } }
    return null;
  }
  const splitS = (t) => norm(t).split(/(?<=[。！？])\s*/).map((x) => x.trim()).filter(Boolean);
  function cut(s, n) {
    if (s.length <= n) return s;
    const h = s.slice(0, n);
    const i = Math.max(h.lastIndexOf("、"), h.lastIndexOf("・"), h.lastIndexOf("（"), h.lastIndexOf("："), h.lastIndexOf(" "), h.lastIndexOf("／"));
    return (i >= n * 0.5 ? h.slice(0, i) : h).replace(/[、・：／\s]+$/, "") + "…";
  }
  // 1行の要点を作る。null＝畳まない（短くならない）
  // 数字の入った文（進み具合 %・n/m・件数・金額・日付など）は畳まない（2026-11-29 まとめ役：見える所に残す決まり）
  const NUM = /[0-9０-９]/;
  let CUR_EL = null, CUR_CTX = null, NUMDUP = false;
  const NTOK = /\d[\d,.]*(?:\s*\/\s*\d[\d,.]*)?\s*(?:%|％|件|社|か国|項目|点|名|回|本|行|日|か月|円|枚|書類)?/g;
  function ctxOf(el) {
    const card = el.parentElement && el.parentElement.closest(".c, .rd-card, .k-card, section, .rd-x");
    if (!card) return "";
    let s = ""; const tw = D.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) { const n = tw.currentNode; if (el.contains(n)) continue; const p = n.parentElement; if (p && p.closest("[data-zsf]:not([data-zsf=part]),[data-zsp],[data-zsh],[data-zs],[hidden]")) continue; s += n.data; }
    return flat(s);
  }
  function numShown(x) {
    if (!API.sw.numdup || !CUR_EL || CUR_EL.closest(".k-xsl,#rdjny,[data-zskeep]")) return false;
    const toks = (flat(x).match(NTOK) || []).filter(Boolean);
    if (!toks.length || toks.some((t) => /^\d$/.test(t))) return false;
    if (CUR_CTX == null) CUR_CTX = ctxOf(CUR_EL);
    const ok = toks.every((t) => CUR_CTX.indexOf(t) >= 0);
    if (ok) NUMDUP = true;
    return ok;
  }
  const numS = (x) => NUM.test(x) && !numShown(x);   // 数字の入った文で、その数が近くに見えていないもの＝残す
  function summaryOf(t, why) {
    const T = norm(t);
    let d = dictOf(T);
    if (d && typeof d === "object" && d.fig) {
      // 数は横に置いた図に全部出ている（例：評価の配点）。注意の文だけ足す
      const kw = splitS(T).filter((x) => WARN.test(x));
      if (kw.length) return { s: kw.join(" "), kind: "part", keep: kw };
      return { s: d.s, kind: d.s ? "dict" : "dup" };
    }
    if (d && typeof d === "object") d = (WARN.test(T) || splitS(T).some(numS)) ? null : d.s; // 注意・数字の入った文の言い換えはしない（元の文の一部を残す形へ）
    if (d != null) {
      // 言い換えでも、注意の文（⚠・見本・送信など）と数字の入った文は見える所に残す
      const kw = splitS(T).filter((x) => WARN.test(x) || numS(x));
      if (kw.length) { const k = kw.join(" "); if (k.length >= T.length * 0.8) return null; return { s: k, kind: "part", keep: kw }; }
      return { s: d, kind: d ? "dict" : "dup" };
    }
    if (why !== "exp") return null;
    const ss = splitS(T);
    if (ss.some(numS) && !WARN.test(T)) {
      // 数字の入った文はそのまま残し、数字の無い説明の文だけ ⓘ へ
      const keep = ss.filter(numS), k = keep.join(" ");
      if (!keep.length || k.length >= T.length * 0.8) return null;
      return { s: k, kind: "part", keep };
    }
    if (WARN.test(T)) {
      // 注意の文は、そのまま見える所に残す（注意でない文だけ ⓘ へ）
      // 注意の種類（見本・送信・削除・お金・法的・要確認・そのほか）ごとに、最初の1文を残す（同じ種類の2文目からは ⓘ へ）
      const got = new Set();
      const keep = ss.filter((x) => { if (numS(x)) return true; if (!WARN.test(x)) return false; if (!API.sw.warn1) return true; const ks = WKIND.filter(([, re]) => re.test(x)).map(([k]) => k); const nw = ks.some((k) => !got.has(k)); ks.forEach((k) => got.add(k)); return nw || !ks.length; });
      const k = keep.join(" ");
      if (!keep.length || k.length >= T.length * 0.8) return null;
      return { s: k, kind: "part", keep };
    }
    let s = ss[0] || T;
    s = cut(s, SUMLEN);
    if (s.length >= T.length * 0.75 || T.length - s.length < 16) return null;
    return { s, kind: "sum" };
  }

  /* ───── 葉のかたまりを集める ───── */
  function isExp(el, t) {
    if (/。/.test(t)) return true;
    const c = String(el.className || "") + " " + String((el.parentElement && el.parentElement.className) || "");
    if (NOTEC.test(c)) return true;
    for (const d of el.querySelectorAll("[class]")) { if (tlen(d) >= MIN * 0.7 && NOTEC.test(String(d.className || ""))) return true; }
    return false;
  }
  // 見出しのような文（大きい字・太字）は説明ではない
  function headish(el) { try { const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize) || 14; return fs >= 17 || (+cs.fontWeight >= 700 && fs >= 15 && tlen(el) < 90); } catch (e) { return false; } }
  // 札が並んだ行（短い部品が2つ以上・文になっていない）は説明ではない
  function rowish(el) { const t = el.textContent || ""; if (/。/.test(t)) return false; let n = 0; for (const c of el.children) if (tlen(c) >= 6) n++; return n >= 2; }
  function subC(el) { return el.tagName === "SMALL" || /(^|\s|-)(ts|sub|desc|note|hint|cap|why)(\s|$|-)/.test(String(el.className || "")); }
  function noteC(el) { const c = String(el.className || "") + " " + String((el.parentElement && el.parentElement.className) || ""); return NOTEC.test(c); }
  const tlen = (n) => (n.textContent || "").replace(/\s+/g, " ").trim().length;
  function hasBigBlockChild(el) {
    for (const c of el.children) {
      if (INLINE.test(c.tagName)) continue;
      if (tlen(c) >= MIN) return true;
    }
    return false;
  }
  // 押せる部品（属性で分かるもの＋マウスの形が指＝押すと動く行・カード）
  const INTSEL = "button,a,label,summary,select,[role=button],[role=tab],[role=link],[data-onclick],[onclick],[data-act],tr[tabindex]";
  function clickable(el) {
    if (el.matches(INTSEL)) return true;
    if (el.hasAttribute("data-rdcl") || el.classList.contains("nnc")) return false; // 前の層の「2行でたたむ」の指の形（押すと開くだけ）
    try { if (getComputedStyle(el).cursor === "pointer") { const p = el.parentElement; return !p || getComputedStyle(p).cursor !== "pointer"; } } catch (e) { /* 無視 */ }
    return false;
  }
  function hostOf(el) {
    let e = el.parentElement, top = null;
    while (e && e !== D.body) {
      if (e.matches(INTSEL)) return e;
      try { if (getComputedStyle(e).cursor === "pointer") top = e; else if (top) return top; } catch (x) { /* 無視 */ }
      e = e.parentElement;
    }
    return top;
  }
  // 長い文字の子が1つだけで、ほかが短い（見出しの太字＋説明）なら、説明の子だけを候補にする（見出しは残す）
  function mainChild(el) {
    const L = tlen(el); let big = null, n = 0;
    for (const c of el.children) { if (tlen(c) >= MIN) { big = c; n++; } }
    if (n === 1 && L - tlen(big) >= 4 && !big.matches(INT) && !big.querySelector(INT)) {
      const first = el.firstElementChild;
      if (L - tlen(big) < L * 0.3) return big;
      if (first && first !== big && /^(B|STRONG)$/.test(first.tagName) && tlen(first) <= 60) return big; // 太字の題は残す
    }
    return null;
  }
  // 押せる部品のある葉の中の、長い地の文（テキストノード）を span で包んで候補にする（中身は同じ・戻すときは包みを外す）
  function wrapText(el, out, inInt) {
    for (const n of Array.from(el.childNodes)) {
      if (n.nodeType !== 3) continue;
      const t = n.data.replace(/\s+/g, " ").trim();
      if (t.length < MIN || jpRatio(t) < 0.3 || !/。/.test(t)) continue;
      const sp = D.createElement("span"); sp.setAttribute("data-zsw", "1");
      el.insertBefore(sp, n); sp.appendChild(n);
      out.push({ el: sp, inInt });
    }
  }
  function collect(root, out, inInt) {
    for (const c of root.children) {
      const tn = c.tagName;
      if (tn === "SCRIPT" || tn === "STYLE" || tn === "TEMPLATE" || tn === "svg" || tn === "SVG" || tn === "NOSCRIPT" || tn === "IMG") continue;
      if (c.hasAttribute("data-zs")) continue;
      const L = tlen(c);
      if (L < MIN) { if (L >= 14 && API.sw.hint && shortHint(c)) out.push({ el: c, inInt: inInt || clickable(c), hint: 1 }); continue; }
      if (c.matches(EXCL)) continue;
      if (c.hidden) continue;
      const intHere = inInt || clickable(c);
      if (hasBigBlockChild(c)) { collect(c, out, intHere); continue; }
      if (c.querySelector(INT)) { collectInline(c, out, intHere); continue; }
      if (headish(c)) continue;
      const mc = mainChild(c);
      if (!mc && rowish(c)) continue;
      out.push({ el: mc || c, inInt: intHere });
    }
  }
  // 1行の使い方のひとこと：説明の札の付いた要素か「。」で終わる文で、押し方・できることを言うだけのもの（いまの状態・数字・注意を言う文は残す）
  const HOWTO = /(押すと|押して|選ぶと|入れると|開くと|乗せると|できます|見られます|使います|まとめています|出します|出ます|ましょう|ください|になります)/;
  const STATE = /まだ|ありません|いません|済み|未|いま|現在|中です|しました|でした|です（|件|社|か国/;
  function shortHint(c) {
    if (c.hidden || c.matches(EXCL) || c.querySelector(INT) || c.closest("#rdjny,.rd-hero,[data-zs],table,select")) return false;
    if (/^(B|STRONG|H1|H2|H3|H4|H5|LABEL|BUTTON|A|LI|TD|TH|SUMMARY|EM|I)$/.test(c.tagName)) return false;
    for (const k of c.children) if (!INLINE.test(k.tagName)) return false;
    const t = norm(c.textContent);
    if (/[0-9０-９]/.test(t) || WARN.test(t) || STATE.test(t) || !HOWTO.test(t) || jpRatio(t) < 0.5) return false;
    if (!(NOTEC.test(String(c.className || "")) || /。$/.test(t))) return false;
    return !headish(c);
  }
  function collectInline(el, out, inInt) {
    if (el.hasAttribute("data-zsf") || el.hasAttribute("data-zsw")) { out.push({ el, inInt }); return; }
    wrapText(el, out, inInt);
    for (const c of el.children) {
      if (c.hasAttribute("data-zs") || c.matches(EXCL)) continue;
      if (c.hasAttribute("data-zsw")) { if (!out.some((x) => x.el === c)) out.push({ el: c, inInt }); continue; }
      if (tlen(c) < MIN) continue;
      if (c.matches(INT)) continue;
      const ii = inInt || clickable(c);
      if (c.querySelector(INT)) { collectInline(c, out, ii); continue; }
      if (headish(c)) continue;
      out.push({ el: mainChild(c) || c, inInt: ii });
    }
  }
  const vis = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
  /* 22.27（12/23）：先に全部測ってから、まとめて付ける。前は、印を1つ付けるたびに「見えているか・字・字の大きさ」を測り直し、そのたびに画面全体の配置を計算し直していて、「困ったとき」を開くと約10秒固まっていた。
     付ける印・要点の中身は前と同じ。22.07（畳まない・html.z7u）の時だけ、先に測った数を使う（印を付けても見え方が変わらないため）。V103ZS_PRE=false で前の動き */
  let PRE = null;
  const preOne = (el, inInt) => {
    if (!PRE || PRE.has(el)) return;
    try {
      const o = { v: vis(el), t: null, cs: null, host: undefined }, c = getComputedStyle(el);
      o.cs = { display: c.display, fontSize: c.fontSize, fontWeight: c.fontWeight };
      if (o.v && !el.hasAttribute("data-zsf") && !el.hasAttribute("data-zsh")) o.t = el.innerText;
      if (inInt) o.host = hostOf(el);
      PRE.set(el, o);
    } catch (e) { /* 測れない物は、その場で測る */ }
  };
  const pGet = (el) => (PRE ? PRE.get(el) : undefined);
  const pVis = (el) => { const o = pGet(el); return o ? o.v : vis(el); };
  const pTxt = (el) => { const o = pGet(el); return o && o.t != null ? o.t : el.innerText; };
  const pCs = (el) => { const o = pGet(el); return o ? o.cs : getComputedStyle(el); };
  const pHost = (el) => { const o = pGet(el); return o && o.host !== undefined ? o.host : hostOf(el); };
  function secOf(el) { let e = el; while (e && e.parentElement && !/^(well|dw)$/.test(e.parentElement.id || "") && !e.parentElement.classList.contains("main")) e = e.parentElement; return e; }

  /* ───── 畳む・開く・戻す ───── */
  const ICO_I = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 7.2v4.2M8 4.6v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function sumFor(el) { const p = el.nextElementSibling; return p && p.classList && p.classList.contains("zs-sum") && p.hasAttribute("data-zs") ? p : null; }
  function fold(el, s, kind, keep) {
    if (kind === "part") { if (!partFold(el, keep || [])) { if (el.getAttribute("data-zsf") === "part") unfold(el); return false; } s = ""; }
    let sm = sumFor(el);
    if (sm && sm.getAttribute("data-zs") === kind && sm.__zsS === s && el.getAttribute("data-zsf") === kind) return false;
    if (!sm) {
      sm = D.createElement(INLINE.test(el.tagName) && pCs(el).display === "inline" ? "span" : "div");
      sm.className = "zs-sum";
      sm.innerHTML = '<span class="zs-st"></span><button type="button" class="zs-i" data-zsi="1" aria-expanded="false" aria-label="くわしく（説明の全文を開く）" title="くわしく">' + ICO_I + '<span class="zs-il" aria-hidden="true"></span></button>';
      try { const cs = pCs(el); sm.style.fontSize = cs.fontSize; if (+cs.fontWeight >= 700) sm.style.fontWeight = "700"; } catch (e) { /* 無視 */ }
      el.parentNode.insertBefore(sm, el.nextSibling);
      cnt("fold");
    }
    sm.setAttribute("data-zs", kind);
    sm.__zsS = s;
    const st = sm.querySelector(".zs-st"); if (st.getAttribute("data-zst") !== s) st.setAttribute("data-zst", s); // 文字は CSS の ::before で出す（DOM の文字に入れない＝ほかの層の数えに入らない）
    if (kind === "dup") sm.querySelector(".zs-i").setAttribute("aria-label", "同じ説明がこの上にもあります（開く）");
    if (kind === "hint") sm.querySelector(".zs-i").setAttribute("aria-label", "使い方のひとことを開く");
    if (kind === "part") sm.querySelector(".zs-i").setAttribute("aria-label", "説明の残りを開く");
    if (el.getAttribute("data-zsf") !== kind) el.setAttribute("data-zsf", kind);
    // 前の層の「続きを読む」（2行でたたむ）は、ⓘ が同じ役をするので隠す（開いたときは全文）
    const nx = sm.nextElementSibling;
    if (el.hasAttribute("data-rdcl") && nx && nx.classList.contains("rd-more") && !nx.hasAttribute("data-zsh")) nx.setAttribute("data-zsh", "1");
    return true;
  }
  const sentRe = /[^。！？]*[。！？]+[）」』】]?|[^。！？]+$/g;
  function unwrapP(el) { $$("[data-zsp]", el).forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } }); }
  function partFold(el, keep) {
    const raw = el.textContent || "";
    if (el.getAttribute("data-zsf") === "part" && el.__zsH === raw && el.querySelector("[data-zsp]")) return true;
    unwrapP(el);
    const kf = keep.map(flat);
    const hide = [];
    let m; sentRe.lastIndex = 0;
    while ((m = sentRe.exec(raw))) { if (!m[0]) { sentRe.lastIndex++; continue; } const fl = flat(m[0]); if (!fl) continue; if (!kf.some((k) => k === fl || k.indexOf(fl) >= 0 || fl.indexOf(k) >= 0)) hide.push([m.index, m.index + m[0].length]); }
    if (!hide.length) return false;
    // テキストノードを順に見て、隠す範囲を span で包む（後ろから）
    const nodes = []; const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT); let off = 0;
    while (tw.nextNode()) { const n = tw.currentNode; nodes.push([n, off]); off += n.data.length; }
    for (let h = hide.length - 1; h >= 0; h--) {
      const [a, b] = hide[h];
      for (let i = nodes.length - 1; i >= 0; i--) {
        const [n, o] = nodes[i]; const e = o + n.data.length;
        if (e <= a || o >= b || !n.parentNode) continue;
        if (n.parentNode.closest && n.parentNode.closest("button,a,[data-zs]")) continue;
        let mid = n; const s0 = Math.max(a, o) - o, e0 = Math.min(b, e) - o;
        if (e0 < mid.data.length) mid.splitText(e0);
        if (s0 > 0) mid = mid.splitText(s0);
        if (!mid.data.trim()) continue;
        const sp = D.createElement("span"); sp.setAttribute("data-zsp", "1");
        mid.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
      }
    }
    el.__zsH = el.textContent;
    cnt("part");
    return !!el.querySelector("[data-zsp]");
  }
  function unfold(el) {
    if (el.getAttribute("data-zsf") === "part") unwrapP(el);
    const sm = sumFor(el); if (sm) sm.remove();
    el.removeAttribute("data-zsf"); el.removeAttribute("data-zsopen");
    const nx = el.nextElementSibling; if (nx && nx.classList.contains("rd-more")) nx.removeAttribute("data-zsh");
  }
  function hideInInt(el, t) {
    // 押せる部品の中の説明は、その部品の title へ（ボタンの中にボタンは置けない）
    const host = hostOf(el);
    if (!host) return false;
    if (!host.hasAttribute("data-zsot")) host.setAttribute("data-zsot", host.getAttribute("title") || "");
    const base = host.getAttribute("data-zsot");
    const want = base && base.indexOf(t) >= 0 ? base : norm((base ? base + "\n" : "") + t);
    if (host.getAttribute("title") !== want) host.setAttribute("title", want);
    if (!el.hasAttribute("data-zsh")) { el.setAttribute("data-zsh", "1"); cnt("hideInt"); }
    return true;
  }
  // 押せる行・カードそのものの長い文：後ろの説明（（…）か「。」の後ろ）だけを見せずに title へ。説明は最後の文字のかたまりの中にあるときだけ
  function tailHide(el, t) {
    if (el.querySelector("[data-zsw][data-zsh]")) return true;
    if (t.length < 50) return false;
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
    let last = null; while (tw.nextNode()) last = tw.currentNode;
    if (!last || last.parentNode.closest("[data-zs]")) return false;
    if (el.matches("a,button,[role=button],[role=link],label,summary") || last.parentNode.closest("a,button,[role=button],[role=link]")) return false; // リンク・ボタンの文字は短くしない
    const d = last.data;
    let i = -1;
    const m = /（[^（）]{12,}）\s*$/.exec(d);
    if (m) i = m.index;
    if (i < 6) return false;
    const tail = d.slice(i);
    if (WARN.test(tail) || /[0-9０-９]/.test(tail) || d.slice(0, i).trim().length < 6) return false;
    const rest = last.splitText(i);
    const sp = D.createElement("span"); sp.setAttribute("data-zsw", "1"); sp.setAttribute("data-zsh", "1");
    rest.parentNode.insertBefore(sp, rest); sp.appendChild(rest);
    if (!el.hasAttribute("data-zsot")) { const o = el.getAttribute("title") || ""; el.setAttribute("data-zsot", o); el.setAttribute("title", o && o.indexOf(t) >= 0 ? o : norm((o ? o + " " : "") + t)); }
    cnt("tail");
    return true;
  }
  // 決まった形の説明（言い換えではなく、まるごと ⓘ へ）：[セレクタ, 1行の要点]
  const SPEC_FOLD = [
    ["ul.v88ul", ""],                       // AI商社マンからの提案の箇条書き（見出しの文で足りる）
  ];

  // 決まった形の要点：[セレクタ, (要素, 文) => 1行の要点 か null]
  const SPEC_SUM = [
    // 書類・規制の「出どころ：（長い名前）確認済み 日付」→「出どころ：最初の名前 ✓確認済み」（要確認の出どころはそのまま見せる）
    [".v85doc-ri > span, .v92o-pts span, .v92o-pts div", (el, t) => {
      const m = /^(?:ほかの)?出どころ：\s*(.+?)\s*確認済み\s*\d{4}-\d{2}-\d{2}/.exec(t);
      if (!m || /要確認/.test(t) || t.length < 34) return null;
      const name = cut(m[1].split(/[\s「（『]/)[0] || m[1], 16);
      return "出どころ：" + name + " ✓確認済み " + (/(\d{4}-\d{2}-\d{2})\s*$/.exec(t) || /確認済み\s*(\d{4}-\d{2}-\d{2})/.exec(t) || ["", ""])[1];
    }],
  ];

  /* ───── 1回の見直し ───── */
  let busy = false;
  function sectionsOf(roots) {
    const L = [];
    roots.forEach((r) => { Array.from(r.children).forEach((c) => { if (c.classList.contains("stage")) { const w = c.querySelector("#well"); if (w) L.push(...Array.from(w.children)); } else L.push(c); }); });
    return L;
  }
  function foldPass(roots) { try { foldPass0(roots); } finally { PRE = null; } }
  function foldPass0(roots) {
    const cands = [];
    roots.forEach((r) => collect(r, cands, false));
    if (W.V103ZS_PRE !== false && H.classList.contains("z7u")) {
      PRE = new Map();
      SPEC_FOLD.forEach(([sel]) => roots.forEach((r) => $$(sel, r).forEach((el) => preOne(el))));
      if (API.sw.src) SPEC_SUM.forEach(([sel]) => roots.forEach((r) => $$(sel, r).forEach((el) => preOne(el))));
      cands.forEach((c) => preOne(c.el, c.inInt));
    }
    const wantF = new Set();
    // 決まった形
    SPEC_FOLD.forEach(([sel, s]) => roots.forEach((r) => $$(sel, r).forEach((el) => {
      if (el.closest("[data-zs]") || el.querySelector(INT)) return;
      if (!el.hasAttribute("data-zsf") && !pVis(el)) return;
      fold(el, s, "dup"); wantF.add(el);
    })));
    if (API.sw.src) SPEC_SUM.forEach(([sel, fn]) => roots.forEach((r) => $$(sel, r).forEach((el) => {
      if (el.closest("[data-zs]") || el.querySelector(INT) || wantF.has(el)) return;
      if (!el.hasAttribute("data-zsf") && !pVis(el)) return;
      const t = norm(el.hasAttribute("data-zsf") ? el.textContent : pTxt(el));
      const sm = fn(el, t);
      if (sm == null || sm.length >= t.length - 8) return;
      fold(el, sm, "dict"); wantF.add(el);
    })));
    cellPass(roots, wantF);
    // 前の段の文字（重なりを見つけるため）
    const secs = sectionsOf(roots), secIx = new Map(), secTxt = [];
    secs.forEach((c, i) => { secIx.set(c, i); secTxt[i] = null; });
    const corpusBefore = (i) => { let s = ""; for (let j = 0; j < i; j++) { if (secTxt[j] == null) { try { secTxt[j] = vis(secs[j]) ? flat(secs[j].innerText) : ""; } catch (e) { secTxt[j] = ""; } } s += secTxt[j] + "|"; } return s; };
    const seen = [];
    for (const { el, inInt, hint } of cands) {
      try {
        if (wantF.has(el)) continue;
        { const td = el.closest && el.closest("td"); if (td && wantF.has(td)) continue; }
        if (hint) {
          const th = norm(el.textContent);
          if (!inInt && (el.hasAttribute("data-zsf") || pVis(el)) && !WARN.test(th)) { fold(el, "", "hint"); wantF.add(el); }
          continue;
        }
        const folded = el.hasAttribute("data-zsf");
        if (!folded && !el.hasAttribute("data-zsh") && !pVis(el)) continue;
        const t = folded || el.hasAttribute("data-zsh") ? norm(el.textContent) : norm(pTxt(el));
        if (t.length < MIN) continue;
        if (KEEP.test(t)) { if (el.hasAttribute("data-zsf")) unfold(el); continue; }
        if (jpRatio(t) < 0.3) continue; // 外国語の本文（やりとり・資料の見本）は中身そのもの
        if (!API.sw.v103 && el.closest("[class*=v103],[data-v103]")) continue;
        const raw = flat(t), f = raw.replace(/[0-9０-９]+/g, "#");
        const sec = secOf(el), cls = String(el.className || el.tagName);
        // 同じ説明の繰り返し：前の段に同じ文がある／同じ段でも種類の違う行に同じ文がある → 2回目からは ⓘ だけ
        let dup = false;
        if (API.sw.dup && !inInt && !WARN.test(t)) {
          dup = seen.some((x) => (x.sec !== sec || x.cls !== cls) && (!NUM.test(t) || !x.el.hasAttribute("data-zsf")) && (x.f === f || (x.f.length > f.length && x.f.indexOf(f) >= 0)));
          const si = secIx.has(sec) ? secIx.get(sec) : -1;
          if (!dup && si > 0) {
            const cp = corpusBefore(si);
            dup = cp.indexOf(raw) >= 0;
            if (!dup && /／/.test(t)) { const segs = raw.split("／").filter((x) => x.length >= 6); dup = segs.length >= 2 && segs.every((x) => cp.indexOf(x) >= 0); }
          }
          if (!dup && /／/.test(t)) {
            const segs = raw.split("／").filter((x) => x.length >= 6);
            const all = seen.filter((x) => x.sec === sec && x.cls !== cls && (!NUM.test(t) || !x.el.hasAttribute("data-zsf"))).map((x) => x.raw).join("|");
            dup = segs.length >= 2 && segs.every((x) => all.indexOf(x) >= 0);
          }
          if (!dup && /。.+/.test(t)) {
            const ss = splitS(t).map(flat).filter((x) => x.length >= 10);
            if (ss.length >= 2) {
              const all = (si > 0 ? corpusBefore(si) : "") + "|" + seen.filter((x) => x.sec !== sec || x.cls !== cls).map((x) => x.raw).join("|");
              const hit = ss.filter((x) => all.indexOf(x.replace(/。$/, "")) >= 0).reduce((a, x) => a + x.length, 0);
              dup = hit >= raw.length * 0.7;
            }
          }
        }
        seen.push({ f, sec, cls, raw, el });
        if (inInt) {
          const host = pHost(el);
          if (host && (noteC(el) || subC(el)) && !WARN.test(t) && !NUM.test(t) && t.length >= 24 && tlen(host) - t.length >= 4) hideInInt(el, t);
          else tailHide(el, t);
          continue;
        }
        let sm = null;
        if (dup) sm = { s: "", kind: "dup" };
        else { CUR_EL = el; CUR_CTX = null; NUMDUP = false; sm = summaryOf(t, isExp(el, t) ? "exp" : ""); }
        if (!sm) { if (folded) unfold(el); continue; }
        fold(el, sm.s, sm.kind, sm.keep);
        if (NUMDUP) { if (!el.hasAttribute("data-zsnd")) el.setAttribute("data-zsnd", "1"); } else if (el.hasAttribute("data-zsnd")) el.removeAttribute("data-zsnd");
        wantF.add(el);
      } catch (e) { err("fold", e); }
    }
    // 前に畳んだのに、もう当たらないもの（中身が変わった・短くなった）は戻す
    roots.forEach((r) => $$("[data-zsf]", r).forEach((el) => { if (!wantF.has(el)) unfold(el); }));
    // 迷子の要点（元の文が描き直しで消えた）を消す
    roots.forEach((r) => $$(".zs-sum[data-zs]", r).forEach((sm) => { const n = sm.hasAttribute("data-zsin") ? sm.parentElement : sm.previousElementSibling; if (!n || !n.hasAttribute("data-zsf")) sm.remove(); }));
  }

  /* ───── 決まった所の引き算 ───── */
  function special(k) {
    // 見出しの下の用語の案内：見出しの「？」と同じ説明 → 用語集のボタンだけ小さく残す
    $$(".rd-hero p.k-termhint.k-hint2, .well > p.k-termhint.k-hint2, section.k-termhint p.k-termhint").forEach((p) => { if (!p.hasAttribute("data-zsth")) p.setAttribute("data-zsth", "1"); });
    // 見出しの上の場所の札が見出しと同じ文字（二重の見出し）→ 札の最後だけ隠す
    $$(".rd-hero .k-bc .k-bcc").forEach((c) => {
      const h = c.closest(".rd-hero").querySelector("h1");
      if (h && norm(h.textContent) === norm(c.textContent)) { if (!c.hasAttribute("data-zsh")) c.setAttribute("data-zsh", "1"); const sp = c.previousElementSibling; if (sp && sp.classList.contains("k-bcsep") && !sp.hasAttribute("data-zsh")) sp.setAttribute("data-zsh", "1"); }
    });
    // 版の帯：「刷新版」だけ（全文は title）。今の版を開くリンクは残す
    const bd = D.getElementById("rdbadge");
    if (bd && !bd.hasAttribute("data-zsbd")) {
      const tn = Array.from(bd.childNodes).find((n) => n.nodeType === 3 && /刷新版/.test(n.data));
      if (tn) { bd.setAttribute("data-zsbd", tn.data); if (!bd.title) { bd.title = tn.data; bd.setAttribute("data-zsbt", "1"); } tn.data = "刷新版 "; }
    }
  }
  function unspecial() {
    $$("[data-zsth]").forEach((p) => p.removeAttribute("data-zsth"));
    $$("[data-zsh]").forEach((p) => p.removeAttribute("data-zsh"));
    $$("[data-zsot]").forEach((h) => { const o = h.getAttribute("data-zsot"); if (o) h.setAttribute("title", o); else h.removeAttribute("title"); h.removeAttribute("data-zsot"); });
    const bd = D.getElementById("rdbadge");
    if (bd && bd.hasAttribute("data-zsbd")) { const tn = Array.from(bd.childNodes).find((n) => n.nodeType === 3 && /刷新版/.test(n.data)); if (tn) tn.data = bd.getAttribute("data-zsbd"); if (bd.hasAttribute("data-zsbt")) { bd.removeAttribute("title"); bd.removeAttribute("data-zsbt"); } bd.removeAttribute("data-zsbd"); }
    $$("[data-zst]").forEach((x) => { if (x.textContent === x.getAttribute("data-zsv")) x.textContent = x.getAttribute("data-zst"); x.removeAttribute("data-zst"); x.removeAttribute("data-zsv"); });
  }

  /* ───── 引き算の2回目（2026-11-29 まとめ役の決め ①〜⑤） ───── */
  const TOG_OPEN = new Set(); // 開いた札（画面のキー＋種類）
  function togBtn(host, kind, label, before) {
    let t = host.querySelector(':scope > .zs-ftog[data-zsi2="' + kind + '"]');
    if (!t) {
      t = D.createElement("button"); t.type = "button"; t.className = "zs-ftog"; t.setAttribute("data-zs", "tog"); t.setAttribute("data-zsi2", kind);
      if (before) host.insertBefore(t, before); else host.insertBefore(t, host.firstChild);
    }
    if (t.getAttribute("data-zt") !== label) t.setAttribute("data-zt", label);
    return t;
  }
  function togState(host, t, key, defOpen, what) {
    const open = TOG_OPEN.has(key) ? true : (TOG_OPEN.has("!" + key) ? false : defOpen);
    const v = open ? "open" : "shut";
    if (host.getAttribute("data-zsc") !== v) host.setAttribute("data-zsc", v);
    if (host.getAttribute("data-zsck") !== key) host.setAttribute("data-zsck", key);
    if (t.getAttribute("aria-expanded") !== String(open)) t.setAttribute("aria-expanded", String(open));
    const al = what + (open ? "をとじる" : "を開く");
    if (t.getAttribute("aria-label") !== al) t.setAttribute("aria-label", al);
  }
  // ① はじめの設定（6つの手順）：説明の文なしの札1行。現在地バーのある画面では畳んだ形（「はじめの設定 5/6 ▸」で開く）。6つのボタンはそのまま
  function flowPass(k) {
    if (!API.sw.flow) return;
    const jny = D.getElementById("rdjny"), hasJ = !!(jny && vis(jny));
    $$(".k92c-flow").forEach((f) => {
      if (f.closest("[data-zs]") || !f.querySelector(".k92c-sts")) return;
      const fl = f.querySelector(".k92c-fl");
      const lab = norm(fl ? fl.textContent : "はじめの設定");
      const t = togBtn(f, "flow", lab);
      togState(f, t, k + "|flow", !hasJ, "はじめの設定（6つの手順）");
    });
  }
  // ④「AIはこの資料をこう理解しました」：見出し1行＋「くわしく」で開く（中身は消さない）
  function aiSumPass(k) {
    if (!API.sw.aisum) return;
    $$("#well .c").forEach((c) => {
      const h = c.querySelector(":scope > h3");
      if (!h || !/^AIはこの資料をこう理解しました/.test(norm(h.textContent))) return;
      const t = togBtn(c, "sec", "くわしく", h.nextSibling);
      togState(c, t, k + "|aisum", false, "AIの読み取りの要約");
    });
  }
  // ② 表のセルの長い根拠の文（「／」で区切った文）：最初のかたまりだけ見せ、残りは ⓘ（数字の決まりの例外。点数・税率・金額の列は短いので触らない）
  function cellPass(roots, wantF) {
    if (!API.sw.cell) return;
    roots.forEach((r) => $$("table td", r).forEach((td) => {
      try {
        if (td.closest("[data-zs],[data-zskeep],#rdjny")) return;
        if (td.getAttribute("data-zsf") === "part" && td.querySelector(":scope > [data-zsp]")) { wantF.add(td); return; }
        const L = tlen(td); if (L < 40) return;
        if (td.querySelector("button,a,input,select,textarea,[role=button]")) return;
        if (!td.getClientRects().length) return;
        const raw = td.textContent || "";
        if (KEEP.test(raw) || WARN.test(raw)) return;
        const cutAt = raw.indexOf("／"); if (cutAt < 6 || raw.length - cutAt < 16) return;
        // 区切りのある、td の直下のテキストノードを探す
        let off = 0, hit = null;
        for (const n of Array.from(td.childNodes)) { const len = (n.textContent || "").length; if (off + len > cutAt) { hit = n; break; } off += len; }
        if (!hit || hit.nodeType !== 3) return;
        const rest = hit.splitText(cutAt - off);
        const sp = D.createElement("span"); sp.setAttribute("data-zsp", "1");
        td.insertBefore(sp, rest);
        let n = rest; while (n) { const nx = n.nextSibling; sp.appendChild(n); n = nx; }
        td.setAttribute("data-zsf", "part");
        const sm = D.createElement("span"); sm.className = "zs-sum"; sm.setAttribute("data-zs", "part"); sm.setAttribute("data-zsin", "1");
        sm.innerHTML = '<span class="zs-st" data-zst=""></span><button type="button" class="zs-i" data-zsi="1" aria-expanded="false" aria-label="根拠の残りを開く" title="くわしく">' + ICO_I + '<span class="zs-il" aria-hidden="true"></span></button>';
        td.appendChild(sm);
        wantF.add(td); cnt("cell");
      } catch (e) { err("cell", e); }
    }));
  }
  // ⑤ 長いボタンの後ろの（…）は title へ（主な文字は変えない）。数字・注意の入った（…）、同じ主な文字で（…）だけ違うボタンがあるときは残す
  function btnPass(roots) {
    if (!API.sw.btn) return;
    const btns = []; roots.forEach((r) => btns.push(...$$("button, [role=button]", r)));
    const info = btns.map((b) => {
      if (b.closest("[data-zs],#rdjny,.k92c-sts,[data-zskeep]") || !b.getClientRects().length) return null;
      if (b.querySelector("[data-zsbp]")) return { b, done: 1, main: b.getAttribute("data-zsbm") || "" };
      const t = norm(b.textContent); if (t.length < 14) return null;
      const tw = D.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
      let last = null; while (tw.nextNode()) last = tw.currentNode;
      if (!last) return null;
      const m = /（([^（）]{4,})）\s*$/.exec(last.data);
      if (!m) return null;
      const main = norm(t.slice(0, t.lastIndexOf("（")));
      return { b, last, m, main, par: m[1] };
    }).filter(Boolean);
    info.forEach((x) => {
      if (x.done) return;
      if (/[0-9０-９]/.test(x.par) || WARN.test(x.par) || x.main.length < 3) return;
      if (info.some((y) => y !== x && y.main === x.main && !y.done && y.par !== x.par)) return; // 同じ主な文字で（…）だけ違う＝見分けに要る
      const rest = x.last.splitText(x.m.index);
      const sp = D.createElement("span"); sp.setAttribute("data-zsw", "1"); sp.setAttribute("data-zsh", "1"); sp.setAttribute("data-zsbp", "1");
      rest.parentNode.insertBefore(sp, rest); sp.appendChild(rest);
      x.b.setAttribute("data-zsbm", x.main);
      if (!x.b.hasAttribute("data-zsot")) { const o = x.b.getAttribute("title") || ""; x.b.setAttribute("data-zsot", o); x.b.setAttribute("title", o && o.indexOf(x.par) >= 0 ? o : norm((o ? o + " " : "") + x.main + "（" + x.par + "）")); }
      cnt("btn");
    });
  }
  // Ver.1 の言い方のまま残っている部品を、刷新版の言い方に（押した後の動きは変えない）
  const RENAME = [["button", "リード有効に戻す", "商談中に戻す"], ["span.p.on", "リード有効", "商談中"]];
  function renamePass(roots) {
    roots.forEach((r) => RENAME.forEach(([sel, from, to]) => $$(sel, r).forEach((e) => {
      if (e.hasAttribute("data-zsrn") || e.children.length || norm(e.textContent) !== from) return;
      e.setAttribute("data-zsrn", e.textContent); e.textContent = to;
      if (!e.title) { e.title = from + "（前の版の言い方）"; e.setAttribute("data-zsrt", "1"); }
      cnt("rename");
    })));
  }
  function unRound2() {
    $$("[data-zsc]").forEach((h) => { h.removeAttribute("data-zsc"); h.removeAttribute("data-zsck"); });
    $$("[data-zsbm]").forEach((b) => b.removeAttribute("data-zsbm"));
    $$("[data-zsrn]").forEach((e) => { e.textContent = e.getAttribute("data-zsrn"); e.removeAttribute("data-zsrn"); if (e.hasAttribute("data-zsrt")) { e.removeAttribute("title"); e.removeAttribute("data-zsrt"); } });
  }

  /* ───── 図（流れ・矢印・じょうご・横棒・リング）───── */
  const FIG = (W.V103zsFig = {}); // 画面ごとの図（logic を足すときはここへ）
  function figIn(host, name, html, where) {
    let f = host.querySelector(':scope > [data-zsd="' + name + '"]') || D.querySelector('[data-zsd="' + name + '"]');
    if (f && f.__zsH === html) return f;
    if (!f) {
      f = D.createElement("div"); f.className = "zs-fig"; f.setAttribute("data-zs", "fig"); f.setAttribute("data-zsd", name);
      if (where === "before") host.parentNode.insertBefore(f, host);
      else if (where === "after") host.parentNode.insertBefore(f, host.nextSibling);
      else if (where === "first") host.insertBefore(f, host.firstChild);
      else host.appendChild(f);
      cnt("fig");
    }
    f.innerHTML = html; f.__zsH = html;
    return f;
  }
  function figPass(k) {
    $$("[data-zsd]").forEach((f) => { if (f.getAttribute("data-zsk") && f.getAttribute("data-zsk") !== k) f.remove(); });
    const fn = FIG[k];
    if (typeof fn === "function") { try { fn(k); } catch (e) { err("fig " + k, e); } }
    $$("[data-zsd]").forEach((f) => { if (!f.getAttribute("data-zsk")) f.setAttribute("data-zsk", k); });
  }

  /* ───── 画面ごとの図（数字はその画面に出ている数をそのまま使う。見つからなければ図を出さない） ───── */
  const SC = { "コンタクト中": "#8FA3BF", "商談中": "#1F6FD1", "サンプル出荷": "#14A3A3", "見積提示": "#7B4BD6", "契約交渉": "#F57C0F", "取引中": "#14995A", "失注": "#B8C0CC" };
  const widths = (f) => { $$("[data-zw]", f).forEach((i) => { const v = i.getAttribute("data-zw"); if (i.style.width !== v) i.style.width = v; }); $$("[data-zc]", f).forEach((i) => { const v = i.getAttribute("data-zc"); if (i.tagName === "I") i.style.background = v; i.style.setProperty("--zc", v); }); };
  const killFig = (name) => { const f = D.querySelector('[data-zsd="' + name + '"]'); if (f) f.remove(); };
  const wellTxt = () => { const w = D.getElementById("well"); return w ? w.innerText || "" : ""; };
  const ICO = {
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>',
    arr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };
  // 案件（一覧）：ステータスの件数 → 1本の積み上げの横棒（押す部品はそのまま下に）
  FIG["dash:home"] = () => {
    const box = D.querySelector("#well .k-stchips");
    if (!box) return killFig("home-st");
    const it = $$(".k-stc", box).map((b) => ({ l: b.getAttribute("data-kclst") || norm(b.firstChild && b.firstChild.textContent), n: parseInt((b.querySelector("b") || {}).textContent, 10) || 0 }));
    const tot = it.reduce((s, x) => s + x.n, 0);
    if (!tot) return killFig("home-st");
    const on = it.filter((x) => x.n > 0);
    const lab = "ステータスの内訳（" + tot + "件）：" + on.map((x) => x.l + " " + x.n + "件").join("・");
    const html = '<div class="zs-stack" role="img" aria-label="' + esc(lab) + '" title="' + esc(lab) + '">' + on.map((x) => '<i data-zw="' + (x.n / tot * 100).toFixed(2) + '%" data-zc="' + (SC[x.l] || "#1F6FD1") + '"></i>').join("") + "</div>";
    const f = figIn(box, "home-st", html, "before");
    f.classList.add("zs-fig-slim"); widths(f);
  };
  // AIバイヤー開拓：候補 → 連絡した → 返信 → 商談が進む → 見積・契約 のじょうご（数はこの画面の「開拓・商談のサマリー」「最新のリスト」と同じ）
  FIG.db = () => {
    const t = wellTxt();
    const g = (re) => { const m = re.exec(t); return m ? parseInt(m[1], 10) : null; };
    const S = [["候補（リスト）", g(/最新のリスト：\s*(\d+)\s*件/)], ["連絡した", g(/連絡した相手\s*\n?\s*(\d+)\s*社/)], ["返信が届いた", g(/返信が届いた相手\s*\n?\s*(\d+)\s*社/)], ["商談が進む", g(/商談が進んでいる相手\s*\n?\s*(\d+)\s*社/)], ["見積・契約", g(/見積・契約の段階\s*\n?\s*(\d+)\s*社/)]].filter((x) => x[1] != null);
    const h2 = $$("#well h2").find((h) => /^開拓・商談のサマリー/.test(norm(h.textContent)));
    if (S.length < 3 || !h2) return killFig("db-fun");
    const mx = Math.max(...S.map((x) => x[1]), 1);
    const lab = "バイヤーの段階：" + S.map((x) => x[0] + " " + x[1]).join(" → ");
    const html = '<div class="zs-fig-h" data-zt="バイヤーの段階（じょうご）" aria-hidden="true"></div><ol class="zs-fun" role="img" aria-label="' + esc(lab) + '">' + S.map((x) => '<li><span data-zt="' + esc(x[0]) + '"></span><span class="zs-fb"><i data-zw="' + Math.max(2, x[1] / mx * 100).toFixed(1) + '%"></i></span><b data-zt="' + x[1] + (x[0] === "候補（リスト）" ? "件" : "社") + '"></b></li>').join("") + "</ol>";
    const host = h2.closest(".rd-ch") || h2;
    const f = figIn(host, "db-fun", html, "after"); widths(f);
  };
  // 書類をつくる：書類どうしの関係（見積 → PI → 請求書・梱包明細 → 船積の指示）
  FIG["ops:doc"] = () => {
    const at = D.querySelector("#well .v85doc") || D.querySelector("#well #uxsec");
    if (!at) return killFig("doc-map");
    const n = (a, b) => '<div class="zs-dn"><span data-zt="' + a + '"></span><small data-zt="' + b + '"></small></div>';
    const html = '<div class="zs-fig-h">' + ICO.doc.replace("<svg", '<svg width="16" height="16"') + '<span data-zt="書類のつながり（左から順に作ります）"></span></div><div class="zs-docmap" role="img" aria-label="書類のつながり：見積書 → PI（見積送り状） → インボイス（請求書）とパッキングリスト（梱包明細） → 船積依頼書（S/I）">' +
      n("見積書", "Quotation") + '<span class="zs-da">' + ICO.arr + "</span>" + n("PI", "見積送り状") + '<span class="zs-da">' + ICO.arr + '</span><div class="zs-dpair">' + n("インボイス", "請求書・CI") + n("パッキングリスト", "梱包明細・PL") + '</div><span class="zs-da">' + ICO.arr + "</span>" + n("船積依頼書", "船積の指示・S/I") + "</div>";
    figIn(at, "doc-map", html, "before");
  };
  // 販売先国の選定：配点の文 → 4つの観点の横棒（数は文の中の配点そのまま）
  FIG.cty = () => {
    const p = $$("#well p, #well div").find((e) => /^評価の配点：/.test(norm(e.textContent)) && !e.closest("[data-zs]"));
    const m = p && /市場性\s*(\d+)\s*／\s*規制\s*(\d+)\s*／\s*競合\s*(\d+)\s*／\s*STANDAGE拠点\s*(\d+)/.exec(p.textContent || "");
    if (!m) return killFig("cty-pt");
    const it = [["市場性", +m[1], "#1F6FD1"], ["規制", +m[2], "#14995A"], ["競合", +m[3], "#7B4BD6"], ["拠点", +m[4], "#F57C0F"]];
    const tot = it.reduce((s, x) => s + x[1], 0) || 100;
    const lab = "評価の配点（" + tot + "点満点）：" + it.map((x) => x[0] + " " + x[1]).join("・");
    const html = '<div class="zs-fig-h" data-zt="評価の配点（' + tot + '点満点）" aria-hidden="true"></div><div class="zs-stack" role="img" aria-label="' + esc(lab) + '">' + it.map((x) => '<i data-zw="' + (x[1] / tot * 100).toFixed(2) + '%" data-zc="' + x[2] + '"></i>').join("") + '</div><div class="zs-lg">' + it.map((x) => '<span data-zc="' + x[2] + '" data-zt="' + esc(x[0]) + " " + x[1] + '"></span>').join("") + "</div>";
    const host = sumFor(p) || p;
    const f = figIn(host, "cty-pt", html, "before"); widths(f);
  };
  // 規制を調べる：STEP 03 の確かめの進み（V103STEP03 があればその数・無ければ箱の文の数）→ 横棒
  FIG["ops:reg"] = () => {
    const rh = D.querySelector("#well p.v100f-rh");
    if (!rh) return killFig("reg-bar");
    let done = null, total = null;
    try { if (typeof W.V103STEP03 === "function") { const S = W.V103STEP03(); if (S && S.total) { done = S.done; total = S.total; } } } catch (e) { /* 無視 */ }
    if (total == null) { const m = /(\d+)\s*\/\s*(\d+)\s*項目/.exec(rh.textContent || ""); if (m) { done = +m[1]; total = +m[2]; } }
    if (!total) return killFig("reg-bar");
    const pc = Math.round(done / total * 100);
    const html = '<div class="zs-bar" role="img" aria-label="' + esc("STEP 03 の確かめ " + done + "/" + total + "項目（" + pc + "%）") + '"><i data-zw="' + Math.max(pc, 1) + '%"></i></div>';
    const f = figIn(rh, "reg-bar", html, "after"); f.classList.add("zs-fig-slim"); widths(f);
  };

  function restore() {
    $$("[data-zs]").forEach((n) => n.remove());
    $$("[data-zsf]").forEach((el) => { el.removeAttribute("data-zsf"); el.removeAttribute("data-zsopen"); });
    $$("[data-zsp]").forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    $$("[data-zsw]").forEach((sp) => { const p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); sp.remove(); try { p.normalize(); } catch (e) { /* 無視 */ } });
    unspecial();
    unRound2();
    H.classList.remove("zs");
    H.classList.remove("zs-jnyi");
    H.removeAttribute("data-zsk");
  }
  function run() {
    if (busy) return;
    busy = true;
    try {
      API.runs++;
      swSync();
      const k = curKey();
      if (!enabled() || offHere(k) || D.body.classList.contains("locked")) {
        if (H.classList.contains("zs") || D.querySelector("[data-zs],[data-zsf],[data-zsh],[data-zsth],[data-zsbd],[data-zst],[data-zsw],[data-zsp],[data-zsc],[data-zsrn],[data-zsbm]")) restore();
        return;
      }
      if (!H.classList.contains("zs")) H.classList.add("zs");
      if (H.classList.contains("zs-jnyi") === !!API.sw.jny) H.classList.toggle("zs-jnyi", !API.sw.jny);
      if (H.getAttribute("data-zsk") !== k) H.setAttribute("data-zsk", k);
      const roots = [D.querySelector(".main"), D.getElementById("dw")].filter((r) => r && vis(r));
      special(k);
      flowPass(k); aiSumPass(k); renamePass(roots); btnPass(roots);
      if (API.sw.fig) figPass(k);
      foldPass(roots);
    } catch (e) { err("run", e); }
    finally { busy = false; try { if (MO) MO.takeRecords(); } catch (e) { /* 無視 */ } }
  }
  API.run = run;
  API.restore = restore;

  /* ───── ⓘ を押す（開く・とじる） ───── */
  D.addEventListener("click", (e) => {
    const tg = e.target && e.target.closest ? e.target.closest("[data-zsi2]") : null;
    if (tg) {
      e.preventDefault(); e.stopPropagation();
      const host = tg.parentElement, key = host && host.getAttribute("data-zsck");
      if (!key) return;
      const open = host.getAttribute("data-zsc") !== "open";
      if (open) { TOG_OPEN.add(key); TOG_OPEN.delete("!" + key); } else { TOG_OPEN.delete(key); TOG_OPEN.add("!" + key); }
      togState(host, tg, key, open, tg.getAttribute("data-zsi2") === "flow" ? "はじめの設定（6つの手順）" : "AIの読み取りの要約");
      cnt(open ? "open" : "close");
      return;
    }
    const b = e.target && e.target.closest ? e.target.closest("[data-zsi]") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const sm = b.closest(".zs-sum"), el = sm && (sm.hasAttribute("data-zsin") ? sm.parentElement : sm.previousElementSibling);
    if (!el || !el.hasAttribute("data-zsf")) return;
    const open = !el.hasAttribute("data-zsopen");
    if (open) el.setAttribute("data-zsopen", "1"); else el.removeAttribute("data-zsopen");
    sm.classList.toggle("zs-on", open);
    b.setAttribute("aria-expanded", String(open));
    b.setAttribute("title", open ? "とじる" : "くわしく");
    cnt(open ? "open" : "close");
  }, true);

  /* ───── 画面が描き直されるたびに ───── */
  // 往復（描き直し→畳み→描き直し…が 0.6秒おきより速く続く）のときだけ間をあける。ふつうの読み込み（数回の描き直し）はすぐ畳む
  let tm = 0, MO = null, churn = 0, lastFold = 0, lastAt = 0;
  const soon = (ms) => {
    if (tm) return;
    const now = Date.now(), f = API.n.fold || 0;
    churn = f > lastFold && now - lastAt < 600 ? churn + 1 : 0;
    lastFold = f; lastAt = now;
    API.slow = churn >= 8;
    tm = setTimeout(() => { tm = 0; run(); }, ms || (API.slow ? 700 : 160));
  };
  function own(m) {
    const t = m.target;
    if (t && t.nodeType === 1 && t.closest && t.closest("[data-zs]")) return true;
    if (m.type === "childList") {
      const ns = [].concat(Array.from(m.addedNodes), Array.from(m.removedNodes));
      return ns.length > 0 && ns.every((n) => n.nodeType === 1 && n.hasAttribute && n.hasAttribute("data-zs"));
    }
    return false;
  }
  try {
    MO = new MutationObserver((ms) => { if (busy) return; if (ms.every(own)) return; soon(); });
    MO.observe(D.body, { childList: true, subtree: true, characterData: true });
  } catch (e) { err("mo", e); }
  // 切り替え（V103ZS・V103ZS_OFF）を後から変えても効くように、ときどき見る（軽い）
  let last = "";
  setInterval(() => { const s = String(W.V103ZS) + "|" + JSON.stringify(W.V103ZS_OFF || []) + "|" + JSON.stringify(W.V103ZS_SW || {}) + "|" + curKey(); if (s !== last) { last = s; run(); } }, 700);
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => soon(50)); else soon(50);
})();
