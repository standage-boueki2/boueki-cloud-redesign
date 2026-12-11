/* 22.14 home（2026-12-11 大森さん）：ホームの上半分を「添付2枚目」の形に（見た目は rd_v114home.css）。この JS がするのは次だけ：
   ・<html> の印：v114h-jny（上の帯）／v114h-home（ホームの並べ方）／v114h-pc5（STEP 05 以降の ％ なし）／v114h-ja（日本語のときだけ言い換え）／v114h-per（伴走の札を上の帯へ写した）
   ・伴走の札（ball の「伴走 1年目（あと 10か月）」）の写しを上の帯（成長度の左）に置く。元の札はそのまま（隠すだけ）
   ・成長度の細い帯の長さ（--v114g）
   ・数の4枚：数か文字か（data-v114t）・1枚目の右下に範囲（この会社）を写す（data-v114sc）
   ・STEP 05 以降の段の説明（title）から ％ を外す（「あと◯項目」は残す）
   ・期限切れの知らせ：「今日の1手に出ているものは除く」を説明（title）へ
   ・上の帯の会社名を押すと、右上の「表示している会社・商品」の切り替え（button.k-co）を開く
   描き直し：画面の切り替え（RDX.after の後に1回）と、押したとき・選んだときの少し後に1回。中身が同じなら触らない。物流会社の画面・鍵の画面・スマホ専用の画面では印を外す（％ なしは物流会社以外ならスマホ専用の画面でも）。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V114HOME;
  const RD = W.RDX;
  if (!V || !RD || V.__v114homeR) return;
  V.__v114homeR = 1;
  const err = V._err, cnt = V._cnt, on = V.on;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const sp = () => H.classList.contains("v110sp");
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const tog = (c, b) => { if (H.classList.contains(c) !== !!b) H.classList.toggle(c, !!b); };
  const setAttr = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };

  // 伴走の札の写し（上の帯の成長度の左）
  function perMirror(home) {
    const hd = $("#rdjny .k-jny-hd");
    let m = hd ? $(":scope > .v114h-per", hd) : null;
    const src = home ? $("#well .rd-hero .v110b-per") : null;
    let t = src ? src.textContent.replace(/\s+/g, " ").trim() : "";
    if (lang() === "ja") t = t.replace(/\s+/g, "");
    if (!hd || !t || !on("jny")) { if (m) m.remove(); tog("v114h-per", false); return; }
    if (!m) { m = Dc.createElement("span"); m.className = "v114h-per"; m.setAttribute("data-noi18n", "1"); m.setAttribute("data-noterm", "1"); cnt("per+"); }
    if (m.textContent !== t) {
      // 「（あと10か月）」は途中で折らない（狭い幅で2行になるときは括弧の前で折る）
      const i = t.search(/[（(]/);
      if (i > 0) {
        m.textContent = t.slice(0, i);
        const pp = Dc.createElement("span");
        pp.className = "v114h-pp";
        pp.textContent = t.slice(i);
        m.appendChild(pp);
      } else m.textContent = t;
    }
    const ttl = src.getAttribute("title") || t;
    setAttr(m, "title", ttl);
    const grow = $(":scope > .v101d-grow", hd);
    const anchor = grow || $(":scope > .k-jny-tools", hd);
    if (anchor) { if (anchor.previousElementSibling !== m) hd.insertBefore(m, anchor); } else if (m.parentElement !== hd) hd.appendChild(m);
    tog("v114h-per", true);
  }

  // 上の帯の左右の端を、下の #well（文字の大きさの設定で拡大される）の端にそろえる
  function align() {
    const j = Dc.getElementById("rdjny"), w = Dc.getElementById("well");
    const m = j && j.parentElement;
    if (!j || !w || !m || !on("jny")) { tog("v114h-al", false); return; }
    const rm = m.getBoundingClientRect(), rw = w.getBoundingClientRect();
    if (rw.width < 240 || rm.width < 240) { tog("v114h-al", false); return; }
    const ml = Math.max(0, Math.round(rw.left - rm.left)) + "px", mr = Math.max(0, Math.round(rm.right - rw.right)) + "px";
    if (H.style.getPropertyValue("--v114ml") !== ml) H.style.setProperty("--v114ml", ml);
    if (H.style.getPropertyValue("--v114mr") !== mr) H.style.setProperty("--v114mr", mr);
    tog("v114h-al", true);
  }

  // 成長度の帯
  function growBar() {
    const g = $("#rdjny .v101d-grow");
    if (!g) return;
    const b = $("b", g);
    const n = b ? parseInt(String(b.textContent).replace(/[^\d]/g, ""), 10) : NaN;
    const v = isFinite(n) ? Math.max(0, Math.min(100, n)) + "%" : "0%";
    if (g.style.getPropertyValue("--v114g") !== v) g.style.setProperty("--v114g", v);
  }

  // STEP 05 以降の説明から ％ を外す
  function stepTitles() {
    if (!on("pc5")) return;
    $$("#rdjny .k-jny-st[data-jnys]").forEach((b) => {
      const i = +b.getAttribute("data-jnys");
      if (V.showPc(i)) return;
      const t = b.getAttribute("title") || "";
      const t2 = t.replace(/：\s*\d+\s*%（[^）]*）・?/, "：").replace(/:\s*\d+\s*%\s*\([^)]*\)\s*[·・]?\s*/, ": ").replace(/\s*\d+\s*%\s*/g, " ").replace(/：\s*。/, "。");
      if (t2 !== t) { b.setAttribute("title", t2); cnt("ttl"); }
    });
  }

  // 段の説明は前の層が後から書き直すことがある（data-zsot など）→ 上の帯の中の title の変化だけを見て、％を外し直す（取り合いになったら 2秒に 30回で止める）
  let mo = null, moEl = null, moN = 0, moT = 0;
  function watchTitles() {
    const j = Dc.getElementById("rdjny");
    if (!on("pc5") || !j || typeof MutationObserver !== "function") { if (mo) { mo.disconnect(); mo = null; moEl = null; } return; }
    if (moEl === j) return;
    if (mo) mo.disconnect();
    mo = new MutationObserver((list) => {
      try {
        const now = Date.now();
        if (now - moT > 2000) { moT = now; moN = 0; }
        if (moN > 30) return;
        if (list.some((m) => m.type === "childList" || (m.target && m.target.classList && m.target.classList.contains("k-jny-st")))) { moN++; stepTitles(); }
      } catch (e) { err("mo", e); }
    });
    mo.observe(j, { subtree: true, childList: true, attributes: true, attributeFilter: ["title"] });
    moEl = j;
    cnt("mo");
  }

  // 数の4枚
  function kpi() {
    const k = $("#well .v110b-kpi");
    if (!k) return;
    $$(".v110b-kv", k).forEach((v) => {
      const s = String(v.textContent || "").trim();
      setAttr(v, "data-v114t", /^[¥$€£]?\s*[\d,.]+\s*$/.test(s) ? "num" : "txt");
    });
    const sc = $(":scope > .v113d-sc", k);
    const first = $(':scope > .v110b-k[data-kk="open"]', k) || $(":scope > .v110b-k", k);
    if (first) setAttr(first, "data-v114sc", sc ? (sc.textContent || "").trim() || null : null);
  }

  // 「いつまで 未定」の行も、日付のある行と同じく「いつまで」を札（.v110b-dw）に入れる＝見出しが「期限」にそろう（文字の中身は同じ・日本語のときだけ）
  function dueWrap() {
    if (lang() !== "ja") return;
    $$("#well > .v110b-home .v110b-line .v110b-sub").forEach((sub) => {
      if ($(".v110b-dw", sub)) return;
      for (const n of [...sub.childNodes]) {
        if (n.nodeType !== 3) continue;
        const t = n.nodeValue || "", i = t.indexOf("いつまで ");
        if (i < 0) continue;
        const sp = Dc.createElement("span");
        sp.className = "v110b-dw";
        sp.textContent = "いつまで ";
        const rest = n.splitText(i);
        rest.nodeValue = rest.nodeValue.slice("いつまで ".length);
        sub.insertBefore(sp, rest);
        cnt("due");
        break;
      }
    });
  }

  // 言い換え（日本語だけ・CSS の ::before で出す）の元の文字は、内側の span.v114o に入れて隠す＝ボタンそのものの文字の大きさ（16px 以上）と押せる高さは残す。
  // 文字の中身（textContent）は変えない。包む前（描き直した直後）は CSS が元の形（font-size 0）で隠す
  const WRAP = ["#well > .v110b-home .v110b-cnt", "#well > .v113d-late .v113d-lnk", "#rdjny .v112n-jall"];
  function wrapTxt() {
    if (lang() !== "ja") return;
    WRAP.forEach((q) => $$(q).forEach((el) => {
      if (el.getAttribute("data-v114w") === "1" && !$$(":scope > .v114o", el).length && [...el.childNodes].some((n) => n.nodeType === 3 && /\S/.test(n.nodeValue))) el.removeAttribute("data-v114w");
      if (el.getAttribute("data-v114w") === "1") return;
      [...el.childNodes].forEach((n) => {
        if (n.nodeType !== 3 || !/\S/.test(n.nodeValue || "")) return;
        const sp = Dc.createElement("span");
        sp.className = "v114o";
        el.insertBefore(sp, n);
        sp.appendChild(n);
      });
      el.setAttribute("data-v114w", "1");
      cnt("wrap");
    }));
  }

  // 期限切れの知らせ
  function late() {
    const lh = $("#well > .v113d-late .v113d-lh");
    if (!lh) return;
    const lx = $(".v113d-lx", lh);
    setAttr(lh, "title", lx ? (lx.textContent || "").trim() || null : null);
  }

  // 会社名を押せるように
  function coChip() {
    $$("#rdjny .v112n-jco").forEach((c) => {
      if (!on("jny")) { if (c.getAttribute("data-v114co")) { c.removeAttribute("role"); c.removeAttribute("tabindex"); c.removeAttribute("data-v114co"); } return; }
      if (c.getAttribute("data-v114co") === "1") return;
      c.setAttribute("role", "button"); c.setAttribute("tabindex", "0"); c.setAttribute("data-v114co", "1");
      c.setAttribute("aria-label", lang() === "ja" ? "表示している会社・商品を切り替える" : "Switch company / product");
    });
  }
  function openCo(e) {
    const kco = $("button.k-co");
    if (!kco) return;
    if (e) { e.preventDefault(); e.stopPropagation(); }
    setTimeout(() => { try { kco.click(); } catch (x) { err("co", x); } }, 0);
  }
  Dc.addEventListener("click", (e) => {
    try {
      if (!H.classList.contains("v114h-jny")) return;
      const c = e.target && e.target.closest && e.target.closest('#rdjny .v112n-jco[data-v114co="1"]');
      if (c) openCo(e);
    } catch (x) { err("click", x); }
  }, false);
  Dc.addEventListener("keydown", (e) => {
    try {
      if (!H.classList.contains("v114h-jny") || (e.key !== "Enter" && e.key !== " ")) return;
      const c = e.target && e.target.closest && e.target.closest('#rdjny .v112n-jco[data-v114co="1"]');
      if (c) openCo(e);
    } catch (x) { err("key", x); }
  }, false);

  /* ══════ 描く ══════ */
  let busy = 0;
  function unpaint() {
    ["v114h-on", "v114h-jny", "v114h-home", "v114h-pc5", "v114h-per", "v114h-ja", "v114h-al"].forEach((c) => tog(c, false));
    $$("#rdjny .v114h-per").forEach((x) => x.remove());
    if (mo) { mo.disconnect(); mo = null; moEl = null; }
  }
  function paint() {
    if (busy) return;
    busy = 1;
    try {
      if (!V.sw) { unpaint(); return; }
      const f = fwd(), lk = locked(), s = sp();
      const base = !f && !lk && !s;
      const k = curKey();
      const home = base && k === "dash:home";
      tog("v114h-on", base);
      tog("v114h-ja", lang() === "ja");
      tog("v114h-jny", base && on("jny"));
      tog("v114h-pc5", !f && !lk && on("pc5"));
      tog("v114h-home", home && on("home"));
      perMirror(home && base);
      if (base) { growBar(); coChip(); align(); } else tog("v114h-al", false);
      stepTitles();
      watchTitles();
      if (home) { kpi(); late(); dueWrap(); }
      if (base) wrapTxt();
      cnt("paint");
    } catch (e) { err("paint", e); } finally { busy = 0; }
  }
  V.paint = paint;
  V.unpaint = unpaint;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v114home) {
    const fn = function () { const r = a0.apply(this, arguments); try { paint(); } catch (e) { err("after", e); } return r; };
    fn.__v114home = 1;
    RD.after = fn;
  }
  // 押したとき・選んだとき：前の層（ball 0.7秒・dash 0.8〜1秒）の後に1回
  let due = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  Dc.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("dialog")) return; later(950); }, true);
  Dc.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "psw" || e.target.id === "rdjnyProd")) later(1200); }, true);
  W.addEventListener("resize", () => later(250));
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => paint()); else paint();
})();
