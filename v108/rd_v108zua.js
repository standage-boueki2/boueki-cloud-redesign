/* 22.08 zua（2026-12-02 大森さん「Must Have の抜けを足す・Nice to Have は漏れなく AI商社マンの提案へ」）
   ① 貿易ジャーニーの図：7つの丸の下に番号と名前（大森さんの言葉のまま）
        01 商品／02 展開国／03 規制／04 商品紹介資料／05 販路開拓／06 見積・契約／07 書類・出荷・入金
      上の「いまここ STEP 06 見積・契約」・丸の title・押したときの見出し・今日の1手も同じ名前に（rd_v94jny.js の nm を、RDX._jny と RDX.jnyNow に入る時に置き換える。
      数え方・行き先は変えない）。いまのステップには、次へ進むためにそろえること（完了の条件）を1行で添える。
   ② 右上の「たたむ ^」は出さない（バーは常に開いた形。たたんであれば1回押して開く）。「？」の見方は残し、文を事実に合わせて短く
      （出荷を進める・受注・請求・入金は 22.07 で使えるようになった＝「開発中」と書かない）
   ③ 押したステップの「できている項目（n）」（▶）を開いた形に。説明の行は、そのステップの完了の条件に
   ④ AI商社マンに相談（物流会社は AI物流マンに相談）の「💡 この画面での提案」：3つまで見せ、「提案をすべて見る（N件）」の窓（名前の付いた窓）で、
      全部の画面の提案をたどれる（この画面の分を先に）。AI商社マンのボタンの 💡 の数は、同じ文の提案を1つに数え直した数
   切り替え：window.V108ZUA.sw = false で直す前に戻る（0.7秒以内）。V108ZUA.opt.cond = false で ① の完了の条件の1行だけ外す。最後のエラーは V108ZUA.err */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.V108ZUA === false) return;
  if (W.V108ZUA && W.V108ZUA.__on) return;
  const V = (W.V108ZUA = Object.assign({ sw: true }, W.V108ZUA && typeof W.V108ZUA === "object" ? W.V108ZUA : {}));
  V.__on = 1; V.n = {}; V.err = ""; V.opt = Object.assign({ cond: true, names: true, unmin: true, help: true, tips: true }, V.opt || {});
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (k, e) => { V.err = k + "：" + String((e && e.message) || e).slice(0, 200); };
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const on = () => V.sw !== false && W.V108ZUA !== false;
  const lang = () => { try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const ja = () => lang() === "ja";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const norm = (s) => String(s == null ? "" : s).replace(/[\s　]+/g, " ").trim();
  const RD = W.RDX;

  /* ══════ ① 名前（大森さんの指定のまま）と、次へ進むためにそろえること ══════ */
  const NM = ["商品", "展開国", "規制", "商品紹介資料", "販路開拓", "見積・契約", "書類・出荷・入金"];
  // スマホ（390px）で丸の幅に収まるよう、折り返してよい所に <wbr>（「商品紹介／資料」「見積・／契約」「書類・／出荷・／入金」）
  const NMW = ["商品", "展開国", "規制", "商品紹介<wbr>資料", "販路開拓", "見積・<wbr>契約", "書類・<wbr>出荷・<wbr>入金"];
  // 次へ進むためにそろえること（完了の条件）：いまここの横は短い言葉（COND）、丸の title と押したときの説明は少しくわしく（CONDL）
  const COND = ["商品情報をそろえる", "売る国を決める", "売る国で売れるか確かめる", "外国語の資料をつくる", "バイヤーと商談する", "見積を出して受注する", "書類・出荷・入金を済ませる"];
  const CONDL = [
    "商品情報（英語の商品名・HSコード・価格など）をそろえる",
    "AIの候補から、売る国を決める",
    "売る国で売れるかを確かめる（関税・書類・手続き）",
    "外国語の商品紹介資料をつくる",
    "バイヤーを探して連絡し、商談を記録する",
    "見積を出し、条件を決めて受注する",
    "書類をそろえて出荷し、入金を確かめる",
  ];
  V.NM = NM; V.COND = COND; V.CONDL = CONDL;
  function nameR(R) {
    try {
      if (!on() || !V.opt.names || !ja() || !R || !Array.isArray(R.S) || R.S.length !== 7) return R;
      R.S.forEach((s) => {
        if (!s) return; const i = +s.no - 1; if (!(i >= 0 && i < 7)) return;
        if (s.nm !== NM[i]) { if (s.nm0 == null) s.nm0 = s.nm; s.nm = NM[i]; }
        if (s.sh !== NM[i]) { if (s.sh0 == null) s.sh0 = s.sh; s.sh = NM[i]; }
      });
      cnt("nameR");
    } catch (e) { err("nameR", e); }
    return R;
  }
  V.nameR = nameR;
  // ほかの層（v100・v101・v103・v104・v105・v107 buy／ord）が RDX._jny の入る時と RDX.jnyNow を包んで数え直すので、いちばん外で名前を置き換える。
  //   読み込んだ時・load の後（v107 buy は load の後に包む）・1.5秒後に、外側が自分でなければ包み直す（同じ置き換えなので二重でも同じ結果）
  function wrapJny() {
    if (!RD) return;
    try {
      const d0 = Object.getOwnPropertyDescriptor(RD, "_jny");
      if (!(d0 && d0.set && d0.set.__v108zua) && (!d0 || d0.configurable)) {
        let cur = d0 && "value" in d0 ? d0.value : undefined;
        const set = function (v) { if (d0 && d0.set) d0.set.call(RD, v); else cur = v; nameR(v); };
        set.__v108zua = 1;
        Object.defineProperty(RD, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(RD) : cur; }, set });
        const c0 = d0 && d0.get ? d0.get.call(RD) : cur; if (c0) nameR(c0);
        cnt("wrapSet");
      }
    } catch (e) { err("wrapSet", e); }
    try {
      if (typeof RD.jnyNow === "function" && !RD.jnyNow.__v108zua) {
        const j0 = RD.jnyNow;
        RD.jnyNow = function () { return nameR(j0.apply(this, arguments)); };
        RD.jnyNow.__v108zua = 1; cnt("wrapNow");
      }
    } catch (e) { err("wrapNow", e); }
  }
  wrapJny();
  const repaint = () => { try { if (RD && typeof RD.jnyPaint === "function") RD.jnyPaint(true); } catch (e) { err("repaint", e); } };
  if (D.readyState === "complete") setTimeout(() => { wrapJny(); repaint(); }, 60); else W.addEventListener("load", () => setTimeout(() => { wrapJny(); repaint(); }, 60));
  setTimeout(() => { wrapJny(); repaint(); }, 1500);

  /* ══════ ②③ バーの見た目（描き直しのたびに・描く前〔マイクロタスク〕に） ══════ */
  const HELP = "<b>見方</b>：<b>%</b>＝そのステップでできている項目の割合（いま選んでいる商品）。<b>いまここ</b>（船）＝いちばん先まで進んだステップ。それより前で 100% でないステップは「抜け」。ステップを押すと、足りない所へ移ります。STEP 07 は、見積書（PI）・必須の書類・受注・出荷・入金を数えます。";
  // 丸の title：「STEP 03 規制を確かめる：0%…」→「STEP 03 規制（売る国で売れるかを確かめる（関税・書類・手続き））：0%…」
  function ttl(t, i) {
    if (!on() || !V.opt.names || !ja() || !(i >= 0 && i < 7)) return t;
    const m = /^STEP (\d+) ([^：]*)：(.*)$/.exec(t);
    if (!m || t.indexOf(CONDL[i]) >= 0) return t;
    return `STEP ${m[1]} ${NM[i]}（${CONDL[i]}）：${m[3]}`;
  }
  const setH = (el, h) => { if (el.innerHTML !== h) { el.innerHTML = h; return true; } return false; };
  const setT = (el, t) => { if (el.textContent !== t) { el.textContent = t; return true; } return false; };
  const setA = (el, k, v) => { if (el.getAttribute(k) !== v) { el.setAttribute(k, v); return true; } return false; };
  function fixBar() {
    const bar = D.getElementById("rdjny"); if (!bar) return;
    if (!on()) return;
    let ch = 0;
    // ② たたんであれば1回押して開く（押したときの印は今のアプリのまま＝この端末の rd_jnymin を "0" に）
    if (V.opt.unmin && !$(".k-jny-route", bar)) {
      const m = $("[data-jnymin]", bar);
      if (m && m.getAttribute("aria-expanded") === "false") { cnt("unmin"); try { m.click(); } catch (e) { err("unmin", e); } return; }
    }
    if (ja() && V.opt.names) {
      // ① 丸の下の名前（番号は zt の「01」のまま）・丸の title
      $$(".k-jny-st[data-jnys]", bar).forEach((b) => {
        const i = +b.getAttribute("data-jnys"); if (!(i >= 0 && i < 7)) return;
        const nl = $(".k-jny-nl", b); if (nl && setH(nl, NMW[i])) ch++;
        const ns = $(".k-jny-ns", b); if (ns && setT(ns, NM[i])) ch++;
        // title：ほかの層（v99 ship が STEP 04 の title を 0.7秒ごとに書き直す）と書き合わないよう、この部品の title の入り口で名前と条件にそろえる
        if (!b.__z8aT) {
          b.__z8aT = 1;
          try { Object.defineProperty(b, "title", { configurable: true, enumerable: true, get() { return this.getAttribute("title") || ""; }, set(v) { this.setAttribute("title", ttl(String(v == null ? "" : v), i)); } }); } catch (e) { err("title", e); }
        }
        const t = String(b.getAttribute("title") || ""), t2 = ttl(t, i);
        if (t2 !== t) { b.setAttribute("title", t2); ch++; }
      });
      // いまここ：「STEP 06 見積・契約」＋そろえること（1行）
      const nb = $(".k-jny-now > b", bar);
      if (nb) {
        const m = /^STEP (\d+)/.exec(norm(nb.textContent));
        const i = m ? +m[1] - 1 : -1;
        if (i >= 0 && i < 7) {
          if (setT(nb, `STEP ${m[1]} ${NM[i]}`)) ch++;
          let c = $(".z8a-cond", bar);
          if (V.opt.cond) {
            if (!c) { c = D.createElement("span"); c.className = "z8a-cond"; c.setAttribute("data-z8a", "cond"); nb.after(c); ch++; }
            else if (c.previousElementSibling !== nb) { nb.after(c); ch++; }
            if (setT(c, COND[i])) ch++;
          } else if (c) { c.remove(); ch++; }
        }
      }
      // ③ 押したステップの見出しと説明の行（数え方の説明 → そろえること）
      const dh = $(".k-jny-det .k-jny-dh > b", bar);
      if (dh) {
        const m = /^STEP (\d+)/.exec(norm(dh.textContent)); const i = m ? +m[1] - 1 : -1;
        if (i >= 0 && i < 7) {
          if (setT(dh, `STEP ${m[1]} ${NM[i]}`)) ch++;
          const dn = $(".k-jny-det .k-jny-dn", bar); if (dn && setT(dn, "そろえること：" + CONDL[i])) ch++;
        }
      }
      // 見方（？）：事実に合わせて短く（v98 の足し書き・v99 の言い換えは、もう要らない印を先に付ける）
      const hp = $(".k-jny-help", bar);
      if (hp && V.opt.help) {
        hp.dataset.v98m = "1"; hp.dataset.v99s = "1";
        if (setH(hp, HELP + '<span class="v98m-jhelp" hidden></span>')) { ch++; cnt("help"); }
      }
    }
    // ③ できている項目（▶）は開いた形（押しても閉じない・記号を出さない）
    $$("details.k-jny-okl", bar).forEach((d) => { if (!d.open) { d.open = true; ch++; } const s = $(":scope > summary", d); if (s && !s.hasAttribute("data-z8a")) { s.setAttribute("data-z8a", "sum"); s.setAttribute("tabindex", "-1"); s.addEventListener("click", (e) => { if (on()) e.preventDefault(); }); } });
    if (ch) cnt("fixBar");
  }
  V.fixBar = fixBar;
  // バーの描き直し（bar.innerHTML）を見張る。バーが作り直されたら付け直す
  let BAR = null;
  const BMO = new MutationObserver(() => { try { fixBar(); } catch (e) { err("fixBar", e); } try { BMO.takeRecords(); } catch (e) { /* 無視 */ } });
  function attach() {
    const bar = D.getElementById("rdjny");
    if (bar && bar !== BAR) { BMO.disconnect(); BAR = bar; BMO.observe(bar, { childList: true, subtree: true }); }
    if (bar) { try { fixBar(); } catch (e) { err("fixBar", e); } }
  }

  /* ══════ ④ AI商社マンの提案：3つまで＋「提案をすべて見る（N件）」の窓 ══════ */
  const KEYS = [
    ["dash:home", "案件"], ["dash:prod", "商品"], ["item", "STEP 01 商品情報"], ["up", "商品情報を登録"], ["cty", "STEP 02 販売先国の選定"], ["ops:reg", "STEP 03 規制を調べる"],
    ["deck", "STEP 04 外国語 営業資料"], ["db", "STEP 05 AIバイヤー開拓"], ["deal", "商談・バイヤー"], ["dash:case", "STEP 06 案件の詳細（見積・契約）"], ["ops:doc", "STEP 07 書類をつくる"],
    ["ops:ship", "出荷を進める"], ["ops:ord", "受注・請求・入金"], ["ops:*", "STEP 03・07 の画面"], ["ai", "AI商社マンに相談"], ["msg", "やりとり"], ["dash:rep", "分析・レポート"], ["today", "タスク（今日やること）"],
    ["inbox", "受信箱"], ["dw:通知センター", "通知センター"], ["*", "どの画面でも"],
    ["fhome", "ホーム"], ["finbox", "見積受信箱"], ["dw:AI見積*", "見積の明細"], ["fagg", "相見積・AI推奨"], ["frates", "物流レート管理"], ["fcase", "案件・出荷管理"], ["frq", "依頼ページ"], ["fai", "AI物流マンに相談"], ["dw:通知", "通知"],
  ];
  const KN = new Map(KEYS);
  const ORDER = new Map(KEYS.map((x, i) => [x[0], i]));
  const FWDK = /^(f(home|inbox|agg|rates|case|rq|ai)|dw:AI見積|dw:通知$)/;
  const ses = () => { try { const R = W.RDX; return (R && R.G ? R.G("SES") : null) || (typeof SES !== "undefined" ? SES : null); } catch (e) { return null; } }; // eslint-disable-line no-undef
  const isFwd = () => { const S = ses(); try { return !!(S && (S.role === "fwd" || S.fwd || /^fwd/.test(String(S.t || "")))) || (typeof FWDON !== "undefined" && !!FWDON); } catch (e) { return false; } }; // eslint-disable-line no-undef
  const aiKey = () => (isFwd() ? "fai" : "ai");
  const curKey = () => { try { return (W.V107ZU && W.V107ZU.key && W.V107ZU.key().well) || (RD && RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  function subst(s) {
    let item = "", cty = "", co = "";
    try { const T = typeof TEN !== "undefined" ? TEN : null; if (T) { item = T.item || ""; co = T.co || ""; cty = (Array.isArray(T.ctys) && T.ctys[0]) || T.cty || ""; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
    try { if (!cty) { const j = RD && RD._jny; const c = j && (j.cty || (j.ctys && j.ctys[0])); if (c) cty = c; } } catch (e) { /* 無視 */ }
    return String(s || "").replace(/\{商品\}/g, item || "この商品").replace(/\{国\}/g, cty || "販売先の国").replace(/\{会社\}/g, co || "うちの会社");
  }
  const keyName = (k) => KN.get(k) || String(k || "").replace(/^dw:/, "").replace(/\*$/, "");
  const grpOf = (scr) => { if (Array.isArray(scr)) return scr.find((x) => x && x !== "*") || "*"; return !scr ? "*" : String(scr); };
  let LASTK = "";
  function trackKey() { const k = curKey(); if (k && k !== aiKey() && !/^adm:/.test(k)) LASTK = k; return k; }
  // 画面で当たった提案（エンジンが集めた分）を、同じ文は1つに
  function tipsOf(k) {
    const T = W.V107ZU && W.V107ZU.tips && W.V107ZU.tips[k]; const out = []; const seen = new Set();
    if (T && T.forEach) T.forEach((v) => { const t = subst(v.tip); if (t && !seen.has(t)) { seen.add(t); out.push({ tip: t, ask: subst(v.ask || v.tip) }); } });
    return out;
  }
  // 全部の画面の提案（辞書の tip の全部・同じ文は1つ）。この画面の分を先に
  function allTips() {
    const fwd = isFwd(); const groups = new Map(); const seen = new Set();
    const add = (g, tip, ask) => { const t = subst(tip); if (!t || seen.has(t)) return; seen.add(t); if (!groups.has(g)) groups.set(g, []); groups.get(g).push({ tip: t, ask: subst(ask || tip) }); };
    if (LASTK) tipsOf(LASTK).forEach((x) => add("@" + LASTK, x.tip, x.ask));
    (W.V107ZU_DICT || []).forEach((x) => {
      if (!x || !x.tip) return; const g = grpOf(x.scr);
      if (/^adm:/.test(g)) return;
      if (fwd ? !FWDK.test(g) : (FWDK.test(g))) return;
      add(g, x.tip, x.ask);
    });
    const L = [...groups.entries()].sort((a, b) => (a[0][0] === "@" ? -1 : b[0][0] === "@" ? 1 : (ORDER.has(a[0]) ? ORDER.get(a[0]) : 99) - (ORDER.has(b[0]) ? ORDER.get(b[0]) : 99)));
    return { L, n: seen.size };
  }
  V.allTips = allTips; V.tipsOf = tipsOf;
  function tipBtn(x) { const b = D.createElement("button"); b.type = "button"; b.setAttribute("data-z7uask", x.ask); b.textContent = x.tip; return b; }
  function fillDlg(dlg, A) {
    A = A || allTips();
    const sig = LASTK + "|" + A.n + "|" + A.L.map(([g, l]) => g + ":" + l.map((x) => x.tip).join("/")).join("|");
    if (dlg.__sig === sig) return A.n;
    dlg.__sig = sig;
    dlg.textContent = "";
    const hd = D.createElement("div"); hd.className = "z8a-dlghd";
    const h = D.createElement("h2"); h.id = "z8a-dlgh"; h.textContent = "提案をすべて見る（" + A.n + "件）"; hd.appendChild(h);
    const x = D.createElement("button"); x.type = "button"; x.className = "btn g z8a-x"; x.textContent = "閉じる"; hd.appendChild(x);
    dlg.appendChild(hd);
    A.L.forEach(([g, list]) => {
      const sec = D.createElement("section"); sec.className = "z8a-dsec";
      const h3 = D.createElement("h3"); h3.textContent = (g[0] === "@" ? "この画面（" + keyName(g.slice(1)) + "）" : keyName(g)) + "　" + list.length + "件"; sec.appendChild(h3);
      const ul = D.createElement("div"); ul.className = "z8a-tl"; list.forEach((t) => ul.appendChild(tipBtn(t))); sec.appendChild(ul);
      dlg.appendChild(sec);
    });
    dlg.__z8an = A.n;
    return A.n;
  }
  function ensureDlg(host, A) {
    let dlg = $(":scope > dialog.z8a-dlg", host);
    if (!dlg) { dlg = D.createElement("dialog"); dlg.className = "z8a-dlg"; dlg.setAttribute("data-z8a", "dlg"); dlg.setAttribute("aria-labelledby", "z8a-dlgh"); dlg.setAttribute("data-z7ukind", "win"); dlg.setAttribute("data-noterm", "1"); host.appendChild(dlg); }
    if (!dlg.open) fillDlg(dlg, A);
    return dlg;
  }
  let OPENER = null;
  function openDlg(btn) {
    const host = btn.closest(".z7u-tips, .z8a-tips"); if (!host) return;
    const dlg = ensureDlg(host);
    OPENER = btn;
    try { dlg.showModal(); } catch (e) { err("showModal", e); dlg.setAttribute("open", ""); }
    const f = $(".z8a-tl > button", dlg) || $(".z8a-x", dlg); try { if (f) f.focus({ preventScroll: true }); } catch (e) { /* 無視 */ }
    cnt("dlgOpen");
  }
  function closeDlg() {
    $$("dialog.z8a-dlg[open]").forEach((d) => { try { d.close(); } catch (e) { d.removeAttribute("open"); } });
  }
  V.openAll = () => { const b = $("[data-z8aall]"); if (b) openDlg(b); return !!b; };
  V.closeAll = closeDlg;
  D.addEventListener("close", (e) => { if (e.target && e.target.matches && e.target.matches("dialog.z8a-dlg")) { cnt("dlgClose"); const o = OPENER; OPENER = null; try { if (o && o.isConnected) o.focus({ preventScroll: true }); } catch (x) { /* 無視 */ } } }, true);
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const a = t.closest("[data-z8aall]"); if (a) { e.preventDefault(); openDlg(a); return; }
    if (t.closest("dialog.z8a-dlg .z8a-x")) { e.preventDefault(); closeDlg(); return; }
    if (t.closest("dialog.z8a-dlg [data-z7uask]")) { setTimeout(closeDlg, 0); cnt("dlgAsk"); return; } // 聞くのはエンジン（rd_v107zu.js）の押したときの処理
    // 窓の外（影）を押したら閉じる
    if (t.matches && t.matches("dialog.z8a-dlg[open]")) { const r = t.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDlg(); }
  }, true);
  function allBtn(n) { const b = D.createElement("button"); b.type = "button"; b.className = "z8a-all"; b.setAttribute("data-z8aall", "1"); b.setAttribute("data-z8a", "all"); b.textContent = "提案をすべて見る（" + n + "件）"; return b; }
  function tipsPass() {
    const k = trackKey();
    // 💡 の数：同じ文の提案を1つに数え直した数（エンジンの data-z7utip はそのまま・表示は data-z8atip）
    const m = on() && LASTK ? tipsOf(LASTK).length : 0;
    $$("[data-z7utip]").forEach((b) => { if (on() && m) { setA(b, "data-z8atip", String(m)); } else if (b.hasAttribute("data-z8atip")) b.removeAttribute("data-z8atip"); });
    $$("[data-z8atip]:not([data-z7utip])").forEach((b) => b.removeAttribute("data-z8atip"));
    const w = D.getElementById("well"); if (!w) return;
    let own = $(":scope > .z8a-tips", w);
    if (!on() || !V.opt.tips || !ja() || k !== aiKey()) { if (own) own.remove(); return; }
    if ($("dialog.z8a-dlg[open]", w)) return; // 窓を開いているあいだは描き直さない
    const A = allTips();
    const box = $(":scope > .z7u-tips", w);
    if (box) {
      if (own) { own.remove(); own = null; }
      const tl = $(":scope > .z7u-tl", box); if (!tl) return;
      const btns = $$(":scope > button[data-z7uask]", tl);
      const seen = new Set(); let shown = 0;
      btns.forEach((b) => {
        const t = norm(b.textContent); const dup = seen.has(t); seen.add(t);
        const more = !dup && shown >= 3; if (!dup && !more) shown++;
        if (dup) setA(b, "data-z8adup", "1"); else if (b.hasAttribute("data-z8adup")) b.removeAttribute("data-z8adup");
        if (more) setA(b, "data-z8amore", "1"); else if (b.hasAttribute("data-z8amore")) b.removeAttribute("data-z8amore");
      });
      const h = $(":scope > h3", box);
      if (h) { if (h.__z8abase == null || h.textContent.indexOf(h.__z8abase) !== 0) h.__z8abase = h.textContent.replace(/\s*\d+件$/, ""); setT(h, h.__z8abase + " " + seen.size + "件"); }
      let ab = $(":scope > [data-z8aall]", tl);
      if (!ab) { ab = allBtn(A.n); tl.appendChild(ab); cnt("allBtn"); } else setT(ab, "提案をすべて見る（" + A.n + "件）");
      if (tl.lastElementChild !== ab) tl.appendChild(ab);
      ensureDlg(box, A);
    } else {
      // この画面の前に見た画面の提案が無いとき：AI商社マンに相談そのものの提案（3つまで）と「提案をすべて見る」
      const mine = tipsOf(aiKey()).slice(0, 3);
      const sig = A.n + "|" + mine.map((x) => x.tip).join("|");
      if (!own) { own = D.createElement("section"); own.className = "z8a-tips"; own.setAttribute("data-z8a", "own"); own.setAttribute("aria-label", "AI商社マンの提案"); own.setAttribute("data-noterm", "1"); }
      if (own.__sig !== sig) {
        own.textContent = "";
        const h = D.createElement("h3"); h.textContent = "💡 " + (isFwd() ? "AI物流マン" : "AI商社マン") + "の提案"; own.appendChild(h);
        const tl = D.createElement("div"); tl.className = "z8a-tl"; mine.forEach((x) => tl.appendChild(tipBtn(x))); tl.appendChild(allBtn(A.n)); own.appendChild(tl);
        own.__sig = sig;
      }
      const one = $(":scope > .z6-one", w), hero = $(":scope > .rd-hero", w);
      const after = one || hero;
      if (after) { if (after.nextElementSibling !== own) after.after(own); } else if (w.firstElementChild !== own) w.prepend(own);
      ensureDlg(own, A);
    }
  }
  V.tipsPass = tipsPass;

  /* ══════ 切り替え（sw）と、いつ動かすか ══════ */
  function restore() {
    H.classList.remove("z8a");
    closeDlg();
    $$("[data-z8a=own], [data-z8a=all], [data-z8a=cond], dialog.z8a-dlg").forEach((x) => x.remove());
    $$("[data-z8amore],[data-z8adup]").forEach((b) => { b.removeAttribute("data-z8amore"); b.removeAttribute("data-z8adup"); });
    $$("[data-z8atip]").forEach((b) => b.removeAttribute("data-z8atip"));
    $$(".z7u-tips > h3").forEach((h) => { if (h.__z8abase != null) { h.textContent = h.__z8abase; h.__z8abase = null; } });
    repaint();
    cnt("restore");
  }
  let LASTON = null;
  function pass() {
    try {
      const o = on();
      if (o !== LASTON) { LASTON = o; if (o) { H.classList.add("z8a"); wrapJny(); repaint(); } else { restore(); return; } }
      if (!o) return;
      if (!H.classList.contains("z8a")) H.classList.add("z8a");
      attach();
      tipsPass();
    } catch (e) { err("pass", e); }
  }
  V.run = pass;
  // #well の直下（提案の箱が足される所）と、提案の箱の中（エンジンが作り直す）を見る
  const WMO = new MutationObserver((recs) => {
    if (!on()) return;
    if (recs.some((r) => { const t = r.target; return t && t.nodeType === 1 && (t.id === "well" || (t.closest && t.closest(".z7u-tips")) || (t.id === "rdjny")); }) || recs.some((r) => Array.prototype.some.call(r.addedNodes || [], (n) => n.nodeType === 1 && (n.id === "rdjny" || (n.matches && n.matches(".z7u-tips")))))) { try { attach(); tipsPass(); } catch (e) { err("wmo", e); } try { WMO.takeRecords(); } catch (e) { /* 無視 */ } }
  });
  function start() {
    try { WMO.observe(D.body, { childList: true, subtree: true }); } catch (e) { err("start", e); }
    pass();
    setInterval(pass, 700);
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
})();
