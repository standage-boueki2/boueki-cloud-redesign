/* 22.43.1 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.A25UI === false) return;
  const V = (W.A25UI = Object.assign({ v: "22.43.1 ui", sw: true }, W.A25UI && typeof W.A25UI === "object" ? W.A25UI : {}));
  if (V.__on) return;
  V.__on = 1; V.err = null; V.errs = []; V.n = {};
  V.opt = Object.assign({ ask: true, txt: true, live: true }, V.opt || {});
  const on = (k) => V.sw !== false && V.opt[k] !== false, cnt = (k, n) => { V.n[k] = (V.n[k] || 0) + (n || 1); }, err = (k, e) => { V.err = k + ": " + ((e && e.message) || e); if (V.errs.length < 20) V.errs.push(V.err); };
  const min = () => (innerWidth <= 700 ? 17 : 16);
  const lang = () => { try { return I18N.lang || "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  // 文か：句点がある・「〜ます／です／ください」で終わる・※や注意で始まる／英・西は文の終わりの点がある5語以上（No.・Co., Ltd. などの略語の点は数えない）
  const AB = /\b(?:Nos?|Co|Ltd|Inc|Corp|Pte|vs|etc|approx|aprox|incl|excl|max|min|e\.g|i\.e|U\.S|EE\.\s?UU|p\.\s?ej|S\.A|S\.L|Dr|Mr|Ms|Sra?|St|Art|Vol|Rev|Núm)\./gi;
  const END = /(?:ます|です|ません|ました|でした|ください|ましょう|でしょう)[！？!?）)」：:]*$/, TAIL = /\s*[（(][^（）()]*[）)]$/; // 「〜ます（補足）」「〜ください：」も文
  const SEN = (t) => /。/.test(t) || END.test(t) || END.test(t.replace(TAIL, "")) || /^(?:※|⚠|注意|ご注意)/.test(t) || (/[A-Za-z]{2,}/.test(t) && t.split(/\s+/).length >= 5 && /[.!?](?:\s|$)/.test(t.replace(AB, "")));
  const one = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const SEN1 = (t) => SEN(t.replace(/^(?:※|⚠\uFE0F?|注意|ご注意)\s*/, "")); // 1行に固定の物は、文の終わりがある物だけ（「⚠ 〜」だけの札は、今の大きさのまま）
  // 英・中・西：句点の無い訳でも、元の日本語が文なら文とみなす（訳す前の字は、翻訳の部品が覚えている）
  // 訳の一覧を逆に引く表（訳 → 元の日本語）。同じ訳に、文と文でない物の両方がある時は、文でない方にする。言葉ごとに1回だけ作る
  let rv = null, rl = "";
  const back = (v) => {
    const L = lang(), t = one(v); if (L === "ja" || !/[\u4e00-\u9fff]{5}|\S\s+\S+\s+\S/.test(t)) return ""; // 2語・漢字4字までの短い札の言葉には使わない
    if (!rv || rl !== L) { rv = new Map(); rl = L; try { const d = I18N.dict[L] || {}; for (const k in d) { const w = one(d[k]); if (w && w !== k && (!rv.has(w) || SEN(rv.get(w)))) rv.set(w, k); } } catch (e) { err("back", e); } } // eslint-disable-line no-undef
    return rv.get(t) || "";
  };
  const src = (N) => { let s = ""; const og = (x) => { let o = null; try { o = I18N.orig.get(x); } catch (e) { /* 無い */ } s += (o && o !== x.nodeValue ? o : back(x.nodeValue)) || x.nodeValue; }; N.forEach((n) => { if (n.nodeType === 3) return og(n); if (n.nodeType !== 1) return; const w = D.createTreeWalker(n, NodeFilter.SHOW_TEXT); let x; while ((x = w.nextNode())) og(x); }); return one(s); }; // eslint-disable-line no-undef
  /* どの字を 16px にするか。札・ボタン・表・入力欄は、どの決まりでも対象外
     1 文：句点や「〜ます」で終わる字のひと続き（英・中・西は、元の日本語が文なら文）
     2 段落（p・引用）と、文の形でない長めの字。日付・番号・名前だけの物、見出し、項目名のラベルは除く
     3 文と同じ短い箱にある見出し（本文より小さくしない）
     4 文の途中の太字・用語（まわりの字が 16px なら、そろえる）
     5 同じ並びのほかの行（1行だけ大きくならないように）
     2・4・5 は、幅の狭い欄（9字分より狭い）では今の大きさのまま */
  const PARA = (b) => (/^(?:P|BLOCKQUOTE)$/.test(b.tagName) || (b.tagName === "SPAN" && !!b.parentElement && b.parentElement.tagName === "P")) && !b.classList.contains("lbl"); // 横に並べる段落（flex の p）の中の字も
  const wordy = (s, k, c, w) => { const n = (s.match(/[\u3041-\u3096]/g) || []).length; if (n) return n >= 4 && s.length >= k; const z = (s.match(/[\u4e00-\u9fff]/g) || []).length; return z >= 5 ? z >= c : (s.match(/(?:^|[\s(（"“])[A-Za-zÀ-ÿ'’-]{2,}/g) || []).length >= w; }; // k＝かなのある字数・c＝漢字の数・w＝語の数
  const HEAD = /^(?:H[1-6]|SUMMARY|LABEL|LEGEND|PRE|TIME|OUTPUT|DT|DD)$/;
  const LBL = (b, s) => b.classList.contains("lbl") && !/[.。?？]/.test(s); // 項目名のラベルは、文の終わりの点か「？」がある物だけ
  const sen = (N, b, L) => {
    const s = one(N.map((n) => (n.nodeType === 8 ? "" : n.textContent)).join("")); if (s.length > (L === "en" || L === "es" ? 2000 : 900) || LBL(b, s)) return 0;
    const o = L === "ja" ? s : src(N); if (SEN(s) || SEN(o)) return 1;
    if (PARA(b) ? s.length >= 40 || wordy(s, 12, 10, 4) || wordy(o, 12, 10, 4) : !HEAD.test(b.tagName) && !b.classList.contains("lbl") && (wordy(s, 20, 16, 9) || wordy(o, 20, 16, 9)) && !(parseInt(getComputedStyle(N.length === 1 && N[0].nodeType === 1 ? N[0] : b).fontWeight, 10) >= 600)) return 2;
    return 0;
  };
  const whole = (b, L) => { const s = b.textContent.length > 3000 ? "" : one(b.textContent); return !!s && s.length <= 900 && !LBL(b, s) && (SEN(s) || (L !== "ja" && SEN(src([b])))); };
  const own = (e) => { for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue.trim().length > 1) return true; return false; };
  const inside = (e, b, m) => { const p = e.parentElement; if (e === b || !p || /^(?:SMALL|SUB|SUP)$/.test(e.tagName) || HEAD.test(b.tagName) || !own(p)) return false; const f = parseFloat(getComputedStyle(p).fontSize); return f >= m && f <= m + 2 && one(p.textContent).length >= 20; };
  const tight = (e, m) => { let w = 0; for (let i = 0, c = e; i < 4 && c && c !== D.body && c.id !== "well" && c.id !== "dw"; i++, c = c.parentElement) w = Math.max(w, c.clientWidth); return w > 0 && w < m * 9; };
  // b の中で x と「ひと続きの行」の枝だけ（間に一覧や段落の箱が入る所で区切る）。大きな箱の中の1文も見つけられるように
  const runOf = (b, x, M) => { let c = x; while (c.parentNode && c.parentNode !== b) c = c.parentNode; if (M.has(c)) return M.get(c); let r = []; for (const n of b.childNodes) { const d = n.nodeType === 1 && n.tagName !== "BR" ? getComputedStyle(n).display : ""; if (d === "none") { M.set(n, []); continue; } if (d && !/^(?:inline|contents)/.test(d)) { M.set(n, [n]); r = []; continue; } r.push(n); M.set(n, r); } return M.get(c) || [x]; };
  // 札・ボタン・表・入力欄・地図の中は、今の大きさのまま
  const SKIP = "button,a,th,td,select,option,textarea,input,svg,canvas,[contenteditable]:not([contenteditable=false]),[role=tab],[role=button],.k-tag,.k-pill,.p,.bdg,.badge,.doc .dl,.v101d-nums,.k-cover,.v83b-impw,.v127g-ttl,#v110mob"; // .doc .dl＝書類の紙面の項目名と値（印刷する紙と同じ見た目のまま。文だけは、下の paper で見る）・.v101d-nums＝商談の数の並び（大きさは css だけで決める）・.k-cover＝営業資料の表紙の見本・.v83b-impw＝担当の名前・.v127g-ttl＝規制調査の結論のすぐ上の1行（見出しが1画面目に入るように、幅ごとに大きさを決めてある）
  const CARD = ".drop>p,#legdrop>span,.ddc>.tdd,.dk3-gi .nn"; // 全体が押せる箱（ファイルを置く箱・「今日やること」の札・営業資料の「推奨」）の中の説明
  // 書類の紙面（PI などの見本）と営業資料の表紙の見本の字は、前の版と同じ決まりだけで決める：文だけ 16px（「未設定（会社設定から登録できます）」など）。上の新しい決まりでは、大きくも小さくもしない
  const PAPER = ".doc .dl,.k-cover", SEN0 = (t) => /。/.test(t) || /(?:ます|です|ません|ました|でした|ください)[！？!?）)」]*$/.test(t) || /^(?:※|⚠|注意|ご注意)/.test(t) || (/[A-Za-z]{2,}/.test(t) && /[.!?](?:\s|$)/.test(t) && t.split(/\s+/).length >= 5);
  const paper = (e) => { let b = e, i = 0; while (i++ < 4 && b.parentElement && /^inline/.test(getComputedStyle(b).display)) b = b.parentElement; const t = one(b.textContent); return t.length <= 900 && (SEN0(t) || (lang() !== "ja" && SEN0(src([b])))) && getComputedStyle(e).whiteSpace !== "nowrap"; };
  const skip = (e) => { const s = e.closest(SKIP); return !!s && !(s.matches(PAPER) && paper(e)) && !(s.getAttribute("role") === "button" && e.closest(CARD)) && !(s.tagName === "TD" && s.colSpan > 1 && s.parentElement.children.length === 1 && !s.querySelector("div,p,ul,ol,table")); }; // 表の横いっぱいの1つのマス（「まだありません。〜から登録してください。」など）は、表の字ではなく説明
  // 文の形でなくても、文と同じ並びにある行（販売先国の「点数の内訳」・書類の紙面の値・ホームの「取引が始まると出ます」・分析の置き換えた所・総合点の順位・メールの署名の見本・足りないものの一覧・出荷の書類の一覧・「まだありません」の1行）と、AI の文の下の用語の説明・メモの書き方の案内
  const ALSO = "#well h3>span.nn,.v99cty-ttl>b,.v96cty-ax>b,.v96cty-axv,.v96cty-ax li>span,.v96cty-mv,.v96cty-f,.v113d-bv.none,.w17-aiz,.v110c-box li,.k-ctyrank,.v79pre,.v73nm>b,[data-md]~span,.v85doc-rm>b,.v85doc-en,.v85doc-rw,.v85doc-ri,.v85doc-trip,.v103v1-none,.v100f-ch,.v107s-t>small,.v97td-tx,.v84a-biz>span,.v84a-see small,.k-h>.k-hs,.rd-ch>.rd-chs,.rd-ckl li,.newsteps>span,.v113pi-lt>b,.v113pi-now,.v113pi-how,.v113d-abbr,.k-prept>small,.k-ais,.k-r9b-swipe,.v120rule-pi,.v107o-case>b,.v107o-case>b+span,.v33dg>ul>li,.v84today>span,.v83pxdl dd,.v85doc-epa li,#staffbox br+span,#staffbox span>b:not(:only-child)"; // .v113pi-*＝「発行の前に直す手順」の1行ずつ（句点の無い短い文になる支払条件がある）・.v113d-abbr＝「CS＝STANDAGE のお客様担当」・.k-prept>small と .k-ais＝準備の「残り：…」と「次のアクション」の2行目（日本語では 16px になるのに、訳すと短くなって小さいまま残っていた）・.k-r9b-swipe＝「← 表は横に動かせます →」・.v120rule-pi＝「この PI：…」・.v107o-case＝受注の案件の行・.v33dg＝今日のまとめの1行ずつ・.v84today＝「AI の案の確認 …件」・.v83pxdl dd＝価格の条件の値と補足・.v85doc-epa li＝「EPA を見る」の窓の協定の行・#staffbox＝拠点の担当者の紹介（得意分野・言葉・経験。名前が紹介より小さくならないように、名前もそろえる）（どれも、言語や、となりの行の中身によって大きさが変わっていた）
  const NAME = ".k-xsplans li"; // サービスのメニューの品名の一覧（長い名前だけ大きくなって、ほかの一覧と違って見えないように）
  const NO = new WeakMap(); // 見終わった字（同じ字・同じ幅・同じ言葉のあいだは読み直さない）
  // roots：見る所（1つか配列）。quick：見終わった字は飛ばす。last：切れる物を「元の大きさのまま」に決める回（開く動きの途中で切れて見えるだけの物は、次の回でもう一度試す）
  function mark(roots, quick, last) {
    if (!roots || !on("txt")) return 0;
    const m = min(), L = lang(), g = m + L + (D.body.classList.contains("dens-compact") ? "c" : ""), hit = [], runs = new Map(), blk = new Map(), all = new Map();
    const had = new Set(), redo = new Map();
    const look = (x, q, root) => {
      const v = x.nodeValue; if (!v || v.length < 2) return;
      const o = q ? NO.get(x) : null; if (o && o[0] === v && o[1] === g) return;
      if (v.trim().length < 2) return;
      const e = x.parentElement; if (!e || had.has(e)) return;
      if (e.classList.contains("a25-tx")) { if (parseFloat(e.style.fontSize) < m) bareFs(e); return; } // ほかの部品が後から小さい字を直に書いた物
      if (e.classList.contains("a25-no") || skip(e)) { NO.set(x, [v, g]); return; }
      if (!e.getClientRects().length) return;
      const cs = getComputedStyle(e), f = parseFloat(cs.fontSize), nw = cs.whiteSpace === "nowrap";
      if (!(f >= 9 && f < m) || (nw && !SEN1(one(v)) && (L === "ja" || !SEN1(src([e]))) && !e.closest(ALSO))) { NO.set(x, [v, g]); return; }
      let b = e, i = 0; while (i++ < 4 && b.parentElement && b !== root && /^inline/.test(getComputedStyle(b).display)) b = b.parentElement;
      const N = runOf(b, x, runs); if (!blk.has(N)) { if (!all.has(b)) all.set(b, whole(b, L)); blk.set(N, all.get(b) ? 1 : sen(N, b, L)); }
      const k = e.closest(PAPER) ? 1 : blk.get(N); if (k === 1 || (((k === 2 && !e.closest(NAME)) || e.closest(ALSO) || inside(e, b, m)) && !tight(b, m))) { had.add(e); hit.push([e, parseFloat(cs.lineHeight) / m < 1.35, nw, b]); if (q) redo.set(N, root); } else NO.set(x, [v, g]);
    };
    const each = (n, f) => { if (n.nodeType === 3) return f(n); if (n.nodeType !== 1) return; const w = D.createTreeWalker(n, NodeFilter.SHOW_TEXT); let x; while ((x = w.nextNode())) f(x); };
    (Array.isArray(roots) ? roots : [roots]).forEach((root) => { if (root) each(root, (x) => look(x, quick, root)); });
    redo.forEach((root, N) => N.forEach((n) => each(n, (x) => look(x, false, root)))); // 後から字が足されて文になった行は、前に見送った字も見直す
    put(hit, last);
    if (hit.length || !quick || last !== false) put(even(roots, m), last);
    return hit.length;
  }
  const FS = new WeakMap(); // ほかの部品が要素に直に書いた字の大きさ（下限の 13px など）。印を外す時に元に戻す
  const bareFs = (e) => { const s = e.style; if (s.length && s.getPropertyPriority("font-size")) { FS.set(e, s.getPropertyValue("font-size")); s.removeProperty("font-size"); } };
  const off = (e) => { e.classList.remove("a25-tx", "a25-lh", "a25-ev"); const v = FS.get(e); if (v) { FS.delete(e); e.style.setProperty("font-size", v, "important"); } };
  function put(hit, last) {
    hit.forEach(([e, lh]) => { bareFs(e); e.classList.add("a25-tx"); if (lh) e.classList.add("a25-lh"); });
    // 高さの決まった箱からはみ出して字が切れる物・1行に固定で箱に入らない物は、元の大きさに戻す
    const cut = hit.map(([e, , nw, b]) => {
      for (let i = 0, c = e; i < 3 && c && c !== D.body && c.id !== "well" && c.id !== "dw"; i++, c = c.parentElement) { const k = getComputedStyle(c); if ((/hidden|clip/.test(k.overflowY) && c.scrollHeight > c.clientHeight + 2) || (/hidden|clip/.test(k.overflowX) && c.scrollWidth > c.clientWidth + 2)) return [e, b]; }
      if (nw) { const p = b.parentElement || b, r = e.getBoundingClientRect(), q = p.getBoundingClientRect(); if (r.right > q.right + 1 || r.left < q.left - 1) return [e, b]; }
      return null;
    }).filter(Boolean);
    cut.forEach(([e]) => { off(e); if (last !== false) e.classList.add("a25-no"); });
    cnt("txt", hit.length - cut.length); if (cut.length) cnt("cut", cut.length);
    if (cut.length && last === false) again(cut.map(([, b]) => (b.parentElement && b.parentElement !== D.body ? b.parentElement : b)));
  }
  /* 同じ並び（同じ形の行）の中で1行だけ大きくならないように、ほかの行の同じ所もそろえる。
     同じ所＝行からのタグの道・部品の名前・字の太さと色が同じ物だけ。見るのは、すぐ近くの並び（字の箱・その親・その親）まで。その上の2つは、形がまったく同じ箱の時だけ（同じひな形で並ぶ行・札） */
  const bare = (n) => String(n.className && n.className.baseVal == null ? n.className : "").split(/\s+/).filter((c) => c && !/^(?:a25|v126u1|v105|is-|on$|active$)/.test(c)).sort().join(" ");
  const kin = (a, b) => { if (a === b) return true; const A = a.split(" "); return b.split(" ").some((c) => c && A.includes(c)); }; // 行の部品の名前が同じか、1つでも同じ（「いま」の印などの違いは問わない）
  const flat = (q) => !!q.firstElementChild && q.textContent.trim().length > 1 && Array.from(q.children).every((c) => /^(?:inline|none|contents)/.test(getComputedStyle(c).display)); // 中身が用語や印だけ（自分の字は無い）
  const form = (r) => (r.firstElementChild ? r.firstElementChild.tagName : "-"); // 行の先頭の部品（名前の無い行は、これが同じ時だけ「同じ並び」とみなす）
  const shape = (c) => [c.tagName, bare(c), c.getAttribute("style") || "", Array.from(c.children, (n) => n.tagName).join()].join("|"); // 箱の形（名前・見た目の指定・中の部品の並び）
  function even(roots, m) {
    const hit = [], G = new Map(), got = new Set();
    const add = (q, look) => { // 行の中の字と、その中の用語など（行の中に並ぶ物だけ）
      if (got.has(q)) return; const cs = getComputedStyle(q), f = parseFloat(cs.fontSize);
      if (look && (cs.fontWeight + cs.color !== look || cs.whiteSpace === "nowrap" || !(f >= 9 && f < m) || tight(q, m))) return; got.add(q);
      if (f >= 9 && f < m && cs.whiteSpace !== "nowrap" && own(q) && !/a25-(?:tx|no)/.test(q.className)) hit.push([q, parseFloat(cs.lineHeight) / m < 1.35, false, q]);
      for (const c of q.children) if (!c.matches(SKIP) && /^inline/.test(getComputedStyle(c).display)) add(c, "");
    };
    (Array.isArray(roots) ? roots : [roots]).forEach((R) => {
      if (!R) return;
      const Q = Array.from(R.querySelectorAll(".a25-tx:not(.a25-ev):not(.lbl),.v126u1-f16:not(.lbl)"));
      for (let s = 0; s < Q.length; s++) {
        const e = Q[s];
        // すぐ上の見出しが、本文より小さい時は、そろえる（見出し 14px・本文 16px と逆にならないように）
        let h = e, j = 0; while (j++ < 3 && h.parentElement && /^inline/.test(getComputedStyle(h).display)) h = h.parentElement;
        const up = h.previousElementSibling || (/^(?:LI|DT)$/.test(h.tagName) ? h.parentElement.previousElementSibling : null), hd = up && up.tagName === "DIV" && up.textContent.trim().length <= 60 ? up.firstElementChild : null, pr = h !== e ? e.previousElementSibling : null;
        for (const t of [up, e.firstElementChild, hd, pr]) {
          const bx = t && t === up && /^(?:DIV|P|SPAN)$/.test(t.tagName) && own(t); // 太字の短い1行
          if (!t || (!bx && !/^(?:B|STRONG|DT|H[3-6])$/.test(t.tagName)) || got.has(t) || t.closest(SKIP) || t.matches(".v107o-one-l>b") || !t.getClientRects().length || t.textContent.trim().length > 60) continue;
          const k = getComputedStyle(t), il = /^inline/.test(k.display); if ((t.parentElement === e && il) || ((bx || t === hd) && parseFloat(k.fontSize) >= m - 1) || (t === pr && !il) || (t.tagName !== "DT" && parseInt(k.fontWeight, 10) < 600)) continue;
          const w = hit.length; add(t, k.fontWeight + k.color); if (hit.length > w) Q.push(t); // ほかの行の見出しも
        }
        const cl = bare(e), k0 = getComputedStyle(e), look = k0.fontWeight + k0.color; let r = e, path = "";
        for (let i = 0; i < 5 && r !== R && r.parentElement; i++) {
          const P = r.parentElement, li = r.tagName === "LI", rb = li ? "" : bare(r), key = [path, cl, look, r.tagName, rb].join("|"); if (P.id === "well" || P.id === "dw" || P === D.body || P.classList.contains("a25-out")) break;
          let S = G.get(P); if (!S) G.set(P, (S = new Set()));
          if (!S.has(key)) {
            S.add(key); const far = i > 2 && !li ? shape(r) : "", sg = li || rb || cl || i === 0 ? "" : form(r);
            for (const c of P.children) {
              if (c === r || c.tagName !== r.tagName || (!li && !kin(bare(c), rb)) || (sg && form(c) !== sg) || (far && shape(c) !== far)) continue;
              for (const q of path ? c.querySelectorAll(":scope" + path) : [c]) {
                if (got.has(q) || /a25-(?:tx|no)/.test(q.className) || bare(q) !== cl || !(own(q) || flat(q)) || q.closest(SKIP) || !q.getClientRects().length) continue;
                add(q, look);
              }
            }
          }
          path = ">" + r.tagName + path; r = P;
        }
      }
    });
    hit.forEach(([q]) => q.classList.add("a25-ev"));
    if (hit.length) cnt("even", hit.length);
    return hit;
  }
  V.mark = mark;
  let rt = 0, rq = []; // 切れて見えた物は、開く動きが終わったころに、もう一度だけ
  function again(L) { rq = rq.concat(L); clearTimeout(rt); rt = setTimeout(() => { rt = 0; const R = Array.from(new Set(rq)).filter((e) => e.isConnected); rq = []; try { mark(R, false, true); } catch (e) { err("again", e); } }, 700); }
  // 右下にボタンがある版：入力欄が見えているかだけを、画面の出入りの知らせで受け取る
  let io = null, seen = null;
  function free() {
    if (!on("ask") || H.classList.contains("dz4u2-f") || typeof IntersectionObserver !== "function") return;
    const c = D.body.classList.contains("fx19on") ? Array.from(D.querySelectorAll("#well .composer")).find((e) => e.getClientRects().length) : null;
    if (c === seen && c) return;
    if (io) io.disconnect(); io = null; seen = c || null; if (!c) { H.classList.remove("a25-free"); return; }
    io = new IntersectionObserver((L) => { const x = L[L.length - 1]; H.classList.toggle("a25-free", !x.isIntersecting && c.isConnected); cnt("io"); }); io.observe(c);
  }
  const $w = () => D.getElementById("well"), $d = () => { const d = D.getElementById("dw"); return d && d.dataset.open === "true" ? d : null; };
  /* 描いた後に変わった所（札を開いた・遅れて届いた・畳んだ所を開いた）も、変わった所だけを見直す。
     中身の出入りだけを受け取り（字の印は受け取らない＝自分の印では動かない）、120ms 分をまとめて1回。見終わった字は読み直さない */
  /* 本文の外に出る窓（確認の窓・パスワードを作る窓・下から出る窓・下の帯・知らせ）の説明も、同じ決まりで 16px に。
     body のすぐ下に足された時に受け取り、中身の出入りも同じ見張りで見る。ここに書いた窓だけ（印刷用の箱・スライドの全画面などには効かない）。
     用語の吹き出しは、開く時に大きさを測って置き場所を決めるので、css だけで決める */
  const OUT = "#v33sheet,.v65a-ov,#v65a-bar,#v61otp,#v61bar,#v61dlsug,#synckick,#v54sask,#v58lcf,#v70prodAsk,.v70adm-ov,.v80adm-ov,#v83qc,#v84kov,#undobar,#v2129warn,#c30why,#v56uiChip,#v65uiChip,#v56authlo,#v73admTr,#v92r7aFloat,#v92r7b-ask,#k-qg,#k-gl,#v100fAsk,#v102apr,#v103v1tm,#v109aiTry,.v109p2-dlg,.v110b-dlg,.v96dk-ed,.v97fvoltoast,.v99fnotice,#repgate,#repview";
  const outs = () => Array.from(D.body.children).filter((e) => e.matches(OUT) && (e.classList.add("a25-out"), true));
  const RR = () => [$w(), $d()].concat(outs());
  const INL = /^(?:ABBR|B|BDI|CODE|DFN|EM|FONT|I|LABEL|MARK|S|SMALL|SPAN|STRONG|SUB|SUP|TIME|U)$/;
  let mo = null, mw = null, md = null, qt = 0, qr = 0, ql = -1e4; const q = new Set();
  function flush() {
    clearTimeout(qt); cancelAnimationFrame(qr); qt = qr = 0; ql = performance.now(); let L = Array.from(q).filter((e) => e.isConnected); q.clear(); if (!L.length || !on("live")) return;
    const all = L.length > 60; L = all ? RR() : L.filter((e) => !L.some((o) => o !== e && o.contains(e)));
    try { cnt("live"); mark(L, all, false); put(even(Array.from(new Set(L.map((e) => (e && e.id !== "well" && e.id !== "dw" && !e.classList.contains("a25-out") && e.parentElement) || e))), min()), false); } catch (e) { err("live", e); } late(1);
  }
  const kick = () => { if (q.size && !qt) { qt = setTimeout(flush, 120); if (performance.now() - ql > 600) qr = requestAnimationFrame(flush); } }; // 間の空いた描き直しは、次に画面に出る前に（小さい字が一瞬見えて、下がずれないように）
  let bo = null;
  function outer() { // 窓が開いた時
    if (!on("live") || typeof MutationObserver !== "function") { if (bo) { bo.disconnect(); bo = null; } return; }
    if (bo) return;
    bo = new MutationObserver((L) => { for (const r of L) for (const e of r.addedNodes) if (e.nodeType === 1 && e.matches(OUT)) { e.classList.add("a25-out"); if (mo) mo.observe(e, { childList: true, subtree: true }); q.add(e); } kick(); });
    bo.observe(D.body, { childList: true }); outs().forEach((e) => q.add(e)); kick();
  }
  function watch() {
    outer();
    if (!on("live") || typeof MutationObserver !== "function") { if (mo) { mo.disconnect(); mo = null; mw = md = null; } return; }
    const w = $w(), d = D.getElementById("dw"); if (mo && mw === w && md === d) return;
    if (mo) mo.disconnect();
    mo = new MutationObserver((L) => {
      for (const r of L) for (const n of r.addedNodes) { if (n.nodeType !== 1 && n.nodeType !== 3) continue; let e = n.nodeType === 1 ? n : n.parentElement, i = 0; while (e && i++ < 4 && INL.test(e.tagName) && e.parentElement && e.parentElement !== D.body) e = e.parentElement; if (e) q.add(e); }
      kick();
    });
    [w, d].concat(outs()).forEach((e) => { if (e) mo.observe(e, { childList: true, subtree: true }); }); mw = w; md = d;
  }
  /* 前からある層の「40字以上は16px」（v126）は、画面が出た後、手が空いた時に少しずつ動く。その印が増えた時だけ、同じ並びをもう一度そろえる。
     最後の見直しの 1.5秒後から、増えなくなるまで（1つの画面で8回まで） */
  let pt = 0, lt = 0, ln = 0, lk = 0, lq = 0; const f16 = D.getElementsByClassName("v126u1-f16");
  const late = (n) => {
    lq = Math.max(lq, n); if (lt || lk > 7 || !on("live")) return;
    lt = setTimeout(() => { lt = 0; if (f16.length === ln) lq--; else { lk++; ln = f16.length; try { cnt("late"); const R = [$w(), $d()]; if (!mark(R, true, false)) put(even(R, min()), false); } catch (e) { err("late", e); } } if (lq > 0) late(0); }, 1500);
  };
  const peek = () => { if (!on("live")) return; clearTimeout(pt); pt = setTimeout(() => { pt = 0; try { cnt("peek"); ln = f16.length; mark(RR(), true, false); } catch (e) { err("peek", e); } late(1); }, 180); };
  ["click", "toggle", "change"].forEach((t) => D.addEventListener(t, peek, true)); // 隠してあった所を見せるだけの操作（中身の出入りが無い）
  const well = (i) => { try { watch(); q.forEach((e) => { if (!e.closest(".a25-out")) q.delete(e); }); ln = f16.length; mark($w(), i < 3, i === 3); if (i === 3) late(3); } catch (e) { err("well", e); } try { free(); } catch (e) { err("free", e); } };
  let ts = [], dn = [1, 1]; const soon = () => { ts.forEach(clearTimeout); dn[0] = lk = 0; ts = [90, 1350, 2400, 3900].map((t, i) => setTimeout(() => { well(i); if (i === 3) dn[0] = 1; }, t)); };
  V.idle = () => !qt && !pt && !rt && !rz && (!lt || f16.length === ln) && !!dn[0] && !!dn[1]; // 見直しが全部終わったか（確かめ用）
  try { const R = W.RDX; if (R && typeof R.after === "function") { const a0 = R.after, f = function () { const r = a0.apply(this, arguments); soon(); return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); R.after = f; } } catch (e) { err("afterW", e); }
  try { if (typeof W.openDW === "function") { const o = W.openDW; W.openDW = function () { const r = o.apply(this, arguments); dn[1] = 0; [60, 700, 1800].forEach((t, i) => setTimeout(() => { try { const d = $d(); if (d) mark(d, i > 0, i === 2); } catch (e) { err("dw", e); } if (i === 2) dn[1] = 1; }, t)); return r; }; } } catch (e) { err("dwW", e); }
  /* 端末の向き・窓の幅が変わった時は、印を全部付け直す（横向きで大きくした字が、縦向きの狭い欄で切れないように。縦向きで見送った字は、横向きで大きくできるように）。
     外して付けるのを1回の処理の中で行うので、途中の形は見えない */
  const turn = () => { if (!on("txt")) return; const R = RR(); R.forEach((r) => { if (r) r.querySelectorAll(".a25-tx,.a25-no").forEach((e) => { off(e); e.classList.remove("a25-no"); }); }); cnt("turn"); mark(R, false, false); };
  let rz = 0, rw = innerWidth; W.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { rz = 0; if (innerWidth !== rw) { rw = innerWidth; try { turn(); } catch (e) { err("turn", e); } soon(); } }, 400); }); // 幅が変わった時だけ（スマホで上下に動かすと高さだけ変わる）
  // 左下のお知らせ：字を大きくした分、文を短く（メニューが訳されていることは、見れば分かるので省く）
  const TT = {
    en: { limit: "AI translation is paused: the AI's daily limit was reached. Data, samples and AI answers stay in Japanese for now.", off: "AI translation is off for this account right now. Data and AI answers stay in Japanese.", timeout: "AI translation stopped: the AI did not reply in time. Data and AI answers stay in Japanese.", net: "AI translation stopped: the AI could not be reached (network). Data and AI answers stay in Japanese.", format: "AI translation stopped: the AI's answer did not match the text, so it was not used.", error: "AI translation stopped because of an error. Data and AI answers stay in Japanese.", noai: "AI is not connected, so data, samples and AI answers stay in Japanese.", useroff: "AI translation is turned off (Help panel), so data and AI answers stay in Japanese." },
    zh: { limit: "已达到 AI 的每日上限，AI 翻译已暂停。数据、示例和 AI 回答暂时保持日语。", off: "此账户目前无法使用 AI 翻译。数据和 AI 回答保持日语。", timeout: "AI 未能及时回复，AI 翻译已停止。数据和 AI 回答保持日语。", net: "无法连接 AI（网络），AI 翻译已停止。数据和 AI 回答保持日语。", format: "AI 的回答无法与原文对应，未采用，AI 翻译已停止。", error: "因出错，AI 翻译已停止。数据和 AI 回答保持日语。", noai: "未连接 AI，数据、示例和 AI 回答保持日语。", useroff: "AI 翻译已关闭（帮助面板），数据和 AI 回答保持日语。" },
    es: { limit: "Traducción con IA en pausa: se alcanzó el límite diario de la IA. Los datos, ejemplos y respuestas de la IA siguen en japonés por ahora.", off: "La traducción con IA no está disponible para esta cuenta. Los datos y respuestas de la IA siguen en japonés.", timeout: "La traducción se detuvo: la IA no respondió a tiempo. Los datos y respuestas de la IA siguen en japonés.", net: "La traducción se detuvo: no hay conexión con la IA (red). Los datos y respuestas de la IA siguen en japonés.", format: "La traducción se detuvo: la respuesta de la IA no coincidía con el texto y no se usó.", error: "La traducción se detuvo por un error. Los datos y respuestas de la IA siguen en japonés.", noai: "La IA no está conectada: los datos, ejemplos y respuestas de la IA siguen en japonés." }
  };
  try { if (on("txt")) Object.keys(TT).forEach((l) => { const o = V92MISC_TT[l]; if (o) Object.keys(TT[l]).forEach((k) => { if (o[k]) o[k] = TT[l][k]; }); }); } catch (e) { err("tt", e); } // eslint-disable-line no-undef
  V.apply = function () {
    ["ask", "txt"].forEach((k) => H.classList.toggle("a25-" + k, on(k)));
    if (V.sw === false || V.__ap) watch(); V.__ap = 1; if (V.sw !== false) soon();
  };
  V.apply();
})();
